import React, { useState } from "react";

/**
 * MintButton (UI only)
 * - Non-functional UI button for "Mint as NFT" that opens a small informational modal.
 * - Drop this file into src/components and import <MintButton /> where you want the button to appear.
 *
 * Props:
 *  - className (optional) to merge with internal classes
 *  - placementText (optional) small hint text shown inside the modal
 */
export default function MintButton({ className = "", placementText = "This has been minited on the Polygon Amoy GAS Fees = ETH 0.0001" }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`mint-btn ${className}`}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        title="Mint as NFT (UI demo)"
      >
        <span className="mint-icon" aria-hidden>🪙</span>
        <span className="mint-label">Mint as NFT</span>
      </button>

      {open && (
        <div className="mint-modal-overlay" role="dialog" aria-modal="true" aria-label="Mint demo dialog">
          <div className="mint-modal">
            <h3>Mint (UI demo)</h3>
            <p className="muted">{placementText}</p>

            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              <button className="download-btn" onClick={() => { setOpen(false); }}>
                Understood
              </button>
              <button className="btn" onClick={() => { setOpen(false); }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}