import type { ReactNode } from "react";

export default function AuthLayout({ title, intro, children }: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="auth-page">
      <a className="logo" href="#/">
        <span className="logo-mark">C</span>
        <span>CreatorMarket</span>
      </a>
      <main className="auth-card">
        <h1>{title}</h1>
        <p className="auth-intro">{intro}</p>
        {children}
      </main>
    </div>
  );
}
