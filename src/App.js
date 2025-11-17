import React, { useState, useRef } from "react";
import ActionItem from "./components/ActionItem";
import html2canvas from "html2canvas";

const DEFAULT_ACTIONS = [
  "Use a reusable water bottle",
  "Turn off lights when leaving a room",
  "Choose walking or cycling for short trips",
  "Avoid single-use plastics today",
  "Compost food scraps"
];

export default function App() {
  const [slogan, setSlogan] = useState("Small acts. Big planet.");
  const [actions, setActions] = useState(
    DEFAULT_ACTIONS.map((text, i) => ({
      id: i,
      text,
      checked: false,
      photo: null
    }))
  );

  const cardRef = useRef(null);

  function updateAction(id, patch) {
    setActions(prev =>
      prev.map(a => (a.id === id ? { ...a, ...patch } : a))
    );
  }

  function allProofsProvided() {
    // require checked actions to have photos
    return actions.every(a => (a.checked ? !!a.photo : true));
  }

  async function downloadCard() {
    if (!cardRef.current) return;
    // scale up to improve quality
    const canvas = await html2canvas(cardRef.current, { scale: 2 });
    const dataURL = canvas.toDataURL("image/jpeg", 0.95);
    const link = document.createElement("a");
    link.href = dataURL;
    const now = new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");
    link.download = `green-pledge-${now}.jpg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function resetAll() {
    setActions(
      DEFAULT_ACTIONS.map((text, i) => ({
        id: i,
        text,
        checked: false,
        photo: null
      }))
    );
    setSlogan("Small acts. Big planet.");
  }

  return (
    <div className="app-container">
      <header>
        <h1>Green Pledge Board</h1>
        <p>Choose 5 daily green actions, capture proof, and download a single card.</p>
      </header>

      <main className="layout">
        <section className="left">
          <div className="slogan-edit">
            <label>Slogan</label>
            <input
              value={slogan}
              onChange={e => setSlogan(e.target.value)}
              placeholder="Write your slogan..."
            />
          </div>

          <div className="actions-list">
            {actions.map(a => (
              <ActionItem
                key={a.id}
                action={a}
                onUpdate={patch => updateAction(a.id, patch)}
              />
            ))}
          </div>

          <div className="controls">
            <button
              onClick={() => {
                if (!allProofsProvided()) {
                  if (!window.confirm("Some checked actions have no photo. Continue to download anyway?")) return;
                }
                downloadCard();
              }}
              className="download-btn"
            >
              Download Pledge Card (JPG)
            </button>
            <button onClick={resetAll} className="muted-btn">Reset</button>
          </div>
          <small className="hint">
            Tip: Click "Capture" to use your webcam or upload a photo as proof.
          </small>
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
                    {a.photo ? <img src={a.photo} alt="proof" /> : <div className="thumb-placeholder">No photo</div>}
                  </div>
                </div>
              ))}
            </div>

            <div className="card-footer">
              <span>Signed digitally by: {navigator.userAgent.split(")")[0]}</span>
            </div>
          </div>
        </aside>
      </main>

      <footer>
        <small>Built with ♻️ — capture your green actions and keep a record.</small>
      </footer>
    </div>
  );
}