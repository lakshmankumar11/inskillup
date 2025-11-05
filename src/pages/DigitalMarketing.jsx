import React from "react";
import "./DigitalMarketing.css";
import { motion } from "framer-motion";
import { FaChartLine, FaBullhorn, FaShareAlt, FaLightbulb, FaCheckCircle } from "react-icons/fa";
import markating from "../assets/markating.jpg";

export default function DigitalMarketing() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="digital-hero">
        <div className="digital-content">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="digital-title"
          >
            Boost Your <span>Brand Visibility</span> with Our
            <br /> Expert <span>Digital Marketing</span> Solutions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="digital-subtitle"
          >
            We help you reach your target audience, increase engagement, and
            convert clicks into customers through powerful, data-driven campaigns.
          </motion.p>

          <motion.div
            className="digital-buttons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            <button className="btn-primary">Get Started</button>
            <button className="btn-outline">View Plans</button>
          </motion.div>
        </div>

        <motion.div
          className="digital-image"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img src={markating} alt="Digital Marketing" />
        </motion.div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section className="digital-services">
        <h2 className="section-title">Our Marketing Services</h2>
        <p className="section-subtitle">
          From strategy to execution, we cover all aspects of digital marketing.
        </p>

        <div className="services-grid">
          {[
            { icon: <FaChartLine />, title: "SEO Optimization", text: "Rank higher and gain visibility through proven SEO strategies." },
            { icon: <FaBullhorn />, title: "Paid Advertising", text: "Maximize ROI with Google Ads, Facebook, and Instagram campaigns." },
            { icon: <FaShareAlt />, title: "Social Media Marketing", text: "Engage your audience and build your brand on social platforms." },
            { icon: <FaLightbulb />, title: "Brand Strategy", text: "Position your brand for long-term growth and recognition." },
          ].map((item, i) => (
            <motion.div
              className="service-card"
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <div className="service-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== CASE STUDIES ===== */}
      {/* <section className="case-studies">
        <h2 className="section-title">Our Success Stories</h2>
        <div className="case-grid">
          <motion.div
            className="case-card"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <img src="/images/case1.jpg" alt="Case Study 1" />
            <div className="case-info">
              <h3>Brand Growth Campaign</h3>
              <p>Increased sales by 300% in just 4 months through paid ads and influencer strategy.</p>
            </div>
          </motion.div>

          <motion.div
            className="case-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <img src="/images/case2.jpg" alt="Case Study 2" />
            <div className="case-info">
              <h3>Social Engagement Boost</h3>
              <p>Grew followers by 80% and engagement by 120% using storytelling content.</p>
            </div>
          </motion.div>
        </div>
      </section> */}

      <section className="info-section">
  <div className="info-container">
    {/* Left Column - Main Matter */}
    <div className="info-text">
      <h2>Digital Marketing</h2>
       <div className="info-image">
      <img src="/images/image4.jpeg" alt="Digital Marketing" />
    </div>
    </div>

    {/* Right Column - Important Points */}
    <div className="info-points">
      <h3>Key Highlights</h3>
      <ul>
        <li>✔️ Better Brand Awareness.</li>
        <li>✔️ Wide Customer Reach.</li>
        <li>✔️ Cost-Effectiveness.</li>
        <li>✔️ Real-Time Customer Feedback.</li>
        <li>✔️ Increased Customer Engagement.</li>
      </ul>
    </div>
  </div>
</section>

<section className="info-section">
  <div className="info-container">
    {/* Left Column - Main Matter */}
    <div className="info-text">
      <h2>Digital Advertisment</h2>
      <div className="info-image">
      <img src="/images/image3.jpeg" alt="Digital Marketing" />
    </div>
    </div>

    {/* Right Column - Important Points */}
    <div className="info-points">
      <h3>Key Highlights</h3>
      <ul>
        <li>✔️ Cost-Effective.</li>
        <li>✔️ Higher Conversation.</li>
        <li>✔️ Global Reach.</li>
        <li>✔️ Increased ROI.</li>
        <li>✔️ Measurable and Brand.</li>
      </ul>
    </div>
  </div>
</section>


  <section className="info-section">
  <div className="info-container">
    {/* Left Column - Main Matter */}
    <div className="info-text">
      <h2>WEBSITE</h2>
     <div className="info-image">
      <img src="/images/image2.jpeg" alt="Website" />
    </div>
    </div>

    {/* Right Column - Important Points */}
    <div className="info-points">
      <h3>Key Highlights</h3>
      <ul>
        <li>✔️ Improve Business Credibility.</li>
        <li>✔️ Build Your Business.</li>
        <li>✔️ Enhance Your Online Presence.</li>
        <li>✔️ Build a Strong Relationship With Your Market.</li>
        <li>✔️ Efficient Way to Promote Your Business.</li>
      </ul>
    </div>
  </div>
</section>


  <section className="info-section">
  <div className="info-container">
    {/* Left Column - Main Matter */}
    <div className="info-text">
      <h2>Reviews</h2>
     <div className="info-image">
      <img src="/images/image1.jpeg" alt="Reviews" />
    </div>
    </div>

    {/* Right Column - Important Points */}
    <div className="info-points">
      <h3>Key Highlights</h3>
      <ul>
        <li>✔️ Building Social proof.</li>
        <li>✔️ Impact Consumer Decisions.</li>
        <li>✔️ Enchance customer  Experiencs.</li>
        <li>✔️ Boost Search Visibility and Build Trust.</li>
        <li>✔️ Reviews Buil Your Brand and Incentivize Your Customers.</li>
      </ul>
    </div>
  </div>
</section>

      {/* ===== OUR PROCESS ===== */}
      <section className="digital-process">
        <h2 className="section-title">Our 4-Step Process</h2>
        <div className="process-grid">
          {["Research", "Strategy", "Execution", "Optimization"].map((step, i) => (
            <motion.div
              key={i}
              className="process-step"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
            >
              <FaCheckCircle className="process-icon" />
              <h4>{step}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      {/* <section className="digital-cta">
        <motion.div
          className="cta-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2>Ready to Elevate Your Business?</h2>
          <p>
            Let’s create a digital marketing strategy that delivers measurable results.
          </p>
          <button className="btn-primary">Contact Our Team</button>
        </motion.div>
      </section> */}

    </>
  );
}
