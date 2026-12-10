import { useState } from "react";
import { Send, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { Page, Mag, Eyebrow } from "../components/ui.jsx";
import { me, topics } from "../data.js";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const rules = {
  name: (v) => !v.trim() && "Name is required.",
  email: (v) => (!v.trim() ? "Email is required." : !EMAIL.test(v.trim()) && "Enter a valid email address."),
  topic: (v) => !v && "Select what this is about.",
  message: (v) => v.trim().length < 20 && "Please share a little more detail (20+ characters).",
};
const empty = { name: "", email: "", topic: "", message: "", website: "" };

export default function Contact() {
  const [v, setV] = useState(empty), [err, setErr] = useState({}), [st, setSt] = useState({ s: "idle", m: "" });
  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value }));
  const blur = (k) => () => setErr((p) => ({ ...p, [k]: rules[k](v[k]) || "" }));
  const submit = async (e) => {
    e.preventDefault();
    const errs = Object.fromEntries(Object.keys(rules).map((k) => [k, rules[k](v[k]) || ""]));
    setErr(errs);
    if (Object.values(errs).some(Boolean)) return setSt({ s: "error", m: "Please fix the highlighted fields." });
    setSt({ s: "loading", m: "" });
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) { if (d.errors) setErr(d.errors); throw new Error(d.error || "Something went wrong."); }
      setV(empty); setSt({ s: "ok", m: "Thank you! Your message has been sent. I’ll reply soon." });
    } catch (x) { setSt({ s: "error", m: x.message }); }
  };
  const common = (k) => ({ id: k, name: k, value: v[k], onChange: set(k), onBlur: blur(k), "aria-invalid": !!err[k] });
  const F = ({ k, label, wide, children }) => <div className={`f${wide ? " w" : ""}${err[k] ? " bad" : ""}`}><label htmlFor={k}>{label}</label>{children}<span className="er">{err[k]}</span></div>;
  return (
    <Page>
      <section style={{ paddingTop: 0 }}><div className="wrap">
        <Eyebrow>Contact</Eyebrow>
        <h2 className="rv">Have an opportunity? <span className="serif">Let’s talk.</span></h2>
        <div className="ct">
          <div className="cl rv">
            <p style={{ color: "var(--mut)", marginBottom: 12 }}>I’m looking for a Full Stack Developer or Python/Django Developer role. Send me a message or reach me directly.</p>
            <a href={`mailto:${me.email}`}><Mail size={20} />{me.email}</a>
            <a href={`tel:${me.tel}`}><Phone size={20} />{me.phone}</a>
            <a href={me.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={20} />LinkedIn</a>
            <div style={{ display: "flex", gap: 14, alignItems: "center", padding: "18px 0", fontSize: 19 }}><MapPin size={20} />{me.city}</div>
          </div>
          <form onSubmit={submit} noValidate className="rv">
            <F k="name" label="Name"><input {...common("name")} autoComplete="name" /></F>
            <F k="email" label="Email"><input {...common("email")} type="email" autoComplete="email" /></F>
            <F k="topic" label="I’m reaching out about" wide><select {...common("topic")}><option value="">Select…</option>{topics.map((o) => <option key={o}>{o}</option>)}</select></F>
            <F k="message" label="Message" wide><textarea {...common("message")} rows={5} /></F>
            <input name="website" value={v.website} onChange={set("website")} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
            <div className="f w"><Mag as="button" className="p" type="submit" disabled={st.s === "loading"} style={{ justifySelf: "start" }}>{st.s === "loading" ? "Sending…" : <>Send message <Send size={16} /></>}</Mag></div>
            <div id="msg" role="status" aria-live="polite" style={{ color: st.s === "ok" ? "#15803d" : "#dc2626" }}>{st.m}</div>
          </form>
        </div>
      </div></section>
    </Page>
  );
}
