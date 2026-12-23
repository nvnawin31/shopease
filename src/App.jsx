import { useState } from "react";

const products = [
  { id: 1, name: "Headphones", price: 999, icon: "🎧" },
  { id: 2, name: "Watch", price: 1499, icon: "⌚" },
  { id: 3, name: "Shoes", price: 1999, icon: "👟" },
  { id: 4, name: "Backpack", price: 799, icon: "🎒" },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ fontFamily: "sans-serif", padding: 20, textAlign: "center" }}>
      <h1>ShopEase</h1>
      <h3>Cart: {cart.length} items | ₹{total}</h3>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ccc", borderRadius: 8, padding: 16, width: 160 }}>
            <div style={{ fontSize: 50 }}>{p.icon}</div>
            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
            <button onClick={() => setCart([...cart, p])}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}