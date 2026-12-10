import { Page, Eyebrow } from "../components/ui.jsx";
import { CtaBand } from "../components/Shared.jsx";
import { experience, skills, cert } from "../data.js";

export default function Experience() {
  return (
    <Page>
      <section style={{ paddingTop: 0 }}><div className="wrap">
        <Eyebrow>Experience</Eyebrow>
        <h2 className="rv">Real-world <span className="serif">industry</span> work</h2>
        <div className="tl">
          {experience.map((e) => (
            <article className="rv" key={e.org}>
              <h3>{e.role} — <span className="serif">{e.org}</span></h3>
              <div className="m">{e.meta}</div>{e.when && <span className="w">{e.when}</span>}
              <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          ))}
        </div>
      </div></section>
      <section style={{ background: "var(--bg2)" }}><div className="wrap">
        <Eyebrow>Technical skills</Eyebrow>
        <h2 className="rv">The <span className="serif">toolbox</span></h2>
        <div className="grid4">{skills.map(([g, list]) => <div className="tile rv" key={g}><h3 style={{ fontSize: 22 }}>{g}</h3><div className="chips">{list.map((s) => <span key={s}>{s}</span>)}</div></div>)}</div>
      </div></section>
      <section><div className="wrap">
        <Eyebrow>Certifications</Eyebrow>
        <div className="tile rv" style={{ maxWidth: 760 }}>
          <h3>{cert.name}</h3><p>{cert.by} · Credential ID: {cert.id} · {cert.date}</p>
          <div className="chips">{cert.courses.map((c) => <span key={c}>{c}</span>)}</div>
        </div>
      </div></section>
      <CtaBand />
    </Page>
  );
}
