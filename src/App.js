import "./index.css";
import { v4 as uuidv4 } from "uuid";
import { HiMenuAlt3 } from "react-icons/hi";

import Home from "./Components/Home";
import About from "./Components/About";
import Protofolio from "./Components/Protofolio";
import Skills from "./Components/Skills";
import Contact from "./Components/Contact";
import Blog from "./Components/Blog";
import Footer from "./Components/Footer";
import { useState, useEffect } from "react";

function App() {
  const [Scroll, setScroll] = useState(false);
  const [open, setOpen] = useState(false);

  function handleScrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.1) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navBar = [
    { id: uuidv4(), navItem: "Home", Link: "Home" },
    { id: uuidv4(), navItem: "About", Link: "About" },
    { id: uuidv4(), navItem: "Portfolio", Link: "Portfolio" },
    { id: uuidv4(), navItem: "Skills", Link: "Skills" },
    { id: uuidv4(), navItem: "Contact", Link: "Contact" },
    { id: uuidv4(), navItem: "Blog", Link: "Blog" },
  ];

  const Projects = [
    {
      id: uuidv4(),
      img: "/images/blog-1.jpg",
      title: "Web Development",
      description: "Jim Morisson Says when the musics\nover turn off the light",
    },
    {
      id: uuidv4(),
      img: "/images/blog-2.jpg",
      title: "Web Development",
      description:
        "Jim Morisson Says when the musics\n over turn off the light",
    },
    {
      id: uuidv4(),
      img: "/images/blog-3.jpg",
      title: "Web Development",
      description:
        "Jim Morisson Says when the musics\n over turn off the light",
    },
  ];

  const ProjectsList = Projects.map((project) => (
    <Blog
      key={project.id}
      img={project.img}
      title={project.title}
      description={project.description}
    />
  ));

  const Nav = navBar.map((nav) => (
    <li key={nav.id}>
      <a
        href={`#${nav.Link}`}
        className="text-white hover:text-slate-400 transition-colors duration-300"
      >
        {nav.navItem}
      </a>
    </li>
  ));

  return (
    <>
      {/* Navbar */}
      <nav className="w-full fixed top-0 z-50 bg-blue-950 flex justify-between items-center p-4 flex-wrap">
        <div className="text-2xl font-bold text-white mb-2 md:mb-0">
          <a href="#Home">Abdelrahman Osama</a>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-6 flex-wrap ">
          <ul className="flex gap-6 flex-wrap">{Nav}</ul>
          <button className="bg-rose-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-rose-700 transition duration-300">
            Download CV
          </button>
        </div>

        {/* Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            <HiMenuAlt3 className="text-white text-3xl" />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`fixed top-16 z-40 w-full md:hidden bg-blue-950 transition-all duration-300 ease-in-out overflow-hidden ${
          open ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-4">
          <ul className="flex flex-col gap-4">{Nav}</ul>
          <button className="bg-rose-600 text-white px-4 py-2 rounded-lg hover:bg-rose-700 transition duration-300 mt-4">
            Download CV
          </button>
        </div>
      </div>

      {/* Pages */}
      <div className="bg-cover min-h-screen pt-20">
        <Home />
      </div>
      <About />
      <Protofolio />
      <Skills />
      <Contact />

      {/* Blog Section */}
      <div>
        <div className="text-center mt-16 mb-16 px-4 sm:px-0 md:mt-24">
          <h3 className="text-rose-600 text-lg">My Skills</h3>
          <h1 className="text-white mb-2 text-2xl sm:text-3xl">
            I Develop Skills Regularly
          </h1>
          <h4 className="text-slate-500 text-md sm:text-lg">
            Dliquip ex ea commo do conse namber onequa ute irure dolor in
            reprehen derit in voluptate
          </h4>
        </div>
        <div className="flex justify-center flex-wrap -space-x-6">
          {ProjectsList}
        </div>
      </div>

      {/* Footer */}
      <Footer />

      {/* Scroll Top Button */}
      {Scroll && (
        <button
          onClick={handleScrollTop}
          className="fixed bottom-4 right-4 bg-rose-800 text-white px-3 py-3 rounded-lg text-xl"
        >
          ↑
        </button>
      )}
    </>
  );
}

export default App;
