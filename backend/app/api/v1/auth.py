import logging

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from app.core.supabase_auth import get_supabase_auth_client
from app.schemas.auth import RegisterRequest, LoginRequest

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/auth", tags=["Authentication"])
bearer_scheme = HTTPBearer(auto_error=False)


@router.post("/register", status_code=status.HTTP_201_CREATED)
async def register_user(payload: RegisterRequest):
    try:
        supabase = get_supabase_auth_client()

        response = supabase.auth.sign_up({
            "email": payload.email,
            "password": payload.password,
            "options": {
                "data": {
                    "full_name": payload.full_name,
                    "requested_account_type": payload.account_type,
                }
            },
        })

        if response.user is None:
            raise HTTPException(
                status_code=400,
                detail="Registration could not be completed.",
            )

        return {
            "message": (
                "Registration successful. Check your email "
                "if confirmation is required."
            ),
            "user": {
                "id": response.user.id,
                "email": response.user.email,
            },
            "email_confirmation_required": response.session is None,
        }

    except HTTPException:
        raise

    except Exception as exc:
        logger.error(
            "Registration failed. Error type: %s. Details: %s",
            type(exc).__name__,
            str(exc),
        )

        raise HTTPException(
            status_code=400,
            detail="Registration failed. Check Render logs for diagnostic details.",
        )


@router.post("/login")
async def login_user(payload: LoginRequest):
    try:
        supabase = get_supabase_auth_client()

        response = supabase.auth.sign_in_with_password({
            "email": payload.email,
            "password": payload.password,
        })

        if response.user is None or response.session is None:
            raise HTTPException(
                status_code=401,
                detail="Invalid login credentials.",
            )

        return {
            "message": "Login successful.",
            "access_token": response.session.access_token,
            "refresh_token": response.session.refresh_token,
            "token_type": "bearer",
            "user": {
                "id": response.user.id,
                "email": response.user.email,
            },
        }

    except HTTPException:
        raise

    except Exception as exc:
        logger.error(
            "Login failed. Error type: %s. Details: %s",
            type(exc).__name__,
            str(exc),
        )

        raise HTTPException(
            status_code=401,
            detail="Login failed. Check Render logs for diagnostic details.",
        )


@router.get("/me")
async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme),
):
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication token is required.",
        )

    try:
        supabase = get_supabase_auth_client()
        response = supabase.auth.get_user(credentials.credentials)

        if response.user is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid or expired authentication token.",
            )

        return {
            "id": response.user.id,
            "email": response.user.email,
            "user_metadata": response.user.user_metadata,
        }

    except HTTPException:
        raise

    except Exception as exc:
        logger.error(
            "User verification failed. Error type: %s. Details: %s",
            type(exc).__name__,
            str(exc),
        )

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not verify authentication token.",
        )
        
