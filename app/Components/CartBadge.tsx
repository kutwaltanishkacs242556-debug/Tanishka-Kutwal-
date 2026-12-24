
"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CartBadge() {
  const { cartCount } = useCart();

  return (
    <Link href="/cart" className="cart-link">
      🛒 Cart
      <span className="cart-count">{cartCount}</span>
    </Link>
  );
}
