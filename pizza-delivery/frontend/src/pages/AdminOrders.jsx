import { useEffect, useState } from "react";
import api from "../api/axios";

const STATUS_FLOW = ["Order Received", "In Kitchen", "Sent to Delivery", "Delivered"];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const res = await api.get("/admin/orders", { asAdmin: true });
    setOrders(res.data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/admin/orders/${id}/status`, { status }, { asAdmin: true });
    fetchOrders();
  };

  return (
    <div className="page page--wide">
      <h2>Orders</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Customer</th><th>Pizza</th><th>Payment</th><th>Status</th><th>Update</th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id}>
                <td>
                  {o.user?.name}
                  <br />
                  <span className="mono" style={{ fontSize: "0.8rem", color: "#C9BCA8" }}>{o.user?.email}</span>
                </td>
                <td>{o.pizza.base}, {o.pizza.sauce}, {o.pizza.cheese}</td>
                <td className="mono">{o.payment.status}</td>
                <td>{o.status}</td>
                <td>
                  <select value={o.status} onChange={(e) => updateStatus(o._id, e.target.value)}>
                    {STATUS_FLOW.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
