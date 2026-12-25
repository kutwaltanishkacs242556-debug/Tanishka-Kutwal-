
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import AddToCartButton from "../../Components/AddToCartButton";

type ApiProduct = {
  id: number;
  title: string;
  category: string;
  price: number;
  description: string;
  thumbnail: string;
};

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Fetch individual product from DummyJSON
  const response = await fetch(
    `https://dummyjson.com/products/${id}`,
    { cache: "no-store" }
  );

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error("Failed to fetch product details");
  }

  const product: ApiProduct = await response.json();

  return (
    <main className="product-details-page">
      {/* NAVBAR */}
      <nav className="navbar">
        <Link href="/" className="logo">
          NOVA<span>.</span>
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/cart">Cart</Link>
        </div>
      </nav>

      {/* PRODUCT DETAILS */}
      <section className="product-details">
        <div className="details-image">
          <Image
            src={product.thumbnail}
            alt={product.title}
            width={700}
            height={700}
            unoptimized
          />
        </div>

        <div className="details-info">
          <p className="eyebrow">{product.category}</p>

          <h1>{product.title}</h1>

          <h2>₹{product.price}</h2>

          <p>{product.description || "No description available."}</p>
          

          <AddToCartButton
  product={{
    id: product.id,
    name: product.title,
    category: product.category,
    price: product.price,
    image: product.thumbnail,
    description: product.description,
  }}
/>

          <p className="delivery-note">
            Quality products. Better choices. Everyday.
          </p>

          <Link href="/" className="back-link">
            ← Continue Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}
