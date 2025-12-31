import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [img, setImg] = useState("");

  const fetchProducts = () => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  };

  useEffect(() => fetchProducts(), []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price, description, img }),
    });
    setName(""); setPrice(""); setDescription(""); setImg("");
    fetchProducts();
  };

  const inputStyle = {
    padding: 12,
    borderRadius: 6,
    border: "1px solid #555",
    background: "#333",
    color: "#fff",
    fontSize: 14,
    width: "100%",
    boxSizing: "border-box"
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", padding: 20, backgroundColor: "#1f1f1f", color: "#eee" }}>
      <h1 style={{ textAlign: "center", marginBottom: 30, color: "#4CAF50" }}>Product Dashboard</h1>

      <form onSubmit={handleSubmit} style={{
        display: "grid",
        gap: 12,
        marginBottom: 40,
        background: "#2b2b2b",
        padding: 20,
        borderRadius: 10,
        boxShadow: "0 4px 12px rgba(0,0,0,0.5)"
      }}>
        <input placeholder="Product name" value={name} onChange={e => setName(e.target.value)} style={inputStyle} required />
        <input type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} style={inputStyle} required />
        <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} rows={4} style={inputStyle} required />
        <input placeholder="Image URL" value={img} onChange={e => setImg(e.target.value)} style={inputStyle} required />
        <button type="submit" style={{
          background: "#4CAF50",
          color: "#fff",
          padding: "12px",
          border: "none",
          borderRadius: 6,
          fontWeight: "bold",
          cursor: "pointer",
          transition: "0.2s"
        }}
        onMouseEnter={e => e.currentTarget.style.background = "#45a049"}
        onMouseLeave={e => e.currentTarget.style.background = "#4CAF50"}
        >
          Add Product
        </button>
      </form>

      <h2 style={{ marginBottom: 20 }}>Products</h2>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 25
      }}>
        {products.map(p => (
          <div key={p.id} style={{
            background: "#2b2b2b",
            borderRadius: 10,
            boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
            overflow: "hidden",
            transition: "transform 0.2s, box-shadow 0.2s",
            cursor: "pointer"
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.03)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.7)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.5)"; }}
          >
            <div style={{ width: "100%", height: 160, overflow: "hidden", display: "flex", justifyContent: "center", alignItems: "center", background: "#1a1a1a" }}>
              <img src={p.img} alt={p.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
            </div>
            <div style={{ padding: 15 }}>
              <h3 style={{ margin: "0 0 8px 0", fontSize: 16, color: "#4CAF50", textTransform: "capitalize" }}>{p.name}</h3>
              <p style={{ margin: "0 0 6px 0", fontWeight: "bold" }}>Rs {p.price}</p>
              <p style={{ margin: 0, fontSize: 14, color: "#ccc", textTransform: "capitalize" }}>{p.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
