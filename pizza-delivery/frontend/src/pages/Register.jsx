import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const res = await api.post("/auth/register", form);
      setMessage(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Create your account</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Full name</label>
            <input name="name" placeholder="Jordan Rivera" onChange={handleChange} required />
          </div>
          <div>
            <label>Email</label>
            <input name="email" type="email" placeholder="you@example.com" onChange={handleChange} required />
          </div>
          <div>
            <label>Password</label>
            <input
              name="password"
              type="password"
              placeholder="Minimum 8 characters"
              minLength={8}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn-block">Register</button>
        </form>
        {message && <p className="msg-success" style={{ marginTop: "1rem" }}>{message}</p>}
        {error && <p className="msg-error" style={{ marginTop: "1rem" }}>{error}</p>}
        <p style={{ marginTop: "1.5rem", fontSize: "0.9rem" }}>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
