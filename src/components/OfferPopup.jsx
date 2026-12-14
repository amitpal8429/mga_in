import { useState, useEffect } from "react";
import LeadForm from "./LeadForm"; // agar file kisi aur folder mein hai to path adjust karein

const OFFER_IMAGE_URL = "https://medicalglobalacademy.com/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-14-at-2.11.39-PM.jpeg";

// Har visitor ke liye offer kitne ghante chalega
const OFFER_HOURS = 24;
const STORAGE_KEY = "offer_end_time";

// Pehli visit par end time save karta hai, baad mein wahi use hota hai
const getVisitorEnd = () => {
  let end = Number(localStorage.getItem(STORAGE_KEY));
  if (!end) {
    end = Date.now() + OFFER_HOURS * 3600000;
    localStorage.setItem(STORAGE_KEY, String(end));
  }
  return end;
};

const getTimeLeft = (end) => {
  const diff = Math.max(0, end - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    mins: Math.floor((diff / 60000) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
};

export default function OfferPopup() {
  const [end] = useState(getVisitorEnd);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(end));
  const [ended, setEnded] = useState(() => Date.now() >= end);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (Date.now() >= end) {
        setEnded(true);
        clearInterval(timer);
        return;
      }
      setTimeLeft(getTimeLeft(end));
    }, 1000);
    return () => clearInterval(timer);
  }, [end]);

  if (ended) return null;

  return (
    <div style={{ textAlign: "center", paddingTop: "10px" }}>
      <style>
        {`
          .timer-container { display: flex; justify-content: center; align-items: center; gap: 8px; margin-bottom: 20px; }
          .timer-box { background: #1e293b; color: #fff; padding: 6px 10px; min-width: 44px; border-radius: 6px; font-weight: bold; font-size: 18px; display: flex; flex-direction: column; align-items: center; }
          .timer-label { font-size: 10px; font-weight: normal; color: #94a3b8; margin-top: 2px; }
          .claim-btn { background: #f97316; color: white; width: 100%; padding: 14px; border: none; border-radius: 8px; font-size: 16px; font-weight: bold; cursor: pointer; transition: 0.2s; margin-top: 10px; }
          .claim-btn:hover { background: #ea580c; }
        `}
      </style>

      {!showForm ? (
        <>
          <h3 style={{ fontSize: "20px", marginBottom: "16px", color: "#1e293b", fontWeight: "600" }}>
            Exclusive offer on our programs
          </h3>

          <img
            src={OFFER_IMAGE_URL}
            alt="Offer"
            style={{ width: "100%", borderRadius: "8px", marginBottom: "20px" }}
          />

          <div className="timer-container">
            <span style={{ fontSize: "14px", color: "#64748b", fontWeight: "500", marginRight: "4px" }}>⏱ Ends in</span>
            <div className="timer-box">{String(timeLeft.days).padStart(2, "0")} <span className="timer-label">DAYS</span></div>
            <div className="timer-box">{String(timeLeft.hours).padStart(2, "0")} <span className="timer-label">HRS</span></div>
            <div className="timer-box">{String(timeLeft.mins).padStart(2, "0")} <span className="timer-label">MIN</span></div>
            <div className="timer-box">{String(timeLeft.secs).padStart(2, "0")} <span className="timer-label">SEC</span></div>
          </div>

          <p style={{ color: "#475569", fontSize: "15px", marginBottom: "10px" }}>
            Enquire today and our counsellors will help you claim it.
          </p>

          <button className="claim-btn" onClick={() => setShowForm(true)}>
            Claim this offer
          </button>
        </>
      ) : (
        <>
          <LeadForm title="Offer claim karein" />

          <button
            type="button"
            onClick={() => setShowForm(false)}
            style={{ background: "none", border: "none", color: "#64748b", marginTop: "10px", cursor: "pointer", width: "100%", fontSize: "14px" }}
          >
            ← Wapas jayein
          </button>
        </>
      )}
    </div>
  );
}