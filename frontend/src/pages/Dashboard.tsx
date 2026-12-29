import { useEffect, useState } from "react";
import AuthLayout from "../components/AuthLayout";
import { ApiError } from "../lib/api";
import { getToken, setToken } from "../lib/session";
import { getCurrentUser, UserProfile } from "../services/auth";

const LABELS = {
  advertiser: "Business / advertiser",
  creator: "Creator",
  support: "Support staff",
  admin: "Administrator",
};

export default function Dashboard() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      window.location.replace("#/login");
      return;
    }
    let active = true;
    setError("");
    getCurrentUser(token)
      .then((user) => active && setProfile(user))
      .catch((problem: ApiError) => {
        if (!active) return;
        if (problem.status === 401) {
          setToken(null);
          window.location.replace("#/login?expired=1");
        } else {
          setError(problem.message);
        }
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  function logOut() {
    setToken(null);
    window.location.hash = "#/login";
  }

  return (
    <AuthLayout
      title={profile ? `Hello, ${profile.full_name}` : "Your account"}
      intro={profile ? profile.email : error ? "" : "Loading your account…"}
    >
      {error && (
        <>
          <p className="notice error" role="alert">{error}</p>
          <button className="primary-button" onClick={() => setAttempt(attempt + 1)}>Try again</button>
        </>
      )}
      {profile && (
        <>
          <dl className="details">
            <dt>Account type</dt>
            <dd>{profile.account_type ? LABELS[profile.account_type] : "Not set"}</dd>
            <dt>Status</dt>
            <dd>{profile.account_status === "pending" ? "Pending review" : "Active"}</dd>
          </dl>
          <p className="auth-intro">
            Profiles and campaigns are not open yet. They are the next stages we are building.
          </p>
        </>
      )}
      <button className="secondary-button" onClick={logOut}>Log out</button>
    </AuthLayout>
  );
}
