import "../assets/style.css";
import { useLocation, useNavigate } from "react-router-dom";
import Footer from "../components/footer";

export default function NotaPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return <p className="checkout-container">Data transaksi tidak ditemukan</p>;
  }

  const {
    event,
    qty,
    totalPrice,
    payment,
    number,
    transactionId,
  } = state;

  return (
    <>
    <div className="main-content">
      <div className="checkout-container">
        <div className="checkout-card">
          <h1 className="checkout-title">✅ Transaksi Berhasil</h1>

          <div className="nota-box">
            <p><strong>ID Transaksi:</strong> {transactionId}</p>
            <p><strong>Event:</strong> {event.title}</p>
            <p><strong>Jumlah Tiket:</strong> {qty}</p>
            <p><strong>Metode Pembayaran:</strong> {payment}</p>
            <p><strong>Nomor {payment}:</strong> {number}</p>
            <p className="nota-total">
              Total Bayar: Rp {totalPrice.toLocaleString("id-ID")}
            </p>
          </div>

          <button
            className="checkout-btn"
            onClick={() => navigate("/")}
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
      </div>

      <Footer />
    </>
  );
}
