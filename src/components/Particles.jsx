import { useEffect, useRef } from "react";

/** Floating gold dust that drifts upward and scatters away from the cursor. */
export default function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const c = ref.current, ctx = c.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 2);
    let w, h, raf, mx = -999, my = -999;
    const resize = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize();
    const ps = Array.from({ length: Math.min(90, Math.floor(innerWidth / 14)) }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.25, vy: -Math.random() * 0.4 - 0.1, t: Math.random() * 6.28,
    }));
    const mm = (e) => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.shadowColor = "#7c9cff"; ctx.shadowBlur = 8;
      for (const p of ps) {
        p.t += 0.03;
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy) || 1;
        if (d < 140) { p.x += (dx / d) * (140 - d) * 0.03; p.y += (dy / d) * (140 - d) * 0.03; }
        p.x += p.vx; p.y += p.vy;
        if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
        if (p.x < -5) p.x = w + 5; if (p.x > w + 5) p.x = -5;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = `rgba(47,84,235,${0.12 + 0.4 * Math.abs(Math.sin(p.t))})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    loop(); addEventListener("mousemove", mm); addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); removeEventListener("mousemove", mm); removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
