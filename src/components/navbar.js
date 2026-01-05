import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/authcontext";

export default function Navbar() {
  const { token, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">
          🎟 WoyTicket
        </Link>
      </div>

      <div className="navbar-right">
        <Link to="/" className="nav-link">
          Home
        </Link>

        {token ? (
          <button className="nav-btn logout" onClick={logout}>
            Logout
          </button>
        ) : (
          <Link to="/login" className="nav-btn login">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
