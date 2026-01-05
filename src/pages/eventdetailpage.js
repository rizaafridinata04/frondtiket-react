import "../assets/style.css";
import { useParams, Link } from "react-router-dom";
import Footer from "../components/footer";

import konserImg from "../assets/images/konser.jpg";
import baskaraImg from "../assets/images/baskara.jpg";
import rizkyImg from "../assets/images/rizky.jpg";
import tiaraImg from "../assets/images/tiara.jpg";
import noaImg from "../assets/images/noa.jpg";


const dummyEvents = [
  {
    id: 1,
    title: "Konser Musik Bersama Masdho",
    description: "Konser musik terbesar tahun ini dengan artis ternama.",
    price: 150000,
    stock: 50,
    image: konserImg,
  },
  {
    id: 2,
    title: "Konser Musik Bersama Baskara Langit",
    description: "Konser musik di awal tahun bersama dengan Baskara Langit.",
    price: 100000,
    stock: 10,
    image: baskaraImg,
  },
  {
    id: 3,
    title: "Konser Musik Bersama rizky",
    description: "Konser musik terbesar bersama dengan rizky",
    price: 150000,
    stock: 50,
    image: rizkyImg,
  },
  {
    id: 4,
    title: "Konser Musik Bersama Tiara",
    description: "Konser musik terbesar bersama dengan Tiara",
    price: 150000,
    stock: 50,
    image: tiaraImg,
  },
  {
    id: 5,
    title: "Konser Musik Bersama Tiara",
    description: "Konser musik terbesar bersama dengan Tiara",
    price: 150000,
    stock: 50,
    image: noaImg,
  },
];


export default function EventDetailPage() {
  const { id } = useParams();
  const event = dummyEvents.find((e) => e.id === Number(id));

  if (!event) {
    return <p className="container">Event tidak ditemukan</p>;
  }

  return (
    <>
    <div className="main-content">
      <div className="main-content">
        <div className="detail-container">
          <div className="detail-card">
            <span className="detail-badge">EVENT</span>

            <div className="detail-image-wrapper">
              <img
                src={event.image}
                alt={event.title}
                className="detail-image"
              />
            </div>

            <h1 className="detail-title">{event.title}</h1>

            <p className="detail-desc">{event.description}</p>

            <p className="detail-price">
              Rp {event.price.toLocaleString("id-ID")}
            </p>

            {event.stock > 0 ? (
              <p className="ticket-status available">
                🎟 Tiket Tersedia ({event.stock})
              </p>
            ) : (
              <p className="ticket-status soldout">
                ❌ Tiket Habis
              </p>
            )}

            <Link
              to={`/checkout/${event.id}`}
              className={`detail-btn ${
                event.stock === 0 ? "disabled" : ""
              }`}
              style={{ pointerEvents: event.stock === 0 ? "none" : "auto" }}
            >
              🎟 Beli Tiket
            </Link>
          </div>
        </div>
      </div>
    </div>

      <Footer />
    </>
  );
}
