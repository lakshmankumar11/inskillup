import { useState, useEffect } from "react";
import "./HomeRegistrationPopup.css";

function HomeRegistrationPopup() {
  const [show, setShow] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    interest: "",
  });

  // ✅ Predefined list of courses
  const courses = [
    "Web Development",
    "Python Programming",
    "Data Science",
    "Artificial Intelligence",
    "UI/UX Design",
    "Digital Marketing",
    "Cyber Security",
    "Cloud Computing",
  ];

  // ⏳ Auto-show popup after short delay
  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const submission = {
      ...formData,
      submittedAt: new Date().toLocaleString(),
    };

    console.log("User Registered:", submission);
    localStorage.setItem("registrationInfo", JSON.stringify(submission));

    setSubmitted(true);
    setTimeout(() => setShow(false), 2000);
  };

  // ✅ Close popup when clicking outside
  const handleBackdropClick = (e) => {
    if (e.target.classList.contains("popup-overlay")) {
      setShow(false);
    }
  };

  if (!show) return null;

  return (
    <div className="popup-overlay fade-in" onClick={handleBackdropClick}>
      <div className="popup-container">
        <button className="popup-close" onClick={() => setShow(false)}>
          ×
        </button>

        {!submitted ? (
          <>
            <h2>Register Your Interest</h2>
            <p>Fill in your details and our team will reach out to guide you.</p>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                value={formData.name}
                onChange={handleChange}
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={handleChange}
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                value={formData.phone}
                onChange={handleChange}
              />

              <input
                type="text"
                name="city"
                placeholder="City / Location"
                required
                value={formData.city}
                onChange={handleChange}
              />

              {/* 🔽 Dropdown for Course Selection */}
              <select
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                required
              >
                <option value="">Select Interested Course</option>
                {courses.map((course, index) => (
                  <option key={index} value={course}>
                    {course}
                  </option>
                ))}
              </select>

              <button type="submit" className="popup-submit">
                Submit
              </button>
            </form>
          </>
        ) : (
          <div className="popup-success">
            <h3>✅ Registration Successful!</h3>
            <p>Our team will contact you shortly. Thank you for joining Inskill-Up!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomeRegistrationPopup;
