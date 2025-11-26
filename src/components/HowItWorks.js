import React from "react";

const steps = [
  { title: "Choose Actions", text: "Pick 5 simple daily actions to commit to.", num: "1" },
  { title: "Capture Proof", text: "Use the Capture button or upload a photo as proof.", num: "2" },
  { title: "Save & Track", text: "Save your card to the Gallery and build streaks.", num: "3" }
];

export default function HowItWorks() {
  return (
    <section className="how-section fade-in" aria-labelledby="how-title">
      <h2 id="how-title">How it works</h2>
      <div className="how-grid">
        {steps.map((s) => (
          <div key={s.title} className="how-step">
            <div className="how-badge">{s.num}</div>
            <div className="how-body">
              <strong>{s.title}</strong>
              <div className="muted">{s.text}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}