export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About</h3>
          <p>
            🎉 Ticket Event App membantu kamu menemukan event menarik dan membeli tiket dengan mudah.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/events">Events</a></li>
            <li><a href="/login">Login</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@ticketapp.com</p>
          <p>Phone: +62 812 3456 7890</p>
          <div className="footer-socials">
            <a href="#">🌐</a>
            <a href="#">📘</a>
            <a href="#">🐦</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Ticket Event App. All rights reserved.</p>
      </div>
    </footer>
  );
}
