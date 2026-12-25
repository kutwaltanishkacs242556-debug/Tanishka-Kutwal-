
"use client";

import { useCart, type CartProduct } from "../context/CartContext";

export default function AddToCartButton({
  product,
}: {
  product: CartProduct;
}) {
  const { addToCart } = useCart();

  return (
    <button
      type="button"
      className="auth-submit"
      onClick={() => {
        addToCart(product);
        alert("Product added to your cart!");
      }}
    >
      Add to Cart +
    </button>
  );
}
