import { Routes, Route, BrowserRouter } from "react-router-dom";
import Resume from '../pages/resume/Resume';
import Portfolio from '../pages/portfilio/Portfilio';
import Blog from '../pages/blog/Blog';
import Contact from '../pages/contact/Contact';
import About from "../pages/about/About";
import SideBar from "../components/sidebar/SideBar";
import Navbar from "../components/navbar/NavBar";



function AllRoutes() {
  return (
    <BrowserRouter>
      <main>
        <SideBar />
        <div className="main-content">
          <Navbar />
          <Routes>
            <Route path="/" element={<About />} />
            <Route path="resume" element={<Resume />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="blog" element={<Blog />} />
            <Route path="contact" element={<Contact />} />
          </Routes>
        </div>
      </main>
    </BrowserRouter>
  );
}

export default AllRoutes;
