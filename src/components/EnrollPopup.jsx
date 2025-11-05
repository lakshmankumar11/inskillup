import React, { useState } from "react";
import "./EnrollPopup.css";

const EnrollPopup = ({ courseName, duration, onClose }) => {
  const [step, setStep] = useState(1);
  const [paymentType, setPaymentType] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => setReceipt(e.target.files[0]);

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone || !paymentType) {
      alert("⚠️ Please fill all fields and choose payment method.");
      return;
    }

    const data = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      course: courseName,
      duration: duration ? `${duration} days` : "N/A",
      paymentType,
      timestamp: new Date().toLocaleString(),
    };

    const scriptURL =
      "https://script.google.com/macros/s/AKfycbwlJ19WVrtOVlIotLWO1KsdDpVV3X0hdjirhvlPqiW2QuvjKq3FULIzYMVaa2LghWfZ/exec";

    try {
      // ✅ Send request without CORS issues
      await fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      alert("✅ Enrollment submitted successfully!");
      onClose();
    } catch (error) {
      console.error("Error!", error.message);
      alert("❌ Submission failed. Try again!");
    }
  };

  return (
    <div className="enroll-popup">
      <span className="close-btn" onClick={onClose}>
        &times;
      </span>
      <h2>Enroll in {courseName}</h2>

      {step === 1 && (
        <form className="formal" onSubmit={(e) => e.preventDefault()}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            placeholder="10-digit number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label>Course</label>
          <input type="text" value={courseName} readOnly />

          <label>Duration</label>
          <input type="text" value={`${duration} days`} readOnly />

          <button type="button" onClick={() => setStep(2)}>
            Continue
          </button>
        </form>
      )}

      {step === 2 && (
        <>
          <h3>Choose Payment Method</h3>
          <label>
            <input
              type="radio"
              value="Online"
              checked={paymentType === "Online"}
              onChange={(e) => setPaymentType(e.target.value)}
            />{" "}
            Online
          </label>
          <label>
            <input
              type="radio"
              value="Cash"
              checked={paymentType === "Cash"}
              onChange={(e) => setPaymentType(e.target.value)}
            />{" "}
            Cash
          </label>

          {paymentType === "Online" && (
            <div style={{ marginTop: "10px" }}>
              <p>Scan to pay:</p>
              <img
                src="https://i.postimg.cc/L8KrYpH1/qr-demo.png"
                alt="QR"
                width="150"
              />
              <p>Upload payment receipt:</p>
              <input type="file" accept="image/*" onChange={handleFileChange} />
            </div>
          )}

          <button type="button" onClick={handleSubmit}>
            Submit
          </button>
        </>
      )}
    </div>
  );
};

export default EnrollPopup;
