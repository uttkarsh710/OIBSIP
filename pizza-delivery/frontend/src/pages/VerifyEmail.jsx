import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios";

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("Verifying...");
  const [ok, setOk] = useState(null);

  useEffect(() => {
    const verify = async () => {
      try {
        const res = await api.get(`/auth/verify-email/${token}`);
        setStatus(res.data.message);
        setOk(true);
      } catch (err) {
        setStatus(err.response?.data?.message || "Verification failed");
        setOk(false);
      }
    };
    verify();
  }, [token]);

  return (
    <div className="page">
      <div className="card">
        <h2>Email verification</h2>
        {ok === null && <p>{status}</p>}
        {ok === true && <p className="msg-success">{status}</p>}
        {ok === false && <p className="msg-error">{status}</p>}
        <Link to="/login"><button style={{ marginTop: "1rem" }}>Go to Login</button></Link>
      </div>
    </div>
  );
};

export default VerifyEmail;
