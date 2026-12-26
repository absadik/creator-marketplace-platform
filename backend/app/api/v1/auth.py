
from fastapi import APIRouter, HTTPException, status
from pydantic import ValidationError

from app.core.supabase import get_supabase_client
from app.schemas.auth import RegisterRequest, LoginRequest

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", status_code=status.HTTP_201_CREATED)
async def register_user(payload: RegisterRequest):
    try:
        supabase = get_supabase_client()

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
            "message": "Registration successful. Check your email if confirmation is required.",
            "user": {
                "id": response.user.id,
                "email": response.user.email,
            },
            "email_confirmation_required": response.session is None,
        }

    except HTTPException:
        raise
    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Registration failed. Please check your details and try again.",
        )


@router.post("/login")
async def login_user(payload: LoginRequest):
    try:
        supabase = get_supabase_client()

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
    except Exception:
        raise HTTPException(
            status_code=401,
            detail="Login failed. Check your email and password.",
        )
        
