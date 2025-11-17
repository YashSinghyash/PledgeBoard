import React, { useRef, useCallback } from "react";
import Webcam from "react-webcam";

export default function WebcamCapture({ onClose, onCapture }) {
  const webcamRef = useRef(null);

  const videoConstraints = {
    facingMode: "user"
  };

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (imageSrc) {
      onCapture(imageSrc);
    }
  }, [onCapture]);

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Capture photo</h3>
        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          videoConstraints={videoConstraints}
          className="webcam"
        />
        <div className="modal-controls">
          <button onClick={capture} className="btn primary">Take photo</button>
          <button onClick={onClose} className="btn muted">Cancel</button>
        </div>
        <small className="modal-note">If camera access is blocked you can upload a photo instead.</small>
      </div>
    </div>
  );
}