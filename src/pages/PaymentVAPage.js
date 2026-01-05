import "../assets/style.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Footer from "../components/footer";

export default function PaymentPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [number, setNumber] = useState("");

  if (!state) {
    return <p className="checkout-container">Data pembayaran tidak ditemukan</p>;
  }

  const { event, qty, totalPrice, payment } = state;

    const handleConfirm = () => {
    if (!number) {
        alert("Masukkan nomor " + payment);
        return;
    }

        navigate("/nota", {
            state: {
            event,
            qty,
            totalPrice,
            payment,
            number,
            transactionId: "TRX-" + Date.now(),
            },
        });
        };


  return (
    <>
    <div className="main-content">
      <div className="checkout-container">
        <div className="checkout-card">
          <h1 className="checkout-title">Pembayaran {payment}</h1>

          <p><strong>Event:</strong> {event.title}</p>
          <p><strong>Jumlah Tiket:</strong> {qty}</p>
          <p><strong>Total:</strong> Rp {totalPrice.toLocaleString("id-ID")}</p>

          <input
            className="login-input"
            placeholder={`Masukkan nomor ${payment}`}
            value={number}
            onChange={(e) => setNumber(e.target.value)}
          />

          <button className="checkout-btn" onClick={handleConfirm}>
            Konfirmasi Pembayaran
          </button>
        </div>
      </div>
      </div>

      <Footer />
    </>
  );
}
