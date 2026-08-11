import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";

const OrderSummary = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    navigate("/build-pizza");
    return null;
  }

  const { base, sauce, cheese, vegetables, price } = state;

  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handlePayment = async () => {
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      alert("Razorpay SDK failed to load. Check your internet connection.");
      return;
    }

    const { data } = await api.post("/orders/checkout", { base, sauce, cheese, vegetables, price });

    const options = {
      key: data.keyId,
      amount: data.amount,
      currency: data.currency,
      name: "Forno",
      description: "Custom Pizza Order",
      order_id: data.razorpayOrderId,
      handler: async (response) => {
        await api.post("/orders/verify-payment", {
          orderId: data.orderId,
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature: response.razorpay_signature,
        });
        navigate("/dashboard");
      },
      theme: { color: "#E8562E" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const rows = [
    ["Base", base],
    ["Sauce", sauce],
    ["Cheese", cheese],
    ["Vegetables", vegetables.length ? vegetables.join(", ") : "None"],
  ];

  return (
    <div className="page">
      <div className="card">
        <h2>Order summary</h2>
        <div style={{ marginBottom: "1.5rem" }}>
          {rows.map(([label, value]) => (
            <div
              key={label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "0.6rem 0",
                borderBottom: "1px solid rgba(245,235,221,0.1)",
              }}
            >
              <span style={{ color: "#C9BCA8" }}>{label}</span>
              <span style={{ color: "#FFFDF8" }}>{value}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "1.5rem" }}>
          <span style={{ color: "#C9BCA8" }}>Total</span>
          <span className="price" style={{ fontSize: "1.6rem" }}>₹{price}</span>
        </div>
        <button className="btn-block" onClick={handlePayment}>Pay with Razorpay (Test Mode)</button>
      </div>
    </div>
  );
};

export default OrderSummary;
