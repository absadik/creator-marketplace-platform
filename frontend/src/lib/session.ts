// The access token is kept for this browser tab only. The refresh token is
// deliberately not stored, so a session ends when the access token expires.
const KEY = "cm_access_token";
let memory: string | null = null;

export function getToken(): string | null {
  try {
    return sessionStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

export function setToken(token: string | null): void {
  memory = token;
  try {
    if (token) sessionStorage.setItem(KEY, token);
    else sessionStorage.removeItem(KEY);
  } catch {
    // Storage blocked: the in-memory copy still works until reload.
  }
}
