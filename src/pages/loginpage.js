import "../assets/style.css";
import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/authcontext";
import Footer from "../components/footer";

export default function LoginPage() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Email dan Password wajib diisi!");
      return;
    }

    // DUMMY LOGIN (nanti ganti API)
    login("dummy-token");
    navigate("/");
  };

  return (
    <>
    <div className="main-content">
      <div className="login-container">
        <form className="login-card" onSubmit={handleSubmit}>
          <h2>Login</h2>

          <input
            type="email"
            className="login-input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="login-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="login-btn" type="submit">
            Login
          </button>

          <p style={{ marginTop: "12px", fontSize: "14px" }}>
            Belum punya akun?{" "}
            <Link to="/register">Daftar</Link>
          </p>
        </form>
      </div>
      </div>

      <Footer />
    </>
  );
}
