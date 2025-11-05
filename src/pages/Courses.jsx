import { useState } from "react";
import { Link } from "react-router-dom";
import "./Courses.css";
import aws2 from "../assets/aws2.jpg";
import JavaFullStack from "../assets/JavaFullStack.png";
import PythonFullStackDeveloper from "../assets/PythonFullStackDeveloper.png";
import Ui from "../assets/Ui.jpg";
import ReactWebDevelopment from "../assets/ReactWebDevelopment.png";
import markating from "../assets/markating.jpg";

function Courses() {
  const allCourses = [
    {
      id: 1,
      title: "UI/UX Design",
      description:
        "Build dynamic websites using HTML, CSS, JavaScript, and frameworks like React. Become a professional full-stack developer.",
      category: "Programming",
      image: Ui,
    },
    {
      id: 2,
      title: "Full Stack Python Development",
      description:
        "Master data analysis, visualization, and machine learning with hands-on projects using Python, Pandas, and TensorFlow.",
      category: "AI & Data",
      image: PythonFullStackDeveloper,
    },
    {
      id: 3,
      title: "Java Full Stack Development",
      description:
        "Learn Java programming from scratch — from basic syntax to real-world applications like automation and data processing.",
      category: "Programming",
      image: JavaFullStack,
    },
    {
      id: 4,
      title: "ReactJs Training",
      description:
        "Master the art of React.js and build robust web applications using modern JavaScript, Redux, and more.",
      category: "AI & Data",
      image: ReactWebDevelopment,
    },
    {
      id: 5,
      title: "AWS Cloud & Devops",
      description:
        "Learn the fundamentals of AWS Cloud and how to leverage its services for your applications.",
      category: "Cloud Computing",
      image: aws2,

    },
    {
      id: 6,
      title: "Digital Marketing",
      description:
        "Learn the fundamentals of digital marketing and how to leverage online channels for business growth.",
      category: "Marketing",
      image: markating,

    },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [levelFilter, setLevelFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // 🔍 Filtering logic
  const filteredCourses = allCourses.filter((course) => {
    const matchSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchLevel = levelFilter === "All" || course.level.includes(levelFilter);
    const matchCategory = categoryFilter === "All" || course.category === categoryFilter;
    return matchSearch && matchLevel && matchCategory;
  });

  return (
    <div className="courses-page">

      {/* 🧠 Hero Section */}
      <section className="courses-hero">
        <h1>Explore Our Courses</h1>
        <p>
          Choose from a wide range of professional programs crafted by industry experts to enhance your skills and career growth.
        </p>
        <input
          type="text"
          placeholder="Search for a course..."
          className="course-search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </section>

      {/* 🎯 Filters */}
      <div className="filters">
        <select onChange={(e) => setCategoryFilter(e.target.value)} value={categoryFilter}>
          <option value="All">All Categories</option>
          <option value="Programming">Programming</option>
          <option value="AI & Data">AI & Data</option>
          <option value="Design">Design</option>
        </select>


      </div>

      {/* 📚 Courses Grid */}
      <section className="courses-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div className="course-card" key={course.id}>
              <img src={course.image} alt={course.title} className="course-image" />
              <div className="course-content">
                <h2>{course.title}</h2>
                <p>{course.description}</p>
                <Link to={`/courses/${course.id}`} className="course-btn">
                  View Details →
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">No courses match your search or filters.</p>
        )}
      </section>

      {/* 🚀 CTA Section */}
      <section className="courses-cta">
        <h2>Need Guidance Choosing a Course?</h2>
        <p>Our academic counselors can help you find the perfect program based on your goals and interests.</p>
        <Link to="/registration" className="cta-btn">
          Talk to an Expert
        </Link>
      </section>
    </div>
  );
}

export default Courses;
