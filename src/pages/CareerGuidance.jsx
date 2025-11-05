import React from "react";
import "./Career.css"; // ✅ Import the CSS for styling

function CareerGuidance() {
  const guides = [
    {
      title: "AI & ML Career Roadmap",
      desc: "Understand the full path from learning basics to becoming an ML Engineer.",
    },
    {
      title: "Resume Tips for Developers",
      desc: "Craft a modern resume that highlights your projects and technical skills.",
    },
    {
      title: "Top Interview Questions (2025)",
      desc: "Most commonly asked interview questions for Python, AI, and UI/UX.",
    },
    {
      title: "Freelance or Job — Which is Right for You?",
      desc: "Compare both career paths and pick what fits your goals.",
    },
  ];

  return (
    <div className="career-page">
      <div className="career-header">
        <h1>Career Guidance</h1>
        <p>
          Prepare for your professional journey — get insights, interview tips,
          and career roadmaps from industry experts.
        </p>
      </div>

      <div className="career-grid">
        {guides.map((guide, index) => (
          <div className="career-card" key={index}>
            <h3>{guide.title}</h3>
            <p>{guide.desc}</p>
            <button className="career-btn">Read More →</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CareerGuidance;
