import { useState } from "react";

export default function PasswordField({ autoComplete }: { autoComplete: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <label>
      Password
      <span className="password-row">
        <input
          name="password"
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          minLength={8}
          maxLength={128}
          required
        />
        <button type="button" onClick={() => setVisible(!visible)} aria-pressed={visible}>
          {visible ? "Hide" : "Show"}
        </button>
      </span>
    </label>
  );
}
