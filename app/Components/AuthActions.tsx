
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  getCurrentUser,
  logoutUser,
  type CurrentUser,
} from "../lib/auth";

export default function AuthActions() {
  const router = useRouter();
  const [user, setUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  function handleLogout() {
    logoutUser();
    setUser(null);
    router.replace("/");
  }

  if (!user) {
    return (
      <div className="nav-auth-actions">
        <Link href="/login">Login</Link>
        <Link href="/signup">Sign Up</Link>
      </div>
    );
  }

  return (
    <div className="nav-auth-actions">
      <Link href="/dashboard" className="profile-link">
        <span>👤</span> Profile
      </Link>

      <button onClick={handleLogout} className="logout-link">
        Logout
      </button>
    </div>
  );
}
