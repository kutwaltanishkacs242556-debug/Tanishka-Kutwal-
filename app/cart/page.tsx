
"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  return (
    <main className="cart-page">
      <nav className="navbar">
        <Link href="/" className="logo">
          NOVA<span>.</span>
        </Link>

        <Link href="/">Continue Shopping</Link>
      </nav>

      <section className="cart-container">
        <p className="eyebrow">YOUR SHOPPING BAG</p>
        <h1>My Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <p>Discover something you love at NOVA STORE.</p>

            <Link href="/" className="primary-btn">
              Start Shopping →
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.product.id}>
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                  />

                  <div className="cart-item-info">
                    <p>{item.product.category}</p>

                    <h3>{item.product.name}</h3>

                    <strong>₹{item.product.price}</strong>

                    <div className="quantity-controls">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity - 1
                          )
                        }
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity + 1
                          )
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="remove-button"
                      onClick={() =>
                        removeFromCart(item.product.id)
                      }
                    >
                      Remove
                    </button>
                  </div>

                  <strong>
                    ₹{item.product.price * item.quantity}
                  </strong>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div>
                <span>Subtotal</span>
                <strong>₹{cartTotal.toFixed(2)}</strong>
              </div>

              <div>
                <span>Delivery</span>
                <strong>Free</strong>
              </div>

              <hr />

              <div>
                <strong>Total</strong>
                <strong>₹{cartTotal.toFixed(2)}</strong>
              </div>

              <button className="auth-submit" type="button">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
