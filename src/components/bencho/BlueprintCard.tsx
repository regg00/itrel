import { type CSSProperties, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { playSettle } from "./sounds";

/* Bencho "Blueprint loader" (Pro licence), adapted into Régis's contact card.
   The card is laid out first and the plan is read off it (one bar per line of
   text, one dashed box per marked piece), so the drawing always lands where the
   card will. SSR renders the finished card; on hydration it hides, then draws
   once when the card is on screen. A tap replays it, with a sound. */

const DRAW = 1800;
const WIPE = 800;
const G = 12;

type Rule = { x: number; y: number; w: number; h: number; i: number };
type Box = { x: number; y: number; w: number; h: number; r: number; i: number };
type Beat = "rest" | "plan" | "reveal" | "done";

export type CardText = {
  initials: string; photo?: string; name: string; role: string; status: string; bio: string;
  stats: [string, string][]; place: string; replay: string;
};

export function BlueprintCard({ text }: { text: CardText }) {
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [plan, setPlan] = useState<{ rules: Rule[]; boxes: Box[]; w: number; h: number } | null>(null);
  const [beat, setBeat] = useState<Beat>("done");
  const timers = useRef<number[]>([]);
  const uid = useId().replace(/:/g, "");
  const dots = `bpl-dots-${uid}`, soft = `bpl-soft-${uid}`, blur = `bpl-blur-${uid}`;

  useLayoutEffect(() => {
    const c = card.current;
    if (!c) return;
    const measure = () => {
      const base = c.getBoundingClientRect();
      const s = base.width / c.offsetWidth || 1;
      const rel = (r: DOMRect) => ({ x: (r.left - base.left) / s, y: (r.top - base.top) / s, w: r.width / s, h: r.height / s });
      const rules: Rule[] = [];
      const boxes: Box[] = [];
      let i = 0;
      c.querySelectorAll<HTMLElement>("[data-bp-text]").forEach((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const lines = new Map<number, DOMRect>();
        for (const r of Array.from(range.getClientRects())) {
          if (r.width < 2) continue;
          const key = Math.round(r.top);
          const had = lines.get(key);
          lines.set(key, had ? new DOMRect(Math.min(had.left, r.left), had.top, Math.max(had.right, r.right) - Math.min(had.left, r.left), had.height) : r);
        }
        for (const r of lines.values()) {
          const b = rel(r);
          rules.push({ x: b.x, y: b.y + b.h / 2, w: b.w, h: Math.max(6, Math.min(10, Math.round(b.h / 2))), i: i++ });
        }
      });
      c.querySelectorAll<HTMLElement>("[data-bp-box]").forEach((el) => {
        const b = rel(el.getBoundingClientRect());
        const cr = getComputedStyle(el).borderTopLeftRadius;
        const r = Math.min(b.w / 2, b.h / 2, cr.endsWith("%") ? Infinity : parseFloat(cr) || 0);
        boxes.push({ ...b, r, i: i++ });
      });
      setPlan({ rules, boxes, w: c.offsetWidth, h: c.offsetHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(c);
    let live = true;
    document.fonts?.ready.then(() => { if (live) measure(); });
    if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) setBeat("rest");
    return () => { live = false; ro.disconnect(); };
  }, []);

  const clear = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = []; };
  const draw = (withSound: boolean) => {
    drawn.current = true;
    clear();
    setBeat("rest");
    timers.current.push(window.setTimeout(() => setBeat("plan"), 60));
    timers.current.push(window.setTimeout(() => { setBeat("reveal"); if (withSound) playSettle(); }, 60 + DRAW));
    timers.current.push(window.setTimeout(() => setBeat("done"), 60 + DRAW + WIPE));
  };

  /* draws once, the first time most of the card is on screen */
  const drawn = useRef(false);
  const armed = plan !== null && beat === "rest";
  useEffect(() => {
    const el = root.current;
    if (!el || !armed || drawn.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !drawn.current) { drawn.current = true; io.disconnect(); draw(false); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [armed]);
  useEffect(() => clear, []);

  const per = plan ? (DRAW * 0.7) / Math.max(1, plan.rules.length + plan.boxes.length) : 0;

  return (
    <div ref={root} className="bpl" data-beat={beat} title={text.replay} onClick={() => { if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) draw(true); }}>
      {plan && (
        <svg className="bpl-plan" width={plan.w} height={plan.h} viewBox={`0 0 ${plan.w} ${plan.h}`} aria-hidden="true">
          <defs>
            <pattern id={dots} width={G} height={G} patternUnits="userSpaceOnUse">
              <circle cx={G / 2} cy={G / 2} r="1" className="bpl-dot" />
            </pattern>
            <filter id={blur} filterUnits="userSpaceOnUse" x="-160" y="-160" width={plan.w + 320} height={plan.h + 320}>
              <feGaussianBlur stdDeviation="22" />
            </filter>
            <mask id={soft} maskUnits="userSpaceOnUse" x="-160" y="-160" width={plan.w + 320} height={plan.h + 320}>
              <rect x="-64" y="-64" width={plan.w + 128} height={plan.h + 128} rx="72" fill="#fff" filter={`url(#${blur})`} />
            </mask>
          </defs>
          <rect className="bpl-grid" x="-132" y="-132" width={plan.w + 264} height={plan.h + 264} fill={`url(#${dots})`} mask={`url(#${soft})`} />
          <g className="bpl-frame">
            <rect x="0.5" y="0.5" width={plan.w - 1} height={plan.h - 1} rx="20" />
            <g mask={`url(#${soft})`}>
              <line x1="-132" y1="0.5" x2={plan.w + 132} y2="0.5" className="bpl-guide" />
              <line x1="-132" y1={plan.h - 0.5} x2={plan.w + 132} y2={plan.h - 0.5} className="bpl-guide" />
              <line x1="0.5" y1="-132" x2="0.5" y2={plan.h + 132} className="bpl-guide" />
              <line x1={plan.w - 0.5} y1="-132" x2={plan.w - 0.5} y2={plan.h + 132} className="bpl-guide" />
            </g>
            <text x={plan.w / 2} y={plan.h + 18} textAnchor="middle" className="bpl-label">{`${Math.round(plan.w)} × ${Math.round(plan.h)}`}</text>
          </g>
          {plan.rules.map((r) => (
            <g key={`r${r.i}`} className="bpl-rule" style={{ "--d": `${200 + r.i * per}ms` } as CSSProperties}>
              <rect x={r.x} y={r.y - r.h / 2} width={r.w} height={r.h} rx={r.h / 2} />
              <rect className="bpl-caret" x={r.x + r.w + 4} y={r.y - r.h / 2 - 2} width="2" height={r.h + 4} rx="1" />
            </g>
          ))}
          {plan.boxes.map((b) => (
            <g key={`b${b.i}`} className="bpl-box" style={{ "--d": `${200 + b.i * per}ms` } as CSSProperties}>
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.r} />
            </g>
          ))}
        </svg>
      )}

      <div ref={card} className="bpl-card">
        <div className="bpl-head">
          <span className="bpl-face" data-bp-box aria-hidden="true">{text.photo ? <img src={text.photo} alt="" width={56} height={56} /> : text.initials}</span>
          <span className="bpl-status" data-bp-box><i aria-hidden="true" />{text.status}</span>
        </div>
        <div className="bpl-who">
          <b data-bp-text>{text.name}</b>
          <span data-bp-text>{text.role}</span>
        </div>
        <p className="bpl-bio" data-bp-text>{text.bio}</p>
        <div className="bpl-counts">
          {text.stats.map(([n, l]) => <span key={l} data-bp-text><b>{n}</b> {l}</span>)}
        </div>
        <p className="bpl-place" data-bp-text>{text.place}</p>
      </div>
    </div>
  );
}
