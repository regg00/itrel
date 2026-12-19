import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { LogStep } from "../../i18n/home";
import { playCheck, playPlunge, playTap } from "./sounds";

/* Bencho "Agent run" (Pro licence), adapted for the itrel hero:
   fluid width, IT work instead of code tools, durations in minutes,
   the primary action in the header. One clock `t` drives every reading.
   SSR renders the finished log so the content exists without JS; on
   hydration it resets and plays once the log is seen. */

const DURS = [1600, 1500, 1900, 2600];
const GAP = 320;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const outQuad = (p: number) => 1 - (1 - p) * (1 - p);

type Labels = { title: string; example: string; status: string; cta: string; replay: string; doneText: string; unit: string };

export function AgentRun({ steps, labels, href }: { steps: LogStep[]; labels: Labels; href: string }) {
  const timeline = steps.map((s, i) => {
    const at = 300 + DURS.slice(0, i).reduce((a, d) => a + d + GAP, 0);
    return { ...s, at, dur: DURS[i % DURS.length] };
  });
  const END = timeline[timeline.length - 1].at + timeline[timeline.length - 1].dur + 200;

  const root = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(END);
  const [ready, setReady] = useState(false);
  const [on, setOn] = useState(false);
  const [pick, setPick] = useState<number | null | undefined>(undefined);
  const [gen, setGen] = useState(0);
  const tRef = useRef(END);
  const started = useRef(false);
  /* sound only for a replay the visitor pressed, never for the autoplay */
  const audible = useRef(false);

  /* two tasks are already checked when the log starts, so it never opens empty */
  const T0 = timeline[Math.min(2, timeline.length - 1)].at;
  const start = (from = T0, withSound = false) => {
    started.current = true;
    audible.current = withSound;
    tRef.current = from;
    setT(from);
    setPick(undefined);
    setGen((g) => g + 1);
    setOn(true);
  };

  useLayoutEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) { tRef.current = T0; setT(T0); }
    else started.current = true;
    setReady(true);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // play only once the whole card is on screen; a card taller than the viewport starts when it fills it
    const io = new IntersectionObserver(([e]) => {
      if (started.current || !e.isIntersecting) return;
      const vh = e.rootBounds?.height ?? window.innerHeight;
      if (e.intersectionRatio >= 0.98 || e.intersectionRect.height >= vh * 0.9) start();
    }, { threshold: [0, 0.25, 0.5, 0.75, 0.9, 0.95, 0.98, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!on) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(250, now - last);
      last = now;
      const prev = tRef.current;
      const next = Math.min(END, prev + dt);
      if (audible.current && timeline.some((s) => prev < s.at + s.dur && next >= s.at + s.dur)) playCheck(0.7);
      tRef.current = next;
      setT(next);
      if (next >= END) { setOn(false); return; }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [on]);

  const done = t >= END;
  const running = timeline.findIndex((s) => t >= s.at && t < s.at + s.dur);
  const open = pick !== undefined ? pick : running >= 0 ? running : done ? timeline.length - 1 : null;
  const mins = (ms: number) => `${Math.max(1, Math.round(ms / 60))} ${labels.unit}`;

  return (
    <div className="tlr" ref={root} data-ready={ready || undefined}>
      <div className="tlr-head">
        <div className="tlr-heading">
          <span className="tlr-title">{labels.title}</span>
          <span className="tlr-tag">{labels.example}</span>
        </div>
        <span className="tlr-status"><i aria-hidden="true" />{labels.status}</span>
        <button type="button" className="tlr-replay" aria-label={labels.replay} onClick={() => { playTap(); start(0, true); }}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
            <path d="M7 1.6a5.4 5.4 0 1 1-5.2 6.9.9.9 0 0 1 1.73-.5A3.6 3.6 0 1 0 4.45 4.3H6a.9.9 0 0 1 0 1.8H2.2a.9.9 0 0 1-.9-.9V1.4a.9.9 0 0 1 1.8 0v1.65A5.38 5.38 0 0 1 7 1.6Z" fill="currentColor" />
          </svg>
        </button>
        <a className="tlr-cta" href={href} onPointerDown={() => playPlunge()}>{labels.cta}<svg className="tlr-arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg></a>
      </div>

      <div className="tlr-log">
        {timeline.map((s, i) => {
          if (t < s.at) return null;
          const p = clamp((t - s.at) / s.dur);
          const phase = p >= 1 ? "done" : "run";
          const shown = phase === "done" ? s.lines.length : Math.ceil(outQuad(p) * s.lines.length);
          const isOpen = open === i;
          return (
            <div key={`${gen}-${i}`} className="tlr-item" data-open={isOpen || undefined}>
              <button
                type="button"
                className="tlr-row"
                data-phase={phase}
                aria-expanded={isOpen}
                onClick={() => setPick(isOpen ? null : i)}
              >
                <svg className="tlr-glyph" width="20" height="20" viewBox="0 0 18 18" aria-hidden>
                  <circle className="tlr-track" cx="9" cy="9" r="7.2" />
                  <g className="tlr-spin"><circle className="tlr-arc" cx="9" cy="9" r="7.2" pathLength={1} /></g>
                  <circle className="tlr-disc" cx="9" cy="9" r="9" />
                  <path className="tlr-tick" d="M5.4 9.3l2.4 2.3 4.8-5" pathLength={1} />
                </svg>
                <span className="tlr-name">{s.name}</span>
                <span className="tlr-arg">{s.arg}</span>
                <span className="tlr-badge">{phase === "done" ? s.badge : ""}</span>
                <span className="tlr-dur">{mins(Math.min(t - s.at, s.dur))}</span>
                <svg className="tlr-chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden><path d="M3 2l3.5 3L3 8" /></svg>
              </button>
              <div className="tlr-fold">
                <div className="tlr-fold-in">
                  <div className="tlr-out">
                    {s.lines.map((l, k) => (
                      <div key={k} className="tlr-line" data-mark={l.mark} data-in={k < shown || undefined}>
                        {l.mark === "ok" ? (
                          <svg className="tlr-ok" width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="M2.6 6.3l2.2 2.1 4.6-4.8" /></svg>
                        ) : l.mark ? (
                          <span className="tlr-mark">{l.mark === "-" ? "−" : "+"}</span>
                        ) : null}
                        {l.dim && <span className="tlr-dim">{l.dim}</span>}
                        <span className="tlr-code">{l.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {done && <div key={"end" + gen} className="tlr-end">{labels.doneText}</div>}
      </div>
    </div>
  );
}
