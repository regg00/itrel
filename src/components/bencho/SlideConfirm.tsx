import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { playBloom, playHush, playTick } from "./sounds";

/* Bencho "Slide to confirm" (MIT), adapted as the ticket's send control.
   Push the handle to the end: it unfurls over the track and calls onConfirm.
   If onConfirm resolves false (a missing field, a failed send) the handle
   folds back to the start. A plain click (or Enter, Space, a screen reader's
   double-tap) confirms too, and `check` runs first so an incomplete form
   never unfurls. Sounds follow the Bencho demo: Tick on
   the grab, Bloom on the commit, Hush when the handle goes back. Drag is followed on the window, so a
   release anywhere ends it. */

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const H = 56;
const PAD = 4;
const GRIP = H - PAD * 2;

export function SlideConfirm({
  label, name, busyLabel, check, onConfirm, width = 300, corner = H / 2, speed = 50,
}: {
  label: string; name: string; busyLabel: string; check: () => boolean; onConfirm: () => Promise<boolean>; width?: number; corner?: number; speed?: number;
}) {
  const [done, setDone] = useState(false);
  const [held, setHeld] = useState(false);
  const [hot, setHot] = useState(false);
  const track = useRef<HTMLDivElement | null>(null);
  const grip = useRef<{ id: number; grab: number } | null>(null);
  const alive = useRef(true);
  const moved = useRef(false);
  const busy = useRef(false);

  const x = useMotionValue(0);
  // the offset the handle had when it committed; width = GRIP + (anchor - x) keeps the right edge still
  const anchor = useMotionValue(0);
  const pulse = useMotionValue(1);
  const shown = useMotionValue(1);

  const span = clamp(Math.round(width), 220, 380);
  const TRAVEL = span - PAD * 2 - GRIP;
  const r = clamp(corner, 0, H / 2);
  const gripR = Math.max(0, r - PAD);

  const stiff = 260 + (clamp(speed, 0, 100) / 100) * 640;
  const spring = { type: "spring" as const, stiffness: stiff, damping: 2 * Math.sqrt(stiff * 0.9), mass: 0.9 };
  const home = { ...spring, damping: 2 * Math.sqrt(stiff * 0.9) * 0.62 };

  const loose = useRef<(() => void) | null>(null);
  const live = useRef<{ move: (e: PointerEvent) => void; up: (e: PointerEvent) => void }>({ move: () => {}, up: () => {} });
  useEffect(() => () => { alive.current = false; loose.current?.(); }, []);

  // iOS can still claim a moving finger for page scroll despite touch-action; a non-passive touchmove keeps it on the handle
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const hold = (e: TouchEvent) => { if (grip.current) e.preventDefault(); };
    el.addEventListener("touchmove", hold, { passive: false });
    return () => el.removeEventListener("touchmove", hold);
  }, []);

  const watch = () => {
    loose.current?.();
    const onMove = (e: PointerEvent) => live.current.move(e);
    const onUp = (e: PointerEvent) => { live.current.up(e); loose.current?.(); };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    loose.current = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      loose.current = null;
    };
  };

  const seen = useTransform(x, (v) => clamp(v, 0, TRAVEL));
  const wide = useTransform([seen, anchor], ([v, a]: number[]) => GRIP + clamp(a - v, 0, TRAVEL));
  const over = useTransform(x, (v) => Math.max(0, -v));
  const squash = useTransform(over, (o) => 1 - Math.min(0.08, o / 110));
  const wash = useTransform(seen, (v) => v + GRIP);
  const say = useTransform(seen, [0, TRAVEL * 0.55], [1, 0]);
  const arrow = useTransform([seen, shown], ([v, on]: number[]) => on * clamp(1 - (v - TRAVEL * 0.55) / (TRAVEL * 0.4), 0, 1));
  const swell = hot && !held && !done ? 1.03 : 1;
  const sx = useTransform(squash, (q) => q * swell);
  const sy = useTransform(squash, (q) => (1 / q) * swell);

  const local = (clientX: number) => {
    const box = track.current?.getBoundingClientRect();
    if (!box) return 0;
    return (clientX - box.left) / (box.width / span || 1);
  };

  // the unfurl played backwards: the right edge sweeps home to the start
  const reset = () => {
    playHush();
    busy.current = false;
    setDone(false);
    animate(shown, 1, { duration: 0.22, delay: 0.12 });
    animate(anchor, 0, { type: "spring", stiffness: 380, damping: 34, mass: 0.9 });
  };

  const finish = async () => {
    if (busy.current) return;
    if (!check()) { playHush(); animate(x, 0, home); return; }
    busy.current = true;
    playBloom();
    setDone(true);
    anchor.set(x.get());
    animate(shown, 0, { duration: 0.16 });
    animate(x, 0, spring);
    animate(pulse, [1, 0.974, 1], { duration: 0.42, times: [0, 0.62, 1], ease: [0.33, 0.55, 0.2, 1], delay: 0.1 });
    const ok = await onConfirm();
    if (!ok && alive.current) reset();
  };

  const down = (e: React.PointerEvent) => {
    if (done) return;
    e.stopPropagation();
    // the offset is taken at the press: a finger's first pointermove can arrive after the touch slop, and those pixels would be lost
    grip.current = { id: e.pointerId, grab: local(e.clientX) - x.get() };
    moved.current = false;
    setHeld(true);
    playTick();
    try { track.current?.setPointerCapture(e.pointerId); } catch { /* not a live pointer */ }
    watch();
  };
  const move = (e: PointerEvent) => {
    const g = grip.current;
    if (!g || g.id !== e.pointerId) return;
    const at = local(e.clientX);
    x.set(clamp(at - g.grab, 0, TRAVEL));
    if (x.get() > 3) moved.current = true;
  };
  const up = (e: PointerEvent) => {
    if (!grip.current) return;
    grip.current = null;
    try { track.current?.releasePointerCapture?.(e.pointerId); } catch { /* never captured */ }
    setHeld(false);
    // the click that follows this pointerup must not commit a drag that fell short
    setTimeout(() => { moved.current = false; }, 0);
    // within half a handle of the end counts: a thumb covers the handle and lifts a few pixels early
    if (x.get() >= TRAVEL - GRIP / 2) { x.set(TRAVEL); void finish(); }
    else { if (x.get() > 2) playHush(); animate(x, 0, home); }
  };
  live.current = { move, up };

  // pointer capture sends a mouse click to the track; keys and assistive tech click the grip and bubble here
  const click = () => {
    if (busy.current || moved.current) return;
    x.set(TRAVEL);
    void finish();
  };

  return (
    <div className="sld" style={{ width: span, height: H }}>
      <motion.div className="sld-track" ref={track} style={{ borderRadius: r, scale: pulse }} data-held={held || undefined} data-done={done || undefined} onPointerDown={down} onClick={click}>
        <motion.i className="sld-wash" aria-hidden="true" style={{ width: wash, borderRadius: gripR }} />
        <motion.span className="sld-say" style={{ opacity: say }} aria-hidden="true">{label}</motion.span>
        <motion.button
          type="button"
          className="sld-grip"
          onPointerEnter={() => setHot(true)}
          onPointerLeave={() => setHot(false)}
          aria-label={done ? busyLabel : name}
          aria-disabled={done || undefined}
          style={{ x: seen, scaleX: sx, scaleY: sy, width: wide, borderRadius: gripR }}
        >
          <motion.span className="sld-arrow" style={{ opacity: arrow }} aria-hidden="true"><ArrowRight size={20} strokeWidth={2} /></motion.span>
          <motion.span className="sld-done" aria-hidden="true" initial={false} animate={{ opacity: done ? 1 : 0, scale: done ? 1 : 0.7 }} transition={{ duration: 0.16, ease: [0.33, 0.55, 0.2, 1] }}>
            <i className="sld-spin" />{busyLabel}
          </motion.span>
        </motion.button>
      </motion.div>
    </div>
  );
}
