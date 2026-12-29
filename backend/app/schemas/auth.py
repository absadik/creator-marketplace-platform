
from typing import Literal

from pydantic import BaseModel, EmailStr, Field


class RegisterRequest(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    account_type: Literal["advertiser", "creator"]


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class UserProfileResponse(BaseModel):
    id: str
    full_name: str
    email: str | None = None
    account_type: Literal["advertiser", "creator", "support", "admin"] | None = None
    account_status: Literal["pending", "active", "suspended", "closed"]
