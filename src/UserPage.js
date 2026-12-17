import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "./config";

function UserPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/addProduct`)
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setError("Failed to load products");
        setLoading(false);
      });
  }, []);

    return (
        <div style={{ backgroundColor: "green", width: "1000vh", height: "1000vh" }}>
            <h1>User Page</h1>
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {!loading && !error && products.length === 0 && (
                <p>No products found.</p>
            )}
            {products.map((item) => (
                <div key={item._id}>
                    <h3>{item.name}</h3>
                    <p>Price: {item.price}</p>
                    <p>Status: {item.status}</p>
                    <p>Quantity: {item.qty}</p>
                </div>
            ))}
        </div>
    );
}

export default UserPage;