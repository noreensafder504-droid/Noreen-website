import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const reduced = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

/** Button/link gently pulled toward the cursor. */
export function Mag({ as: Tag = "a", className = "", children, ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    if (reduced() || !matchMedia("(hover:hover)").matches) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
  };
  const leave = () => { const el = ref.current; el.style.transform = ""; el.style.transition = "transform .5s cubic-bezier(.2,1.6,.4,1)"; setTimeout(() => (el.style.transition = ""), 500); };
  return <Tag ref={ref} className={`btn ${className}`} onMouseMove={move} onMouseLeave={leave} {...rest}>{children}</Tag>;
}
export const Eyebrow = ({ children }) => <div className="eyebrow">{children}</div>;

/** Page wrapper: route transition (Framer Motion) + scroll animations (GSAP). */
export function Page({ children, className = "" }) {
  const root = useRef(null);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    const counters = root.current.querySelectorAll("[data-n]");
    if (reduced()) { counters.forEach((c) => (c.textContent = c.dataset.n)); return; }
    const ctx = gsap.context(() => {
      if (root.current.querySelector(".ln")) {
        gsap.to(".ln>span", { y: 0, duration: 1.2, ease: "expo.out", stagger: 0.12, delay: 0.25 });
        gsap.from(".hw .status,.hw .lead,.hw .cta", { y: 30, opacity: 0, duration: 1, stagger: 0.15, delay: 0.8, ease: "power3.out" });
        gsap.to(".orb", { yPercent: -12, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
      }
      gsap.utils.toArray(".rv").forEach((el) => gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } }));
      counters.forEach((el) => { const o = { v: 0 }; ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => gsap.to(o, { v: +el.dataset.n, duration: 1.4, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(o.v)) }) }); });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <motion.div ref={root} className={`page ${className}`} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}

/** Robot/tech emoji that cycles next to "secret corner" labels. */
const SECRET = ["🤖", "👾", "💻", "🧠", "🦾"];
export function SecretEmoji() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => setI((v) => (v + 1) % SECRET.length), 2200);
    return () => clearInterval(t);
  }, []);
  return <span key={i} className="emo" aria-hidden="true">{SECRET[i]}</span>;
}
