
import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "./config";
import "./Order.css";
import OrderTimeline from "./OrderTimeline";

const normalizeOrder = (item, index) => {
  const status = (item.status ?? item.orderStatus ?? "").trim();

  return {
    ...item,
    orderId: item._id ?? item.orderId ?? index + 1,
    name: item.name ?? item["order product"] ?? "N/A",
    price: item.price ?? item.orderPrice ?? "N/A",
    qty: item.qty ?? "N/A",
    status: status || "Pending",
    orderStatus: status
  };
};

const Order = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    axios
      .get(`${API_BASE_URL}/addProduct`)
      .then((res) => {
        if (!isMounted) return;
        const orders = Array.isArray(res.data) ? res.data : [];
        setData(orders.map(normalizeOrder));
        setError("");
      })
      .catch((err) => {
        if (!isMounted) return;
        console.log("Error fetching data:", err);
        setError("Unable to load orders. Please ensure the backend server is running.");
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const query = search.trim().toLowerCase();
  const filteredValue = data.filter(
    (item) =>
      String(item.orderId ?? "").toLowerCase().includes(query) ||
      String(item.name ?? "").toLowerCase().includes(query)
  );

  return (
    <>
      <h1 className="main-heading">OM-MO SHOPPING</h1>

      <div className="search-section">
        <input
          type="text"
          placeholder="Enter Your Order ID or Product"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <h3>Track Your Order</h3>
      </div>

      <div className="orders-list">
        {loading ? (
          <h3 className="no-order">Loading Orders...</h3>
        ) : error ? (
          <h3 className="no-order">{error}</h3>
        ) : filteredValue.length > 0 ? (
          filteredValue.map((i) => (
            <div className="order-container" key={i.orderId}>
              <div className="order-details">
                <h2>Order Details</h2>

                <p>
                  <strong>Product:</strong> {i.name}
                </p>
                <p>
                  <strong>Order ID:</strong> {i.orderId}
                </p>
                <p>
                  <strong>Price:</strong> ₹{i.price}
                </p>
                <p>
                  <strong>Quantity:</strong> {i.qty}
                </p>
                <p>
                  <strong>Status:</strong> {i.status}
                </p>
              </div>

              <div className="tracking-details">
                <h2>Order Tracking</h2>
                <OrderTimeline order={i} />
              </div>
            </div>
          ))
        ) : (
          <h3 className="no-order">No Order Found</h3>
        )}
      </div>
    </>
  );
};

export default Order;
