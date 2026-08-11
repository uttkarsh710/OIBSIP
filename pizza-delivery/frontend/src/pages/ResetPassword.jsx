import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

const ResetPassword = () => {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post(`/auth/reset-password/${token}`, { password });
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Reset failed");
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Set a new password</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>New password</label>
            <input
              type="password"
              placeholder="Minimum 8 characters"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-block">Reset Password</button>
        </form>
        {error && <p className="msg-error" style={{ marginTop: "1rem" }}>{error}</p>}
      </div>
    </div>
  );
};

export default ResetPassword;
