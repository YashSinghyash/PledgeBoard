import React from "react";

const items = [
  { name: "Anita K.", text: "Using the board made it easy to keep track. I love the gallery!", avatar: "A" },
  { name: "Ravi P.", text: "Simple and private — great for classroom challenges.", avatar: "R" },
  { name: "Neha S.", text: "Saved a card and printed it for our office notice board.", avatar: "N" }
];

export default function Testimonials() {
  return (
    <section className="testimonials-section fade-in" aria-labelledby="testi-title">
      <h3 id="testi-title">Voices from users</h3>
      <div className="testimonials-grid">
        {items.map(i => (
          <div className="testi-card" key={i.name}>
            <div className="testi-avatar">{i.avatar}</div>
            <div className="testi-body">
              <div className="testi-text">“{i.text}”</div>
              <div className="testi-name muted">{i.name}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}