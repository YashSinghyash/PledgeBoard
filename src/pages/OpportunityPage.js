import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/**
 * OpportunityPage (fallback static content)
 * - Shows helpful, meaningful content when the remote GeoJSON/API is unavailable.
 * - Includes animated opportunity bars, suggested actions by region, resources and CTAs.
 * - Purely client-side and works without any external API.
 */
const SAMPLE_OPPORTUNITIES = [
  { state: "Maharashtra", score: 95, focus: "Urban waste reduction & water saving" },
  { state: "Karnataka", score: 85, focus: "Public transport & last-mile cycling" },
  { state: "Tamil Nadu", score: 78, focus: "Plastic alternatives & composting" },
  { state: "Telangana", score: 80, focus: "Solar rooftops & energy efficiency" },
  { state: "Gujarat", score: 73, focus: "Industrial-efficiency programs" },
  { state: "Kerala", score: 68, focus: "Community recycling & awareness" }
];

const SUGGESTED_ACTIONS = [
  { title: "Reduce Single-Use Plastics", desc: "Bring a reusable bag and bottle; choose unpackaged produce.", emoji: "🛍️" },
  { title: "Choose Active Transport", desc: "Walk, cycle or use public transit for short trips.", emoji: "🚲" },
  { title: "Save Water", desc: "Fix leaks, take shorter showers and reuse water where safe.", emoji: "🚿" },
  { title: "Compost Food Waste", desc: "Start a small kitchen composter or find a local drop-off.", emoji: "🌱" }
];

export default function OpportunityPage() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // start bar animations shortly after mount
    const t = setTimeout(() => setAnimate(true), 120);
    return () => clearTimeout(t);
  }, []);

  // compute max to scale bars
  const maxScore = Math.max(...SAMPLE_OPPORTUNITIES.map(s => s.score), 100);

  return (
    <div className="opp-page container">
      <header className="opp-header">
        <div>
          <h2>Opportunity Highlights — India</h2>
          <p className="muted">
            The interactive map is temporarily unavailable. Here are curated, actionable highlights and
            practical suggestions you can use locally. These are illustrative — plug in your own data when ready.
          </p>
        </div>

        <nav style={{ display: "flex", gap: 8 }}>
          <Link to="/" className="btn">Home</Link>
          <Link to="/streaks" className="btn">Streaks</Link>
        </nav>
      </header>

      <section className="opp-top">
        <div className="opp-left">
          <div className="opp-card">
            <div className="opp-card-head">
              <h3>Top Opportunity States</h3>
              <div className="muted">Sample ranking based on outreach potential</div>
            </div>

            <div className="state-list" aria-hidden={!animate}>
              {SAMPLE_OPPORTUNITIES.map((s) => {
                const pct = Math.round((s.score / maxScore) * 100);
                return (
                  <div key={s.state} className="state-item">
                    <div className="state-meta">
                      <div className="state-name">{s.state}</div>
                      <div className="state-focus muted">{s.focus}</div>
                    </div>

                    <div className="state-bar-wrap">
                      <div className="state-bar" role="progressbar" aria-valuenow={s.score} aria-valuemin="0" aria-valuemax={maxScore}>
                        <div
                          className="state-fill"
                          style={{ width: animate ? `${pct}%` : "3%" }}
                          title={`${s.score} opportunity`}
                        />
                      </div>
                      <div className="state-score">{s.score}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="opp-actions-row">
              <button className="download-btn" onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                Explore ideas
              </button>
              <button className="btn" onClick={() => { navigator.clipboard?.writeText(window.location.href); alert("Page link copied.") }}>
                Share
              </button>
            </div>
          </div>
        </div>

        <aside className="opp-right">
          <div className="opp-card highlight">
            <h4>Why the map is offline</h4>
            <p className="muted">The external map/geo-data provider or CORS endpoint may be temporarily unavailable. We show curated highlights so you can still act.</p>

            <div className="hint-block">
              <strong>Quick tips</strong>
              <ul>
                <li>Use local gallery tags to correlate activity by state.</li>
                <li>Import CSV/JSON state scores to visualize priorities locally.</li>
                <li>Run community drives focusing on the top 3 states above.</li>
              </ul>
            </div>
          </div>

          <div className="opp-card resources">
            <h4>Helpful resources</h4>
            <ul>
              <li><a href="https://www.india.gov.in" target="_blank" rel="noreferrer">Government programs</a></li>
              <li><a href="https://www.sewa.org" target="_blank" rel="noreferrer">Local NGO directories</a></li>
              <li><a href="https://www.niti.gov.in" target="_blank" rel="noreferrer">Data & policy briefs</a></li>
            </ul>
          </div>
        </aside>
      </section>

      <section className="opp-suggestions">
        <h3>Suggested starter actions (easy to run)</h3>
        <div className="suggestions-grid">
          {SUGGESTED_ACTIONS.map(a => (
            <div key={a.title} className="suggestion-card">
              <div className="emoji">{a.emoji}</div>
              <div className="suggest-body">
                <strong>{a.title}</strong>
                <div className="muted">{a.desc}</div>
                <div style={{ marginTop: 10 }}>
                  <button className="btn" onClick={() => alert(`${a.title} — ready to try!`)}>Try this</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="opp-cta">
        <div className="opp-cta-card">
          <h3>Bring your own data</h3>
          <p className="muted">If you have a CSV/JSON with state scores, you can import it to replace these samples and generate a richer view.</p>
          <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
            <label className="btn" style={{ cursor: "pointer" }}>
              Import data
              <input type="file" accept=".json,.csv" style={{ display: "none" }} onChange={() => alert("Import is a future enhancement (local-only).")} />
            </label>

            <button className="btn" onClick={() => alert("We will add import + visualization in the next update.")}>Learn how</button>
          </div>
        </div>
      </section>
    </div>
  );
}