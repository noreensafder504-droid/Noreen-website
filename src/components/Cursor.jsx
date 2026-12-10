import { useEffect, useRef } from "react";
export default function Cursor() {
  const el = useRef(null);
  useEffect(() => {
    if (!matchMedia("(hover:hover) and (pointer:fine)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    document.body.classList.add("cc");
    let x = 0, y = 0, tx = 0, ty = 0, raf;
    const mm = (e) => {
      tx = e.clientX; ty = e.clientY;
      const t = e.target.closest?.(".tile");
      if (t) { const r = t.getBoundingClientRect(); t.style.setProperty("--mx", e.clientX - r.left + "px"); t.style.setProperty("--my", e.clientY - r.top + "px"); }
    };
    const over = (e) => el.current?.classList.toggle("h", !!e.target.closest("a,button,.tile"));
    const loop = () => { x += (tx - x) * 0.2; y += (ty - y) * 0.2; if (el.current) { el.current.style.left = x + "px"; el.current.style.top = y + "px"; } raf = requestAnimationFrame(loop); };
    addEventListener("mousemove", mm); addEventListener("mouseover", over); loop();
    return () => { cancelAnimationFrame(raf); removeEventListener("mousemove", mm); removeEventListener("mouseover", over); document.body.classList.remove("cc"); };
  }, []);
  return <div id="cur" ref={el} aria-hidden="true" />;
}
