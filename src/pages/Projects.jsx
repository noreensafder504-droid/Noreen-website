import { ArrowUpRight, Lock } from "lucide-react";
import { Page, Eyebrow } from "../components/ui.jsx";
import Gallery from "../components/Gallery.jsx";
import { CtaBand } from "../components/Shared.jsx";
import { projects } from "../data.js";

export default function Projects() {
  return (
    <Page>
      <section style={{ paddingTop: 0 }}><div className="wrap">
        <Eyebrow>Projects</Eyebrow>
        <h2 className="rv">Things I’ve built, <span className="serif">end to end</span></h2>
        <div style={{ marginTop: 48 }}>
          {projects.map((p) => (
            <article className="pcard" key={p.title}>
              {p.shots ? <div className="rv gal-wrap"><Gallery shots={p.shots} cls={p.cls} /></div> : <div className={`pv ${p.cls} rv`}><b>{p.n}</b></div>}
              <div className="rv">
                <div className="kicker">{p.kind}</div>
                <h3>{p.title}</h3><div className="sub">{p.sub}</div>
                <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
                {p.link && <a className="btn sm" style={{ marginTop: 8 }} href={p.link} target="_blank" rel="noopener noreferrer">View on GitHub <ArrowUpRight size={16} /></a>}
                {p.private && <span className="priv"><Lock size={14} /> Private repository</span>}
              </div>
            </article>
          ))}
        </div>
      </div></section>
      <CtaBand />
    </Page>
  );
}
