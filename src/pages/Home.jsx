import React, { useState, useEffect } from "react";
import "./Home.css";
import { motion } from "framer-motion";
import { FaRobot, FaBookOpen, FaLaptopCode, FaChartLine } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import HomeRegistrationPopup from "../components/HomeRegistrationPopup";
import certificate1 from "../assets/certificate1.jpg";
import c2 from "../assets/c2.jpg";
import c1 from "../assets/c1.jpg";

export default function Home() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-show popup after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Hero Carousel slides
  const slides = [c1, c2];

  const changeSlide = (n) => {
    setCurrentSlide((prev) => (prev + n + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      changeSlide(1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleStartJourney = () => {
    navigate("/courses");
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    try {
      const res = await fetch(
        "https://script.google.com/macros/s/AKfycbzuP51uCrP9K0Nv4mP2thSC0BIx4QUf_20wfjpTGeYDpbFeUb3_WH1cY9AC16OIHWJvNA/exec",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const text = await res.text();
      if (text.includes("Success")) {
        setStatus("✅ Thank you for subscribing!");
        setEmail("");
      } else {
        setStatus("⚠️ Something went wrong: " + text);
      }
    } catch (err) {
      console.error(err);
      setStatus("⚠️ Network error. Please try again later.");
    }
  };

  const certificates = [
    {
      id: 1,
      img: "/images/cert1.jpg",
      title: "ISO 9001:2015 Certification",
      description: "Quality management system certification ensuring consistency and improvement.",
    },
    {
      id: 2,
      img: "/images/cert2.jpg",
      title: "MSME Registration",
      description: "Registered under the Ministry of Micro, Small & Medium Enterprises.",
    },
    {
      id: 3,
      img: "/images/cert3.jpg",
      title: "Startup India Recognition",
      description: "Recognized as an innovative startup by the Government of India.",
    },
  ];

  const highlights = [
    {
      icon: "fas fa-laptop-code",
      title: "Online Internships",
      description:
        "Learn from anywhere with our comprehensive online internship programs designed for flexibility and excellence.",
    },
    {
      icon: "fas fa-chalkboard-teacher",
      title: "Offline Training",
      description:
        "Hands-on experience with expert trainers in state-of-the-art facilities for immersive learning.",
    },
    {
      icon: "fas fa-user-tie",
      title: "Corporate Training",
      description:
        "At Inskill-Up, we extend our proven internship-based learning approach to the corporate world — offering customized, hands-on training programs designed to upskill your workforce with the latest industry-ready skills.",
    },

    
  ];

  const testimonials = [
    {
      quote:
        "Inskill-Up transformed my career! The mentorship and real-world projects gave me the confidence to land my dream job.",
      author: "Priya Sharma",
      avatar: "P",
    },
     {
      quote:
        "The UI/UX internship was incredibly comprehensive. I gained practical skills that immediately made me more marketable.",
      author: "manoj",
      avatar: "M",
    },
    {
      quote:
        "The AI & ML internship was incredibly comprehensive. I gained practical skills that immediately made me more marketable.",
      author: "Rahul Kumar",
      avatar: "R",
    },
    {
      quote:
        "Amazing platform with real industry exposure. The offline training sessions were incredibly valuable for networking.",
      author: "Ananya Patel",
      avatar: "A",
    },
  ];

  const pulseItems = [
    {
      title: "Upcoming Workshop: Build AI Chatbots",
      date: "Nov 10",
      icon: <FaRobot />,
      desc: "Learn to build chatbots using AI and automation tools.",
    },
    {
      title: "Blog: 5 Habits of Fast Learners",
      date: "Oct 25",
      icon: <FaBookOpen />,
      desc: "Practical habits that make your learning 2x faster.",
    },
    {
      title: "Community Meetup: Coding Night",
      date: "Oct 30",
      icon: <FaLaptopCode />,
      desc: "Collaborate, code, and connect with developers.",
    },
    {
      title: "New Course: Intro to Machine Learning",
      date: "Nov 20",
      icon: <FaChartLine />,
      desc: "Step into ML with simple projects and mentor support.",
    },
  ];





  return (
    <div className="home-container">
      {/* 🌟 Hero Section with Carousel */}
      <section className="hero">
        <div className="hero-carousel">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`carousel-slide ${
                index === currentSlide ? "active" : ""
              }`}
              style={{ backgroundImage: `url(${slide})` }}
              aria-label={`Slide ${index + 1}`}
            ></div>
          ))}
        </div>

        {/* Controls */}
        <button
          className="carousel-control prev"
          onClick={() => changeSlide(-1)}
        >
          <i className="fas fa-chevron-left"></i>
        </button>
        <button
          className="carousel-control next"
          onClick={() => changeSlide(1)}
        >
          <i className="fas fa-chevron-right"></i>
        </button>

        {/* Indicators */}
        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <span
              key={index}
              className={`indicator ${index === currentSlide ? "active" : ""}`}
              onClick={() => goToSlide(index)}
            ></span>
          ))}
        </div>

        {/* Hero Content */}
        <div className="hero-content">
          <h1>Learn, Skill-Up, and Grow with Inskill-Up</h1>
          <p>Empowering Internships for the Future</p>
          <button className="cta-btn" onClick={handleStartJourney}>
            Join Internship
          </button>
        </div>
      </section>

      {/* 💡 Highlights Section */}
      <section className="highlights">
        <h2 className="why-choose-title">Why Choose Inskill-Up?</h2>
        <div className="highlights-grid">
          {highlights.map((item, index) => (
            <div className="highlight-card" key={index}>
              <div className="highlight-icon">
                <i className={item.icon}></i>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 💬 Testimonials */}
      <section className="testimonials">
        <h2 className="testimonials-title">What Our Students Say</h2>
        <div className="testimonial-grid">
          {testimonials.map((t, index) => (
            <div className="testimonial-card" key={index}>
              <p className="testimonaltext">"{t.quote}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.avatar}</div>
                <div>
                  <strong>{t.author}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 🏅 Certifications */}
      <section className="certifications">
        <h2 className="certifications-title">My Certifications</h2>
        <div className="certificate-container">
          <div className="certificate-card">
            <img
              src={certificate1}
              alt="Certificate of Excellence"
              className="certificate-img"
            />
            <div className="certificate-info">
              <h3>Certificate of Excellence</h3>
              <p>
                Issued by LocalMarket Academy — Recognizing outstanding project
                work in Web Development.
              </p>
              <a
                href={certificate1}
                target="_blank"
                rel="noopener noreferrer"
                className="view-btn"
              >
                View Certificate
              </a>
            </div>
          </div>
        </div>
      </section>

    <section className="pulse-section">
      <h2>Inskill Pulse</h2>
      <div className="pulse-grid">
        {pulseItems.map((item, i) => (
          <div key={i} className="pulse-card glass">
            <div className="pulse-icon">{item.icon}</div>
            <h4>{item.title}</h4>
            <span className="pulse-date">{item.date}</span>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
      {/* <section className="certificates-section">
      <h2 className="cert-title">🏆 Our Company Certificates</h2>
      <p className="cert-subtitle">
        We take pride in our achievements and official recognitions that validate our excellence.
      </p>

      <div className="cert-grid">
        {certificates.map((cert) => (
          <div key={cert.id} className="cert-card">
            <img src={cert.img} alt={cert.title} className="cert-img" />
            <h3 className="cert-name">{cert.title}</h3>
            <p className="cert-desc">{cert.description}</p>
          </div>
        ))}
      </div>
    </section> */}

      {/* 🆕 Registration Popup */}
      {showPopup && <HomeRegistrationPopup onClose={() => setShowPopup(false)} />}
    </div>
  );
}
