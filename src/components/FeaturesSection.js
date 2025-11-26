import React from "react";

const features = [
  {
    title: "Capture Proof",
    desc: "Take a quick photo with your camera or upload evidence of your green action.",
    emoji: "📸"
  },
  {
    title: "Save Locally",
    desc: "Save pledge cards in your browser gallery — private and offline by default.",
    emoji: "💾"
  },
  {
    title: "Track Streaks",
    desc: "Build habits with streak tracking and visual progress over time.",
    emoji: "🔥"
  },
  {
    title: "Share & Export",
    desc: "Download pledge cards or share them with friends using an exported image.",
    emoji: "🔗"
  }
];

export default function FeaturesSection() {
  return (
    <section className="features-section fade-in" aria-labelledby="features-title">
      <h2 id="features-title">What you can do</h2>
      <p className="muted">A compact toolkit for forming greener daily habits.</p>

      <div className="features-grid">
        {features.map((f) => (
          <div key={f.title} className="feature-card">
            <div className="feature-emoji" aria-hidden>{f.emoji}</div>
            <div className="feature-body">
              <strong className="feature-title">{f.title}</strong>
              <div className="feature-desc muted">{f.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}