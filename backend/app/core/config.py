from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Creator Marketplace API"
    app_version: str = "0.1.0"
    environment: str = "development"

    supabase_url: str = ""
    supabase_service_role_key: str = ""
    supabase_anon_key: str = ""

    # Comma-separated list of trusted frontend origins.
    frontend_origins: str = ""

    # Our own deployed website. Always allowed, so a missing or mistyped
    # FRONTEND_ORIGINS cannot lock it out. Not secret.
    site_origin: str = "https://creator-marketplace-platform-1.onrender.com"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()
