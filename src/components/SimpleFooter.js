import React from "react";
import { Link } from "react-router-dom";

export default function SimpleFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="logo-small" aria-hidden>♻️</div>
          <div>
            <strong>Green Pledge</strong>
            <div className="muted" style={{ fontSize: 13 }}>Privacy-first, local-first</div>
          </div>
        </div>

        <div className="footer-links">
          <Link to="/streaks" className="muted">Streaks</Link>
          <Link to="/opportunity" className="muted">Opportunity</Link>
          <a href="#" className="muted">About</a>
        </div>

        <div className="footer-cta">
          <div className="muted">Stay in the loop</div>
          <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
            <input className="footer-input" placeholder="Your email (demo)" aria-label="email" />
            <button className="btn">Join</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom muted">© {new Date().getFullYear()} Green Pledge — Built with ♻️</div>
    </footer>
  );
}