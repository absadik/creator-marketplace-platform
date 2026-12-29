import { FormEvent, useState } from "react";
import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";
import { setToken } from "../lib/session";
import { loginUser } from "../services/auth";

export default function Login({ params }: { params: URLSearchParams }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const result = await loginUser({
        email: String(form.get("email")).trim(),
        password: String(form.get("password")),
      });
      setToken(result.access_token);
      window.location.hash = "#/dashboard";
    } catch (problem) {
      setError((problem as Error).message);
      setBusy(false);
    }
  }

  return (
    <AuthLayout title="Welcome back" intro="Log in to your account.">
      {params.has("confirmed") && <p className="notice success">Email confirmed. You can log in now.</p>}
      {params.has("linkError") && <p className="notice error">That email link is invalid or has expired.</p>}
      {params.has("expired") && <p className="notice error">Your session ended. Please log in again.</p>}
      <form onSubmit={submit}>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <PasswordField autoComplete="current-password" />
        {error && <p className="notice error" role="alert">{error}</p>}
        <button className="primary-button" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
      </form>
      <p className="auth-switch">New here? <a href="#/register">Create an account</a></p>
    </AuthLayout>
  );
}
