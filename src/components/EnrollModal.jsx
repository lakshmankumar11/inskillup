import React, { useState } from "react";
import "./EnrollModal.css";

const EnrollModal = ({ courseName, onClose, onContinue }) => {
  const [duration, setDuration] = useState(45); // default 45 days

  const prices = {
    45: 2999,
    90: 4999,
    180: 9999,
  };

  const total = prices[duration];

  return (
    <div className="enroll-modal">
      <div className="modal-content">
        <span className="close-modal" onClick={onClose}>
          &times;
        </span>
        <h2>Enroll in {courseName}</h2>
        <p>Get full access to course materials and certification.</p>

        <div className="duration-section">
          <h3>Choose your duration</h3>
          <div className="duration-options">
            {[45, 90, 180].map((d) => (
              <label key={d} className="duration-option">
                <input
                  type="radio"
                  name="duration"
                  value={d}
                  checked={duration === d}
                  onChange={() => setDuration(d)}
                />
                <span>{d} days</span>
              </label>
            ))}
          </div>

          <div className="price-display">
            <strong>₹{total}</strong> — for {duration} days
          </div>
        </div>

        {/* 🔹 Pass selected duration back to parent */}
        <button
          className="enroll-continue-btn"
          onClick={() => onContinue(duration)}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default EnrollModal;
