import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const AdminDashboard = () => {
  const [items, setItems] = useState([]);

  const fetchInventory = async () => {
    const res = await api.get("/admin/inventory", { asAdmin: true });
    setItems(res.data);
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleStockChange = async (id, newStock) => {
    await api.put(`/admin/inventory/${id}`, { stock: Number(newStock) }, { asAdmin: true });
    fetchInventory();
  };

  const grouped = items.reduce((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="page page--wide">
      <div className="section-heading">
        <h2 style={{ margin: 0 }}>Inventory</h2>
        <Link to="/admin/orders"><button className="btn-outline">Manage Orders</button></Link>
      </div>

      {Object.entries(grouped).map(([category, list]) => (
        <div key={category} style={{ marginBottom: "2rem" }}>
          <h3 style={{ textTransform: "capitalize" }}>{category}</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Name</th><th>Stock</th><th>Update</th></tr>
              </thead>
              <tbody>
                {list.map((item) => (
                  <tr key={item._id} className={item.stock < 20 ? "stock-low" : ""}>
                    <td>{item.name}</td>
                    <td className="mono">
                      {item.stock}
                      {item.stock < 20 && <span style={{ color: "#D64545", marginLeft: "0.5rem" }}>low</span>}
                    </td>
                    <td>
                      <input
                        className="stock-input"
                        type="number"
                        defaultValue={item.stock}
                        onBlur={(e) => handleStockChange(item._id, e.target.value)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminDashboard;
