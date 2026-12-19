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
/* Major: a C major chord that swells in and rings, for every flow step done after a Run the visitor pressed */
export const playMajor = (v = 1) =>
  playNotes([
    { hz: 285.2, to: 261.63, glide: 15, ms: 1580, gain: 0.019, atk: 110, lin: true },
    { hz: 570.4, to: 523.26, glide: 15, ms: 1433, gain: 0.0096, atk: 110, lin: true },
    { hz: 1140.7, to: 1046.52, glide: 15, ms: 1183, gain: 0.0011, atk: 110, lin: true },
    { hz: 427.3, to: 392, glide: 15, ms: 1620, gain: 0.016, atk: 110, lin: true },
    { hz: 854.6, to: 784, glide: 15, ms: 1469, gain: 0.008, atk: 110, lin: true },
    { hz: 718.6, to: 659.25, glide: 15, ms: 1470, gain: 0.012, atk: 110, lin: true },
    { hz: 1437.2, to: 1318.5, glide: 15, ms: 1334, gain: 0.006, atk: 110, lin: true },
  ], v);
/* Check: a log task closing during a replay the visitor pressed */
export const playCheck = (v = 1) => playNotes([{ hz: 370, ms: 90, gain: 0.055, wave: "square", cut: 2400, atk: 10 }], v);
/* Settle: the contact card arriving after the visitor taps it */
/* Crinkle: four quick paper crinkles, for each finished flow step */
export const playCrinkle = (v = 1) =>
  playNotes([
    { hz: 3400, ms: 22, gain: 0.05, at: 0, q: 2, noise: "bandpass", atk: 1 },
    { hz: 2600, ms: 18, gain: 0.04, at: 34, q: 2, noise: "bandpass", atk: 1 },
    { hz: 4200, ms: 16, gain: 0.035, at: 61, q: 2, noise: "bandpass", atk: 1 },
    { hz: 3000, ms: 24, gain: 0.045, at: 92, q: 2, noise: "bandpass", atk: 1 },
  ], v);

export const playBoing = (v = 1) =>
  playNotes([
    { hz: 260, to: 430, ms: 70, gain: 0.045, wave: "sine", atk: 3, glide: 40 },
    { hz: 430, to: 350, ms: 60, gain: 0.02, wave: "sine", at: 42, atk: 3 },
  ], v);

/* Glint: a bright glassy tick, for picking a ticket chip */
export const playGlint = (v = 1) =>
  playNotes([
    { hz: 2270, to: 2080, ms: 30, gain: 0.04, atk: 1, glide: 10 },
    { hz: 3370, to: 3100, ms: 26, gain: 0.032, atk: 1 },
    { hz: 4200, ms: 18, gain: 0.04, noise: "bandpass", q: 1.2, atk: 1 },
    { hz: 520, to: 420, ms: 30, gain: 0.0096, atk: 1 },
  ], v);

/* Paid: two bright notes rising a fifth, for the ticket landing */
export const playPaid = (v = 1) =>
  playNotes([
    { hz: 587, ms: 170, gain: 0.05, wave: "sine", cut: 2600, atk: 5 },
    { hz: 880, ms: 460, gain: 0.046, wave: "sine", cut: 2800, atk: 6, at: 95 },
    { hz: 1760, ms: 300, gain: 0.009, wave: "sine", atk: 8, at: 100 },
  ], v);

/* Bloom: two notes a fifth apart, for the slide handle unfurling over its track */
export const playBloom = (v = 1) =>
  playNotes([
    { hz: 196, to: 174, ms: 360, gain: 0.042, wave: "sine", cut: 880, atk: 36 },
    { hz: 294, to: 262, ms: 300, gain: 0.014, wave: "sine", cut: 1100, atk: 48, at: 24 },
  ], v);

/* Hush: a falling note, for the slide handle going back to the start */
export const playHush = (v = 1) => playNotes([{ hz: 330, to: 247, ms: 88, gain: 0.03, wave: "sine", cut: 720, atk: 8 }], v);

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
