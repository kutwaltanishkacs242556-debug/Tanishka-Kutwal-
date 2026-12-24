
import Link from "next/link";
import CartBadge from "../Components/CartBadge";

export default function AboutPage() {
  return (
    <main className="about-page">

      {/* NAVBAR */}
      <nav className="navbar">
        <Link href="/" className="logo">
          NOVA<span>.</span>
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/#categories">Categories</Link>
          <Link href="/#products">Shop</Link>
          <Link href="/about">Documentation</Link>
        </div>

        <div className="nav-actions">
          <Link href="/login">Login</Link>
          <CartBadge />
          <Link href="/signup" className="signup-btn">
            Sign Up
          </Link>
        </div>
      </nav>

      {/* DOCUMENTATION HEADER */}
      <section className="about-section">

        <p className="eyebrow">PROJECT DOCUMENTATION</p>

        <h1>NOVA STORE</h1>

        <p>
          A Modern E-Commerce Shopping Website
          Developed Using Next.js, React, TypeScript and CSS.
        </p>

        {/* TABLE OF CONTENTS */}
        <div className="documentation-nav">
          <h2>Table of Contents</h2>

          <ul>
            <li><a href="#overview">1. Project Overview</a></li>
            <li><a href="#objectives">2. Project Objectives</a></li>
            <li><a href="#technologies">3. Technologies Used</a></li>
            <li><a href="#features">4. Project Features</a></li>
            <li><a href="#api">5. API Integration</a></li>
            <li><a href="#architecture">6. Project Architecture</a></li>
            <li><a href="#implementation">7. Implementation Details</a></li>
            <li><a href="#responsive">8. Responsive Design</a></li>
            <li><a href="#handling">9. Loading and Error Handling</a></li>
            <li><a href="#future">10. Future Scope</a></li>
            <li><a href="#conclusion">11. Conclusion</a></li>
          </ul>
        </div>

        {/* 1. OVERVIEW */}
        <section id="overview">
          <h2>1. Project Overview</h2>
          <p>
            NOVA STORE is a web-based e-commerce shopping
            application designed to provide users with a
            simple, convenient and smooth online shopping
            experience.
          </p>
          <p>
            Users can explore different categories of
            products, search for products, filter products,
            sort prices, add products to favourites and
            view individual product details.
          </p>
        </section>

        {/* 2. OBJECTIVES */}
        <section id="objectives">
          <h2>2. Project Objectives</h2>
          <ul>
            <li>To develop a user-friendly online shopping website.</li>
            <li>To display products with images, names and prices.</li>
            <li>To implement product search and category filtering.</li>
            <li>To provide price sorting functionality.</li>
            <li>To create individual product detail pages.</li>
            <li>To implement responsive design for different devices.</li>
            <li>To integrate external product data using an API.</li>
          </ul>
        </section>

        {/* 3. TECHNOLOGIES */}
        <section id="technologies">
          <h2>3. Technologies Used</h2>
          <ul>
            <li><strong>Next.js:</strong> React framework used for routing and website development.</li>
            <li><strong>React:</strong> Used to build reusable and interactive components.</li>
            <li><strong>TypeScript:</strong> Used for type safety and better code organization.</li>
            <li><strong>CSS:</strong> Used for website styling and responsive layouts.</li>
            <li><strong>DummyJSON:</strong> External API used to obtain sample product data.</li>
          </ul>
        </section>

        {/* 4. FEATURES */}
        <section id="features">
          <h2>4. Project Features</h2>
          <ul>
            <li>Homepage with product categories and featured products.</li>
            <li>Product search by name.</li>
            <li>Category-based product filtering.</li>
            <li>Price sorting from low to high and high to low.</li>
            <li>Individual product details pages.</li>
            <li>Add to cart functionality and cart count.</li>
            <li>Product favourites functionality.</li>
            <li>No-results message when products are unavailable.</li>
            <li>Login and registration pages.</li>
            <li>Separate project documentation page.</li>
          </ul>
        </section>

        {/* 5. API */}
        <section id="api">
          <h2>5. API Integration</h2>
          <p>
            NOVA STORE uses the DummyJSON API to retrieve
            sample product information.
          </p>

          <h3>Product Listing API</h3>
          <p>
            <code>
             http://localhost:3000/#products
            </code>
          </p>
          <p>
            This endpoint retrieves a list of 30 products
            for display on the homepage.
          </p>

          <h3>Individual Product API</h3>
          <p>
            <code>
              http://localhost:3000/products/1
            </code>
          </p>
          <p>
            This endpoint retrieves an individual product
            using its product ID. The ID changes according
            to the selected product.
          </p>

          <p>
            The Fetch API is used to request data. The
            received JSON data is processed and displayed
            using React components.
          </p>
        </section>

        {/* 6. ARCHITECTURE */}
        <section id="architecture">
          <h2>6. Project Architecture</h2>

          <p>
            The project follows a component-based structure
            using Next.js App Router.
          </p>

          <pre>
{`app/
├── page.tsx
├── about/
│   └── page.tsx
├── products/
│   └── [id]/
│       └── page.tsx
├── Components/
│   ├── ProductExplorer.tsx
│   ├── CartBadge.tsx
│   └── AddToCartButton.tsx
├── loading.tsx
├── error.tsx
└── globals.css`}
          </pre>

          <p>
            Each file is responsible for a particular
            part of the application, making the project
            easier to organize and maintain.
          </p>
        </section>

        {/* 7. IMPLEMENTATION */}
        <section id="implementation">
          <h2>7. Implementation Details</h2>
          <ul>
            <li><strong>useState:</strong> Manages component state and user interactions.</li>
            <li><strong>useEffect:</strong> Synchronizes component state with URL parameters.</li>
            <li><strong>useMemo:</strong> Optimizes calculated product lists.</li>
            <li><strong>useSearchParams:</strong> Reads search and filter values from the URL.</li>
            <li><strong>useRouter:</strong> Updates the URL programmatically.</li>
            <li><strong>Suspense:</strong> Provides fallback content while waiting for required data.</li>
            <li><strong>Dynamic Routing:</strong> Displays product details using product IDs.</li>
            <li><strong>Caching:</strong> Uses Next.js caching to reuse fetched product data.</li>
          </ul>
        </section>

        {/* 8. RESPONSIVE DESIGN */}
        <section id="responsive">
          <h2>8. Responsive Design</h2>
          <p>
            The website uses CSS media queries to adjust
            its layout according to screen size.
          </p>
          <ul>
            <li>Desktop: Four-column product layout.</li>
            <li>Tablet: Two-column product layout.</li>
            <li>Mobile: Single-column product layout.</li>
          </ul>
          <p>
            This makes the website easier to use on
            desktops, tablets and mobile devices.
          </p>
        </section>

        {/* 9. ERROR HANDLING */}
        <section id="handling">
          <h2>9. Loading and Error Handling</h2>
          <p>
            The loading page displays a loading message
            while content is being loaded.
          </p>
          <p>
            The error page displays an error message when
            an application error occurs and provides a
            Try Again option to retry rendering.
          </p>
        </section>

        {/* 10. FUTURE SCOPE */}
        <section id="future">
          <h2>10. Future Scope</h2>
          <ul>
            <li>Integration of a real database.</li>
            <li>Secure user authentication.</li>
            <li>Online payment gateway integration.</li>
            <li>Order tracking and order history.</li>
            <li>Product reviews and ratings.</li>
            <li>Improved product recommendations.</li>
          </ul>
        </section>

        {/* 11. CONCLUSION */}
        <section id="conclusion">
          <h2>11. Conclusion</h2>
          <p>
            NOVA STORE demonstrates the development of
            a modern e-commerce website using Next.js,
            React, TypeScript and CSS.
          </p>
          <p>
            The project provides practical experience
            in API integration, component-based
            development, dynamic routing, caching,
            responsive design and interactive user
            interfaces.
          </p>
        </section>

        <Link href="/" className="primary-btn">
          Back to Home →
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
