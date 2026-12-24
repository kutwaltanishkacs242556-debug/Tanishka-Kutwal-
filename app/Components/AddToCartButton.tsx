
"use client";

import { useCart } from "../context/CartContext";

export default function AddToCartButton({
  productId,
}: {
  productId: number;
}) {
  const { addToCart } = useCart();

  return (
    <button
      type="button"
      className="auth-submit"
      onClick={() => {
        addToCart(productId);
        alert("Product added to your cart!");
      }}
    >
      Add to Cart +
    </button>
  );
}
