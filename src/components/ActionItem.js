import React, { useState } from "react";
import WebcamCapture from "./WebcamCapture";

export default function ActionItem({ action, onUpdate, onRemove, onMoveUp, onMoveDown, index, total }) {
  const [showCam, setShowCam] = useState(false);

  function handleFileUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onUpdate({ photo: reader.result, checked: true });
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

        <button className="btn" title="Move up" onClick={onMoveUp} disabled={index === 0}>↑</button>
        <button className="btn" title="Move down" onClick={onMoveDown} disabled={index === total - 1}>↓</button>
        <button className="btn" title="Remove action" onClick={onRemove}>🗑</button>
      </div>

      {showCam && (
        <WebcamCapture
          onClose={() => setShowCam(false)}
          onCapture={dataUrl => {
            onUpdate({ photo: dataUrl, checked: true });
            setShowCam(false);
          }}
        />
      )}
    </div>
  );
}