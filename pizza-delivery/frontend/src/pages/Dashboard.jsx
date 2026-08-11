import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const STATUS_CLASS = {
  "Order Received": "status-received",
  "In Kitchen": "status-kitchen",
  "Sent to Delivery": "status-delivery",
  "Delivered": "status-delivered",
};
const PAY_CLASS = { paid: "pay-paid", pending: "pay-pending", failed: "pay-failed" };

const Dashboard = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const res = await api.get("/orders/mine");
      setOrders(res.data);
    };
    fetchOrders();
    const interval = setInterval(fetchOrders, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page page--wide">
      <div className="section-heading">
        <h2 style={{ margin: 0 }}>Your dashboard</h2>
        <Link to="/build-pizza"><button>Build a New Pizza</button></Link>
      </div>

      {orders.length === 0 && (
        <div className="empty-state">
          <p style={{ margin: 0 }}>No orders yet — your first pizza is one click away.</p>
        </div>
      )}

      {orders.map((o) => (
        <div className="order-card" key={o._id}>
          <div className="order-card-detail">
            <div className="order-card-title">
              {o.pizza.base} · {o.pizza.sauce} · {o.pizza.cheese}
            </div>
            <p>
              {o.pizza.vegetables.length ? o.pizza.vegetables.join(", ") : "No extra vegetables"}
            </p>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="price" style={{ marginBottom: "0.4rem" }}>₹{o.price}</div>
            <span className={`status-badge ${STATUS_CLASS[o.status] || ""}`}>{o.status}</span>
            <div className={`mono ${PAY_CLASS[o.payment.status]}`} style={{ fontSize: "0.78rem", marginTop: "0.35rem" }}>
              {o.payment.status}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
