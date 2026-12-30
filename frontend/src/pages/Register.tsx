import { FormEvent, useState } from "react";
import AuthLayout from "../components/AuthLayout";
import PasswordField from "../components/PasswordField";
import { AccountType, registerUser } from "../services/auth";

export default function Register({ params }: { params: URLSearchParams }) {
  const [accountType, setAccountType] = useState<AccountType>(
    params.get("type") === "creator" ? "creator" : "advertiser"
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [sentTo, setSentTo] = useState("");
  const [needsEmail, setNeedsEmail] = useState(true);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim();
    setBusy(true);
    setError("");
    try {
      const result = await registerUser({
        full_name: String(form.get("full_name")).trim(),
        email,
        password: String(form.get("password")),
        account_type: accountType,
      });
      setNeedsEmail(result.email_confirmation_required !== false);
      setSentTo(email);
    } catch (problem) {
      setError((problem as Error).message);
    }
    setBusy(false);
  }

  if (sentTo && !needsEmail) {
    return (
      <AuthLayout title="Account created" intro={sentTo}>
        <p className="notice success">You can log in now.</p>
        <a className="primary-button" href="#/login">Go to log in</a>
      </AuthLayout>
    );
  }

  if (sentTo) {
    return (
      <AuthLayout title="Check your email" intro={`Request received for ${sentTo}.`}>
        <p className="notice success">
          If this is a new account, open the confirmation link we send before logging in.
          If you already have an account, just log in.
        </p>
        <a className="primary-button" href="#/login">Go to log in</a>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Create your account" intro="Tell us how you want to work with us.">
      <form onSubmit={submit}>
        <fieldset>
          <legend>I am a</legend>
          {(["advertiser", "creator"] as const).map((type) => (
            <label key={type} className={accountType === type ? "choice selected" : "choice"}>
              <input
                type="radio"
                name="account_type"
                checked={accountType === type}
                onChange={() => setAccountType(type)}
              />
              <strong>{type === "advertiser" ? "Business / advertiser" : "Creator"}</strong>
            </label>
          ))}
        </fieldset>
        <label>
          Full name
          <input name="full_name" autoComplete="name" minLength={2} maxLength={120} required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <PasswordField autoComplete="new-password" />
        <small>At least 8 characters.</small>
        {error && <p className="notice error" role="alert">{error}</p>}
        <button className="primary-button" disabled={busy}>{busy ? "Creating…" : "Create account"}</button>
      </form>
      <p className="auth-switch">Have an account? <a href="#/login">Log in</a></p>
    </AuthLayout>
  );
}
