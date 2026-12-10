import { Page, Eyebrow } from "../components/ui.jsx";
import { CtaBand } from "../components/Shared.jsx";
import { projects } from "../data.js";

export default function Projects() {
  return (
    <Page>
      <section style={{ paddingTop: 0 }}><div className="wrap">
        <Eyebrow>Academic projects</Eyebrow>
        <h2 className="rv">AI-powered products, <span className="serif">end to end</span></h2>
        <div style={{ marginTop: 48 }}>
          {projects.map((p) => (
            <article className="pcard" key={p.title}>
              <div className="pv rv"><b>{p.n}</b></div>
              <div className="rv">
                <h3>{p.title}</h3><div className="sub">{p.sub}</div>
                <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div></section>
      <CtaBand />
    </Page>
  );
}
