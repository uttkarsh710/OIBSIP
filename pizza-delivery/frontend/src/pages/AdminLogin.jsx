import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const AdminLogin = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { loginAdmin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/admin/login", form);
      loginAdmin(res.data.token, res.data.admin);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <div className="hero-eyebrow">Restricted access</div>
        <h2>Admin login</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Admin email</label>
            <input
              type="email"
              placeholder="admin@pizzadelivery.com"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn-block">Login</button>
        </form>
        {error && <p className="msg-error" style={{ marginTop: "1rem" }}>{error}</p>}
      </div>
    </div>
  );
};

export default AdminLogin;
