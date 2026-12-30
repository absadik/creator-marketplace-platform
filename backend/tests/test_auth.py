"""Run from backend/:  pip install -r requirements.txt pytest httpx && python -m pytest"""
from types import SimpleNamespace as NS

import pytest
from fastapi.testclient import TestClient

from app.api.v1 import auth
from app.core import rate_limit, security
from app.main import app

http = TestClient(app)
ROW = {"id": "u1", "full_name": "Test Person", "email": "t@example.com",
       "account_type": "creator", "account_status": "pending", "platform_role": "user"}


class AuthError(Exception):
    def __init__(self, status, code=None):
        self.status, self.code = status, code


class FakeClient:
    def __init__(self, rows=(), error=None):
        self.rows, self.error = list(rows), error
        self.auth, self.postgrest = self, NS(auth=lambda token: None)

    def get_user(self, token):
        if self.error:
            raise self.error
        return NS(user=NS(id="u1"))

    def sign_in_with_password(self, data):
        raise self.error

    def table(self, name):
        return self

    def select(self, *a):
        return self

    eq = limit = select

    def execute(self):
        return NS(data=self.rows)


@pytest.fixture(autouse=True)
def fresh_limits():
    rate_limit.reset()


def use(monkeypatch, fake):
    for module in (auth, security):
        monkeypatch.setattr(module, "get_supabase_auth_client", lambda: fake)


def me():
    return http.get("/api/v1/auth/me", headers={"Authorization": "Bearer x"})


def test_me_requires_token():
    assert http.get("/api/v1/auth/me").status_code == 401


def test_me_returns_database_profile(monkeypatch):
    use(monkeypatch, FakeClient([ROW]))
    body = me().json()
    assert body["account_type"] == "creator"
    assert "platform_role" not in body


@pytest.mark.parametrize("state", ["suspended", "closed"])
def test_inactive_account_blocked(monkeypatch, state):
    use(monkeypatch, FakeClient([{**ROW, "account_status": state}]))
    assert me().status_code == 403


def test_missing_profile_blocked(monkeypatch):
    use(monkeypatch, FakeClient([]))
    assert me().status_code == 403


@pytest.mark.parametrize("upstream,expected", [(401, 401), (500, 503)])
def test_token_errors(monkeypatch, upstream, expected):
    use(monkeypatch, FakeClient(error=AuthError(upstream)))
    assert me().status_code == expected


@pytest.mark.parametrize("error,expected", [
    (AuthError(400), 401), (AuthError(429), 429),
    (AuthError(400, "email_not_confirmed"), 403), (AuthError(500), 503)])
def test_login_errors(monkeypatch, error, expected):
    use(monkeypatch, FakeClient(error=error))
    response = http.post("/api/v1/auth/login",
                         json={"email": "t@example.com", "password": "password123"})
    assert response.status_code == expected


def login(email="t@example.com", ip="1.1.1.1"):
    return http.post("/api/v1/auth/login",
                     json={"email": email, "password": "password123"},
                     headers={"cf-connecting-ip": ip})


def test_login_limited_per_email_even_from_new_addresses(monkeypatch):
    use(monkeypatch, FakeClient(error=AuthError(400)))
    for n in range(10):
        assert login(ip=f"10.0.0.{n}").status_code == 401
    blocked = login(email="T@example.com", ip="10.0.1.1")
    assert blocked.status_code == 429
    assert int(blocked.headers["retry-after"]) > 0


def test_login_limited_per_address(monkeypatch):
    use(monkeypatch, FakeClient(error=AuthError(400)))
    for n in range(30):
        assert login(email=f"u{n}@example.com").status_code == 401
    assert login(email="other@example.com").status_code == 429
    assert login(email="other@example.com", ip="2.2.2.2").status_code == 401


def test_security_headers():
    response = http.get("/api/v1/auth/me")
    assert response.headers["x-content-type-options"] == "nosniff"
    assert response.headers["cache-control"] == "no-store"


def preflight(origin):
    return http.options("/api/v1/auth/register", headers={
        "Origin": origin,
        "Access-Control-Request-Method": "POST",
        "Access-Control-Request-Headers": "content-type",
    })


def test_our_website_is_allowed():
    site = "https://creator-marketplace-platform-1.onrender.com"
    response = preflight(site)
    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == site


def test_other_websites_are_refused():
    response = preflight("https://evil.example.com")
    assert "access-control-allow-origin" not in response.headers
