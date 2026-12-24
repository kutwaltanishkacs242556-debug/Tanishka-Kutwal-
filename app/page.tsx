
import Link from "next/link";
import { cacheLife } from "next/cache";
import CartBadge from "./Components/CartBadge";
import ProductExplorer from "./Components/ProductExplorer";

export const instant = false;

export type StoreProduct = {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  searchTerms?: string;
};

const categories = [
  { name: "Fashion", icon: "👗" },
  { name: "Electronics", icon: "🎧" },
  { name: "Footwear", icon: "👟" },
  { name: "Accessories", icon: "👜" },
];

// Fetch products with caching
async function getProducts() {
  "use cache";

  cacheLife("hours");

  const response = await fetch(
    "https://dummyjson.com/products?limit=30"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await response.json();

  return data.products;
}

export default async function Home() {
  const products = await getProducts();

  const apiProducts: StoreProduct[] = products.map(
    (item: {
      id: number;
      title: string;
      category: string;
      price: number;
      description: string;
      thumbnail: string;
      tags?: string[];
    }) => ({
      id: item.id,
      name: item.title,
      category: item.category,
      price: item.price,
      description: item.description,
      image: item.thumbnail,
      searchTerms: item.tags?.join(" ") || "",
    })
  );

  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar">
        <Link href="/" className="logo">
          NOVA<span>.</span>
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="#categories">Categories</Link>
          <Link href="#products">Shop</Link>
        <Link href="/about">About</Link>
        </div>

        <div className="nav-actions">
          <Link href="/login">Login</Link>
          <CartBadge />
          <Link href="/signup" className="signup-btn">
            Sign Up
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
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

      {/* CATEGORIES */}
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

      {/* FEATURED PRODUCTS */}
      <section
        className="section products-section"
        id="products"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">HANDPICKED FOR YOU</p>
            <h2>Featured Products</h2>
          </div>

          <p>Discover.</p>
        </div>

        <ProductExplorer products={apiProducts} />
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <h2>Stay Updated with NOVA.</h2>

        <p>
          Discover new arrivals and exclusive collections.
        </p>

        <Link href="/signup" className="primary-btn">
          Join NOVA →
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <Link href="/" className="logo">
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
