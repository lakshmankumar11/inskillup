import React from "react";
import "./JobPortal.css";

const JobPortal = () => {
const jobs = [
  {
    title: "Frontend Developer",
    desc: "Develop responsive and dynamic web interfaces using React.js, HTML, and CSS.",
    skills: "React.js, HTML, CSS, JavaScript, Tailwind CSS",
    loc: "Vishakapatnam (Work from Office)",
  },
  {
    title: "Cloud Engineer",
    desc: "Manage cloud infrastructure, deployment pipelines, and scalable application hosting.",
    skills: "AWS, Azure",
    loc: "Vishakapatnam (Work from Office)",
  },
  {
    title: "Data Scientist",
    desc: "Analyze data, build predictive models, and extract insights for business decisions.",
    skills: "Python, Pandas, Machine Learning, Data Visualization",
    loc: "Vishakapatnam (Work from Office)",
  },
   {
    title: "Digital Marketing Specialist",
    desc: "Develop and implement marketing strategies to promote our products and services.",
    skills: "SEO, Content Marketing, Social Media, Google Analytics",
    loc: "Vishakapatnam (Work from Office)",
  },
   {
    title: "Telecall Representative",
    desc: "Communicate with customers to understand their needs and provide solutions.",
    skills: "Communication, Active Listening, Problem Solving",
    loc: "Vishakapatnam (Work from Office)",
  },
   {
    title: "Backend Developer",
    desc: "Architect and implement server-side applications and APIs.",
    skills: "Python, Django, RESTful APIs, SQL",
    loc: "Vishakapatnam (Work from Office)",
  },
];


  return (
    <div className="job-portal">

      {/* ===== Hero Section ===== */}
      <section
        className="hero"
      >
        <div className="hero-content">
          <h2>Join Our Software Team</h2>
          <p>Innovate. Create. Grow with SivaSoft Technologies.</p>
          <a href="#jobs" className="btn-primary">
            View Openings
          </a>
        </div>
      </section>

      {/* ===== Jobs Section ===== */}
      <section id="jobs" className="jobs-section">
        <h2>Current Openings</h2>
        <div className="job-list">
          {jobs.map((job, index) => (
            <div className="job-card" key={index}>
              <h3>{job.title}</h3>
              <p>{job.desc}</p>
              <ul>
                <li>
                  <strong>Experience:</strong> {job.exp}
                </li>
                <li>
                  <strong>Skills:</strong> {job.skills}
                </li>
                <li>
                  <strong>Location:</strong> {job.loc}
                </li>
              </ul>
              <a href="#apply" className="apply-btn">
                Apply Now
              </a>
            </div>
          ))}
        </div>

        
      </section>

      {/* ===== About Section ===== */}
      <section id="about" className="about-section">
        <h2>About InSkillUp</h2>
        <p>
          InSkillUp is a leading online learning platform dedicated to empowering individuals through education. We focus on providing high-quality courses and resources to help learners achieve their career goals.
        </p>
        <p>
          Our culture encourages creativity, collaboration, and continuous
          learning — making SivaSoft a great place to grow your career.
        </p>
      </section>

    </div>
  );
};

export default JobPortal;
