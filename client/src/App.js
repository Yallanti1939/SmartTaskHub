function App() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f7fb",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          textAlign: "center",
          width: "400px",
        }}
      >
        <h1 style={{ fontSize: "40px", marginBottom: "10px" }}>
          SmartTaskHub
        </h1>

        <p style={{ color: "gray", marginBottom: "30px" }}>
          Minimal Professional Task Management System
        </p>

        <button
          style={{
            background: "black",
            color: "white",
            border: "none",
            padding: "12px 25px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;