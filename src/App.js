import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import ActionItem from "./components/ActionItem";
import SaveGallery from "./components/SaveGallery";
import FeaturesSection from "./components/FeaturesSection";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import SimpleFooter from "./components/SimpleFooter";
import MintButton from "./components/MintButton"; // UI-only mint button (optional)
import Chatbot from "./components/Chatbot"; // local-only chatbot UI
import html2canvas from "html2canvas";
import "./styles.css";

const DEFAULT_ACTIONS = [
  "Use a reusable water bottle",
  "Turn off lights when leaving a room",
  "Choose walking or cycling for short trips",
  "Avoid single-use plastics today",
  "Compost food scraps"
];

const STORAGE_KEY = "gp_board_v1";

export default function App() {
  const [slogan, setSlogan] = useState("Small acts. Big planet.");
  const [actions, setActions] = useState([]);
  const [author, setAuthor] = useState("");
  const [editingNewAction, setEditingNewAction] = useState("");
  const [showGallery, setShowGallery] = useState(false);
  const cardRef = useRef(null);

  // load saved board from localStorage
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setSlogan(parsed.slogan || "Small acts. Big planet.");
        setAuthor(parsed.author || "");
        setActions(
          (parsed.actions || DEFAULT_ACTIONS).map((t, i) => ({
            id: i,
            text: typeof t === "string" ? t : t.text,
            checked: (t.checked || false),
            photo: t.photo || null
          }))
        );
        return;
      } catch (e) {
        // fallthrough to defaults
      }
    }
    // default
    setActions(
      DEFAULT_ACTIONS.map((text, i) => ({
        id: i,
        text,
        checked: false,
        photo: null
      }))
    );
  }, []);

  // persist board to localStorage whenever it changes
  useEffect(() => {
    const payload = {
      slogan,
      author,
      actions: actions.map(a => ({ text: a.text, checked: a.checked, photo: a.photo }))
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [slogan, actions, author]);

  function updateAction(id, patch) {
    setActions(prev => prev.map(a => (a.id === id ? { ...a, ...patch } : a)));
  }

  function addAction() {
    const text = editingNewAction.trim();
    if (!text) return;
    setActions(prev => [
      ...prev,
      { id: prev.length ? prev[prev.length - 1].id + 1 : 0, text, checked: false, photo: null }
    ]);
    setEditingNewAction("");
  }

  function removeAction(id) {
    setActions(prev => prev.filter(a => a.id !== id));
  }

  function moveAction(id, direction) {
    setActions(prev => {
      const idx = prev.findIndex(a => a.id === id);
      if (idx === -1) return prev;
      const newIdx = idx + direction;
      if (newIdx < 0 || newIdx >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(newIdx, 0, item);
      return copy;
    });
  }

  const completedCount = actions.filter(a => a.checked).length;
  const progress = actions.length ? Math.round((completedCount / actions.length) * 100) : 0;

  async function downloadCard() {
    if (!cardRef.current) return;
    try {
      const canvas = await html2canvas(cardRef.current, { scale: 2 });
      const dataURL = canvas.toDataURL("image/jpeg", 0.95);
      const link = document.createElement("a");
      link.href = dataURL;
      const now = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
      link.download = `green-pledge-${now}.jpg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error("Download failed", err);
      alert("Failed to create image: " + (err?.message || err));
    }
  }

  async function saveCardToGallery() {
    if (!cardRef.current) return;
    try {
      const canvas = await html2canvas(cardRef.current, { scale: 2 });
      const dataURL = canvas.toDataURL("image/jpeg", 0.9);
      const galleryRaw = localStorage.getItem("gp_gallery_v1");
      const gallery = galleryRaw ? JSON.parse(galleryRaw) : [];
      const now = new Date().toISOString();
      gallery.unshift({
        id: now + "-" + Math.random().toString(36).slice(2, 9),
        image: dataURL,
        slogan,
        author,
        createdAt: now
      });
      if (gallery.length > 50) gallery.splice(50);
      localStorage.setItem("gp_gallery_v1", JSON.stringify(gallery));

      // ALSO record a daily completion entry for streaks/history (date-only)
      const dateOnly = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
      const rawHist = localStorage.getItem("gp_history_v1");
      const hist = rawHist ? JSON.parse(rawHist) : {};
      hist[dateOnly] = (hist[dateOnly] || 0) + 1;
      localStorage.setItem("gp_history_v1", JSON.stringify(hist));

      alert("Saved card to local Gallery and recorded today's completion.");
    } catch (err) {
      console.error("Save to gallery failed", err);
      alert("Failed to save card: " + (err?.message || err));
    }
  }

  function resetBoard() {
    if (!window.confirm("Reset board to defaults? This will clear photos and checks.")) return;
    setSlogan("Small acts. Big planet.");
    setAuthor("");
    setActions(
      DEFAULT_ACTIONS.map((text, i) => ({
        id: i,
        text,
        checked: false,
        photo: null
      }))
    );
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <div className="app-container">
      {/* Improved Header */}
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <div className="logo" aria-hidden>♻️</div>
            <div className="brand-text">
              <Link to="/" className="brand-link"><span className="brand-title">Green Pledge</span></Link>
              <div className="brand-sub">Make, prove & share daily green actions</div>
            </div>
          </div>

          <nav className="main-nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/streaks" className="nav-link">Streaks</Link>
            <Link to="/opportunity" className="nav-link">Opportunity</Link>
            <button className="nav-ghost" onClick={() => setShowGallery(true)}>Gallery</button>
            <a className="nav-link" href="https://example.org" target="_blank" rel="noreferrer">About</a>
          </nav>
        </div>

        {/* Hero / static intro */}
        <div className="hero">
          <div className="hero-content">
            <h1>Create your Green Pledge — small acts with big impact</h1>
            <p className="hero-sub">
              Pick daily eco-actions, capture proof with a selfie or upload, save your pledge cards and track streaks.
              Everything stays on your device unless you choose to share.
            </p>

            <div className="hero-ctas">
              <button className="download-btn pulse" onClick={() => {
                // scroll to main board area
                const el = document.getElementById("pledge-card");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
              }}>
                Open my board
              </button>
              <Link to="/streaks" className="btn">View streaks & map</Link>
            </div>
          </div>

          <div className="hero-features">
            <div className="feat">
              <strong>Capture proof</strong>
              <div className="muted">Use webcam or upload photos</div>
            </div>
            <div className="feat">
              <strong>Save locally</strong>
              <div className="muted">Gallery & history stored in your browser</div>
            </div>
            <div className="feat">
              <strong>Download & mint</strong>
              <div className="muted">Export cards as JPG; optional local-chain minting</div>
            </div>
            <div className="feat">
              <strong>Streaks</strong>
              <div className="muted">Track daily progress and view activity map</div>
            </div>
          </div>
        </div>
      </header>

      {/* Static front-page sections */}
      <FeaturesSection />
      <HowItWorks />
      <Testimonials />

      {/* Main app content */}
      <main className="layout" style={{ marginTop: 18 }}>
        <section className="left">
          <div className="slogan-edit">
            <label>Slogan</label>
            <input
              value={slogan}
              onChange={e => setSlogan(e.target.value)}
              placeholder="Write your slogan..."
            />
          </div>

          <div className="author-edit">
            <label>Signed by</label>
            <input
              value={author}
              onChange={e => setAuthor(e.target.value)}
              placeholder="Your name (optional)"
            />
          </div>

          <div className="actions-controls">
            <label>Actions</label>
            <div className="add-action-row">
              <input
                value={editingNewAction}
                onChange={e => setEditingNewAction(e.target.value)}
                placeholder="Add a new action..."
                onKeyDown={e => { if (e.key === "Enter") addAction(); }}
              />
              <button className="btn" onClick={addAction}>Add</button>
            </div>
          </div>

          <div className="actions-list">
            {actions.map((a, idx) => (
              <ActionItem
                key={a.id}
                action={a}
                index={idx}
                total={actions.length}
                onUpdate={patch => updateAction(a.id, patch)}
                onRemove={() => removeAction(a.id)}
                onMoveUp={() => moveAction(a.id, -1)}
                onMoveDown={() => moveAction(a.id, +1)}
              />
            ))}
          </div>

          <div className="controls" style={{ marginTop: 14 }}>
            <div className="progress-row">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
              <div className="progress-text">{completedCount}/{actions.length} done</div>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
              <button onClick={downloadCard} className="download-btn">Download Pledge Card (JPG)</button>
              <MintButton className="mint-inline" placementText="Start NFT HardHat." />
              <button onClick={saveCardToGallery} className="btn">Save card to Gallery</button>
              <button onClick={() => setShowGallery(true)} className="btn">Open Gallery</button>
              <button onClick={resetBoard} className="muted-btn">Reset</button>
            </div>
            <small className="hint">
              Tip: click Capture to use your webcam or Upload to attach a photo. Saved gallery items are local only.
            </small>
          </div>
        </section>

        <aside className="right">
          <h2>Card Preview</h2>
          <div id="pledge-card" ref={cardRef} className="card-preview">
            <div className="card-header">
              <h3 className="card-slogan">{slogan}</h3>
              <div className="card-meta">Green Pledge • {new Date().toLocaleDateString()}</div>
            </div>

            <div className="card-body">
              {actions.map(a => (
                <div key={a.id} className={`card-action ${a.checked ? "done" : ""}`}>
                  <div className="card-action-left">
                    <div className="checkmark">{a.checked ? "✓" : "○"}</div>
                    <div className="card-text">{a.text}</div>
                  </div>
                  <div className="thumb-area">
                    {a.photo ? (
                      <img src={a.photo} alt="proof" />
                    ) : (
                      <div className="thumb-placeholder">No photo</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="card-footer">
              <div className="sign-line">{author ? `Signed: ${author}` : "Signed: —"}</div>
              <div className="small muted">Saved locally • Preview only</div>
            </div>
          </div>
        </aside>
      </main>

      <SimpleFooter />

      {showGallery && <SaveGallery onClose={() => setShowGallery(false)} />}

      {/* Local chatbot */}
      <Chatbot />
    </div>
  );
}