import React, { useEffect, useState } from "react";

export default function SaveGallery({ onClose }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem("gp_gallery_v1");
    setItems(raw ? JSON.parse(raw) : []);
  }, []);

  function removeItem(id) {
    if (!window.confirm("Delete this saved card?")) return;
    const remaining = items.filter(i => i.id !== id);
    setItems(remaining);
    localStorage.setItem("gp_gallery_v1", JSON.stringify(remaining));
  }

  function clearGallery() {
    if (!window.confirm("Clear entire gallery?")) return;
    setItems([]);
    localStorage.removeItem("gp_gallery_v1");
  }

  function downloadImage(item) {
    const link = document.createElement("a");
    link.href = item.image;
    link.download = `pledge-${item.createdAt}.jpg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  return (
    <div className="modal-overlay">
      <div className="gallery-modal">
        <div className="gallery-header">
          <h3>Saved Gallery</h3>
          <div>
            <button className="btn" onClick={clearGallery} disabled={!items.length}>Clear Gallery</button>
            <button className="btn" onClick={onClose}>Close</button>
          </div>
        </div>

        <div className="gallery-body">
          {items.length === 0 && <div className="muted">No saved cards yet. Save a card from the main view.</div>}
          <div className="gallery-grid">
            {items.map(item => (
              <div key={item.id} className="gallery-card">
                <img src={item.image} alt={item.slogan} />
                <div className="gallery-meta">
                  <div className="slogan">{item.slogan}</div>
                  <div className="author">{item.author || "—"}</div>
                  <div className="created">{new Date(item.createdAt).toLocaleString()}</div>
                </div>
                <div className="gallery-actions">
                  <button className="btn" onClick={() => downloadImage(item)}>Download</button>
                  <button className="btn" onClick={() => removeItem(item.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}