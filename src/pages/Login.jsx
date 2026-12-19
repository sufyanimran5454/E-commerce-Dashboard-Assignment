import { useState } from "react";

export default function Login({ onLogin }) {
  const [mode, setMode] = useState("Login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  function submit(e) {
    e.preventDefault();
    if (email.trim() && password.length >= 4) onLogin({ name: name.trim() || email.split("@")[0], email });
  }
  return <div className="login-page"><div className="login-card">
    <div className="brand login-brand"><span className="brand-mark">S</span> ShopBoard</div>
    <div className="login-welcome"><h1>{mode === "Login" ? "Welcome back!" : "Create your account"}</h1>
      <p>Sign in to manage your online store.</p></div>
    <form onSubmit={submit}>{mode === "Signup" && <label>Your name<input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" required /></label>}
      <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
      <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 4 characters" minLength="4" required /></label>
      <button className="primary-btn login-submit">{mode}</button></form>
    <p className="switch-auth">{mode === "Login" ? "New to ShopBoard?" : "Already have an account?"}
      <button onClick={() => setMode(mode === "Login" ? "Signup" : "Login")}>{mode === "Login" ? "Create account" : "Sign in"}</button></p>
    <small className="demo-note">Demo login · Data is saved in this browser</small>
  </div></div>;
}