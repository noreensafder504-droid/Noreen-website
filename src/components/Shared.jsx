import { Link } from "react-router-dom";
import { ArrowRight, Webhook, Mail, Sparkles, Bot } from "lucide-react";
import { SiPython, SiDjango, SiReact, SiTypescript, SiJavascript, SiNodedotjs, SiPostgresql, SiJsonwebtokens, SiDocker, SiGithubactions, SiGithub, SiPostman, SiExpo, SiHtml5, SiCss } from "react-icons/si";
import { stats } from "../data.js";
import { Mag } from "./ui.jsx";

const tools = [
  [SiPython, "Python", "#3776AB"], [SiDjango, "Django", "#0C4B33"], [SiDjango, "Django REST Framework", "#A30000"], [SiReact, "React.js", "#27B5D8"], [SiTypescript, "TypeScript", "#3178C6"],
  [SiJavascript, "JavaScript", "#D9B800"], [SiNodedotjs, "Node.js", "#339933"], [SiPostgresql, "PostgreSQL", "#4169E1"], [Webhook, "REST APIs", "#2f54eb"], [SiJsonwebtokens, "JWT Auth", "#d63aff"],
  [SiDocker, "Docker", "#2496ED"], [SiGithubactions, "CI/CD", "#2088FF"], [SiGithub, "Git & GitHub", "#181717"], [SiPostman, "Postman", "#FF6C37"], [SiExpo, "Expo", "#000020"],
  [SiHtml5, "HTML5", "#E34F26"], [SiCss, "CSS", "#1572B6"], [Mail, "Nodemailer", "#22b8cf"], [Sparkles, "Prompt Engineering", "#7c5cff"], [Bot, "OpenAI GPT-4o-mini", "#10a37f"],
];
export function Marquee() {
  const rows = [tools.slice(0, 10), tools.slice(10)].map((r) => { const base = [...r, ...r]; return [...base, ...base]; });
  return (
    <section className="tools" aria-label="Skills and tools">
      <p className="tools-h">Skills &amp; tools I build with</p>
      <div className="mq">
        {rows.map((items, k) => (
          <div key={k} className={k ? "rev" : ""}>
            {items.map(([Icon, name, color], i) => (
              <span className="pill" key={i} style={{ "--d": `-${((i * 1.7 + k * 3) % 10).toFixed(1)}s` }}><Icon size={24} color={color} />{name}</span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
export function Stats() {
  return <div className="wrap"><div className="stats rv">{stats.map((s) => <div className="stat" key={s.label}><b data-n={s.n}>0</b><span>{s.label}</span></div>)}</div></div>;
}
export function CtaBand({ title = <>Open to full stack &amp; Django roles. <span className="serif">Let’s talk.</span></> }) {
  return (
    <section className="dark band"><div className="wrap">
      <h2 className="rv">{title}</h2>
      <Mag className="p rv" as={Link} to="/contact">Get in touch <ArrowRight size={18} /></Mag>
    </div></section>
  );
}
export function Footer() {
  return <footer><div className="wrap"><span>© 2026 Noreen Safdar</span><span>Islamabad, Pakistan · Full Stack &amp; Python/Django Developer</span></div></footer>;
}
