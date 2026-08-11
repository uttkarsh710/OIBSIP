import { useState } from "react";
import api from "../api/axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await api.post("/auth/forgot-password", { email });
    setMessage(res.data.message);
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Forgot password</h2>
        <p>We'll email you a link to reset it.</p>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Account email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-block">Send Reset Link</button>
        </form>
        {message && <p className="msg-success" style={{ marginTop: "1rem" }}>{message}</p>}
      </div>
    </div>
  );
};

export default ForgotPassword;
