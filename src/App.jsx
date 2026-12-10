import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Nav from "./components/Nav.jsx";
import Cursor from "./components/Cursor.jsx";
import { Footer } from "./components/Shared.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Projects from "./pages/Projects.jsx";
import Experience from "./pages/Experience.jsx";
import Contact from "./pages/Contact.jsx";
import Console from "./pages/Console.jsx";

export default function App() {
  const location = useLocation();
  const first = useRef(true);
  useEffect(() => { first.current = false; }, []);
  return (
    <>
      <Cursor />
      <Nav />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/console" element={<Console />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </AnimatePresence>
      {!first.current && <motion.div key={location.pathname} className="curtain" aria-hidden="true" initial={{ y: "100%" }} animate={{ y: ["100%", "0%", "-100%"] }} transition={{ duration: 1.1, times: [0, 0.5, 1], ease: "easeInOut" }} />}
      <Footer />
    </>
  );
}
