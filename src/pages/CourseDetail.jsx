import React, { useState } from "react";
import { FaArrowLeft, FaClock, FaUsers, FaCertificate, FaLaptopCode, FaUserTie, FaBriefcase, FaUsersCog, FaInfinity, FaCreditCard, FaUndo } from "react-icons/fa";
import EnrollModal from "../components/EnrollModal";
import EnrollPopup from "../components/EnrollPopup";
import { useNavigate } from "react-router-dom";
import "./CourseDetail.css";

const CourseDetails = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("Full-Stack Python");
  const [selectedDuration, setSelectedDuration] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);


  const handleEnroll = () => {
    setShowModal(true);
  };

const handleProceedToPopup = (duration) => {
  const priceMap = { 45: 2999, 90: 4999, 180: 9999 };
  const selectedPriceValue = priceMap[duration]; // get price for duration

  setSelectedDuration(duration);
  setSelectedPrice(selectedPriceValue);
  setShowModal(false);
  setShowPopup(true);
};

const closePopup = () => setShowPopup(false);



  return (
    <div className="page-container">
      <section className="details-page">
        <button className="back-btn" onClick={() => navigate("/courses")} >
          <FaArrowLeft /> Back to Courses
        </button>

        <div className="details-container">
          {/* Left Column */}
          <div className="details-left">
            <header className="course-header">
              <span className="course-type-badge">Offline</span>
              <h1>{selectedCourse}</h1>
              <p>
                Build powerful web applications from front to back using Python, Flask, HTML, CSS, and JavaScript.
                Master backend logic, databases, and deployment through real-world projects.
              </p>
            </header>

            <div className="details-stats">
              <div className="stat-item">
                <FaClock />
                <div>
                  <strong>Starts From 45days</strong>
                  <span>Duration</span>
                </div>
              </div>
              <div className="stat-item">
                <FaUsers />
                <div>
                  <strong>1.2k</strong>
                  <span>Enrolled</span>
                </div>
              </div>
              <div className="stat-item">
                <FaCertificate />
                <div>
                  <strong>Certificate</strong>
                  <span>Upon Completion</span>
                </div>
              </div>
            </div>

            <section className="details-section">
              <h2>What You'll Learn</h2>
              <ul className="learning-points">
                <li>✅ Build responsive websites from scratch</li>
                <li>✅ Master modern JavaScript and frameworks</li>
                <li>✅ Create interactive user interfaces</li>
                <li>✅ Deploy applications to production</li>
                <li>✅ Work with APIs and databases</li>
                <li>✅ Follow industry best practices</li>
              </ul>
            </section>

            <section className="details-section">
              <h2>Program Highlights</h2>
              <div className="highlights-list">
                <div className="highlight-item">
                  <FaLaptopCode />
                  <div>
                    <h4>Hands-on Projects</h4>
                    <p>Build 5+ real-world projects for your portfolio</p>
                  </div>
                </div>
                <div className="highlight-item">
                  <FaUserTie />
                  <div>
                    <h4>Expert Mentorship</h4>
                    <p>Guidance from industry professionals</p>
                  </div>
                </div>
                <div className="highlight-item">
                  <FaBriefcase />
                  <div>
                    <h4>Career Support</h4>
                    <p>Resume building & interview preparation</p>
                  </div>
                </div>
                <div className="highlight-item">
                  <FaUsersCog />
                  <div>
                    <h4>Live Sessions</h4>
                    <p>Interactive Q&A sessions</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column */}
          <aside className="details-right">
            <div className="enrollment-card">
              <div className="price-section">
                <div className="price-tag">
                  <span className="price-label">Starting at</span>
                  <span className="price-amount">₹2,999/45days</span>
                </div>
              </div>

              <button className="enroll-now-btn" onClick={handleEnroll}>
                🎓 Enroll Now
              </button>

              <div className="share-section">
                <p>Share this course</p>
                <div className="share-buttons">
                  <a href="#"><i className="fab fa-facebook-f"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fab fa-linkedin-in"></i></a>
                  <a href="#"><i className="fab fa-whatsapp"></i></a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {showModal && (
        <EnrollModal
          courseName={selectedCourse}
          onClose={() => setShowModal(false)}
          onContinue={(duration) => handleProceedToPopup(duration)} // ✅ send duration back
        />

      )}

      {showPopup && (
        <EnrollPopup
          courseName={selectedCourse}
          duration={selectedDuration}
          price={selectedPrice}
          onClose={closePopup}
        />


      )}
    </div>
  );
};

export default CourseDetails;
