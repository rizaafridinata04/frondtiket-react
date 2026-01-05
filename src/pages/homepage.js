import { useEffect, useState } from "react";
import EventCard from "../components/eventcard";
import { getEvents } from "../services/eventService";
import Footer from "../components/footer";

export default function HomePage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getEvents();
        setEvents(data);
      } catch (err) {
        console.error("Gagal ambil data event", err);
      }
    };

    fetchEvents();
  }, []);

  return (
    <>
      <div className="main-content">
        <div className="home-container">
          <div className="home-header">
            <h1 className="home-title">🎉 Daftar Event</h1>
            <p className="home-subtitle">
              Temukan event menarik dan beli tiket dengan mudah
            </p>
          </div>

          <div className="event-grid">
            {events.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
