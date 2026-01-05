import "../assets/style.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Footer from "../components/footer";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Email dan Password wajib diisi!");
      return;
    }

    //DUMMY(nanti sambung API)
    alert("Registrasi berhasil, silakan login");
    navigate("/login");
  };

  return (
    <>
    <div className="main-content">
      <div className="login-container">
        <form className="login-card" onSubmit={handleSubmit}>
          <h2>Register</h2>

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
            Daftar
          </button>

          <p style={{ marginTop: "12px", fontSize: "14px" }}>
            Sudah punya akun?{" "}
            <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
      </div>

      <Footer />
    </>
  );
}
