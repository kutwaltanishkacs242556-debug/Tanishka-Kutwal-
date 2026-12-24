
"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  useSearchParams,
  useRouter,
  usePathname,
} from "next/navigation";
import type { StoreProduct } from "../page";

function ProductExplorerContent({
  products,
}: {
  products: StoreProduct[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read initial values from URL
  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || ""
  );

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All"
  );

  const [sortOrder, setSortOrder] = useState(
    searchParams.get("sort") || "default"
  );

  const [favourites, setFavourites] = useState<number[]>([]);
  const [showFavourites, setShowFavourites] = useState(false);

  // Update URL query parameters
  const updateURL = (
    key: string,
    value: string
  ) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "" || value === "All" || value === "default") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    const queryString = params.toString();

    router.replace(
      queryString ? `${pathname}?${queryString}` : pathname,
      { scroll: false }
    );
  };

  // Keep input values synchronized with browser navigation
  useEffect(() => {
    setSearchTerm(searchParams.get("search") || "");
    setSelectedCategory(searchParams.get("category") || "All");
    setSortOrder(searchParams.get("sort") || "default");
  }, [searchParams]);

  
  const categories = useMemo(() => {
    return Array.from(
      new Set(products.map((product) => product.category))
    );
  }, [products]);

  // Add or remove favourite
  const toggleFavourite = (productId: number) => {
    setFavourites((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId]
    );
  };

  // Search and category filtering
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchableText =
        `${product.name} ${product.category} ${product.searchTerms || ""}`.toLowerCase();

      const matchesSearch = searchableText.includes(
        searchTerm.toLowerCase()
      );

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  // Price sorting
  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      if (sortOrder === "low-high") {
        return a.price - b.price;
      }

      if (sortOrder === "high-low") {
        return b.price - a.price;
      }

      return 0;
    });
  }, [filteredProducts, sortOrder]);

  // Display all products or only favourites
  const displayedProducts = showFavourites
    ? sortedProducts.filter((product) =>
        favourites.includes(product.id)
      )
    : sortedProducts;

  return (
    <div>
      {/* SEARCH AND FILTER SECTION */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "30px",
          alignItems: "center",
        }}
      >
        {/* SEARCH */}
        <input
          type="text"
          placeholder="🔍 Search products by name..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            updateURL("search", e.target.value);
          }}
          style={{
            width: "100%",
            maxWidth: "450px",
            padding: "15px 20px",
            border: "1px solid #d6d0c5",
            borderRadius: "10px",
            backgroundColor: "#ffffff",
            color: "#222222",
            fontSize: "15px",
            boxSizing: "border-box",
          }}
        />

        {/* CATEGORY FILTER */}
        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            updateURL("category", e.target.value);
          }}
          style={{
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #d6d0c5",
            backgroundColor: "#ffffff",
            color: "#222222",
            fontSize: "15px",
            cursor: "pointer",
          }}
        >
          <option value="All">All Categories</option>

          {categories.map((category) => (
            <option value={category} key={category}>
              {category}
            </option>
          ))}
        </select>

        {/* PRICE SORT */}
        <select
          value={sortOrder}
          onChange={(e) => {
            setSortOrder(e.target.value);
            updateURL("sort", e.target.value);
          }}
          style={{
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #d6d0c5",
            backgroundColor: "#ffffff",
            color: "#222222",
            fontSize: "15px",
            cursor: "pointer",
          }}
        >
          <option value="default">Sort By: Default</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      {/* MY LIKES BUTTON */}
      <button
        type="button"
        onClick={() => setShowFavourites(!showFavourites)}
        style={{
          padding: "12px 22px",
          border: "1px solid #d6d0c5",
          borderRadius: "10px",
          backgroundColor: showFavourites ? "#222222" : "#ffffff",
          color: showFavourites ? "#ffffff" : "#222222",
          cursor: "pointer",
          fontSize: "15px",
          marginBottom: "25px",
        }}
      >
        ❤️ My Likes ({favourites.length})
      </button>

      {/* PRODUCT GRID */}
      <div className="product-grid">
        {displayedProducts.length > 0 ? (
          displayedProducts.map((product) => (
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
  sizes="(max-width: 550px) 100vw, (max-width: 1000px) 50vw, 25vw"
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

                <button
                  type="button"
                  onClick={() => toggleFavourite(product.id)}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: "25px",
                    cursor: "pointer",
                    padding: "5px 0",
                  }}
                >
                  {favourites.includes(product.id) ? "❤️" : "🤍"}
                </button>

                <div className="product-bottom">
                  <strong>₹{product.price}</strong>

                  <Link
                    href={`/products/${product.id}`}
                    className="product-view-btn"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>
            {showFavourites
              ? "You haven't liked any products yet! ❤️"
              : "No products found! Try another search or category."}
          </p>
        )}
      </div>
    </div>
  );
}

// Suspense boundary for useSearchParams
export default function ProductExplorer({
  products,
}: {
  products: StoreProduct[];
}) {
  return (
    <Suspense fallback={<p>Loading products...</p>}>
      <ProductExplorerContent products={products} />
    </Suspense>
  );
}
