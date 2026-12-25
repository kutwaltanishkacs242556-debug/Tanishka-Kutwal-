
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  getCurrentUser,
  logoutUser,
  type CurrentUser,
} from "../lib/auth";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      router.replace("/login");
    } else {
      setUser(currentUser);
    }

    setLoading(false);
  }, [router]);

  function handleLogout() {
    logoutUser();
    router.replace("/login");
  }

  if (loading || !user) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link href="/" className="dashboard-logo">
          NOVA <span>STORE</span>
        </Link>

        <button
          className="dashboard-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </header>

      <section className="dashboard-welcome">
        <p className="dashboard-label">YOUR PERSONAL SPACE</p>

        <h1>
          Welcome back, {user.fullName}!
        </h1>

        <p>
          Discover products, manage your cart and enjoy
          your shopping experience with NOVA STORE.
        </p>

        <Link href="/" className="dashboard-shop-button">
          Explore Products →
        </Link>
      </section>

      <section className="dashboard-content">
        <h2>Your Dashboard</h2>
        <p className="dashboard-description">
          Everything you need, all in one place.
        </p>

        <div className="dashboard-grid">
          <Link href="/" className="dashboard-card">
            <div className="dashboard-icon">🛍️</div>
            <h3>Explore Products</h3>
            <p>Discover our latest collections and products.</p>
            <span>Shop now →</span>
          </Link>

          <Link href="/cart" className="dashboard-card">
            <div className="dashboard-icon">🛒</div>
            <h3>My Cart</h3>
            <p>View the products you have added to your cart.</p>
            <span>View cart →</span>
          </Link>

          <Link href="/about" className="dashboard-card">
            <div className="dashboard-icon">ℹ️</div>
            <h3>About NOVA</h3>
            <p>Learn more about our store and project.</p>
            <span>Learn more →</span>
          </Link>

          <div className="dashboard-card">
            <div className="dashboard-icon">👤</div>
            <h3>My Profile</h3>
            <p><strong>Name:</strong> {user.fullName}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>
        </div>
      </section>

      <footer className="dashboard-footer">
        © 2026 NOVA STORE. All rights reserved.
      </footer>
    </main>
  );
}
