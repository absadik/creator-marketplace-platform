
from functools import lru_cache

from supabase import Client, create_client

from app.core.config import get_settings


@lru_cache
def get_supabase_auth_client() -> Client:
    settings = get_settings()

    if not settings.supabase_url or not settings.supabase_anon_key:
        raise RuntimeError(
            "Supabase URL and anon key must be configured."
        )

    return create_client(
        settings.supabase_url,
        settings.supabase_anon_key,
    )
  
