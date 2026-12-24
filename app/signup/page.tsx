
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { registerUser } from "../lib/auth";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState("");
  const router = useRouter();
  

  function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess("");

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("fullName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const password = String(data.get("password") || "");
    const confirmPassword = String(data.get("confirmPassword") || "");
    const terms = data.get("terms");

    const newErrors: Record<string, string> = {};

    // Name validation
    if (!/^[A-Za-z]+(?:[ '-][A-Za-z]+)+$/.test(name)) {
      newErrors.fullName =
        "Enter your valid first and last name.";
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }

    // Phone validation
    if (!/^[6-9]\d{9}$/.test(phone)) {
      newErrors.phone =
        "Enter a valid 10-digit Indian mobile number.";
    }

    // Password validation
    if (password.length < 8) {
      newErrors.password =
        "Password must contain at least 8 characters.";
    } else if (
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      newErrors.password =
        "Use uppercase, lowercase and at least one number.";
    }

    // Confirm password validation
    if (confirmPassword !== password) {
      newErrors.confirmPassword =
        "Passwords do not match.";
    }

    // Terms validation
    if (!terms) {
      newErrors.terms =
        "Please accept the Terms and Privacy Policy.";
    }

    setErrors(newErrors);

   if (Object.keys(newErrors).length === 0) {
  const result = registerUser({
    fullName: name,
    email: email,
    phone: phone,
    password: password,
  });

  if (!result.success) {
    setErrors({ email: result.message });
    return;
  }

  setSuccess("Account created successfully! Redirecting to login...");

  form.reset();
  setShowPassword(false);
  setShowConfirm(false);

  router.push("/login");
}
  }

  return (
    <main className="auth-page">

      <div className="auth-brand">
        <Link href="/" className="logo">
          NOVA<span>.</span>
        </Link>
        <p>YOUR STYLE. YOUR WORLD.</p>
      </div>

      <div className="auth-card">

        <p className="eyebrow">
          JOIN THE NOVA COMMUNITY
        </p>

        <h1>Create your account</h1>

        <p className="auth-subtitle">
          Enter your details to join NOVA STORE.
        </p>

        <form
          className="auth-form"
          onSubmit={handleSignup}
          noValidate
        >

          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            placeholder="e.g. Tanishka Kutwal"
            autoComplete="name"
          />
          {errors.fullName && (
            <small className="field-error">
              {errors.fullName}
            </small>
          )}

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="example@email.com"
            autoComplete="email"
          />
          {errors.email && (
            <small className="field-error">
              {errors.email}
            </small>
          )}

          <label htmlFor="phone">Mobile Number</label>
          <input
            id="phone"
            type="tel"
            name="phone"
            placeholder="10-digit mobile number"
            maxLength={10}
            autoComplete="tel"
          />
          {errors.phone && (
            <small className="field-error">
              {errors.phone}
            </small>
          )}

          <label htmlFor="password">Password</label>
          <div className="password-field">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a password"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && (
            <small className="field-error">
              {errors.password}
            </small>
          )}

          <label htmlFor="confirmPassword">
            Confirm Password
          </label>
          <div className="password-field">
            <input
              id="confirmPassword"
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              placeholder="Enter password again"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? "Hide" : "Show"}
            </button>
          </div>
          {errors.confirmPassword && (
            <small className="field-error">
              {errors.confirmPassword}
            </small>
          )}

          <label className="remember-option">
            <input type="checkbox" name="terms" />
            I agree to the Terms and Privacy Policy
          </label>
          {errors.terms && (
            <small className="field-error">
              {errors.terms}
            </small>
          )}

          <button type="submit" className="auth-submit">
            Create Account
          </button>

          {success && (
            <p className="success-message">
              {success}
            </p>
          )}

        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <Link href="/login">Login</Link>
        </p>

        <Link href="/" className="back-home">
          ← Back to Home
        </Link>

      </div>

      <p className="auth-footer">
        © 2026 NOVA STORE. All rights reserved.
      </p>

    </main>
  );
}
