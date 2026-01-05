import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/authcontext";

export default function EventCard({ event }) {
  const { isLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleClick = () => {
    if (!isLoggedIn) {
      alert("Harap login dulu untuk melihat detail event!");
    } else {
      navigate(`/event/${event.id}`);
    }
  };

  return (
    <div className="event-card">
      <img src={event.image} alt={event.title} className="event-image" />

      <div className="event-badge">EVENT</div>

      <h2 className="event-title">{event.title}</h2>

      <p className="event-date">
        📅 {new Date(event.date).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>

      <button className="event-btn" onClick={handleClick}>
        {isLoggedIn ? "Lihat Detail" : "Login untuk Lihat Detail"}
      </button>
    </div>
  );
}
