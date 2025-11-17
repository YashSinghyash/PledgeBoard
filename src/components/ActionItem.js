import React, { useState } from "react";
import WebcamCapture from "./WebcamCapture";

export default function ActionItem({ action, onUpdate }) {
  const [showCam, setShowCam] = useState(false);

  function handleFileUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onUpdate({ photo: reader.result });
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="action-item">
      <div className="left">
        <input
          type="checkbox"
          checked={action.checked}
          onChange={e => onUpdate({ checked: e.target.checked })}
        />
        <span className="text">{action.text}</span>
      </div>

      <div className="right">
        {action.photo ? (
          <img className="small-thumb" src={action.photo} alt="proof" />
        ) : (
          <div className="no-thumb">—</div>
        )}
        <button onClick={() => setShowCam(true)} className="btn">Capture</button>
        <label className="btn file-btn">
          Upload
          <input type="file" accept="image/*" onChange={handleFileUpload} style={{ display: "none" }} />
        </label>
      </div>

      {showCam && (
        <WebcamCapture
          onClose={() => setShowCam(false)}
          onCapture={dataUrl => {
            onUpdate({ photo: dataUrl });
            setShowCam(false);
            onUpdate({ checked: true }); // mark checked when user captures
          }}
        />
      )}
    </div>
  );
}