
import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "./context/CartContext";

export const metadata: Metadata = {
  title: "NOVA STORE | Shop Everything You Love",
  description:
    "Discover , electronics and everyday essentials at NOVA STORE.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
     <body>
  <CartProvider>{children}</CartProvider>
</body>
    </html>
  );
}
