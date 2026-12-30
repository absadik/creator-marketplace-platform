from fastapi import APIRouter, Depends, HTTPException, Request, status

from app.core import rate_limit
from app.core.security import UNAVAILABLE, get_current_profile, log_failure
from app.core.supabase_auth import get_supabase_auth_client
from app.schemas.auth import LoginRequest, RegisterRequest, UserProfileResponse

router = APIRouter(prefix="/auth", tags=["Authentication"])

TOO_MANY = "Too many attempts. Please wait and try again."

# Routes are plain "def" because the Supabase client is blocking; FastAPI
# runs them in a thread pool so one slow call does not stall the server.


@router.post("/register", status_code=status.HTTP_201_CREATED)
def register_user(payload: RegisterRequest, request: Request):
    rate_limit.check(f"register:{rate_limit.client_ip(request)}", 10)
    try:
        response = get_supabase_auth_client().auth.sign_up({
            "email": payload.email,
            "password": payload.password,
            "options": {
                "data": {
                    "full_name": payload.full_name,
                    "requested_account_type": payload.account_type,
                }
            },
        })
    except Exception as exc:
        log_failure("Registration", exc)
        code = getattr(exc, "status", None)
        if code == 429:
            raise HTTPException(status_code=429, detail=TOO_MANY)
        if code in (400, 422):
            raise HTTPException(status_code=400, detail="Registration could not be completed.")
        raise HTTPException(status_code=503, detail=UNAVAILABLE)

    if response.user is None:
        raise HTTPException(status_code=400, detail="Registration could not be completed.")

    return {
        "message": "Registration received. Check your email if confirmation is required.",
        "user": {"id": response.user.id, "email": response.user.email},
        "email_confirmation_required": response.session is None,
    }


@router.post("/login")
def login_user(payload: LoginRequest, request: Request):
    rate_limit.check(f"login-ip:{rate_limit.client_ip(request)}", 30)
    rate_limit.check(f"login-email:{payload.email.lower()}", 10)
    try:
        response = get_supabase_auth_client().auth.sign_in_with_password({
            "email": payload.email,
            "password": payload.password,
        })
    except Exception as exc:
        log_failure("Login", exc)
        code = getattr(exc, "status", None)
        if code == 429:
            raise HTTPException(status_code=429, detail=TOO_MANY)
        if getattr(exc, "code", None) == "email_not_confirmed":
            raise HTTPException(status_code=403, detail="Confirm your email address first.")
        if code in (400, 401, 422):
            raise HTTPException(status_code=401, detail="Invalid email or password.")
        raise HTTPException(status_code=503, detail=UNAVAILABLE)

    if response.user is None or response.session is None:
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    return {
        "message": "Login successful.",
        "access_token": response.session.access_token,
        "refresh_token": response.session.refresh_token,
        "token_type": "bearer",
        "user": {"id": response.user.id, "email": response.user.email},
    }


@router.get("/me", response_model=UserProfileResponse)
def get_current_user(profile: UserProfileResponse = Depends(get_current_profile)):
    return profile
