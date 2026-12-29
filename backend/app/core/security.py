"""Authentication and authorisation dependencies for protected routes."""

import logging

from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.supabase_auth import get_supabase_auth_client
from app.schemas.auth import UserProfileResponse

logger = logging.getLogger(__name__)
bearer_scheme = HTTPBearer(auto_error=False)

UNAVAILABLE = "The service is temporarily unavailable. Please try again."


def log_failure(action: str, exc: Exception) -> None:
    """Log diagnostics without messages, which may contain personal data."""
    logger.error(
        "%s failed: type=%s status=%s code=%s",
        action,
        type(exc).__name__,
        getattr(exc, "status", None),
        getattr(exc, "code", None),
    )


def _unauthorised() -> HTTPException:
    return HTTPException(
        status_code=401,
        detail="Invalid or expired session. Please sign in again.",
        headers={"WWW-Authenticate": "Bearer"},
    )


def get_current_profile(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
) -> UserProfileResponse:
    """Verify the token, then load role and status from the database.

    Never takes a role from token metadata, which users can edit.
    """
    if credentials is None:
        raise _unauthorised()

    token = credentials.credentials
    try:
        client = get_supabase_auth_client()
        auth_response = client.auth.get_user(token)
    except Exception as exc:
        log_failure("Token verification", exc)
        if getattr(exc, "status", None) in (400, 401, 403):
            raise _unauthorised()
        raise HTTPException(status_code=503, detail=UNAVAILABLE)

    if auth_response is None or auth_response.user is None:
        raise _unauthorised()

    try:
        # Runs as the signed-in user, so row-level security applies.
        client.postgrest.auth(token)
        rows = (
            client.table("profiles")
            .select("id, full_name, email, account_type, account_status, platform_role")
            .eq("id", str(auth_response.user.id))
            .limit(1)
            .execute()
            .data
        )
    except Exception as exc:
        log_failure("Profile lookup", exc)
        raise HTTPException(status_code=503, detail=UNAVAILABLE)

    if not rows:
        raise HTTPException(status_code=403, detail="Account profile not found. Contact support.")

    row = rows[0]
    if row["account_status"] in ("suspended", "closed"):
        raise HTTPException(status_code=403, detail="This account is not active. Contact support.")

    role = row["platform_role"]
    if role in ("admin", "super_admin"):
        account_type = "admin"
    elif role == "support":
        account_type = "support"
    else:
        account_type = row["account_type"]

    return UserProfileResponse(
        id=row["id"],
        full_name=row["full_name"],
        email=row["email"],
        account_type=account_type,
        account_status=row["account_status"],
    )
