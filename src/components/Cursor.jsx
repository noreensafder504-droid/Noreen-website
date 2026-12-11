import { useEffect } from "react";

/** No custom cursor any more: the normal system cursor is used.
 *  This only keeps the soft spotlight glow that follows the mouse on cards. */
export default function Cursor() {
  useEffect(() => {
    const mm = (e) => {
      const t = e.target.closest?.(".tile");
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", e.clientX - r.left + "px");
      t.style.setProperty("--my", e.clientY - r.top + "px");
    };
    addEventListener("mousemove", mm);
    return () => removeEventListener("mousemove", mm);
  }, []);
  return null;
}
