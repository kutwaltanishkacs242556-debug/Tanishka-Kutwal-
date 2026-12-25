
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getCurrentUser, registerUser, loginUser } from "../lib/auth";

export default function SignupPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (getCurrentUser()) {
      router.replace("/");
    }
  }, [router]);

  function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});

    const form = event.currentTarget;
    const data = new FormData(form);

    const fullName = String(data.get("fullName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const password = String(data.get("password") || "");
    const confirmPassword = String(data.get("confirmPassword") || "");
    const terms = data.get("terms");

    const newErrors: Record<string, string> = {};

    if (!fullName) newErrors.fullName = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }
    if (!phone) newErrors.phone = "Enter your phone number.";
    if (!/^\d{10}$/.test(phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }
    if (password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters.";
    }
    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }
    if (!terms) {
      newErrors.terms = "Please accept the terms and conditions.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const result = registerUser({
      fullName,
      email,
      phone,
      password,
    });

    if (!result.success) {
      setErrors({ email: result.message });
      return;
    }

    const loginResult = loginUser(email, password);

    if (!loginResult.success) {
      setErrors({ email: loginResult.message });
      return;
    }

    form.reset();
    router.replace("/");
  }

  return (
    <main className="auth-container">
      <div className="auth-layout">

        <section className="auth-visual">
          <div className="auth-logo">
            NOVA<span>.</span> STORE
          </div>

          <div className="auth-visual-content">
            <div className="auth-visual-icon">✨</div>
            <h2>Your next favourite thing awaits.</h2>
            <p>
              Create your account and explore a world
              of fashion, technology and everyday essentials.
            </p>
          </div>

          <div className="auth-visual-footer">
            Welcome to the NOVA STORE family.
          </div>
        </section>

        <section className="auth-form-section">
          <h1>Create Account</h1>
          <p className="auth-subtitle">
            Join NOVA STORE and start your shopping journey.
          </p>

          <form onSubmit={handleSignup}>
            <label>Full Name</label>
            <input
              name="fullName"
              type="text"
              placeholder="Enter your full name"
            />
            {errors.fullName && <p className="auth-error">{errors.fullName}</p>}

            <label>Email Address</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
            />
            {errors.email && <p className="auth-error">{errors.email}</p>}

            <label>Phone Number</label>
            <input
              name="phone"
              type="tel"
              placeholder="10-digit mobile number"
            />
            {errors.phone && <p className="auth-error">{errors.phone}</p>}

            <label>Password</label>
            <div className="auth-password-field">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && <p className="auth-error">{errors.password}</p>}

            <label>Confirm Password</label>
            <div className="auth-password-field">
              <input
                name="confirmPassword"
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm your password"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? "Hide" : "Show"}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="auth-error">{errors.confirmPassword}</p>
            )}

            <label className="auth-terms">
              <input type="checkbox" name="terms" />
              I agree to the terms and conditions.
            </label>
            {errors.terms && <p className="auth-error">{errors.terms}</p>}

            <button type="submit" className="auth-submit">
              Create My Account
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <Link href="/login">Login</Link>
          </p>
        </section>

      </div>
    </main> 
  );
}
