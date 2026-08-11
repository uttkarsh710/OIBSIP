import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/auth/login", form);
      loginUser(res.data.token, res.data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Welcome back</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Email</label>
            <input name="email" type="email" placeholder="you@example.com" onChange={handleChange} required />
          </div>
          <div>
            <label>Password</label>
            <input name="password" type="password" placeholder="Your password" onChange={handleChange} required />
          </div>
          <button type="submit" className="btn-block">Login</button>
        </form>
        {error && <p className="msg-error" style={{ marginTop: "1rem" }}>{error}</p>}
        <p style={{ marginTop: "1.5rem", fontSize: "0.9rem" }}>
          <Link to="/forgot-password">Forgot password?</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
