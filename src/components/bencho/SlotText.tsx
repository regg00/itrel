import { useEffect, useRef, useState } from "react";

/* Bencho "Slot text" (Pro licence), adapted: takes its words as a prop and
   inherits the headline's type. Each changing letter rolls a beat after the
   last; letters the two words share stay put. */

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const GAP = 50;
const VARY = 0.6;
const NBSP = " ";
const show = (c: string) => (c === " " ? NBSP : c);
const wobble = (i: number, salt: number) => {
  const n = Math.sin((i + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return (n - Math.floor(n)) * 2 - 1;
};

function face(c: string) {
  const f = document.createElement("span");
  f.className = "slx-face";
  f.textContent = show(c);
  return f;
}
function slot(c: string) {
  const s = document.createElement("span");
  s.className = "slx-slot";
  s.dataset.char = c;
  const sizer = document.createElement("span");
  sizer.className = "slx-sizer";
  sizer.textContent = show(c);
  s.append(sizer, face(c));
  return s;
}
const build = (el: HTMLElement, text: string) => el.replaceChildren(...Array.from(text, slot));

function Slot({ text, stagger, duration }: { text: string; stagger: number; duration: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const timers = useRef<number[]>([]);
  const first = useRef(true);
  /* SSR shows the first word; React never reconciles this html again,
     so the slots the effects build stay theirs */
  const initial = useRef({ __html: text });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    build(el, text);
    return () => timers.current.forEach((t) => clearTimeout(t));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (first.current) { first.current = false; return; }
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
    if (el.dataset.target && el.dataset.target !== Array.from(el.querySelectorAll<HTMLElement>(".slx-slot")).map((s) => s.dataset.char).join("")) build(el, el.dataset.target);
    const cur = Array.from(el.querySelectorAll<HTMLElement>(".slx-slot"));
    const was = cur.map((s) => s.dataset.char ?? "");
    const to = Array.from(text);
    el.dataset.target = text;
    if (was.join("") === text) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { build(el, text); return; }

    const h = Math.ceil(cur[0]?.getBoundingClientRect().height || 30);
    const n = Math.max(was.length, to.length);
    for (let i = cur.length; i < n; i++) { const s = slot(""); el.appendChild(s); cur.push(s); was.push(""); }
    let end = 0;

    for (let i = 0; i < n; i++) {
      const a = was[i] ?? "", b = to[i] ?? "";
      if (a === b) continue;
      const s = cur[i];
      const sizer = s.querySelector<HTMLElement>(".slx-sizer")!;
      const old = s.querySelector<HTMLElement>(".slx-face");
      const w0 = s.getBoundingClientRect().width;
      sizer.textContent = show(b);
      const w1 = sizer.getBoundingClientRect().width;
      const widthMoves = Math.abs(w1 - w0) > 0.5;
      if (widthMoves) s.style.width = `${w0}px`;

      const tail = b === "";
      const len = Math.round(duration * (tail ? 0.75 : 1) * (1 + VARY * 0.45 * wobble(i, 1)));
      const at = tail ? to.length * 0.5 + (i - to.length) * 0.25 : i;
      const delay = Math.max(0, Math.round(at * stagger * (1 + VARY * 0.25 * wobble(i, 2))));
      const tilt = VARY * 5 * wobble(i, 3);
      const roll = `transform ${len}ms ${EASE}`;

      const next = face(b);
      next.style.transform = `translateY(${-h}px) rotate(${tilt.toFixed(2)}deg)`;
      s.appendChild(next);
      void s.offsetWidth;

      if (widthMoves) {
        const wDelay = tail ? delay + Math.round(len * 0.55) : w1 > w0 ? delay : delay + Math.round(len * 0.35);
        const wLen = tail || a === "" ? Math.max(140, Math.round(len * 0.5)) : len;
        timers.current.push(window.setTimeout(() => {
          s.style.transition = `width ${wLen}ms cubic-bezier(0.2, 0, 0, 1)`;
          s.style.width = `${w1}px`;
        }, wDelay));
        end = Math.max(end, wDelay + wLen);
      }
      if (old) {
        timers.current.push(window.setTimeout(() => {
          old.style.transition = roll;
          old.style.transform = `translateY(${h}px) rotate(${(-tilt).toFixed(2)}deg)`;
        }, delay));
      }
      timers.current.push(window.setTimeout(() => {
        next.style.transition = roll;
        next.style.transform = "translateY(0) rotate(0deg)";
      }, delay + GAP));
      end = Math.max(end, delay + GAP + len);
    }
    timers.current.push(window.setTimeout(() => build(el, text), end + 80));
  }, [text]);

  return <span ref={ref} className="slx-text" aria-hidden="true" dangerouslySetInnerHTML={initial.current} />;
}

export function SlotText({ words, every = 2.2, stagger = 40, duration = 340 }: { words: string[]; every?: number; stagger?: number; duration?: number }) {
  const [k, setK] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => { if (!document.hidden) setK((n) => n + 1); }, every * 1000);
    return () => clearInterval(id);
  }, [every]);
  return (
    <span className="slx">
      {words.map((w) => <span key={w} className="slx-room" aria-hidden="true">{w}</span>)}
      <Slot text={words[k % words.length]} stagger={stagger} duration={duration} />
    </span>
  );
}
