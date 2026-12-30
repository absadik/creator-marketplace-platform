"""Small in-memory rate limiter for the sign-in routes.

Counts are per server process and reset on restart. That is enough for one
Render instance; use a shared store before running more than one.
"""

import time
from collections import deque

from fastapi import HTTPException, Request

WINDOW_SECONDS = 15 * 60
MAX_KEYS = 10_000

_hits: dict[str, deque[float]] = {}


def reset() -> None:
    _hits.clear()


def client_ip(request: Request) -> str:
    # Render sits behind Cloudflare, which overwrites this header.
    header = request.headers.get("cf-connecting-ip")
    if header:
        return header.strip()
    return request.client.host if request.client else "unknown"


def check(key: str, limit: int) -> None:
    """Record one attempt and reject it if the key is over its limit."""
    now = time.monotonic()
    if len(_hits) >= MAX_KEYS:
        for old in [k for k, v in _hits.items() if v[-1] <= now - WINDOW_SECONDS]:
            del _hits[old]
        while len(_hits) >= MAX_KEYS:
            del _hits[next(iter(_hits))]

    attempts = _hits.setdefault(key, deque())
    while attempts and attempts[0] <= now - WINDOW_SECONDS:
        attempts.popleft()

    if len(attempts) >= limit:
        wait = int(attempts[0] + WINDOW_SECONDS - now) + 1
        raise HTTPException(
            status_code=429,
            detail="Too many attempts. Please wait and try again.",
            headers={"Retry-After": str(wait)},
        )
    attempts.append(now)
