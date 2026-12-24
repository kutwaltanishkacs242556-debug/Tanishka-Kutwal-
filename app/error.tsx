
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "30px",
      }}
    >
      <h1>Oops! Something went wrong.</h1>

      <p>
        We couldn't load the products.
        Please try again.
      </p>

      <button
        onClick={() => reset()}
        style={{
          padding: "12px 25px",
          background: "#222",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          marginTop: "15px",
        }}
      >
        Try Again
      </button>
    </main>
  );
}
