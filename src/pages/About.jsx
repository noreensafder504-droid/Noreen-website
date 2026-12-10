import { Page, Eyebrow } from "../components/ui.jsx";
import { Stats, CtaBand } from "../components/Shared.jsx";
import { summary, pillars, cert } from "../data.js";

export default function About() {
  return (
    <Page>
      <section style={{ paddingTop: 0 }}><div className="wrap">
        <div className="split">
          <div><Eyebrow>About me</Eyebrow><h2 className="rv">IT graduate, <span className="serif">full stack</span> at heart.</h2></div>
          <div className="rv">{summary.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
        </div>
      </div></section>
      <Stats />
      <section><div className="wrap">
        <Eyebrow>Approach</Eyebrow>
        <h2 className="rv">What I bring <span className="serif">to a team</span></h2>
        <div className="grid4">{pillars.map(([t, d]) => <div className="tile rv" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </div></section>
      <section style={{ background: "var(--bg2)" }}><div className="wrap split">
        <div><Eyebrow>Beyond code</Eyebrow><h2 className="rv">Community, <span className="serif">learning</span> &amp; languages</h2></div>
        <div className="rv">
          <p>Member of the Computer Students Society (CSS) at Islamia University of Bahawalpur, taking part in tech events, workshops and society activities.</p>
          <p>Earned the <b>{cert.name}</b> certificate from {cert.by} ({cert.date}), covering prompting, productivity with AI tools and using AI responsibly.</p>
          <p>Comfortable working in both English and Urdu, which also shaped the bilingual chatbot in RishtaConnect.</p>
        </div>
      </div></section>
      <CtaBand />
    </Page>
  );
}
