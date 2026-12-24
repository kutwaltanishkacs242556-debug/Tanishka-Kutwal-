
import Link from "next/link";
import Image from "next/image";
import { products } from "../data/products";
import CartBadge from "../Components/CartBadge";
import AddToCartButton from "../Components/AddToCartButton";

const categories = [
  { name: "All Products", icon: "😊" },
  { name: "Makeup", icon: "💄" },
  { name: "Food", icon: "🍎" },
  { name: "Accessories", icon: "👜" },
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <Link href="/store" className="logo">
          NOVA<span>.</span>
        </Link>

        <div className="nav-links">
          <Link href="/store">Home</Link>
          <Link href="#categories">Categories</Link>
          <Link href="#products">Shop</Link>
          <Link href="#about">About</Link>
        </div>

        <div className="nav-actions">
          <CartBadge />
          <Link href="/signup" className="signup-btn">
            Sign Up
          </Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO NOVA STORE</p>

          <h1>
            Discover Your
            <br />
            Everyday <span>Style.</span>
          </h1>

          <p className="hero-description">
            Explore a world of quality products, modern fashion
            and everyday essentials. Find everything you love
            in one place.
          </p>

          <Link href="#products" className="primary-btn">
            Shop Now →
          </Link>

          <p className="hero-note">
            Quality products. Better choices. Everyday.
          </p>
        </div>

        <div className="hero-visual">
          <div className="hero-circle"></div>

          <div className="hero-card">
            <span>✦</span>
            <h2>NOVA</h2>
            <p>YOUR STYLE. YOUR WORLD.</p>
          </div>

          <p className="floating-text">NEW COLLECTION 2026</p>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE MORE</p>
            <h2>Shop by Category</h2>
          </div>
          <p>Find your favourite essentials.</p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              href="#products"
              className="category-card"
              key={category.name}
            >
              <span>{category.icon}</span>
              <h3>{category.name}</h3>
              <p>Explore Collection →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section products-section" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">HANDPICKED FOR YOU</p>
            <h2>Featured Products</h2>
          </div>
          <p>Discover our latest collection.</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <Link
                href={`/products/${product.id}`}
                className="product-image"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={600}
                  unoptimized
                />
                <span className="new-label">POPULAR</span>
              </Link>

              <div className="product-info">
                <p>{product.category}</p>
                <h3>
                  <Link href={`/products/${product.id}`}>
                    {product.name}
                  </Link>
                </h3>

                <div className="product-bottom">
                  <strong>₹{product.price}</strong>
                  <div className="product-actions">
                    <Link
                      href={`/products/${product.id}`}
                      className="product-view-btn"
                    >
                      View Product
                    </Link>
                    <AddToCartButton productId={product.id} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <p className="eyebrow">ABOUT NOVA</p>
        <h2>Shopping Made Simple.</h2>
        <p>
          NOVA STORE brings style, technology and everyday
          essentials together. Discover products you love
          with a smooth shopping experience.
        </p>
      </section>

      <section className="newsletter">
        <h2>Stay Updated with NOVA.</h2>
        <p>Discover new arrivals and exclusive collections.</p>
        <Link href="/signup" className="primary-btn">
          Join NOVA →
        </Link>
      </section>

      <footer className="footer">
        <Link href="/store" className="logo">
          NOVA<span>.</span>
        </Link>
        <p>© 2026 NOVA STORE. All rights reserved.</p>
        <div>
          <Link href="/login">Login</Link>
          <Link href="/signup">Register</Link>
        </div>
      </footer>
    </main>
  );
}
