import React, { useEffect, useRef, useState } from "react";

/**
 * Chatbot (UI-only)
 * - Local-only, rule-based assistant that persists conversation to localStorage (gp_chat_v1)
 * - No external APIs or keys required
 *
 * Usage: App.js already imports and renders <Chatbot /> — drop this file into src/components/.
 */

const STORAGE_KEY = "gp_chat_v1";

const WELCOME = {
  id: "bot-welcome",
  who: "bot",
  text: "Hi — I'm your Green Assistant. I can help with tips, where to find features, and suggested actions. Try 'help' or click a suggestion below!",
  time: Date.now()
};

const QUICK_SUGGESTIONS = [
  "How to save a card",
  "What are streaks?",
  "Suggest actions",
  "Open Gallery",
  "Opportunity page"
];

function botReplyFor(text) {
  const t = (text || "").toLowerCase();
  if (t.includes("help") || t.includes("hi") || t.includes("hello")) {
    return "You can save a pledge card with 'Save card to Gallery', view your Streaks from the header, or export a card using the Download button. Try 'suggest actions' for quick ideas.";
  }
  if (t.includes("streak")) {
    return "Streaks track days you save a pledge card. Open the Streaks page from the header to view your current and best streak.";
  }
  if (t.includes("save") || t.includes("gallery") || t.includes("saved")) {
    return "Save the current card using 'Save card to Gallery'. Then open Gallery from the header (or the Gallery button) to view, download, or delete saved cards.";
  }
  if (t.includes("action") || t.includes("suggest")) {
    return "Try: 'Use a reusable water bottle', 'Avoid single-use plastics today', 'Choose walking or cycling for short trips', or 'Compost food scraps'. Want 5 suggestions?";
  }
  if (t.includes("opportunity") || t.includes("map")) {
    return "The Opportunity page shows priority regions. If the map is offline, the page provides curated highlights and actionable ideas you can use locally.";
  }
  if (t.includes("mint") || t.includes("nft")) {
    return "Minting is optional. Use the Mint button (UI-only in this demo) or connect a local chain and contract to actually mint NFTs.";
  }
  if (t.length < 4) {
    return "Tell me what you'd like help with — try 'help' or click one of the suggestions below.";
  }
  return "Thanks — that's interesting. A good next step is to save a card to your Gallery or try one of the suggested actions. I can also suggest actions for different contexts (home, commute, office).";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [WELCOME];
  });
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (e) {
      // ignore storage errors
    }
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight + 200;
    }
  }, [messages, open]);

  function pushMessage(msg) {
    setMessages(prev => [...prev, msg]);
  }

  function sendUserMessage(text) {
    const trimmed = (text || "").trim();
    if (!trimmed) return;
    const id = "u-" + Date.now();
    const msg = { id, who: "user", text: trimmed, time: Date.now() };
    pushMessage(msg);
    setInput("");
    setTyping(true);
    const delay = 600 + Math.min(1200, trimmed.length * 18);
    setTimeout(() => {
      const replyText = botReplyFor(trimmed);
      const botMsg = { id: "b-" + Date.now(), who: "bot", text: replyText, time: Date.now() };
      pushMessage(botMsg);
      setTyping(false);
    }, delay);
  }

  function handleSuggestion(s) {
    sendUserMessage(s);
  }

  function clearChat() {
    if (!window.confirm("Clear chat history?")) return;
    setMessages([WELCOME]);
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  }

  return (
    <>
      <button
        className="chatbot-button"
        aria-label="Open chat"
        onClick={() => setOpen(true)}
        title="Chat with Green Assistant"
      >
        <span className="chatbot-emoji" aria-hidden>💬</span>
        <span className="chatbot-badge" aria-hidden>{messages.length > 1 ? messages.length - 1 : ""}</span>
      </button>

      {open && (
        <div className="chatbot-overlay" role="dialog" aria-modal="true" aria-label="Chat with assistant">
          <div className="chatbot-panel" role="document">
            <div className="chatbot-header">
              <div>
                <strong>Green Assistant</strong>
                <div className="muted" style={{ fontSize: 12 }}>Local help & tips</div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn" onClick={() => clearChat()}>Clear</button>
                <button className="btn" onClick={() => setOpen(false)}>Close</button>
              </div>
            </div>

            <div ref={listRef} className="chatbot-list" aria-live="polite">
              {messages.map(m => (
                <div key={m.id} className={`chat-msg ${m.who === "bot" ? "bot" : "user"}`}>
                  <div className="chat-msg-body">
                    <div className="chat-text">{m.text}</div>
                    <div className="chat-time muted">{new Date(m.time).toLocaleTimeString()}</div>
                  </div>
                </div>
              ))}

              {typing && (
                <div className="chat-msg bot">
                  <div className="chat-msg-body">
                    <div className="typing">
                      <span className="dot" /><span className="dot" /><span className="dot" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="chatbot-suggestions">
              {QUICK_SUGGESTIONS.map(s => (
                <button key={s} className="btn" onClick={() => handleSuggestion(s)}>{s}</button>
              ))}
            </div>

            <form
              className="chatbot-input-row"
              onSubmit={(e) => {
                e.preventDefault();
                sendUserMessage(input);
              }}
            >
              <input
                type="text"
                placeholder="Ask me (e.g. 'How to save a card')"
                value={input}
                onChange={e => setInput(e.target.value)}
                aria-label="Type your message"
              />
              <button type="submit" className="download-btn" aria-label="Send message">Send</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}