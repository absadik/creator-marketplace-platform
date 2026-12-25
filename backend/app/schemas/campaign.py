
from decimal import Decimal
from typing import Optional

from pydantic import BaseModel, Field, field_validator


class CampaignCreate(BaseModel):
    title: str = Field(min_length=3, max_length=150)
    description: str = Field(min_length=10, max_length=5000)
    budget_amount: Decimal = Field(gt=0)
    currency: str = Field(default="NGN", min_length=3, max_length=3)

    @field_validator("currency")
    @classmethod
    def validate_currency(cls, value: str) -> str:
        value = value.upper()
        if not value.isalpha():
            raise ValueError("Currency must contain letters only.")
        return value


class CampaignUpdate(BaseModel):
    title: Optional[str] = Field(default=None, min_length=3, max_length=150)
    description: Optional[str] = Field(
        default=None,
        min_length=10,
        max_length=5000,
    )
    budget_amount: Optional[Decimal] = Field(default=None, gt=0)
    currency: Optional[str] = Field(default=None, min_length=3, max_length=3)

    @field_validator("currency")
    @classmethod
    def validate_currency(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return value

        value = value.upper()
        if not value.isalpha():
            raise ValueError("Currency must contain letters only.")
        return value
        
