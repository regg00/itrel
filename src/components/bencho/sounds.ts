/* Bencho UI sounds (Web Audio, no files). Only ever called from something the
   visitor did: a press, a drag, or a replay they asked for. Never from autoplay. */
type Note = { hz: number; to?: number; ms: number; gain?: number; wave?: OscillatorType; cut?: number; at?: number; atk?: number; noise?: BiquadFilterType; q?: number; glide?: number; lin?: boolean };

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;

function playNotes(notes: readonly Note[], volume = 1) {
  if (typeof window === "undefined" || !("AudioContext" in window)) return;
  ctx ??= new AudioContext();
  const c = ctx;
  if (c.state !== "running") void c.resume();
  if (!noise) {
    noise = c.createBuffer(1, Math.floor(c.sampleRate * 2), c.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const base = c.currentTime + 0.005;
  for (const n of notes) {
    const t0 = base + (n.at ?? 0) / 1000;
    const t1 = t0 + n.ms / 1000;
    const tg = n.glide ? t0 + n.glide / 1000 : t1;
    let src: AudioScheduledSourceNode;
    let head: AudioNode;
    if (n.noise) {
      const s = c.createBufferSource();
      s.buffer = noise;
      s.loop = true;
      const f = c.createBiquadFilter();
      f.type = n.noise;
      f.frequency.setValueAtTime(n.hz, t0);
      if (n.to) f.frequency.exponentialRampToValueAtTime(n.to, tg);
      if (n.q !== undefined) f.Q.value = n.q;
      s.connect(f);
      src = s;
      head = f;
    } else {
      const o = c.createOscillator();
      o.type = n.wave ?? "sine";
      o.frequency.setValueAtTime(n.hz, t0);
      if (n.to) o.frequency.exponentialRampToValueAtTime(n.to, tg);
      src = o;
      head = o;
    }
    const g = c.createGain();
    const atk = Math.min((n.atk ?? 4) / 1000, (n.ms / 1000) * 0.6);
    const peak = (n.gain ?? 0.05) * volume;
    g.gain.setValueAtTime(0.0001, t0);
    if (n.lin) g.gain.linearRampToValueAtTime(peak, t0 + atk);
    else g.gain.exponentialRampToValueAtTime(peak, t0 + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t1);
    let tail: AudioNode = head;
    if (n.cut) {
      const f = c.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = n.cut;
      head.connect(f);
      tail = f;
    }
    tail.connect(g).connect(c.destination);
    if (n.noise) (src as AudioBufferSourceNode).start(t0, Math.random() * 1.5);
    else src.start(t0);
    src.stop(t1 + 0.02);
  }
}

/* Pick: a flow card picked up */
export const playPick = (v = 1) => playNotes([{ hz: 245, ms: 41, gain: 0.044, wave: "square", cut: 2400, atk: 6 }], v);
/* Tick: a flow card set down */
export const playTick = (v = 1) => playNotes([{ hz: 196, to: 130, ms: 150, gain: 0.07, wave: "sine", cut: 900 }], v);
/* Tap: the flow Run pill, the log replay */
export const playTap = (v = 1) => playNotes([{ hz: 168, ms: 95, gain: 0.028, wave: "sine", cut: 480, atk: 14 }], v);
/* Crest: every flow step done after a Run the visitor pressed */
export const playCrest = (v = 1) => playNotes([{ hz: 344, ms: 147, gain: 0.042, wave: "square", cut: 2400, atk: 55 }], v);
/* Check: a log task closing during a replay the visitor pressed */
export const playCheck = (v = 1) => playNotes([{ hz: 370, ms: 90, gain: 0.055, wave: "square", cut: 2400, atk: 10 }], v);
/* Settle: the contact card arriving after the visitor taps it */
/* Check's note, stepped up a scale (A3 B3 C#4 E4) so each finished flow step climbs toward Crest */
export const playStep = (i: number, v = 1) =>
  playNotes([{ hz: 220 * 2 ** ([0, 2, 4, 7][Math.min(i, 3)] / 12), ms: 90, gain: 0.05, wave: "square", cut: 2400, atk: 10 }], v);

export const playSettle = (v = 1) => playNotes([{ hz: 262, to: 247, ms: 320, gain: 0.036, wave: "sine", cut: 920, atk: 30 }], v);
/* Plunge: the primary actions (start a project, contact) */
export const playPlunge = (v = 1) => playNotes([
  { hz: 4000, ms: 7, gain: 0.078, noise: "bandpass", q: 8, atk: 1 },
  { hz: 2700, ms: 7, gain: 0.039, noise: "bandpass", q: 2, atk: 1 },
  { hz: 71.3, to: 65.41, glide: 15, ms: 1470, gain: 0.018, atk: 110, lin: true },
  { hz: 142.6, to: 130.82, glide: 15, ms: 1334, gain: 0.0088, atk: 110, lin: true },
  { hz: 4800, ms: 7, gain: 0.042, noise: "bandpass", q: 8, atk: 1, at: 90 },
  { hz: 3240, ms: 7, gain: 0.021, noise: "bandpass", q: 2, atk: 1, at: 90 },
], v);
