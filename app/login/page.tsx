
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "../lib/auth";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState("");
  const router = useRouter();

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess("");

    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");

    const newErrors: Record<string, string> = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (password.length === 0) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
  const result = loginUser(email, password);

  if (!result.success) {
    setErrors({ password: result.message });
    return;
  }

  setSuccess("Login successful! Redirecting...");

  router.push("/store");
}
  }

  return (
    <main className="auth-page">
      <div className="auth-brand">
        <a href="/" className="logo">NOVA<span>.</span></a>
        <p>YOUR STYLE. YOUR WORLD.</p>
      </div>

      <div className="auth-card">
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Login to your account</h1>
        <p className="auth-subtitle">
          Enter your details to continue shopping.
        </p>

        <form className="auth-form" onSubmit={handleLogin} noValidate>
          <label>Email Address</label>
          <input
            type="text"
            name="email"
            placeholder="Enter your email"
          />
          {errors.email && <small className="field-error">{errors.email}</small>}

          <div className="password-heading">
            <label>Password</label>
            <a href="/forgot-password">Forgot password?</a>
          </div>

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && <small className="field-error">{errors.password}</small>}

          <button type="submit" className="auth-submit">
            Login
          </button>

          {success && <p className="success-message">{success}</p>}
        </form>

        <p className="auth-switch">
          Don't have an account? <a href="/signup">Sign up</a>
        </p>

        <a href="/" className="back-home">← Back to Home</a>
      </div>

      <p className="auth-footer">
        © 2026 NOVA STORE. All rights reserved.
      </p>
    </main>
  );
}
