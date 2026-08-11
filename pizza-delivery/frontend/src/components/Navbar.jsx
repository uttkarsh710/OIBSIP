import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <nav className="nav">
      <Link to="/" className="nav-brand">Forno</Link>
      {user ? (
        <>
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/build-pizza" className="nav-link">Order Pizza</Link>
          <span className="nav-spacer nav-user">{user.name}</span>
          <button className="btn-outline btn-sm" onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login" className="nav-link nav-spacer">Login</Link>
          <Link to="/register" className="nav-link">Register</Link>
        </>
      )}
    </nav>
  );
};

export default Navbar;
