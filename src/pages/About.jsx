import "./About.css";

function About() {
  return (
    <div className="page-container" id="aboutPage">
      <section className="about-page">
        <h2 className="about-title">About Inskill-Up</h2>

        <div className="about-section">
          {/* Mission & Vision */}
          <div className="mission-vision">
            <div className="mv-card">
              <h3>
                <i className="fas fa-bullseye"></i> Our Mission
              </h3>
              <p>
                To bridge the gap between academic learning and industry
                requirements by providing world-class internship opportunities
                that transform students into skilled professionals ready to
                excel in their careers.
              </p>
            </div>

            <div className="mv-card">
              <h3>
                <i className="fas fa-eye"></i> Our Vision
              </h3>
              <p>
                To become the leading platform for internship and skill
                development in India, empowering millions of students with
                practical knowledge, industry exposure, and career-ready skills.
              </p>
            </div>
          </div>

          {/* Why Inskill-Up */}
          <div className="why-inskillup">
            <h3>Why Inskill-Up?</h3>
            <p>
              At Inskill-Up, we believe that every student deserves the
              opportunity to gain real-world experience and develop
              industry-relevant skills. Our comprehensive internship programs
              are designed by experts and delivered by passionate mentors who
              care about your success.
            </p>
            <p>
              We offer both online and offline training options to suit your
              learning style and schedule. Our curriculum is constantly updated
              to reflect the latest industry trends and technologies, ensuring
              you're always learning what matters most.
            </p>
            <p>
              With partnerships across leading companies and a track record of
              successful placements, Inskill-Up is your launchpad to a
              successful career.
            </p>
          </div>
        </div>

        {/* Meet Our Team */}
        <h2 className="team-title">Meet Our Team</h2>
        <div className="about-section">
          <div className="team-grid">
            {[
              {
                name: "Lakshman Kumar",
                role: "AWS & DevOps",
              },
              {
                name: "Ganesh",
                role: "Data Science",
              },
              {
                name: "Shareef Udhin",
                role: "Full Stack Java",
              },
              {
                name: "B. Hemanth",
                role: "ReactJS",
              },
            ].map((member, index) => (
              <div className="team-card" key={index}>
                <div className="team-avatar">
                  <i className="fas fa-user"></i>
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <div className="social-icons">
                    <a href="#">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#">
                      <i className="fab fa-twitter"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
