import { color } from "framer-motion";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">
        {/* ---------- ABOUT ---------- */}
        <div className="footer-section">
          <h2 className="footer-title">Inskill-Up</h2>
          <p className="footer-text">
            Empowering learners through hands-on, offline programs that help you
            gain real-world skills and confidence. Join us to start your
            upskilling journey today.
          </p>
        </div>

        {/* ---------- QUICK LINKS ---------- */}
        <div className="footer-section">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/courses">Courses</a></li>
            <li><a href="/JobPortal">Careers</a></li>
            <li><a href="/digital-marketing">Digital Marketing</a></li>
          </ul>
        </div>

                <div className="footer-section">
          <h3 className="footer-heading">Trending Courses</h3>
          <ul className="footer-links">
            <li><a>Full Stack Python</a></li>
            <li><a>Full Stack Java</a></li>
            <li><a>AWS & Devops</a></li>
            <li><a>Data Science</a></li>
            <li><a>Digital Marketing</a></li>
            <li><a>UI/UX Design</a></li>
          </ul>
        </div>

        {/* ---------- CONTACT ---------- */}
        <div className="footer-section">
          <h3 className="footer-heading">Contact Us</h3>
          <p className="footer-text">📍 1st Floor, Bank of Maharastra, Midhulapur colony, Vishakapatnam</p>
          <p className="footer-text">📞 +91 77994 99445</p>
          <p className="footer-text">📧 inskillupofficial@gmail.com</p>
          
        </div>
      </div>

      {/* ---------- COPYRIGHT ---------- */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Inskill-Up. All rights reserved.</p><p id="footer">Hemanth/Manoj</p>
      </div>
    </footer>
  );
}

export default Footer;
