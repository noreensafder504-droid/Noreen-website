import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Page, Mag, Eyebrow, SecretEmoji } from "../components/ui.jsx";
import { Marquee, Stats, CtaBand } from "../components/Shared.jsx";
import { projects, pillars } from "../data.js";
import Particles from "../components/Particles.jsx";

export default function Home() {
  return (
    <Page className="home">
      <section id="hero">
        <Particles />
        <div className="orb" aria-hidden="true"><i className="r" /><i className="r r2" /><i className="core" /></div>
        <div className="wrap hw">
          <span className="status"><span className="dot" />Open to Full Stack &amp; Python/Django roles</span>
          <h1 aria-label="Turning complex ideas into digital experiences.">
            <span className="ln"><span>Turning complex</span></span>
            <span className="ln"><span><span className="serif">ideas</span> into digital</span></span>
            <span className="ln"><span>experiences.</span></span>
          </h1>
          <p className="lead">I’m Noreen Safdar, a full stack developer in Islamabad building scalable web apps, REST APIs and AI-powered products with Python, Django, React and Node.js.</p>
          <div className="cta">
            <Mag className="p" as={Link} to="/projects">View my projects <ArrowRight size={18} /></Mag>
            <Mag as={Link} to="/contact">Get in touch</Mag>
          </div>
        </div>
        <div className="scroll">Scroll</div>
      </section>
      <Marquee />
      <Stats />
      <section><div className="wrap">
        <Eyebrow>How I work</Eyebrow>
        <h2 className="rv">Build it, test it, <span className="serif">ship it.</span></h2>
        <div className="grid4">{pillars.map(([t, d], i) => <div className="tile rv" key={t}><small>0{i + 1}</small><h3>{t}</h3><p>{d}</p></div>)}</div>
      </div></section>
      <section style={{ background: "var(--bg2)" }}><div className="wrap">
        <Eyebrow>Selected projects</Eyebrow>
        <h2 className="rv">Two AI products, <span className="serif">built end to end</span></h2>
        <div className="grid4" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
          {projects.map((p) => (
            <Link to="/projects" className="tile rv" key={p.title}>
              <small>{p.n}</small><h3>{p.title}</h3><p>{p.sub}</p>
              <div className="chips">{p.stack.slice(0, 4).map((s) => <span key={s}>{s}</span>)}</div>
            </Link>
          ))}
        </div>
      </div></section>
      <section><div className="wrap">
        <Link to="/console" className="secret rv">
          <div className="eyebrow">psst… secret corner <SecretEmoji /></div>
          <h2>Try my <span className="serif">dev console</span></h2>
          <p>Type commands like <code>skills</code> or <code>sudo hire noreen</code> and get answers straight from my CV.</p>
          <div className="s-term"><span>❯</span> help<i /></div>
        </Link>
      </div></section>
      <CtaBand />
    </Page>
  );
}
