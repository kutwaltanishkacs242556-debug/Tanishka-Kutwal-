
export default function Loading() {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        backgroundColor: "#f8f6f2",
      }}
    >
      <div style={{ fontSize: "45px" }}>
        ✨
      </div>

      <h2>Loading NOVA STORE...</h2>

      <p>
        Please wait while we fetch your products.
      </p>

      <div
        style={{
          width: "180px",
          height: "5px",
          backgroundColor: "#ddd",
          borderRadius: "10px",
          overflow: "hidden",
          marginTop: "15px",
        }}
      >
        <div
          style={{
            width: "60%",
            height: "100%",
            backgroundColor: "#b59a70",
          }}
        />
      </div>
    </main>
  );
}
