import { Link } from "react-router-dom";

const Home = () => (
  <div className="hero">
    <div className="hero-eyebrow">Custom-built, wood-fired</div>
    <h1>Your pizza,<br />built your way.</h1>
    <p className="hero-sub">
      Pick your base, sauce, cheese, and toppings. We'll fire it up and
      keep you posted from oven to doorstep.
    </p>
    <Link to="/register"><button>Start Building</button></Link>
    <p className="hero-admin-link">
      <Link to="/admin/login">Admin Login</Link>
    </p>
  </div>
);

export default Home;
