from supabase import Client, ClientOptions, create_client

from app.core.config import get_settings


def get_supabase_auth_client() -> Client:
    """Return a NEW anon-key client.

    A client stores the session of whoever signs in through it, so it must
    never be cached or shared between requests.
    """
    settings = get_settings()

    if not settings.supabase_url or not settings.supabase_anon_key:
        raise RuntimeError("Supabase URL and anon key must be configured.")

    return create_client(
        settings.supabase_url,
        settings.supabase_anon_key,
        options=ClientOptions(auto_refresh_token=False, persist_session=False),
    )
