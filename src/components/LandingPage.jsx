import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="container">
      <div className="card landing-card">
        <h2 className="landing-title">
          🎫 Customer Support Ticket System
        </h2>

        <div className="action-buttons">
          <Link to="/ticket">
            <button className="btn primary">Raise Ticket</button>
          </Link>

          <Link to="/tickets">
            <button className="btn success">View Tickets</button>
          </Link>
        </div>
      </div>
    </div>
  );
}
