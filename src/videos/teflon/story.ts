// Timeline of the Teflon short: shots timed to audio/words.json (151 words, 62.96 s),
// camera grammar from the Kentang v3 template: continuous slow push-ins; symmetric ease-in-out glides ~23 f;
// big reframes are cuts; impacts are 7-frame kicks that flip sign every frame; no hand-held float.
// Years shown on screen: 1938 (shot 2) and 1954 (shot 9); "TEFLON" is a big card too (Bridge.tsx).
// Places (v3 world coords, ground y = D0 = 6): DuPont lab around SQUARE [0, D0, 50] (bench, shelves, pipes),
// 1954 kitchen around FIELD [180, D0, 70] (stove + wajan, table, shelves of pans).
export const FPS = 30;
export const TOTAL = 1889; // ceil(62.96 * 30)
export const D0 = 6.0; // ground height (m)
export const SQUARE: V3 = [0, D0, 50]; // DuPont lab bench
export const LAB_BENCH: V3 = [0, D0, 50]; // lab bench + gas cylinder
export const LAB_SHELF: V3 = [-3.5, D0, 54.5]; // shelf where the TFE cylinder is stored overnight
export const LAB_PIPES: V3 = [4.8, D0, 46.8]; // Manhattan pipes + valve wheels
export const LAB_SCALE: V3 = [3.2, D0, 52.5]; // weighing scale
export const FIELD: V3 = [180, D0, 70]; // 1954 kitchen centre
export const KITCHEN_STOVE: V3 = [180, D0, 70]; // stove + wajan
export const KITCHEN_TABLE: V3 = [175.5, D0, 66]; // kitchen table
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;
const lin = (pts: [number, number][], x: number) => {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return pts[pts.length - 1][1];
};

// ---------------- bridge physics (kept from the Kentang v3 template; INERT in the Teflon world) ----------------
// The chain bridge is never in frame here, and bridgeState() always returns zeros — poseBridge() just holds
// the deck/chains at rest every frame, exactly as the Kentang potato world did. Kept so world.ts poseBridge()
// (verbatim from the template) keeps compiling; nothing in the Teflon staging reads these values.
export const HALF = 27;
export const FILES = [-1.65, -0.55, 0.55, 1.65];
export const ROW_GAP = 1.3;
export const COUNT = 74;
export const PARK: V3 = [70, D0, -75];
export const GATE: V3 = [150, D0, 48];
export const front = (tau: number) => 26 - 1.6 * (tau - 4.4);
export const marchPhase = (tau: number) => ((tau % 1) + 1) % 1;
export const SNAP = 55.66;
export const DROP0 = 36.35, DROP1 = 36.95;
export const amp = (tau: number) =>
  lin([[14.85, 0], [17.8, 0.07], [21.4, 0.13], [27.4, 0.26], [33.0, 0.46], [SNAP, 0.55], [SNAP + 0.35, 0.0]], tau);
export const stomp = (tau: number) => lin([[21.4, 1.0], [27.4, 1.35], [33, 1.5]], tau);
export const shapeZ = (z: number) => (Math.abs(z) < HALF ? Math.cos((Math.PI * z) / (2 * HALF)) : 0);
export const dropW = (z: number) => smooth((20 - z) / 26);
export const dropU = (tau: number) => (tau < DROP0 ? 0 : Math.min(1, ((tau - DROP0) / (DROP1 - DROP0)) ** 2));
export const DROP_H = 6.6;
export type BridgeState = { bounce: number; drop: number; snap: number; collapsed: boolean };
export const deckY = (z: number, b: BridgeState) => D0 + b.bounce * shapeZ(z) - b.drop * DROP_H * dropW(z);
// near-left anchorage where the bolt lives (kept for world.ts; inert in the Teflon world)
export const ANCHOR: V3 = [-2.7, D0 + 0.62, -37];
export const snapEnd = (snap: number): V3 => {
  const u = easeOut(snap);
  return [ANCHOR[0] - 0.6 * u, ANCHOR[1] + 5.5 * u - 2.0 * u * u, ANCHOR[2] + 4.5 * u];
};
/** Teflon world is static: no deck bounce, no collapse, no snap */
export const bridgeState = (id: number, t: number): BridgeState => ({ bounce: 0, drop: 0, snap: 0, collapsed: false });

// ---------------- shots (frames from words.json; sentence ends: 163/334/520/610/686/821/1004/1076/1310/1378/1558/1763/1886) ----------------
export type Light = "day" | "golden" | "night";
export type ShotDef = { id: number; a: number; b: number; light: Light; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 164, light: "golden", tau: (t) => t }, // HOOK: golden lab, Plunkett + Rebok at the bench, heavy cylinder
  { id: 2, a: 164, b: 335, light: "day", tau: (t) => t }, // 1938: lab wide, Plunkett makes refrigerant, TFE cylinder on the bench
  { id: 3, a: 335, b: 521, light: "day", tau: (t) => t }, // SEMALAM: cylinder stored on the shelf overnight
  { id: 4, a: 521, b: 687, light: "day", tau: (t) => t }, // KERAN DIBUKA: nothing comes out; cylinder weighed, weight unchanged
  { id: 5, a: 687, b: 822, light: "golden", tau: (t) => t }, // DIBALIK: cylinder flipped, white slippery powder pours out
  { id: 6, a: 822, b: 1005, light: "day", tau: (t) => t }, // PADATAN: the gas turned itself into a solid, unnoticed
  { id: 7, a: 1005, b: 1311, light: "day", tau: (t) => t }, // DIUJI: heat-proof, nothing sticks; Plunkett keeps the failed tube
  { id: 8, a: 1311, b: 1559, light: "golden", tau: (t) => t }, // TEFLON: named, then secret Manhattan pipes + valve wheels
  { id: 9, a: 1559, b: 1764, light: "day", tau: (t) => t }, // 1954: Grégoire's kitchen, wajan coated, non-stick pan is born
  { id: 10, a: 1764, b: TOTAL, light: "golden", tau: (t) => t }, // TWIST: crane up over the kitchen, shelves of pans everywhere
];
/** crossfades (frames) at place changes; a white 4-frame flash just before the "1938" year card (f 262) */
export const XFADE: Record<number, number> = { 9: 8 };
export const FLASH_AT = 258;

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** layers to draw at frame f: base shot, plus the next shot fading in during a crossfade */
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};

// ---------------- camera ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
/** reference camera ease: symmetric smootherstep (attack = release, ~10 f each on a 23 f move) */
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
/** push-in factor since f0: the subject grows ~rate per frame; `punch` raises it (with 8 f soft edges) for the first n frames */
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
/** dolly push: camera slides toward the look point by factor k */
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
/** zoom push (camera stays put, for lenses next to walls/houses): tan(fov/2) shrinks by k */
const zoom = (pos: V3, look: V3, fov: number, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos, look, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k), ...rest });

// ---- framings (f -> camera); each pushes in from the frame its key starts ----
// shot 1 (hook, golden lab): wide of Plunkett + Rebok at the bench -> MS of the two + heavy cylinder
const S1a = (f: number) => dolly([-6, D0 + 2.6, 42], [0, D0 + 1.4, 50], pushK(f, 0, 0.0025), { fov: 44 });
const S1b = (f: number) => dolly([-3.5, D0 + 1.8, 45.5], [0, D0 + 1.5, 50], pushK(f, 40, 0.002), { fov: 40, roll: -0.03 });
// NOTE (fix 2 Des, run 46830444272 QA): S1b lama [-2.5,...] membuat Plunkett geser keluar frame kanan
// (f100 setengah wajah, f150 3/4 keluar) karena lintasan dolly hampir sejajar sumbu pandang di x=-1.5.
// camcheck.py (proyeksi pinhole, terverifikasi vs frame asli f60/f100/f150): x=-3.5 -> P NDC +0.18
// di f164 (tepi +0.92..-0.42, utuh), tabung -0.78 (utuh). Rebok tetap di luar frame selama S1b
// (sudah begitu di render lama: R NDC -1.24 di f60) — VO f40-164 soal Plunkett + tabung.
// shot 2 (1938 lab): wide from the other side -> MS Plunkett at the bench -> CU of the TFE cylinder
const S2a = (f: number) => dolly([6, D0 + 3, 42.5], [-1, D0 + 1.5, 51], pushK(f, 164, 0.002), { fov: 46 });
const S2b = (f: number) => dolly([-3.5, D0 + 1.9, 45], [-1.5, D0 + 1.6, 50], pushK(f, 240, 0.002), { fov: 38 });
const S2c = (f: number) => dolly([1.5, D0 + 1.6, 46.5], [0.5, D0 + 1.1, 49.5], pushK(f, 300, 0.002, 0.006, 30), { fov: 36 });
// shot 3 (overnight): cylinder on the shelf, wide -> CU of the valve
const S3a = (f: number) => dolly([-4, D0 + 2, 48], [-3.5, D0 + 1.4, 54.5], pushK(f, 335, 0.002), { fov: 42 });
const S3b = (f: number) => dolly([-5.2, D0 + 1.7, 50.5], [-3.5, D0 + 1.3, 54.5], pushK(f, 430, 0.0025), { fov: 34 });
// shot 4 (tap opened): valve CU -> cut to the scale CU on "ditimbang" (f ~634)
const S4a = (f: number) => dolly([2.2, D0 + 1.6, 46.8], [0.3, D0 + 1.2, 49.8], pushK(f, 521, 0.002), { fov: 36 });
const S4b = (f: number) => dolly([4.5, D0 + 1.8, 49], [3.2, D0 + 1.0, 52.5], pushK(f, 600, 0.0025), { fov: 36 });
// shot 5 (flipped): MS of the bench as Plunkett flips the cylinder -> cut to the powder pouring out (f ~769, "keluarlah")
const S5a = (f: number) => dolly([-3, D0 + 1.9, 45.5], [0, D0 + 1.3, 50], pushK(f, 687, 0.002), { fov: 40 });
const S5b = (f: number) => dolly([1.2, D0 + 1.4, 47.5], [0, D0 + 0.9, 50], pushK(f, 760, 0.0025), { fov: 34 });
// shot 6 (solid): powder pile + Plunkett examining -> cut to the powder CU on "padatan" (f ~924)
const S6a = (f: number) => dolly([-2.5, D0 + 2, 45], [0, D0 + 1.0, 50], pushK(f, 822, 0.002), { fov: 42 });
const S6b = (f: number) => dolly([1, D0 + 1.3, 47.8], [0, D0 + 0.85, 50], pushK(f, 920, 0.0025), { fov: 34 });
// shot 7 (tested): test bench wide -> flame CU on "tahan panas" (f ~1217) -> Plunkett grin CU
const S7a = (f: number) => dolly([-4, D0 + 2, 44.5], [0, D0 + 1.2, 50], pushK(f, 1005, 0.002), { fov: 42 });
const S7b = (f: number) => dolly([1.5, D0 + 1.5, 47.5], [0, D0 + 1.1, 50], pushK(f, 1150, 0.002), { fov: 36 });
const S7c = (f: number) => dolly([-2, D0 + 1.8, 46], [-1, D0 + 1.6, 50], pushK(f, 1230, 0.0025), { fov: 34 });
// shot 8 (Teflon + Manhattan): Plunkett holds the powder up -> cut to the pipes set on "bom atom" (f ~1460) -> valve-wheel CU
const S8a = (f: number) => dolly([-3, D0 + 1.9, 45.5], [0, D0 + 1.5, 50], pushK(f, 1311, 0.002), { fov: 40 });
const S8b = (f: number) => dolly([5, D0 + 2.2, 42], [4.8, D0 + 1.4, 46.8], pushK(f, 1420, 0.002), { fov: 42 });
const S8c = (f: number) => dolly([6.5, D0 + 1.7, 44.5], [4.8, D0 + 1.3, 46.8], pushK(f, 1500, 0.0025), { fov: 34 });
// shot 9 (1954 kitchen): wide of stove + Grégoire & Colette -> CU of the wajan on the stove -> Grégoire holds the pan up
const S9a = (f: number) => dolly([172, D0 + 2.6, 60], [180, D0 + 1.4, 70], pushK(f, 1559, 0.0025), { fov: 44 });
const S9b = (f: number) => dolly([177, D0 + 1.8, 65], [180, D0 + 1.1, 70], pushK(f, 1640, 0.002, 0.006, 30), { fov: 36 });
const S9c = (f: number) => dolly([178, D0 + 1.7, 65.5], [180, D0 + 1.5, 70], pushK(f, 1700, 0.0025), { fov: 36, roll: 0.03 });
// shot 10 (twist): crane-up wide over the kitchen, shelves of pans
const S10a = (f: number) => dolly([170, D0 + 8, 56], [182, D0 + 1, 72], pushK(f, 1764, 0.0016), { fov: 46 });

const CAMS: Record<number, Key[]> = {
  1: [
    { f: 0, s: S1a },
    { f: 40, dur: 30, s: S1b },
  ],
  2: [
    { f: 164, s: S2a },
    { f: 240, dur: 18, s: S2b },
    { f: 300, dur: 20, s: S2c },
  ],
  3: [
    { f: 335, s: S3a },
    { f: 430, dur: 24, s: S3b },
  ],
  4: [
    { f: 521, s: S4a },
    { f: 600, cut: true, s: S4b }, // cut on "ditimbang"
  ],
  5: [
    { f: 687, s: S5a },
    { f: 760, cut: true, s: S5b }, // cut on "keluarlah"
  ],
  6: [
    { f: 822, s: S6a },
    { f: 920, cut: true, s: S6b }, // cut on "padatan"
  ],
  7: [
    { f: 1005, s: S7a },
    { f: 1150, cut: true, s: S7b }, // cut on "tahan panas"
    { f: 1230, cut: true, s: S7c }, // cut on "ternyata" (grin)
  ],
  8: [
    { f: 1311, s: S8a },
    { f: 1420, cut: true, s: S8b }, // cut on "bom atom"
    { f: 1500, cut: true, s: S8c }, // cut on "korosif"
  ],
  9: [
    { f: 1559, s: S9a },
    { f: 1640, cut: true, s: S9b }, // cut on "melapisinya"
    { f: 1700, cut: true, s: S9c }, // cut on "lahirlah"
  ],
  10: [{ f: 1764, s: S10a }],
};

// impact kicks: the image offset flips sign every frame, decays to 0 in 7 f; they start on the first frame
// at/after the event. Two kicks: the powder pours out (25.62 s, f 769) and the pan is born (57.12 s, f 1714).
const KICKS: [number, number][] = [[25.62, 1.2], [57.12, 1.0]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(T(f));
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};
/** frame at which the current key's move has finished (for picking billboard views per key, not per frame) */
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};

// ---------------- lens: depth of field + foreground framing ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
const eyesAt = (x: number, z: number) => (f: number): V3 => [x, D0 + 1.6, z];
export const DOF: Dof[] = [
  { f: 0, cInf: 12, focus: eyesAt(0, 50) }, // hook MS: the two men sharp, lab soft
  { f: 40, dur: 30, cInf: 14, focus: eyesAt(0, 50) },
  { f: 164, cInf: 0 }, // lab wide (establishing)
  { f: 240, dur: 18, cInf: 10, focus: eyesAt(-1.5, 50) }, // Plunkett at the bench
  { f: 300, dur: 20, cInf: 12, focus: () => [0.5, D0 + 1.1, 49.5] }, // TFE cylinder CU
  { f: 335, cInf: 0 }, // shelf wide
  { f: 430, dur: 24, cInf: 12, focus: () => [-3.5, D0 + 1.3, 54.5] }, // valve CU
  { f: 521, cInf: 12, focus: () => [0.3, D0 + 1.2, 49.8] }, // tap CU
  { f: 600, cInf: 12, focus: () => [3.2, D0 + 1.0, 52.5] }, // scale CU
  { f: 687, cInf: 0 }, // flip wide
  { f: 760, cInf: 14, focus: () => [0, D0 + 0.9, 50] }, // powder pouring CU
  { f: 822, cInf: 0 }, // powder pile wide
  { f: 920, cInf: 14, focus: () => [0, D0 + 0.85, 50] }, // powder CU
  { f: 1005, cInf: 0 }, // test bench wide
  { f: 1150, cInf: 12, focus: () => [0, D0 + 1.1, 50] }, // flame CU
  { f: 1230, cInf: 14, focus: eyesAt(-1, 50) }, // Plunkett grin CU
  { f: 1311, cInf: 10, focus: eyesAt(0, 50) }, // naming MS
  { f: 1420, cInf: 0 }, // pipes wide
  { f: 1500, cInf: 12, focus: () => [4.8, D0 + 1.3, 46.8] }, // valve wheel CU
  { f: 1559, cInf: 0 }, // kitchen wide
  { f: 1640, cInf: 12, focus: () => [180, D0 + 1.1, 70] }, // wajan CU
  { f: 1700, cInf: 14, focus: eyesAt(180, 70) }, // Grégoire holds the pan
  { f: 1764, cInf: 0 }, // twist wide
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
/** what the lens focuses on (DOF): the DOF table's focus point, else the camera look point */
export const focusAt = (id: number, f: number): V3 => {
  const d = dofAt(f);
  return d.focus ? d.focus(f) : camAt(id, f).look;
};

/** near framing objects: none (lab/kitchen framings are kept clear of the lens) */
export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [];
