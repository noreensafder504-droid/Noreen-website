import { useEffect, useRef } from "react";
import Character from "./Character.jsx";

const Heart = ({ className }) => <svg className={`dec heart ${className}`} viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinejoin="round" /></svg>;
const Spark = ({ className }) => <svg className={`dec spark ${className}`} viewBox="0 0 24 24"><path d="M12 1C13 8 16 11 23 12C16 13 13 16 12 23C11 16 8 13 1 12C8 11 11 8 12 1Z" fill="none" stroke="#3b6cf6" strokeWidth="1.8" strokeLinejoin="round" /></svg>;

/** Winking character with faded copies, orbit ring, hearts and sparkles. Reacts gently to the mouse. */
export default function CharacterScene() {
  const el = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const mm = (e) => {
      el.current?.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
      el.current?.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
    };
    addEventListener("mousemove", mm);
    return () => removeEventListener("mousemove", mm);
  }, []);
  return (
    <div className="cscene" ref={el} aria-hidden="true">
      <div className="side side-l"><Character /></div>
      <div className="side side-r"><Character /></div>
      <div className="cstage">
        <svg className="ring back" viewBox="0 0 600 200"><ellipse cx="300" cy="100" rx="282" ry="56" fill="none" stroke="#c4b5fd" strokeWidth="2" opacity=".55" /></svg>
        <div className="cbob"><Character className="cchar" /></div>
        <svg className="ring front" viewBox="0 0 600 200"><defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stopColor="#c4b5fd" stopOpacity="0" /><stop offset=".5" stopColor="#8b7cf6" /><stop offset="1" stopColor="#6aa0ff" /></linearGradient></defs>
          <path d="M18 100A282 56 0 0 0 582 100" fill="none" stroke="url(#rg)" strokeWidth="3.5" strokeLinecap="round" /></svg>
        <Heart className="h1" /><Heart className="h2" />
        <Spark className="s1" /><Spark className="s2" /><Spark className="s3" /><Spark className="s4" />
        <svg className="dec lines" viewBox="0 0 60 60"><g stroke="#4c7bf4" strokeWidth="5" strokeLinecap="round"><path d="M12 8L8 24" /><path d="M26 22L48 12" /><path d="M32 40L50 36" /></g></svg>
      </div>
    </div>
  );
}
