import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo.jsx";

const items = [["/", "Home"], ["/about", "About"], ["/projects", "Projects"], ["/experience", "Experience"], ["/contact", "Contact"], ["/console", ">_ Console"]];

export default function Nav() {
  const [stuck, setStuck] = useState(false), [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { const f = () => setStuck(scrollY > 40); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return (
    <>
      <motion.div id="bar" style={{ scaleX }} />
      <motion.nav className={stuck || open ? "s" : ""} initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
        <div className="wrap">
          <Link className="logo" to="/" aria-label="Noreen Safdar, home"><span className="mark"><Logo /></span><span className="tx"><span className="nm">Noreen Safdar</span><span className="rl">Full Stack Developer</span></span></Link>
          <div className={`links${open ? " open" : ""}`}>
            {items.map(([to, l]) => <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")}>{l}</NavLink>)}
          </div>
          <Link className="btn p sm nav-cta" to="/contact">Hire me</Link>
          <button className="burger" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
      </motion.nav>
    </>
  );
}
