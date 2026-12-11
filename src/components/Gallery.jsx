import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

/** Screenshot gallery: device frame, thumbnails, captions and a full-size lightbox. */
export default function Gallery({ shots, cls }) {
  const [i, setI] = useState(0), [open, setOpen] = useState(false);
  const n = shots.length, s = shots[i];
  const go = (d) => setI((v) => (v + d + n) % n);

  useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === "Escape") setOpen(false); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    addEventListener("keydown", key); document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [open]);

  const frame = (sh) => sh.phone
    ? <div className="phf"><img src={sh.src} alt={sh.alt} /></div>
    : <div className="win"><div className="wbar"><i /><i /><i /></div><img src={sh.src} alt={sh.alt} /></div>;

  return (
    <div className="gal">
      <button className={`gal-stage ${cls}`} onClick={() => setOpen(true)} aria-label={`Open full size: ${s.alt}`}>
        <AnimatePresence mode="wait">
          <motion.div key={i} className="gal-in" initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
            {frame(s)}
          </motion.div>
        </AnimatePresence>
        <span className="zoom"><Maximize2 size={16} /></span>
      </button>
      <div className="gal-cap" aria-live="polite">{s.cap}</div>
      <div className="gal-bar">
        <button className="arr" onClick={() => go(-1)} aria-label="Previous screenshot"><ChevronLeft size={20} /></button>
        <div className="thumbs">
          {shots.map((t, k) => <button key={t.src} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={t.alt}><img src={t.src} alt="" loading="lazy" /></button>)}
        </div>
        <button className="arr" onClick={() => go(1)} aria-label="Next screenshot"><ChevronRight size={20} /></button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="lb" role="dialog" aria-modal="true" onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="lb-x" aria-label="Close"><X size={22} /></button>
            <img src={s.src} alt={s.alt} onClick={(e) => e.stopPropagation()} />
            <div className="lb-cap" onClick={(e) => e.stopPropagation()}>{s.cap} <span>({i + 1}/{n})</span></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
