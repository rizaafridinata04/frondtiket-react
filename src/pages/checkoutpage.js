import "../assets/style.css";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Footer from "../components/footer";

const dummyEvents = [
  { id: 1, title: "Konser Musik", price: 150000 },
  { id: 2, title: "Konser Musik", price: 100000 },
  { id: 3, title: "Konser Musik", price: 150000 },
  { id: 4, title: "Konser Musik", price: 150000 },
  { id: 5, title: "Konser Musik", price: 150000 },
];

export default function CheckoutPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = dummyEvents.find((e) => e.id === Number(id));

  const [qty, setQty] = useState(1);
  const [payment, setPayment] = useState("");

  if (!event) {
    return <p className="checkout-container">Event tidak ditemukan</p>;
  }

  const totalPrice = event.price * qty;

  const handleBuy = () => {
    if (!payment) {
      alert("Pilih metode pembayaran terlebih dahulu!");
      return;
    }

    navigate(`/payment/${event.id}`, {
      state: {
        event,
        qty,
        totalPrice,
        payment,
      },
    });
  };

  return (
    <>
    <div className="main-content">
      <div className="checkout-container">
        <div className="checkout-card">
          <h1 className="checkout-title">Checkout Tiket</h1>

          <div className="checkout-info">
            <p><strong>Event:</strong> {event.title}</p>
            <p><strong>Harga:</strong> Rp {event.price.toLocaleString("id-ID")}</p>
          </div>

          <div className="ticket-quantity">
            <label>Jumlah Tiket</label>
            <div className="qty-control">
              <button className="qty-btn" onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>−</button>
              <span className="qty-number">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(qty + 1)}>+</button>
            </div>
          </div>

          <div className="checkout-payment">
            <label><strong>Metode Pembayaran</strong></label>

            <label>
              <input type="radio" name="pay" value="DANA" onChange={(e) => setPayment(e.target.value)} />
              DANA
            </label>

            <label>
              <input type="radio" name="pay" value="OVO" onChange={(e) => setPayment(e.target.value)} />
              OVO
            </label>

            <label>
              <input type="radio" name="pay" value="GoPay" onChange={(e) => setPayment(e.target.value)} />
              GoPay
            </label>
          </div>

          <div className="total-price">
            Total: Rp {totalPrice.toLocaleString("id-ID")}
          </div>

          <button className="checkout-btn" onClick={handleBuy}>
            Lanjut ke Pembayaran →
          </button>
        </div>
      </div>
      </div>

      <Footer />
    </>
  );
}
