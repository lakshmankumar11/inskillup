import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import DigitalMarketing from "./pages/DigitalMarketing";
import JobPortal from "./pages/JobPortal";
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />

        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/JobPortal" element={<JobPortal />} />
        <Route path="/digital-marketing" element={<DigitalMarketing />} />

      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
