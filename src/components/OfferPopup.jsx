import { useState, useEffect } from "react";
import LeadForm from "./LeadForm";

// Offer image
const OFFER_IMAGE_URL =
  "https://medicalglobalacademy.com/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-29-at-12.56.26-PM.jpeg";

// Offer 31 December 2026 ki raat 12 baje (IST) khatam hoga
const OFFER_END_DATE = new Date(
  "2027-01-01T00:00:00+05:30"
).getTime();

// Calculate remaining time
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
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeLeft(OFFER_END_DATE)
  );

  const [ended, setEnded] = useState(
    () => Date.now() >= OFFER_END_DATE
  );

  const [showForm, setShowForm] = useState(false);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      if (Date.now() >= OFFER_END_DATE) {
        setEnded(true);
        clearInterval(timer);
        return;
      }

      setTimeLeft(getTimeLeft(OFFER_END_DATE));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Hide popup after offer expiry
  if (ended) return null;

  return (
    <div style={{ textAlign: "center", paddingTop: "10px" }}>
      <style>
        {`
          .timer-container {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 8px;
            margin-bottom: 20px;
            flex-wrap: wrap;
          }

          .timer-box {
            background: #1e293b;
            color: #fff;
            padding: 6px 10px;
            min-width: 44px;
            border-radius: 6px;
            font-weight: bold;
            font-size: 18px;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .timer-label {
            font-size: 10px;
            font-weight: normal;
            color: #94a3b8;
            margin-top: 2px;
          }

          .claim-btn {
            background: #f97316;
            color: white;
            width: 100%;
            padding: 14px;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;
            transition: 0.2s;
            margin-top: 10px;
          }

          .claim-btn:hover {
            background: #ea580c;
          }
        `}
      </style>

      {!showForm ? (
        <>
          <h3
            style={{
              fontSize: "20px",
              marginBottom: "16px",
              color: "#1e293b",
              fontWeight: "600",
            }}
          >
            Exclusive offer on our programs
          </h3>

          <img
            src={OFFER_IMAGE_URL}
            alt="Exclusive Offer"
            style={{
              width: "100%",
              borderRadius: "8px",
              marginBottom: "20px",
            }}
          />

          {/* Countdown */}
          <div className="timer-container">
            <span
              style={{
                fontSize: "14px",
                color: "#64748b",
                fontWeight: "500",
                marginRight: "4px",
              }}
            >
              ⏱ Ends in
            </span>

            <div className="timer-box">
              {String(timeLeft.days).padStart(2, "0")}
              <span className="timer-label">DAYS</span>
            </div>

            <div className="timer-box">
              {String(timeLeft.hours).padStart(2, "0")}
              <span className="timer-label">HRS</span>
            </div>

            <div className="timer-box">
              {String(timeLeft.mins).padStart(2, "0")}
              <span className="timer-label">MIN</span>
            </div>

            <div className="timer-box">
              {String(timeLeft.secs).padStart(2, "0")}
              <span className="timer-label">SEC</span>
            </div>
          </div>

          <p
            style={{
              color: "#475569",
              fontSize: "15px",
              marginBottom: "10px",
            }}
          >
            Enquire today and our counsellors will help you claim it.
          </p>

          <button
            type="button"
            className="claim-btn"
            onClick={() => setShowForm(true)}
          >
            Claim this offer
          </button>
        </>
      ) : (
        <>
          <LeadForm title="Offer claim karein" />

          <button
            type="button"
            onClick={() => setShowForm(false)}
            style={{
              background: "none",
              border: "none",
              color: "#64748b",
              marginTop: "10px",
              cursor: "pointer",
              width: "100%",
              fontSize: "14px",
            }}
          >
            ← Wapas jayein
          </button>
        </>
      )}
    </div>
  );
}