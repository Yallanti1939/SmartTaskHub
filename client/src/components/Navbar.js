function Navbar() {
  return (
    <nav
      style={{
        background: "#111827",
        padding: "18px 40px",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>SmartTaskHub</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <span>Home</span>
        <span>Tasks</span>
        <span>Logout</span>
      </div>
    </nav>
  );
}

export default Navbar;