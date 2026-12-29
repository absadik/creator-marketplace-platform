import { useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Hash routes ("#/login") work on any static host without rewrite rules.
// Other hashes ("#creators") are ordinary anchors on the home page.
function readHash(): string {
  const hash = window.location.hash;
  // Email confirmation links put tokens in the hash. Remove them at once.
  if (hash.includes("access_token=") || hash.startsWith("#error")) {
    const next = hash.includes("access_token=") ? "#/login?confirmed=1" : "#/login?linkError=1";
    window.history.replaceState(null, "", next);
    return next;
  }
  return hash;
}

function App() {
  const [hash, setHash] = useState(readHash);
  const [path, query = ""] = hash.split("?");
  const params = new URLSearchParams(query);

  useEffect(() => {
    const onChange = () => setHash(readHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  useEffect(() => {
    if (path.startsWith("#/") || !path) window.scrollTo(0, 0);
    else document.getElementById(path.slice(1))?.scrollIntoView();
  }, [path]);

  if (path === "#/login") return <Login params={params} />;
  if (path === "#/register") return <Register key={query} params={params} />;
  if (path === "#/dashboard") return <Dashboard />;
  return <Home />;
}

export default App;
