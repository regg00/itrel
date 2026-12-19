import { type PointerEvent as RPE, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Check, ListChecks, LifeBuoy, Phone, Play, Rocket, Search } from "lucide-react";
import type { FlowNode } from "../../i18n/home";
import { playCrinkle, playMajor, playPick, playTap, playTick } from "./sounds";

/* Bencho "Flow canvas" (Pro licence), adapted: the five steps of an itrel
   mandate. It runs once when it scrolls into view, the Run pill replays it,
   and every step can be dragged with the wires following. The 740px canvas
   is scaled to fit its column; the drag divides by that scale. Under 720px
   the same diagram turns portrait: the steps stack in a zigzag, wires run
   top to bottom, and dragging is off so a swipe scrolls the page. */

type Id = "call" | "diag" | "plan" | "build" | "run";
type Pt = { x: number; y: number };

const W = 740;
const H = 340;
const TOP = 52;
const NW = 176;
const PORT_Y = 23;

const START: Record<Id, Pt> = {
  call: { x: 0, y: 96 },
  diag: { x: 188, y: 16 },
  plan: { x: 376, y: 138 },
  build: { x: 564, y: 24 },
  run: { x: 564, y: 176 },
};
/* portrait: wider steps, ports on the top and bottom edges, 24px in from the left */
const WN = 304;
const NWN = 256;
const NH = 102;
const GAP = 32;
const START_N: Record<Id, Pt> = {
  call: { x: 16, y: 0 },
  diag: { x: 48, y: NH + GAP },
  plan: { x: 16, y: 2 * (NH + GAP) },
  build: { x: 48, y: 3 * (NH + GAP) },
  run: { x: 16, y: 4 * (NH + GAP) },
};
const HN = TOP + 4 * (NH + GAP) + NH;
const MQ = "(max-width: 720px)";
const EDGES: [Id, Id][] = [["call", "diag"], ["diag", "plan"], ["plan", "build"], ["plan", "run"]];
const ORDER: Id[] = ["call", "diag", "plan", "build", "run"];
const ICON: Record<Id, ReactNode> = { call: <Phone />, diag: <Search />, plan: <ListChecks />, build: <Rocket />, run: <LifeBuoy /> };

const NODE_T: Record<Id, [number, number]> = { call: [0, 520], diag: [1000, 1840], plan: [2320, 2860], build: [3340, 3980], run: [3340, 4120] };
const EDGE_T: [number, number][] = [[520, 1000], [1840, 2320], [2860, 3340], [2860, 3340]];
const END = 4120;
/* steps that finish before the last one; the last one lands on END and gets Major */
const STEP_DONE = ORDER.map((id) => NODE_T[id][1]).filter((v) => v < END);
const HOLD = 1800;
const FADE = 420;

const inOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function wire(a: Pt, b: Pt, bend: number, narrow = false): [Pt, Pt, Pt, Pt] {
  if (narrow) {
    const p0 = { x: a.x + 24, y: a.y + NH };
    const p3 = { x: b.x + 24, y: b.y };
    const dy = Math.max(14, (p3.y - p0.y) * (0.15 + bend / 100));
    // a wire that skips a step bows into the left gutter, clear of the step it passes
    const bow = p3.y - p0.y > NH ? -28 : 0;
    return [p0, { x: p0.x + bow, y: p0.y + dy }, { x: p3.x + bow, y: p3.y - dy }, p3];
  }
  const p0 = { x: a.x + NW, y: a.y + PORT_Y };
  const p3 = { x: b.x, y: b.y + PORT_Y };
  const dx = Math.max(18, Math.abs(p3.x - p0.x) * (0.15 + bend / 100));
  return [p0, { x: p0.x + dx, y: p0.y }, { x: p3.x - dx, y: p3.y }, p3];
}
function at(c: [Pt, Pt, Pt, Pt], u: number): Pt {
  const m = 1 - u;
  const a = m * m * m, b = 3 * m * m * u, d = 3 * m * u * u, e = u * u * u;
  return { x: a * c[0].x + b * c[1].x + d * c[2].x + e * c[3].x, y: a * c[0].y + b * c[1].y + d * c[2].y + e * c[3].y };
}
const pathOf = (c: [Pt, Pt, Pt, Pt]) => `M${c[0].x} ${c[0].y}C${c[1].x} ${c[1].y} ${c[2].x} ${c[2].y} ${c[3].x} ${c[3].y}`;

type Labels = { name: string; steps: string; run: string; running: string; done: string };

export function FlowCanvas({ nodes, labels, bend = 55 }: { nodes: Record<Id, FlowNode>; labels: Labels; bend?: number }) {
  const frame = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [narrow, setNarrow] = useState(false);
  const [pos, setPos] = useState<Record<Id, Pt>>(START);
  const w = narrow ? WN : W;
  const h = narrow ? HN : H;
  const [held, setHeld] = useState<Id | null>(null);
  const [t, setT] = useState<number | null>(null);
  const run = useRef<{ raf: number; t0: number } | null>(null);
  const autoran = useRef(false);

  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / w)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);

  useLayoutEffect(() => {
    const mq = window.matchMedia(MQ);
    const sync = () => { setNarrow(mq.matches); setPos(mq.matches ? START_N : START); };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const stop = () => { if (run.current) cancelAnimationFrame(run.current.raf); run.current = null; };
  useEffect(() => stop, []);

  /* withSound: the visitor pressed Run, so the end of the run may answer with a sound */
  const start = (withSound = false) => {
    stop();
    const r = { raf: 0, t0: performance.now() };
    let chimed = !withSound;
    run.current = r;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let step = withSound && !reduce ? 0 : STEP_DONE.length;
    const tick = (now: number) => {
      if (run.current !== r) return;
      const tl = now - r.t0;
      if (tl >= END + HOLD + FADE) { setT(null); run.current = null; return; }
      while (step < STEP_DONE.length && tl >= STEP_DONE[step]) { step++; playCrinkle(0.8); }
      if (!chimed && tl >= END) { chimed = true; playMajor(); }
      setT(reduce && tl < END ? END : tl);
      r.raf = requestAnimationFrame(tick);
    };
    setT(0);
    r.raf = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting) && !autoran.current) { autoran.current = true; start(); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fade = t === null ? 0 : 1 - clamp((t - END - HOLD) / FADE);
  const nodeState = (id: Id): "idle" | "run" | "done" => {
    if (t === null) return "idle";
    const [a, b] = NODE_T[id];
    return t < a ? "idle" : t < b ? "run" : "done";
  };
  const edgeP = (i: number) => (t === null ? 0 : inOut(clamp((t - EDGE_T[i][0]) / (EDGE_T[i][1] - EDGE_T[i][0]))));
  const running = t !== null && t < END;
  const finished = t !== null && t >= END;

  const drag = useRef<{ id: Id; sx: number; sy: number; ox: number; oy: number; s: number } | null>(null);
  const onDown = (id: Id) => (e: RPE) => {
    if (e.button !== 0 || narrow) return;
    const el = root.current;
    if (!el) return;
    const s = el.getBoundingClientRect().width / el.offsetWidth || 1;
    drag.current = { id, sx: e.clientX, sy: e.clientY, ox: pos[id].x, oy: pos[id].y, s };
    setHeld(id);
    playPick();
    e.preventDefault();
  };
  useEffect(() => {
    if (!held) return;
    const move = (e: PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const x = clamp(d.ox + (e.clientX - d.sx) / d.s, 0, W - NW);
      const y = clamp(d.oy + (e.clientY - d.sy) / d.s, 0, H - TOP - 104);
      setPos((p) => ({ ...p, [d.id]: { x, y } }));
    };
    const up = () => { drag.current = null; setHeld(null); playTick(0.8); };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [held]);

  const label = running ? labels.running : finished && fade > 0.5 ? labels.done : labels.run;

  return (
    <div className="fcv-frame" ref={frame} style={{ maxWidth: w, aspectRatio: `${w} / ${h}` }}>
      <div className="fcv" ref={root} data-held={held || undefined} data-narrow={narrow || undefined} style={{ width: w, height: h, transform: `scale(${scale})` }}>
        <div className="fcv-head">
          <div className="fcv-name">
            <b>{labels.name}</b>
            <span>{labels.steps}</span>
          </div>
          <button type="button" className="fcv-run" data-busy={running || undefined} onClick={() => { if (!running) { playTap(); start(true); } }}>
            <span className="fcv-run-mark" key={label}>
              {running ? <span className="fcv-spin" /> : label === labels.done ? <Check strokeWidth={3} /> : <Play fill="currentColor" />}
            </span>
            <span className="fcv-run-word" key={"w" + label}>{label}</span>
          </button>
        </div>
        <div className="fcv-canvas" style={{ width: w, height: h - TOP }}>
          <svg className="fcv-wires" width={w} height={h - TOP} viewBox={`0 0 ${w} ${h - TOP}`} aria-hidden>
            {EDGES.map(([a, b], i) => {
              const c = wire(pos[a], pos[b], bend, narrow);
              const p = edgeP(i);
              const d = pathOf(c);
              const bead = at(c, p);
              return (
                <g key={i}>
                  <path className="fcv-wire" d={d} />
                  <path className="fcv-ink" d={d} pathLength={1} style={{ strokeDashoffset: 1 - p, opacity: fade }} />
                  {p > 0 && p < 1 && <circle className="fcv-bead" cx={bead.x} cy={bead.y} r={4.5} />}
                </g>
              );
            })}
          </svg>
          {ORDER.map((id) => {
            const n = nodes[id];
            const st = nodeState(id);
            const lit = st !== "idle" && fade > 0;
            return (
              <div
                key={id}
                className="fcv-node"
                data-id={id}
                data-state={st}
                data-held={held === id || undefined}
                style={{ transform: `translate(${pos[id].x}px, ${pos[id].y}px)`, zIndex: held === id ? 5 : 1 }}
                onPointerDown={onDown(id)}
              >
                <div className="fcv-node-in">
                  <span className="fcv-port" data-side="in" data-lit={id !== "call" && lit ? "" : undefined} />
                  <span className="fcv-port" data-side="out" data-lit={id !== "build" && id !== "run" && st === "done" && fade > 0 ? "" : undefined} />
                  <div className="fcv-top">
                    <span className="fcv-icon">{ICON[id]}</span>
                    <b>{n.title}</b>
                    <span className="fcv-status" style={{ opacity: st === "idle" ? 1 : fade }}>
                      {st === "run" ? <span className="fcv-spin" /> : st === "done" ? <span className="fcv-tick"><Check strokeWidth={3} /></span> : <span className="fcv-dot" />}
                    </span>
                  </div>
                  <div className="fcv-well">
                    {n.rows.map(([k, v]) => (
                      <div className="fcv-row" key={k}><span>{k}</span><em>{v}</em></div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
