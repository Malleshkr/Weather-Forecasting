import React, { useState } from "react";
import { API } from "./api";

export default function App() {
  const [email, setEmail] = useState("");

  const register = async () => {
    await API.post("/users/register", { email });
    alert("User Registered ✅");
  };

  const addProduct = async () => {
    await API.post("/products/add", { name: "Pizza" });
    alert("Product Added 🍕");
  };

  const order = async () => {
    await API.post("/orders", { item: "Pizza" });
    alert("Order Placed 🛒");
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>🍔 Food Ordering App</h1>

      <div style={{ marginBottom: "20px" }}>
        <h3>User Registration</h3>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button onClick={register}>Register</button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h3>Products</h3>
        <button onClick={addProduct}>Add Pizza</button>
      </div>

      <div>
        <h3>Orders</h3>
        <button onClick={order}>Order Pizza</button>
      </div>
    </div>
  );
}