import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Page, Eyebrow, SecretEmoji } from "../components/ui.jsx";
import { me, summary, projects, experience, skills, cert } from "../data.js";

const KV = ({ k, v }) => <div className="t-kv"><span className="t-k">{k}</span><span>{v}</span></div>;
const PAGES = { home: "/", about: "/about", projects: "/projects", experience: "/experience", contact: "/contact" };

const cmds = {
  help: { d: "list all commands", run: () => <div>{Object.entries(cmds).filter(([, c]) => !c.hide).map(([n, c]) => <div className="t-kv" key={n}><span className="t-g">{n}</span><span className="t-m">{c.d}</span></div>)}</div> },
  whoami: { d: "who is Noreen?", run: () => <div>
    <KV k="name" v={me.name} /><KV k="role" v="Full Stack & Python/Django Developer" /><KV k="location" v={me.city} />
    <KV k="status" v={<span className="t-g">● open to opportunities</span>} /><KV k="languages" v="English, Urdu" /></div> },
  about: { d: "short professional summary", run: () => <div><p>{summary[0]}</p><p className="t-m">{summary[2]}</p></div> },
  skills: { d: "technical skills by area", run: () => <div>{skills.map(([g, l]) => <div key={g} className="t-blk"><span className="t-k">{g}</span><div className="t-m">{l.join(" · ")}</div></div>)}</div> },
  projects: { d: "academic AI projects", run: () => <div>{projects.map((p) => <div key={p.title} className="t-blk"><span className="t-g">{p.title}</span> — {p.sub}<div className="t-m">{p.stack.join(" · ")}</div></div>)}<div className="t-m">tip: <span className="t-g">open projects</span> for the full story</div></div> },
  experience: { d: "work & community experience", run: () => <div>{experience.map((e) => <div key={e.org} className="t-blk"><span className="t-g">{e.role}</span> @ {e.org}{e.when && ` (${e.when})`}<div className="t-m">{e.meta}</div>{e.points.map((p) => <div key={p} className="t-b">› {p}</div>)}</div>)}</div> },
  certs: { d: "certifications", run: () => <div><KV k="name" v={cert.name} /><KV k="issuer" v={cert.by} /><KV k="issued" v={cert.date} /><KV k="id" v={cert.id} /><div className="t-m">{cert.courses.join(" · ")}</div></div> },
  contact: { d: "how to reach me", run: () => <div>
    <KV k="email" v={<a href={`mailto:${me.email}`}>{me.email}</a>} /><KV k="phone" v={<a href={`tel:${me.tel}`}>{me.phone}</a>} />
    <KV k="linkedin" v={<a href={me.linkedin} target="_blank" rel="noopener noreferrer">open profile ↗</a>} /></div> },
  open: { d: "open <home|about|projects|experience|contact>", run: ([a], ctx) => {
    const to = PAGES[(a || "").toLowerCase()];
    if (!to) return <span className="t-e">usage: open &lt;home|about|projects|experience|contact&gt;</span>;
    ctx.go(to, 700); return <span className="t-g">opening /{(a || "").toLowerCase()} …</span>; } },
  hire: { d: "go straight to the contact page", hide: true, run: (_, ctx) => { ctx.go("/contact", 1500); return <span className="t-g">✔ great choice. redirecting to contact …</span>; } },
  coffee: { d: "fuel up", run: () => <span>☕ coffee ready. back to building.</span> },
  sudo: { d: "try it: sudo hire noreen", run: (a, ctx) => {
    if (a.join(" ").toLowerCase() === "hire noreen") { ctx.go("/contact", 1800); return <div><div className="t-m">[sudo] password for recruiter: ********</div><div className="t-g">✔ access granted — opening the contact page …</div></div>; }
    return <span className="t-e">nice try. only <span className="t-g">sudo hire noreen</span> is allowed here.</span>; } },
  clear: { d: "clear the screen", run: () => null },
};
const names = Object.keys(cmds).filter((n) => !cmds[n].hide);
const CHIPS = ["help", "whoami", "skills", "projects", "experience", "sudo hire noreen"];
const GLYPHS = ["{ }", "</>", "=>", "[ ]", "( )", "&&", "#!", "0x2A", "::"];

export default function Console() {
  const nav = useNavigate();
  const [lines, setLines] = useState([{ id: 0, out: <div><div className="t-g">Welcome to Noreen’s dev console v1.0</div><div className="t-m">type <span className="t-g">help</span> to see what I can do, or tap a command below.</div></div> }]);
  const [val, setVal] = useState(""), [hist, setHist] = useState([]), [hi, setHi] = useState(-1);
  const inp = useRef(null), body = useRef(null), id = useRef(0), timer = useRef(null);
  const ctx = { go: (to, ms) => { clearTimeout(timer.current); timer.current = setTimeout(() => nav(to), ms); } };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight, behavior: "smooth" }); }, [lines]);

  const exec = (raw) => {
    const t = raw.trim(); if (!t) return;
    setHist((h) => [...h, t]); setHi(-1);
    const [name, ...args] = t.split(/\s+/), c = cmds[name.toLowerCase()];
    if (name.toLowerCase() === "clear") return setLines([]);
    const out = c ? c.run(args, ctx) : <span className="t-e">command not found: {name} — try <span className="t-g">help</span></span>;
    setLines((l) => [...l, { id: ++id.current, cmd: t, out }]);
  };
  const key = (e) => {
    if (e.key === "Enter") { exec(val); setVal(""); }
    else if (e.key === "ArrowUp") { e.preventDefault(); const i = hi < 0 ? hist.length - 1 : Math.max(0, hi - 1); if (hist[i] !== undefined) { setHi(i); setVal(hist[i]); } }
    else if (e.key === "ArrowDown") { e.preventDefault(); const i = hi + 1; if (i >= hist.length) { setHi(-1); setVal(""); } else { setHi(i); setVal(hist[i]); } }
    else if (e.key === "Tab") { e.preventDefault(); const m = names.filter((n) => n.startsWith(val.toLowerCase())); if (val && m.length === 1) setVal(m[0]); }
  };
  const chip = (c) => { exec(c); inp.current?.focus({ preventScroll: true }); };

  return (
    <Page>
      <section className="cons" style={{ paddingTop: 0 }}>
        <div className="glyphs" aria-hidden="true">{GLYPHS.map((g, i) => <span key={g} style={{ left: `${(i * 23 + 5) % 92}%`, top: `${(i * 37 + 8) % 85}%`, animationDelay: `${-i * 1.3}s` }}>{g}</span>)}</div>
        <div className="wrap" style={{ position: "relative" }}>
          <Eyebrow>psst… secret corner <SecretEmoji /></Eyebrow>
          <h2 className="rv">The dev <span className="serif">console</span></h2>
          <p className="t-intro rv">Type a command or tap one below. Everything it knows comes straight from my CV.</p>
          <div className="term rv" onClick={() => inp.current?.focus({ preventScroll: true })}>
            <div className="t-bar"><i /><i /><i /><span>noreen@portfolio: ~</span></div>
            <div className="t-body" ref={body} role="log" aria-live="polite">
              {lines.map((l) => (
                <div className="t-line" key={l.id}>
                  {l.cmd && <div><span className="t-pr">❯</span> {l.cmd}</div>}
                  <div className="t-out">{l.out}</div>
                </div>
              ))}
              <div className="t-in"><span className="t-pr">❯</span>
                <input ref={inp} value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={key} aria-label="Type a command" autoComplete="off" autoCapitalize="off" spellCheck="false" placeholder="type a command…" />
              </div>
            </div>
          </div>
          <div className="t-chips"><span>Try:</span>{CHIPS.map((c) => <button key={c} onClick={() => chip(c)}>{c}</button>)}</div>
        </div>
      </section>
    </Page>
  );
}
