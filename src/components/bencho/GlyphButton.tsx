import { useEffect, useRef } from "react";
import { playPlunge } from "./sounds";

/* Bencho "Glyph button" (Pro licence), adapted into a link: a pill whose
   fill is a field of drifting characters; the glyphs under the pointer
   thicken, the label scrambles and types itself back, a press sends a ring
   out. The label stays real text for assistive tech. */

const CW = 6;
const CH = 8;
const RAMP = " .·:+*#";

const hash = (a: number, b: number, c: number) => {
  const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
  return s - Math.floor(s);
};

export function GlyphButton({ href, label, width = 280, height = 64, onClick }: { href: string; label: string; width?: number; height?: number; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  const btn = useRef<HTMLAnchorElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  const st = useRef({ px: width / 2, py: height / 2, over: false, h: 0, rings: [] as { x: number; y: number; t0: number }[], scr: -1, seen: true, frame: 0 });
  const COLS = Math.floor(width / CW);
  const ROWS = Math.floor(height / CH);

  useEffect(() => {
    const c = cvs.current!;
    const b = btn.current!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = width * dpr;
    c.height = height * dpr;
    const g = c.getContext("2d")!;
    g.scale(dpr, dpr);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `500 8px "Geist Mono", ui-monospace, Menlo, monospace`;
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const n = RAMP.length - 1;

    const draw = (now: number) => {
      const s = st.current;
      const t = now / 1000;
      s.h += ((s.over ? 1 : 0) - s.h) * 0.12;
      s.rings = s.rings.filter((r) => now - r.t0 < 900);
      g.clearRect(0, 0, width, height);
      g.fillStyle = getComputedStyle(b).getPropertyValue("--gly-fg") || "#000";
      const tick = Math.floor(t * 14);
      for (let y = 0; y < ROWS; y++) {
        const cy = y * CH + CH / 2 + (height - ROWS * CH) / 2;
        for (let x = 0; x < COLS; x++) {
          const cx = x * CW + CW / 2 + (width - COLS * CW) / 2;
          const w = 0.5 + 0.5 * Math.sin(x * 0.32 + t * 1.5 + Math.sin(y * 0.9 + t * 0.6) * 1.3);
          let v = 0.06 + 0.16 * w;
          if (s.h > 0.01) {
            const dx = (cx - s.px) / 34, dy = (cy - s.py) / 22;
            v += s.h * (0.1 + 0.72 * Math.exp(-(dx * dx + dy * dy)));
          }
          for (const ring of s.rings) {
            const a = (now - ring.t0) / 900;
            const d = Math.hypot(cx - ring.x, (cy - ring.y) * 1.6);
            const k = (d - a * 300) / 9;
            v += Math.exp(-k * k) * (1 - a) * 0.95;
          }
          if (v > 0.35) v += (hash(x, y, tick) - 0.5) * 0.18;
          v = Math.max(0, Math.min(1, v));
          const i = Math.round(v * n);
          if (i === 0) continue;
          g.globalAlpha = 0.14 + 0.5 * v;
          g.fillText(RAMP[i], cx, cy);
        }
      }
      g.globalAlpha = 1;
      const l = text.current;
      if (l && s.scr >= 0) {
        const u = (now - s.scr) / 520;
        if (u >= 1) { l.textContent = label; s.scr = -1; }
        else {
          const dense = RAMP.slice(Math.ceil(RAMP.length / 2));
          l.textContent = label.split("").map((ch, j) => (ch === " " || u > (j + 1) / label.length ? ch : dense[Math.floor(hash(j, tick, 3) * dense.length)])).join("");
        }
      }
    };

    const loop = (now: number) => {
      const s = st.current;
      raf = requestAnimationFrame(loop);
      if (!s.seen) return;
      const busy = s.over || s.h > 0.02 || s.rings.length > 0 || s.scr >= 0;
      if (!busy && s.frame++ % 3) return;
      draw(now);
    };
    if (still) draw(performance.now());
    else raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => { st.current.seen = e.isIntersecting; });
    io.observe(b);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, [width, height, label, COLS, ROWS]);

  const local = (e: React.PointerEvent) => {
    const r = btn.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <span className="gly">
      <span className="gly-glow" aria-hidden="true"><i /><i /><i /></span>
      <a
        ref={btn}
        href={href}
        className="gly-btn"
        style={{ width, height }}
        aria-label={label}
        onClick={onClick}
        onPointerEnter={(e) => { const s = st.current; const l = local(e); s.px = l.x; s.py = l.y; if (!s.over) s.scr = performance.now(); s.over = true; btn.current!.dataset.over = ""; }}
        onPointerMove={(e) => { const l = local(e); st.current.px = l.x; st.current.py = l.y; }}
        onPointerLeave={() => { st.current.over = false; delete btn.current!.dataset.over; }}
        onPointerDown={(e) => { const l = local(e); st.current.rings.push({ x: l.x, y: l.y, t0: performance.now() }); st.current.scr = performance.now(); playPlunge(); }}
        onFocus={() => { st.current.scr = performance.now(); }}
      >
        <canvas ref={cvs} className="gly-field" aria-hidden="true" />
        <span ref={text} className="gly-label" aria-hidden="true">{label}</span>
      </a>
    </span>
  );
}
