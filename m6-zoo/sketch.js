// 每張圖在「蛾的座標系」裡的位置：[左, 上, 寬, 高]
// 轉身用的連續畫面：每張圖裡有 15 格，每格多轉 12 度
const TURN = {"shadeV": [-0.48, 2.8, 0.96, 0.72], "shadeM": [-0.48, 2.8, 0.96, 0.72], "shadeonV": [-0.48, 2.8, 0.96, 0.72], "shadeonM": [-0.48, 2.8, 0.96, 0.72], "cloakS": [-0.66, 2.0, 1.68, 1.88], "mouthV": [-0.32, 1.74, 0.64, 0.54], "cloakV": [-0.62, 2.0, 1.24, 1.88], "headV": [-0.24, 2.36, 0.48, 0.56], "headSV": [-0.24, 2.36, 0.48, 0.56], "collarV": [-0.62, 2.44, 1.24, 0.94], "collarBV": [-0.62, 2.44, 1.24, 0.94], "collarBM": [-0.62, 2.44, 1.24, 0.94], "antV": [-0.98, 2.56, 1.96, 0.66]};
const META = {"shadeRB": [-0.48, 2.8, 0.96, 0.72], "shadeonRB": [-0.48, 2.8, 0.96, 0.72], "shin": [-0.05, 0.05, 0.10, 0.45], "palmR": [-0.15, 0.14, 0.30, 0.34], "gripR": [-0.15, 0.14, 0.30, 0.34], "mouthT": [-0.24, 1.74, 0.48, 0.54], "mouthO": [-0.24, 1.74, 0.48, 0.54], "foreN": [-0.05, 0.05, 0.10, 0.51], "hand": [-0.15, 0.14, 0.30, 0.34], "palm1": [-0.15, 0.14, 0.30, 0.34], "palm2": [-0.15, 0.14, 0.30, 0.34], "grip1": [-0.15, 0.14, 0.30, 0.34], "grip2": [-0.15, 0.14, 0.30, 0.34], "collarRB": [-0.46, 2.44, 1.08, 0.94], "antL": [-0.98, 2.56, 0.98, 0.6600000000000001], "antR": [0.0, 2.56, 0.98, 0.6600000000000001], "upper": [-0.08, 0.06, 0.16, 0.48], "teethU": [-0.27, 0.13, 0.54, 0.22], "teethD": [-0.27, 0.09, 0.54, 0.22], "handset": [-0.42, 0.16, 0.84, 0.36], "clock": [-0.38, 0.52, 0.76, 0.9], "brush": [-0.17, 0.46, 0.34, 0.92], "shade": [-0.44, 2.78, 0.9199999999999999, 0.6799999999999997], "shadeon": [-0.44, 2.78, 0.9199999999999999, 0.6799999999999997], "head": [-0.24, 2.36, 0.48, 0.5599999999999998], "headc": [-0.24, 2.36, 0.48, 0.5599999999999998], "headS": [-0.24, 2.36, 0.48, 0.5599999999999998], "headcS": [-0.24, 2.36, 0.48, 0.5599999999999998], "cloak": [-0.62, 2.0, 1.24, 1.88], "collar": [-0.46, 2.44, 1.08, 0.94], "collarB": [-0.46, 2.44, 1.08, 0.94]};
// 物件放在房間裡的圖層：[x, y, 寬, 高]（舞台像素）
const PATCH = {"fg_living": [0.0, 571.33, 308.67, 328.67], "fgsh_living": [6.67, 233.33, 817.33, 666.67], "ob_phone": [951.33, 460.67, 112.67, 34.0], "sh_phone": [964.67, 465.33, 178.67, 125.33], "fg_bath": [65.33, 648.0, 151.33, 251.33], "fgsh_bath": [13.33, 442.0, 586.0, 458.0], "ob_brush": [844.0, 415.33, 24.67, 54.67], "sh_brush": [770.0, 308.0, 230.67, 216.67], "ob_teeth": [1174.0, 526.0, 42.67, 27.33], "sh_teeth": [1177.33, 536.0, 57.33, 23.33], "fg_bed": [94.0, 718.0, 163.33, 174.0], "fgsh_bed": [7.33, 258.0, 480.67, 642.0], "ob_shade": [336.0, 160.67, 158.67, 113.33], "sh_shade": [170.67, 194.0, 483.33, 279.33], "ob_clock": [980.67, 520.0, 60.67, 81.33], "sh_clock": [978.0, 552.0, 145.33, 80.0], "ob_base": [925.33, 467.33, 164.67, 312.67], "ob_gram": [278.67, 331.33, 194.67, 242.67], "bedfront": [1149.33, 622.0, 411.33, 240.0]};

// ─────────────────────────────────────────────
// THE HUMAN WORSHIPPER：可以操控的剪紙偶（p5.js）
// 1. 設定  2. 聲音  3. 蛾的身體  4. 每個物件的行為  5. 畫面  6. 操作
// ─────────────────────────────────────────────

// ── 1. 設定 ──
const W = 1600, H = 900;      // 房間的大小
const V = W * 9 / 21;         // 鏡頭看到的高度：畫面固定 21:9
const U = 242;                // 蛾的 1 單位 = 幾個像素
const FLOOR = 792;            // 腳踩的高度
const SPEED = 240;            // 走路速度
const MIRROR = { x: 1248.6, y: 422, rx: 105, ry: 233, stand: 1354, z: -.35 };   // 鏡面位置、照鏡子時站哪裡、鏡面離牠多遠（房間單位）
const AIR = .08;              // 環境音的音量：0 是關掉，1 是最大聲
const BRUSH = 13.5;           // 刷牙來回的速度，聲音也照這個節奏
const LEAVE = 90;             // 展場用：玩到一半離開，幾秒後重新開始
// 三個房間。dim 是亮度（紅, 綠, 藍），越小越暗；left / right 是門通往哪裡
const ROOMS = {
  bath:   { dim: '236,238,234', right: 'living', floor: 'tile' },
  living: { dim: '239,235,229', left: 'bath', right: 'bed', floor: 'wood' },
  bed:    { dim: '236,232,226', left: 'living', floor: 'wood', max: 1034 },   // max：右邊是床，走不過去
};
const ORDER = ['bath', 'living', 'bed'];
// 物件：x, y 是畫面上的位置，rx, ry 是可以點的範圍，stand 是牠站在哪裡，far 是在遠處的縮放
// kind：wear = 會長在身上；hold = 用完放回去；use = 不拿起來，直接互動
const ITEMS = {
  brush:  { room: 'bath',   kind: 'wear', x: 848.6, y: 461.5, rx: 62,  ry: 82, stand: 672, far: 0.434, a: .13 },
  teeth:  { room: 'bath',   kind: 'wear', x: 1192,  y: 538.5, rx: 60,  ry: 64,  stand: 1020, far: 0.333, a: -.12 },
  record: { room: 'living', kind: 'use',  x: 376,   y: 450, rx: 125, ry: 150, stand: 588 },
  phone:  { room: 'living', kind: 'hold', x: 1007.3, y: 475, rx: 74, ry: 88, stand: 842, far: .571, a: 0 },
  shade:  { room: 'bed',    kind: 'wear', x: 418.5, y: 211, rx: 104, ry: 92,  stand: 508, far: .92, a: 0 },
  clock:  { room: 'bed',    kind: 'hold', x: 1011.7, y: 565, rx: 60, ry: 66,  stand: 846, far: 0.395, a: 0 },
  bed:    { room: 'bed',    kind: 'use',  x: 1330,  y: 630, rx: 235, ry: 190, stand: 1034 },
};
// 只會發出聲音的東西
const BED = { x: 1204, y: 594, deep: 12 };      // 手按在棉被的哪裡、會陷多深（像素）
const TOYS = { duck: { room: 'bath', x: 477, y: 552, rx: 34, ry: 28 } };
const NAMES = Object.keys(ITEMS);
let lang = 'zh';
const T = () => STORY[lang];     // 目前語言的文字

const img = {}, keys = new Set();
let ready = false, place = 'living', trans = null, moth, act, night, glow, idle, last, ended, hover = null, slow = 0;
let flagsReady = false, started = false, drops = [], spots = [], rings = [], nextDrip = 5, grain = [], worn, lensA, lensB, lensC;
let cloth, clothG, puppet, pg, twin, wg, tiny, tg;     // 先把蛾畫在另一張畫布，影子和鏡子才能重複使用
const EYE = 480;              // 鏡頭平常的高度
const cam = { x: W / 2, y: EYE, z: 1 };
let dusk = false;             // 碰過床之後，天就黑了
let intro = null, veil = 0;      // 前導動畫：t = 過了幾秒；veil = 結束後那片黑還剩多少
let opening = null;           // 開場的燈泡：t < 0 是等人拉繩，之後是拉下去過了幾秒
let film = 1;                 // 畫面縮放
const $ = id => document.getElementById(id);
const lerpTo = (a, b, speed, dt) => a + (b - a) * (1 - Math.exp(-speed * dt));
const ease = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function reset(toTitle = true) {
  for (const n of NAMES) Object.assign(ITEMS[n], { taken: false, worn: false, done: false, mix: 0, count: 0, again: 0 });
  moth = { x: 790, vel: 0, goal: null, then: null, walk: 0, step: 0, tilt: 0, lean: 0, crouch: 0, sway: 0, jaw: 0, twitch: 0,
    high: 0, hatA: 0, hatV: 0, hatY: 0, hatW: 0, flat: 0, flatV: 0, sit: 0, z: 0, sag: 0, blink: 0, nextBlink: 2, eyes: true, handL: [-.40, .86], handR: [.40, .86], shake: 0, pull: 0, spin: 0, turn: 0, tug: 0, nod: 0, press: 0, b1: 0, v1: 0, b2: 0, v2: 0, holdL: { k: 0, x: 0, y: 0, A: 0 }, holdR: { k: 0, x: 0, y: 0, A: 0 } };
  dusk = false; act = null; flagsReady = false; trans = null; stopLoops(); goTabs('living'); night = 0; glow = 0; idle = 0; last = null; ended = false;
  $('end').classList.remove('on'); setTimeout(() => { if (!ended) $('end').classList.remove('gone'); }, 2000); showBelief(); clearTimeout(reset.t); drops = []; spots = []; rings = [];
  opening = toTitle ? { t: -1, drop: 0, hover: false } : null; if (toTitle) { started = false; say(''); if (location.hash === '#start' || matchMedia('(prefers-reduced-motion:reduce)').matches) { intro = null; $('start').classList.add('on'); } else { intro = { t: 0, out: 0 }; $('start').classList.remove('on'); } document.body.classList.toggle('intro', !!intro); } else begin();
}
// 按下開始：標題淡出，字幕進場
function begin() {
  wake(); started = true; idle = 0; $('start').classList.remove('on'); loopOn('air', 0); if (loops.air) { const v = loops.air.g.gain, t = ac.currentTime; v.cancelScheduledValues(t); v.setValueAtTime(v.value, t); v.linearRampToValueAtTime(AIR, t + 7); };
  reset.t = setTimeout(() => { if (!started) return; say(T().legend); reset.t = setTimeout(() => { if (started && !act) say(T().hint, false, 2500); }, 5600); }, 1300);
}
// 字幕只排一行：太長就把字縮小一點
function fitCaption() { const c = $('caption'); c.style.fontSize = ''; if (innerWidth <= 820) return; let z = parseFloat(getComputedStyle(c).fontSize); while (c.scrollWidth > c.clientWidth + 1 && z > 12) c.style.fontSize = (z -= .5) + 'px'; }
const thought = t => /^\*[^]*\*$/.test(t);      // *這樣* 寫的是牠自己的聲音
const cc = t => { const own = thought(t); if (own) t = t.slice(1, -1); t = t.trim().replace(/^[（(]([^]*)[）)]$/, '$1').replace(/[。.]$/, ''); if (lang === 'en') t = own ? t.replace(/^(?!I\b)./, c => c.toLowerCase()) : t.toLowerCase(); return t && (own ? t : `[${t}]`); };
// 字幕：淡入、停留、自己淡出（stay = true 時會一直留著）
function say(text, stay = false, ms = 2600 + text.length * (lang === 'zh' ? 130 : 55)) {
  const c = $('caption'); clearTimeout(say.t); clearTimeout(say.u); say.stay = stay; if (c.dataset.now === text && text) return; c.dataset.now = text; c.classList.remove('on');
  say.t = setTimeout(() => { c.textContent = cc(text); c.classList.toggle('own', thought(text)); if (!text) return; fitCaption(); c.classList.add('on'); if (!stay) say.u = setTimeout(() => { c.classList.remove('on'); c.dataset.now = ''; }, ms); }, 420);
}
const doneCount = () => NAMES.filter(n => ITEMS[n].done).length;
function goTabs(p) { place = p; for (const b of document.querySelectorAll('#rooms button')) b.setAttribute('aria-current', b.dataset.room === p); }
// 換場景：淡出 → 換房間 → 從門口走進來
function goRoom(to, side) { if (trans || act || ended || to === place) return; const right = side ? side === 'right' : ORDER.indexOf(to) > ORDER.indexOf(place); trans = { t: 0, to, right }; moth.goal = moth.then = null; SOUND.door(); }
function showBelief(v = doneCount() * 14) { $('belief').innerHTML = `${T().belief}<b>${v}%</b>`; }

// ── 2. 聲音（檔案在 sounds.js，先用程式合成好的）──
let ac, volume = 1, soundOn = true, master, loops = {}; const buf = {};
function wake() {
  try {
    if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.connect(ac.destination);
      for (const k in SOUND_DATA) { const b = atob(SOUND_DATA[k]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); ac.decodeAudioData(u.buffer, d => { buf[k] = d; }, () => {}); } }
    if (ac.state === 'suspended') ac.resume(); master.gain.value = soundOn ? volume ** 1.6 : 0;
  } catch (e) {}
}
function play(k, vol = 1, vary = 0, loop = false) {
  if (!ac || !buf[k]) return null; const s = ac.createBufferSource(), g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null;
  s.buffer = buf[k]; s.loop = loop; s.playbackRate.value = 1 + (Math.random() - .5) * vary; g.gain.value = vol * (vary ? .85 + Math.random() * .3 : 1); s.connect(g);
  if (p) { p.pan.value = Math.max(-.6, Math.min(.6, (moth.x - 800) / 1300)); g.connect(p); p.connect(master); } else g.connect(master); s.start(); return { s, g };
}
const pick = (k, n) => k + Math.floor(Math.random() * n);
const SOUND = {
  click() { play('pull', .9, .08); }, clack() { play(pick('clack', 5), .9, .07); },
  scrub(n) { play('scrub' + (n % 2 + 2 * Math.floor(Math.random() * 3)), .28, .06); },
  duck() { play(pick('duck', 3), .75, .05); },
  step(k = 1) { play(pick(ROOMS[place].floor, 6), .34 * k, .10); if (ROOMS[place].floor === 'wood' && Math.random() < .13) play(pick('board', 2), .16, .1); }, line() { play('line', .9); }, hum() { play('hum', 1); }, door() { play(pick('door', 2), .34, .05); },
  grab(n) { play(n === 'teeth' ? 'splash' : n === 'phone' ? 'pickup' : 'put', .6, .06); }, put(n) { play(n === 'phone' ? 'hangup' : 'put', .8, .04); },
};
function loopOn(k, vol) { if (!loops[k]) loops[k] = play(k, vol, 0, k === 'ring' || k === 'air'); }
// 停止循環音；slow 秒數 > 0 時像唱片被拖慢一樣停下來
function loopOff(k, slow = .03) { const l = loops[k]; delete loops[k]; if (!l) return; if (k === 'ring') play('ringend', .6); const t = ac.currentTime; if (slow > .2) { l.s.playbackRate.setValueAtTime(1, t); l.s.playbackRate.linearRampToValueAtTime(.12, t + slow); } l.g.gain.setValueAtTime(l.g.gain.value, t + slow * .7); l.g.gain.linearRampToValueAtTime(0, t + slow); l.s.stop(t + slow + .02); }
function stopLoops() { for (const k in loops) if (k !== 'air') loopOff(k); }

// ── 3. 蛾的身體 ──
// 依照圖片原本的位置畫，並繞著 (px, py) 旋轉
function part(g, name, px, py, angle = 0, dy = 0) {
  const [x, y, w, h] = META[name];
  g.save(); g.translate(px * U, -(py + dy) * U); g.rotate(angle);
  g.drawImage(img[name], (x - px) * U, -(y - py) * U, w * U, h * U); g.restore();
}
// 把一張圖放到 (x, y)
function put(g, name, x, y, angle = 0, s = 1, cx = 0, cy = 0) {
  const [l, t, w, h] = META[name];
  g.save(); g.translate(x * U, -y * U); g.rotate(angle); g.scale(s, s);
  g.drawImage(img[name], (l - cx) * U, -(t - cy) * U, w * U, h * U); g.restore();
}
// 手臂：知道肩膀和手腕要去哪裡，反推手肘的位置（IK）
const swing = (x, y, a, s = 1) => { const c = Math.cos(a), k = Math.sin(a); return [(x * c + y * k) * s, (y * c - x * k) * s]; };
const nearAngle = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
function elbow(sx, sy, tx, ty, side, b) {
  const a = .36; let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy) || .001; const m = Math.min(d, a + b - .01); dx *= m / d; dy *= m / d; d = Math.max(m, b - a + .02);
  const base = Math.atan2(dy, dx), k = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1)), e1 = base + k, e2 = base - k, th = side * Math.cos(e1) > side * Math.cos(e2) ? e1 : e2;   // 手肘永遠朝外
  return [sx + Math.cos(th) * a, sy + Math.sin(th) * a, sx + dx, sy + dy];
}
// 手從斗篷兩側伸出來：上臂在斗篷後面，手肘以下在斗篷前面。
// spin 是身體轉了幾度；px 把身體上的一點換算成轉身後在畫面上的左右位置
const view = { c: 1, s: 0, mirror: false }, px = (x, z = 0) => x * view.c - z * view.s, SIDE = { L: -1, R: 1 };
const nearer = (x, z) => (view.mirror ? -1 : 1) * (z * view.c + x * view.s);      // 轉身後離我們多近（大於 0 = 在身體前面）
function solveArm(s, sy) {
  const side = SIDE[s], sx = .17 * side, h = moth['hand' + s], q = moth['hold' + s];
  let [ex, ey, hx, hy] = elbow(sx, sy, h[0], h[1], side, .52), n = Math.hypot(hx - ex, hy - ey) || .001, wx = ex + (hx - ex) / n * .42, wy = ey + (hy - ey) / n * .42, A = Math.atan2(ex - hx, ey - hy) + side * .10;
  if (q.k > .01) { const o = swing(0, .115, q.A); wx += (q.x + o[0] - wx) * q.k; wy += (q.y + o[1] - wy) * q.k; A = nearAngle(A, q.A, q.k); [ex, ey, wx, wy] = elbow(sx, sy, wx, wy, side, .42); }
  const o = swing(0, .115, A), P = Math.atan2(view.c * Math.sin(A), Math.cos(A)), o2 = swing(0, .115, P), W2 = [px(wx, .12), wy]; q.at = [W2[0] - o2[0], wy - o2[1], P]; q.raw = [wx - o[0], wy - o[1]];
  q.arm = [px(sx), sy, px(ex, .03), ey, ...W2]; q.lay = 0;
  q.cross = 0;
  if (s === 'R' && moth.high > .005 && view.c > .95) {
    const u = moth.high, A0 = q.arm, dx = A0[4] - A0[0], dy = A0[5] - A0[1], d = Math.hypot(dx, dy) || .001, v = clamp((.36 * .36 + d * d - .42 * .42) / (2 * d), -.36, .36), h = Math.sqrt(Math.max(0, .36 * .36 - v * v)), f = dx > 0 ? 1 : -1, w = u * step01(.05, .30, dx);
    A0[2] += (A0[0] + dx / d * v - dy / d * h * f - A0[2]) * w; A0[3] += (A0[1] + dy / d * v + dx / d * h * f - A0[3]) * w;
  }
  if (s === 'R' && act && act.name === 'record' && view.c > .95) {      // 橫過身體時，肩膀在領子底下，整條手臂都在斗篷前面
    const A0 = q.arm, c = q.cross = 1 - step01(-.12, .30, A0[4]), S = [A0[0] + (.165 - A0[0]) * c, A0[1] + .19 * c], e1 = elbow(S[0], S[1], A0[4], A0[5], 1, .42), dx = A0[4] - S[0], dy = A0[5] - S[1], d = Math.hypot(dx, dy) || .001, h = Math.sqrt(Math.max(.0004, .39 * .39 - Math.min(d / 2, .385) ** 2));
    let nx = -dy / d, ny = dx / d; if (ny > 0) { nx = -nx; ny = -ny; }      // 手肘往下垂的那一側
    const E = [S[0] + dx * .47 + nx * h, S[1] + dy * .47 + ny * h]; q.arm = [S[0], S[1], e1[0] + (E[0] - e1[0]) * c, e1[1] + (E[1] - e1[1]) * c, A0[4], A0[5]];
  }
  if (moth.sit > .001 && !view.mirror) {      // 坐著：肩膀跟著上身，兩隻手平放在腿上
    const Z = seated(), A0 = q.arm, k = moth.sit, [x0, y0] = Z.torso(sx * (1 - .1 * k), sy + .10 * step01(.1, .6, k), .02 * k), w = step01(.12, .72, k), rest = [A0[4] + (x0 - A0[0]), A0[5] + (y0 - A0[1])], goal = s === 'R' ? Z.thigh(.17, .74, .185) : Z.thigh(-.15, .82, .225);
    const hx = rest[0] + (goal[0] - rest[0]) * w, hy = rest[1] + (goal[1] - rest[1]) * w, a2 = nearAngle(A, s === 'R' ? 1.12 : 1.02, w), o3 = swing(0, .115, a2), tx = hx + o3[0] * w, ty = hy + o3[1] * w;
    const e1 = elbow(x0, y0, tx, ty, side, .42), e2 = elbow(x0, y0, tx, ty, 1, .42), ex = e1[0] + (e2[0] - e1[0]) * w, ey = e1[1] + (e2[1] - e1[1]) * w, wx = e1[2], wy = e1[3];      // 手肘從往外張，慢慢收到身體旁邊
    q.arm = [x0, y0, ex, ey, wx, wy]; q.at = [wx - o3[0], wy - o3[1], a2]; q.raw = [wx - o3[0], wy - o3[1]]; q.lay = w;
  }
}
function bone(g, name, x1, y1, x2, y2, len) { g.save(); g.translate(x1 * U, -y1 * U); g.rotate(Math.atan2(-(x2 - x1), -(y2 - y1))); g.scale(1, Math.max(.12, Math.hypot(x2 - x1, y2 - y1) / len)); put(g, name, 0, 0); g.restore(); }
const upper = (g, s) => { const a = moth['hold' + s].arm; bone(g, 'upper', a[0], a[1], a[2], a[3], .36); };
const lower = (g, s) => {
  const q = moth['hold' + s], a = q.arm.slice(), k = 0;
  g.save();
  bone(g, 'foreN', a[2], a[3], a[4], a[5], .42); g.restore(); const n = q.k > .8 ? 'palm2' : q.k > .4 ? 'palm1' : 'hand', c = s === 'R' ? dip() : 0; if (c < 1) { g.globalAlpha = 1 - c * c; palm(g, s, n); g.globalAlpha = 1; } if (c > 0) { g.globalAlpha = c; palm(g, s, 'palmR'); g.globalAlpha = 1; } };
function palm(g, s, name) { const [x, y, A] = moth['hold' + s].at; g.save(); g.translate(x * U, -y * U); g.rotate(A); if ((s === 'L') !== (view.c < 0)) g.scale(-1, 1); g.scale(1 - .34 * (moth['hold' + s].lay || 0), 1); put(g, name, 0, 0, 0, .94); g.restore(); }
// 伸手進杯子的程度：1 = 手指收成一束
const dip = () => act && act.name === 'teeth' && act.first ? ease((act.t - .12) / .3) * (1 - ease((act.t - LIFT - .02) / .24)) : 0;
const fingers = g => { const c = dip(); if (c > 0) { g.globalAlpha = c; palm(g, 'R', 'gripR'); g.globalAlpha = 1; if (c > .5) return; } for (const s of ['L', 'R']) { const k = moth['hold' + s].k; if (k > .4) palm(g, s, k > .8 ? 'grip2' : 'grip1'); } };
// 床面的凹陷：把手下面那一小塊布往下拉彎，再補上凹洞裡的陰影和往外散開的皺褶
const dentC = document.createElement('canvas'), dg = dentC.getContext('2d'); dentC.width = 540; dentC.height = 252;
function dent(p) {
  const im = img.room_bed, S = im.width / W, X = 1124, Y = 566, D = BED.deep * p, g = dg, cx = BED.x, cy = BED.y;
  g.setTransform(3, 0, 0, 3, -X * 3, -Y * 3); g.clearRect(X, Y, 180, 84);
  for (let x = X; x < X + 180; x += .5) {
    const u = (x + .25 - cx) / 19, d = D * Math.exp(-u * u) - D * .16 * Math.exp(-((Math.abs(u) - 2.1) ** 2) * 2.6), ys = [Y, cy - 9, cy, cy + 9, cy + 24, Y + 84], sh = [0, .42, 1, .62, .16, 0];
    for (let i = 0; i < 5; i++) { const a = ys[i], b = ys[i + 1], a2 = a + sh[i] * d, b2 = b + sh[i + 1] * d; g.drawImage(im, x * S, a * S, .5 * S, (b - a) * S, x, a2, .8, b2 - a2 + .4); }
  }
  const pool = (x, y, rx, ry, c, a) => { g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); for (let i = 0; i <= 6; i++) { const k = i / 6; q.addColorStop(k, `rgba(${c},${a * p * (1 - k * k * (3 - 2 * k))})`); } g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  g.globalCompositeOperation = 'multiply'; pool(cx - 2, cy + D * .55, 36, 15, '38,33,22', .72); pool(cx, cy + D + 1, 20, 8, '20,17,11', .75); g.globalCompositeOperation = 'source-over';
  pool(cx + 6, cy + D + 13, 30, 5.5, '214,198,158', .30); pool(cx - 40, cy - 1, 15, 6, '214,198,158', .24); pool(cx + 41, cy + 3, 15, 6, '214,198,158', .20);
  g.lineCap = 'round';
  for (const [a, l, w] of [[-.25, 25, 1.7], [.22, 33, 2.1], [.75, 20, 1.6], [2.35, 22, 1.7], [2.9, 32, 2.1], [3.45, 23, 1.6], [-.85, 17, 1.4], [4.05, 17, 1.4]]) for (const [o, c, s] of [[0, '34,29,18', .55], [1.5, '216,201,162', .30]]) {
    const c1 = Math.cos(a), s1 = Math.sin(a) * .42, x = cx + c1 * 15, y = cy + D * .62 + s1 * 15 + o, x2 = x + c1 * l, y2 = y + s1 * l - D * .22, q = g.createLinearGradient(x, y, x2, y2); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(.25, `rgba(${c},${s * p})`); q.addColorStop(1, `rgba(${c},0)`);
    g.strokeStyle = q; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x2) / 2, (y + y2) / 2 + 2.2, x2, y2); g.stroke();
  }
  g.globalCompositeOperation = 'destination-in'; for (const [x0, x1] of [[X, X + 12], [X + 180, X + 168]]) { const q = g.createLinearGradient(x0, 0, x1, 0); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, '#000'); g.fillStyle = q; g.fillRect(X, Y, 180, 84); } g.globalCompositeOperation = 'source-over';
}
// 坐下去時的凹陷：整塊床面往下沉，床的前緣也跟著，並擋在牠前面
const ZONE = { x: 1123, y: 586, w: 407, h: 314 }, sagC = document.createElement('canvas'), lipC = document.createElement('canvas'), SAG = { x: 1186, y: 641, deep: 18 }; for (const c of [sagC, lipC]) { c.width = ZONE.w * 2; c.height = ZONE.h * 2; }
function sagBed() {
  const p = moth.sag, { x: X, y: Y, w, h } = ZONE, A = SAG, S = img.room_bed.width / W, F = PATCH.bedfront, f = img.bedfront.width / F[2];
  const D = x => { const u = (x - A.x) / 60; return A.deep * p * (Math.exp(-u * u) - .13 * Math.exp(-((Math.abs(u) - 2) ** 2) * 2.2)); }, ys = [0, 26, 58, 78, 118, 190, h], sh = [0, .34, 1, .92, .40, .06, 0];
  for (const c of [sagC, lipC]) {
    const g = c.getContext('2d'), lip = c === lipC; g.setTransform(2, 0, 0, 2, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); if (lip) { g.save(); }
    for (let x = 0; x < w; x += 1) { const d = D(X + x + .5); for (let i = 0; i < 6; i++) { const a = ys[i], b = ys[i + 1], a2 = a + sh[i] * d, b2 = b + sh[i + 1] * d; if (lip) g.drawImage(img.bedfront, (X + x - F[0]) * f, (Y + a - F[1]) * f, f, (b - a) * f, x, a2, 1.25, b2 - a2 + .4); else g.drawImage(img.room_bed, (X + x) * S, (Y + a) * S, S, (b - a) * S, x, a2, 1.25, b2 - a2 + .4); } }
    const pool = (x, y, rx, ry, col, a, op) => { if (lip) a *= .42; g.save(); g.globalCompositeOperation = lip ? 'source-atop' : op || 'source-over'; g.translate(x - X, y - Y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); for (let i = 0; i <= 6; i++) { const k = i / 6; q.addColorStop(k, `rgba(${col},${a * (1 - k * k * (3 - 2 * k))})`); } g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
    pool(A.x + 12, A.y + 10 * p, 92, 32, '26,22,14', .66 * p); pool(A.x + 10, A.y + 14 * p, 64, 19, '15,12,8', .50 * p); pool(A.x + 104, A.y - 2, 38, 11, '212,197,156', .16 * p);
    g.lineCap = 'round'; g.globalCompositeOperation = lip ? 'source-atop' : 'source-over';
    for (const [a, l, wd] of [[-.10, 62, 2.4], [.16, 80, 2.8], [.42, 58, 2.3], [.75, 44, 2.1], [1.15, 40, 2.2], [-.42, 40, 2.0]]) for (const [o, col, st] of [[0, '30,25,16', .50], [2, '216,201,162', .22]]) {
      const c1 = Math.cos(a), s1 = Math.sin(a) * .62, x = A.x - X + 8 + c1 * 50, y = A.y - Y + 11 * p + s1 * 22 + o, x2 = x + c1 * l, y2 = y + s1 * l - 7 * p * Math.max(0, c1), q = g.createLinearGradient(x, y, x2, y2); q.addColorStop(0, `rgba(${col},0)`); q.addColorStop(.22, `rgba(${col},${st * p})`); q.addColorStop(1, `rgba(${col},0)`);
      g.strokeStyle = q; g.lineWidth = wd; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x2) / 2, (y + y2) / 2 + 3, x2, y2); g.stroke();
    }
    g.globalCompositeOperation = 'destination-in'; for (const [x0, x1] of [[0, 9], [w, w - 20]]) { const q = g.createLinearGradient(x0, 0, x1, 0); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, '#000'); if (!lip || x0) { g.fillStyle = q; g.fillRect(0, 0, w, h); } }
    if (lip) g.restore();
  }
}
// 指尖陷進布裡：把最末端一點點淡掉
function sink() {
  const p = moth.press; if (p < .2) return;
  const z = depthOf(), k = near1(z), y = (BED.y + BED.deep * p + 5 - 4 * p - stageY(FLOOR, z)) / k + PY, x = (BED.x - stageX(moth.x, z)) / k + PX, g = puppet.getContext('2d'), R = puppet.width / PW, q = g.createLinearGradient(0, y - 1.2, 0, y + 1.6);
  q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, '#000'); g.save(); g.setTransform(R, 0, 0, R, 0, 0); g.globalCompositeOperation = 'destination-out'; g.fillStyle = q; g.fillRect(x - 26, y - 1.2, 52, 16); g.restore();
}
// 現在哪隻手該握在物件的哪裡。(lx, ly) 是物件自己的座標，phi 是手腕伸出去的方向
function grasp() {
  const o = {}; if (!act) return o; const n = act.name, t = act.t, it = ITEMS[n];
  const hold = (s, p, lx, ly, phi, on) => { const d = swing(lx, ly, p[2], p[3]); o[s] = { x: p[0] + d[0], y: p[1] + d[1], A: p[2] + phi, on }; };
  if (act.tug) o.L = { x: -.235, y: 1.735 - moth.crouch - moth.tug * .045, A: -2.05, on: act.tug.on };
  if (n === 'shade' && act.first) {      // 兩手捧著燈罩的下緣
    const p = it.worn ? wornAt(n) : itemPos(n), t0 = t - PICK;
    if (t < PICK + 1.3) hold('L', p, -.29, -.215, -2.72, t > GRAB - .12); if (t > LIFT + .5 && t < PICK + 1.3 || t0 > 5.75) hold('R', p, .29, -.215, 2.72, t > LIFT + .85);
  }
  if (n === 'record' && between(t, 4.6, 9.75)) for (const [s, x, y, A] of [['L', 469, 388, 1.80], ['R', 463, 447, 2.05]]) { const [a, b] = toLocal(x, y); o[s] = { x: a, y: b, A, on: between(t, 5.0, 9.6) }; }      // 抓住喇叭的邊緣
  if (it && act.put >= 1.27) {      // 東西已經放穩：手先往上抬離，再回到身邊，不會從物件中間穿過去
    const e = ease((act.put - 1.27) / .50), p = [...toLocal(it.x, it.y), it.a - moth.lean, it.far], d = swing(0, n === 'phone' ? .050 : n === 'clock' ? .435 : .045, p[2], p[3]);
    o.R = { x: p[0] + d[0] - .12 * e, y: p[1] + d[1] + .13 * Math.sin(e * Math.PI / 2), A: p[2] - .15 * e, on: false }; return o;
  }
  if (!it || !flying(n) && t >= GRAB) return o;
  const p = itemPos(n), on = t > GRAB - .12;
  if (n === 'phone') hold('R', p, 0, .050, 0, on);
  const drop = act.first !== undefined && !act.put && t < GRAB && n === 'clock' ? .30 * (1 - ease((t - .38) / .50)) : n === 'phone' ? 0 * (1 - ease((t - .45) / .45)) : 0;      // 手從上方落下，不會從正面劃過物件
  if (n === 'brush') { const again = !act.first, k = again ? 1 : ease((t - HAND) / .45); hold('R', p, 0, -.060, -1.25 + 2.75 * k, again ? t > .45 : on); }
  if (n === 'clock' || n === 'teeth') {   // 先用一隻手提起來，另一隻手扶住，再換成兩手捧著
    const [w, h, top] = n === 'clock' ? [.285, -.05, .435] : [.235, .0, .045], both = LIFT + .40;
    if (t < both || act.put > .06) { const c = dip(); hold('R', p, 0, top + .20 * c, n === 'clock' ? 0 : -.1 * (1 - c), n === 'teeth' && act.first ? t > .10 : on && (!act.put || act.put > .24)); if (n === 'teeth' && act.first) o.R.y += .40 * (1 - ease((t - .52) / .40)); } else hold('R', p, w, h, 1.95, t > both + .22);
    if (t > LIFT - .1 && p[0] < .46) if (act.put < .42) hold('L', p, -w, h, -1.95, t > LIFT + .28);      // 放回去時左手先鬆開
  }
  if (drop && o.R) o.R.y += drop;
  return o;
}

// 刷衣服時把牙刷在手裡轉半圈，刷毛才會朝下
const twist = () => { if (!act || act.name !== 'brush') return 1; const t = act.t, k = act.first ? ease((t - HAND) / .5) - ease((t - PICK - 4.8) / .6) : ease((t - .55) / .5) - ease((t - 3.75) / .5), v = Math.cos(Math.PI * clamp(k, 0, 1)); return v; };
// 還沒長進身體之前，拿在手上的物件
function drawItem(g, n, x, y, a, s) {
  if (n === 'shade') put(g, 'shade', x, y, a, s, .02, 2.44);
  if (n === 'brush') { g.save(); g.translate(x * U, -y * U); g.rotate(a); const v = twist(), al = g.globalAlpha, one = (w, o) => { g.save(); g.globalAlpha = al * o; g.scale(w, 1); put(g, 'brush', 0, 0, 0, s); g.restore(); }, e = v < 0 ? -1 : 1; one(e * Math.max(.6, Math.abs(v)), 1); if (Math.abs(v) < .4) one(-e * .6, .5 * (1 - Math.abs(v) / .4)); g.restore(); }
  if (n === 'phone') put(g, 'handset', x, y, a, s);
  if (n === 'teeth') { const j = .034, c = Math.cos(a), i = Math.sin(a); put(g, 'teethD', x - i * j * s, y - c * j * s, a, s); put(g, 'teethU', x + i * j * s, y + c * j * s, a, s); }
  if (n === 'clock') { put(g, 'clock', x, y, a, s); clockFace(g, x, y, a, s); }
}
function clockFace(g, x, y, a, s) {
  const m = moth; g.save(); g.translate(x * U, -y * U); g.rotate(a); g.scale(s * U, s * U);
    g.translate(.027, 0); g.scale(.943, 1); g.beginPath(); g.arc(0, 0, .226, 0, 7); g.clip();   // 鐘面微微側著
    g.fillStyle = 'rgba(38,27,17,.82)'; g.strokeStyle = 'rgba(38,27,17,.75)'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < 60; i++) { const c = Math.sin(i * Math.PI / 30), d = -Math.cos(i * Math.PI / 30), q = i % 5 ? .204 : .198; g.lineWidth = i % 5 ? .003 : .007; g.beginPath(); g.moveTo(c * .213, d * .213); g.lineTo(c * q, d * q); g.stroke(); }
    g.save(); g.scale(.001, .001); g.font = '44px Georgia, serif'; for (let i = 1; i <= 12; i++) g.fillText(i, Math.sin(i * Math.PI / 6) * 168, -Math.cos(i * Math.PI / 6) * 168 + 3); g.restore();
    g.lineCap = 'round';
    for (const [ox, oy, col] of [[.009, .011, 'rgba(20,12,6,.35)'], [0, 0, '#17181c']]) for (const [l, w, v] of [[.095, .015, .9], [.150, .009, 10.8]]) {
      g.save(); g.translate(ox, oy); g.rotate(m.spin * v + v * .37); g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(0, .028); g.lineTo(0, -l); g.stroke(); g.restore(); }
    g.fillStyle = '#8a6a34'; g.beginPath(); g.arc(0, 0, .013, 0, 7); g.fill();
    const gl = g.createLinearGradient(-.2, -.2, .12, .16); gl.addColorStop(0, 'rgba(240,238,215,.30)'); gl.addColorStop(.36, 'rgba(240,238,215,.10)'); gl.addColorStop(.37, 'rgba(240,238,215,0)'); gl.addColorStop(1, 'rgba(240,238,215,.05)'); g.fillStyle = gl; g.fillRect(-.23, -.23, .46, .46);
    g.restore();
}
// 燈繩：在燈上、在牠頭上都用同一條
function chain(g, x, y, sway, stretch, hand) {
  const n = 20, gap = 5.5 * (1 + stretch * .16), m = 13, at = i => !hand ? [x + sway * (i / n) ** 1.4, y + i * gap] : i <= m ? [x + (hand[0] - x) * i / m, y + (hand[1] - y) * i / m] : [hand[0] + sway * ((i - m) / n), hand[1] + (i - m) * gap];      // 一顆顆黃銅珠，中間有細軸相連；被拉住時，手以上會繃直
  g.strokeStyle = '#3b2a15'; g.lineWidth = 1.3; g.beginPath(); for (let i = 0; i <= n; i++) g.lineTo(...at(i)); g.stroke();
  for (let i = 0; i < n; i++) { const [a, b] = at(i); g.drawImage(img.bead, a - 2.35, b - 2.35, 4.7, 4.7); }
  const [a, b] = at(n); g.save(); g.translate(a, b); g.rotate(-sway * .012); g.drawImage(img.pull, -7, -3, 14, 33.2); g.restore();
}
// 長進身體之後的位置：[x, y, 角度, 大小]
function wornAt(n) {
  const c = -moth.crouch, t = moth.tilt;
  return { shade: [.02 + Math.sin(t) * .5 + moth.hatA * .06, 2.425 + c + moth.hatY, t + moth.pull * .05 + moth.hatA, 1], teeth: [0, 1.47 + c, .04, .488],
    brush: [.195, 1.990 + c, .42 + t * .3, .46]}[n];
}
const HELD = { shade: [0, 2.66, 0, 1], teeth: [0, 1.34, 0, .488], brush: [.42, 1.15, -.6, .46] };
// 拿在手上用的姿勢（鬧鐘抱在胸前、話筒貼著頭）
const holdAt = n => n === 'clock' ? [0, 1.20 - moth.crouch, Math.sin(moth.spin * 9) * .05 * moth.shake, .46] : [.205 + Math.sin(moth.tilt) * .32, 2.0 - moth.crouch, 1.50 + moth.tilt, .50];
const GRAB = .95, LIFT = 1.7, HAND = 2.4, PICK = 3.1;   // 抓住 → 垂直拿出來 → 到手上 → 到身上（秒）
const RISE = { teeth: .42, brush: .40, shade: .16, clock: .16, phone: .18 };   // 要先往上拿多高，才會離開杯子或架子
const landing = n => n === 'brush' ? PICK + 5.5 : PICK;  // 牙刷會先刷完才插進領毛
const mixArr = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
// 物件的路徑：家具上 → 手上 → 身上
// 牠側身時座標會跟著傾斜，這兩個函式負責換算
const toLocal = (x, y) => { const c = Math.cos(moth.lean), k = Math.sin(moth.lean), dx = (x - moth.x) / U, dy = (FLOOR - y) / U; return [dx * c - dy * k, dx * k + dy * c]; };
const toWorld = (x, y) => { const c = Math.cos(moth.lean), k = Math.sin(moth.lean); return [moth.x + (x * c + y * k) * U, FLOOR - (y * c - x * k) * U]; };
function itemPos(n) {
  const it = ITEMS[n], t = act.t, hold = it.kind === 'hold';
  const f = [...toLocal(it.x, it.y), it.a - moth.lean, it.far], u = [...toLocal(it.x, it.y - RISE[n] * U), (n === 'brush' || n === 'teeth' ? it.a * .3 : it.a) - moth.lean, it.far];
  const goal = hold ? holdAt(n) : HELD[n], to = hold ? goal : wornAt(n);
  const hb = act.anchor || moth.handR, brushing = [hb[0] - .026, hb[1] + .010, -1.98 + Math.sin((act.t0 || 0) * BRUSH) * .05, .46];
  if (hold && act.put) return act.put < .75 ? mixArr(goal, u, ease(act.put / .75)) : mixArr(u, f, ease((act.put - .75) / .5));
  if (!act.first) return t < 1.05 ? mixArr(to, brushing, ease((t - .55) / .5)) : t < 3.75 ? brushing : mixArr(brushing, to, ease((t - 3.75) / .5));
  if (t < LIFT) return mixArr(f, u, ease((t - GRAB) / (LIFT - GRAB)));
  if (t < HAND || hold) return mixArr(u, goal, ease((t - LIFT) / (HAND - LIFT)));
  if (n === 'brush') return t < PICK + 4.8 ? mixArr(goal, brushing, ease((t - HAND) / .5)) : mixArr(brushing, to, ease((t - PICK - 4.8) / .7));
  return mixArr(goal, to, ease((t - HAND) / (PICK - HAND)));
}
// 這個物件現在是「拿著」還是「長在身上」
const flying = n => !!act && act.name === n && (ITEMS[n].kind === 'hold' ? act.t >= GRAB && !(act.put >= 1.27) : ITEMS[n].kind === 'use' ? false : act.first ? act.t >= GRAB && act.t < landing(n) : n === 'brush' && act.t < 4.25);

// 物件離開家具多少了（0 = 還在原位，1 = 完全到手上）
const away = () => act.put ? 1 - ease((act.put - .75) / .45) : act.first ? ease((act.t - LIFT) / .5) : 1;
function drawHeld(g, n) {
  const p = itemPos(n), k = n === 'clock' ? 0 : n === 'brush' ? 1 : away(), it = ITEMS[n];
  if (n === 'clock') {      // 落在衣服上的影子（光從左上來）
    const near = clamp(1 - Math.abs(p[0]) / .55, 0, 1); g.save(); g.globalCompositeOperation = 'source-atop'; g.translate(p[0] * U + 13, -p[1] * U + 16); const q = g.createRadialGradient(0, 0, 30, 0, 0, 78); q.addColorStop(0, `rgba(26,18,10,${.50 * near})`); q.addColorStop(.45, `rgba(26,18,10,${.26 * near})`); q.addColorStop(1, 'rgba(26,18,10,0)'); g.fillStyle = q; g.fillRect(-80, -80, 160, 160); g.restore();
  }
  if (k < 1) {
    const [x, y, w, h] = PATCH['ob_' + n], a = p[2] - it.a, s = p[3] / it.far; g.save(); g.translate(p[0] * U, -p[1] * U); g.rotate(a); g.scale(s, s); g.drawImage(img['ob_' + n], x - it.x, y - it.y, w, h); g.restore();
    if (n === 'clock') clockFace(g, ...p);
  }
  if (k > 0) { g.globalAlpha = k; drawItem(g, n, ...p); g.globalAlpha = 1; }
}
// 電話線：一頭在話筒的右端，垂下來繞一個彎，再從話機底下接回去（話機會擋住接頭）
function cordPath() {
  const it = ITEMS.phone, held = flying('phone'), p = held ? itemPos('phone') : [0, 0, 0, it.far], k = clamp(p[2] / 1.5, 0, 1), a = p[2], ex = p[0] + (.262 * Math.cos(a) - .060 * Math.sin(a)) * p[3], ey = p[1] - (.262 * Math.sin(a) + .060 * Math.cos(a)) * p[3];
  const [x2, y2] = held ? toWorld(ex, ey) : [it.x + ex * U, it.y - ey * U], x1 = 1044 - 72 * k, y1 = 534, cx1 = 1050 - 72 * k, cy1 = 650 + 10 * k, cx2 = x2 + 34 - 20 * k, cy2 = y2 + 98 + 50 * k, b = (u, p0, p1, p2, p3) => { const v = 1 - u; return v * v * v * p0 + 3 * v * v * u * p1 + 3 * v * u * u * p2 + u * u * u * p3; }, line = [];
  for (let i = 0; i <= 60; i++) line.push([b(i / 60, x1, cx1, cx2, x2), b(i / 60, y1, cy1, cy2, y2)]);
  let len = 0; const at = line.map((q, i) => len += i ? Math.hypot(q[0] - line[i - 1][0], q[1] - line[i - 1][1]) : 0), turns = 34, n = turns * 12, out = [];   // 圈數固定，拉長時每圈就變疏
  for (let i = 0, j = 1; i <= n; i++) { const d = len * i / n; while (j < 60 && at[j] < d) j++; const f = (d - at[j - 1]) / (at[j] - at[j - 1] || 1), A = line[j - 1], B = line[j], q = i / n, r = 3.3 * Math.min(1, q * 14, (1 - q) * 14), w = i * Math.PI / 6; out.push([A[0] + (B[0] - A[0]) * f + Math.cos(w) * r, A[1] + (B[1] - A[1]) * f + Math.sin(w) * r]); }
  return out;
}
function drawCord(g, pts) { for (const [c, w, o] of [['rgba(8,6,5,.40)', 3, 1.4], ['#241b15', 2.1, 0], ['rgba(176,154,124,.30)', .7, -.6]]) { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); for (const [x, y] of pts) g.lineTo(x + o * .4, y + o); g.stroke(); } }
// 轉身和坐下都是連續的影格。k 可以是小數：把前後兩格依比例混在一起，動作才會順
const FRAMES = 36, FRONT = { shadeV: ['shade'], shadeonV: ['shadeon'], shadeM: ['shadeRB'], shadeonM: ['shadeonRB'], cloakV: ['cloak'], cloakS: ['cloak'], headV: ['head'], headSV: ['headS'], collarV: ['collar'], collarBV: ['collarB'], collarBM: ['collarRB'], antV: ['antL', 'antR'], mouthV: ['mouthT'] }, mixed = {};
function frameOf(name, k) {
  const [l, t, w, h] = TURN[name], im = img[name], fw = im.width / 6, fh = im.height / 6, c = mixed[name] || (mixed[name] = Object.assign(document.createElement('canvas'), { width: fw, height: fh })), g = c.getContext('2d');
  k = clamp(k, 0, FRAMES); const lo = Math.floor(k), f = k - lo; g.globalCompositeOperation = 'copy'; g.globalAlpha = 1; g.fillStyle = 'rgba(0,0,0,0)'; g.fillRect(0, 0, fw, fh); g.globalCompositeOperation = 'lighter';
  for (const [i, a] of [[lo, 1 - f], [lo + 1, f]]) {
    if (a < .004 || i > FRAMES) continue; g.globalAlpha = a;
    if (i) g.drawImage(im, (i - 1) % 6 * fw, Math.floor((i - 1) / 6) * fh, fw, fh, 0, 0, fw, fh);
    else for (const n of FRONT[name]) { const q = META[n], u = fw / w; g.drawImage(img[n], (q[0] - l) * u, (t - q[1]) * u, q[2] * u, q[3] * u); }
  }
  return c;
}
function turned(g, name, k, x, y, angle = 0, dy = 0) {
  const [l, t, w, h] = TURN[name]; g.save(); g.translate(x * U, -(y + dy) * U); g.rotate(angle); g.drawImage(frameOf(name, k), (l - x) * U, -(t - y) * U, w * U, h * U); g.restore();
}
// ── 坐下 ── moth.sit：0 站著 → 1 坐好。以腳為原點：腳不動，膝蓋彎、髖部往後往下、上身先前傾再坐直
const SEAT = { x: 1052, hip: 1.14, knee: .60 }, step01 = (a, b, x) => ease((x - a) / (b - a));
function seated(k = moth.sit) {
  const L = SEAT.hip - SEAT.knee, th = 1.38 * step01(.10, 1, k), lean = .46 * Math.sin(Math.PI * step01(.02, 1, k)) + .05 * k, yaw = 65 / 180 * Math.PI * step01(0, .60, k), y0 = SEAT.knee + L * Math.cos(th), z0 = -L * Math.sin(th), c = Math.cos(yaw), i = Math.sin(yaw);
  const flat = (x, y, z) => [x * c - z * i, y], torso = (x, y, z = 0) => { const h = y - SEAT.hip; return flat(x, y0 + h * Math.cos(lean) - z * Math.sin(lean), z0 + h * Math.sin(lean) + z * Math.cos(lean)); };
  const thigh = (x, u, h) => flat(x, y0 - u * L * Math.cos(th) + h * Math.sin(th), z0 + u * L * Math.sin(th) + h * Math.cos(th));      // 大腿上的一點：u 從髖部到膝蓋，h 是離骨頭多高
  return { yaw, lean, flat, torso, thigh, th };
}
const CORD = { x: -.190, z: .19, n: 24 };      // 繩子從燈罩裡面的哪裡垂下來（左右、前後）、有幾顆珠子
function beads(g, pts, n = CORD.n, sway = 0) {      // 沿著一條線，等距離串上黃銅珠，最後掛著拉頭
  const gap = 5.5, out = [pts[0]]; let i = 1, [x, y] = pts[0];
  while (out.length <= n) {
    if (i >= pts.length) { out.push([x, y += gap]); continue; }
    const dx = pts[i][0] - x, dy = pts[i][1] - y, d = Math.hypot(dx, dy); if (d < gap) { let left = gap - d; [x, y] = pts[i++]; if (i < pts.length) { const ex = pts[i][0] - x, ey = pts[i][1] - y, m = Math.hypot(ex, ey) || 1; x += ex / m * left; y += ey / m * left; } else y += left; } else { x += dx / d * gap; y += dy / d * gap; } out.push([x, y]);
  }
  if (sway) out.forEach((p, j) => { p[0] += sway * (j / n) ** 1.6; });
  g.strokeStyle = '#3b2a15'; g.lineWidth = 1.3; g.beginPath(); for (const p of out) g.lineTo(...p); g.stroke();
  for (const [a, b] of out.slice(0, n)) g.drawImage(img.bead, a - 2.35, b - 2.35, 4.7, 4.7);
  const [a, b] = out[n], [c, d] = out[n - 1]; g.save(); g.translate(a, b); g.rotate(-Math.atan2(a - c, b - d)); g.drawImage(img.pull, -7, -3, 14, 33.2); g.restore();
}
const REST = .115;      // 兩腳站開的距離（身體中線到腳）
function walkFeet(m, dt, v) {
  const spin = m.sit > .001 ? seated().yaw : Math.PI * ease((m.turn - .08) / .92), c = Math.cos(spin), k = Math.sin(spin), moving = Math.abs(m.vel) > .12, still = !moving && Math.abs(v) < .05;
  const face = s => (m.turn > .02 || m.sit > .001 ? spin : moving ? -Math.sign(m.vel) * 1.0 * Math.min(1, Math.abs(m.vel) * 1.6) : 0) - SIDE[s] * (moving ? .18 : .66);      // 站著的時候腳尖微微外八
  const rest = s => m.x + SIDE[s] * REST * c * U, deep = s => SIDE[s] * REST * k;      // 轉身時一隻腳在前、一隻腳在後
  if (!m.feet || Math.abs(m.feet.L.x - m.x) > U || Math.abs(m.feet.R.x - m.x) > U) m.feet = { L: { x: rest('L'), z: 0, yaw: .66, y: 0, t: 1 }, R: { x: rest('R'), z: 0, yaw: -.66, y: 0, t: 1 }, next: 'L' };
  const F = m.feet, T = moving ? .30 / (.55 + .45 * Math.min(1.7, Math.abs(m.vel))) : .34;
  for (const s of ['L', 'R']) {
    const f = F[s]; if (f.t >= 1) continue; f.t = Math.min(1, f.t + dt / T); const e = ease(f.t), goal = rest(s) + m.vel * SPEED * (T * (1 - f.t) + (moving ? .15 : 0));
    f.x = f.x0 + (goal - f.x0) * e; f.z = f.z0 + (deep(s) - f.z0) * e; f.yaw = f.yaw0 + (face(s) - f.yaw0) * e; f.y = Math.sin(Math.PI * Math.pow(f.t, .85)) * (moving ? .070 : .034);
    m.phase = (s === 'L' ? .5 : 1.5) * Math.PI + Math.PI * f.t; if (f.t >= 1) { f.y = 0; F.next = s === 'L' ? 'R' : 'L'; if (started && !trans) SOUND.step(moving ? 1 : .55); if (ITEMS.shade.worn && moving) { m.hatW -= .11; m.hatV += (s === 'L' ? -.16 : .16); m.flatV += .22; } }
  }
  if (F.L.t >= 1 && F.R.t >= 1) {      // 兩腳都踩著：哪一隻離該站的地方太遠，就換哪一隻
    const off = s => (rest(s) - F[s].x) / U, twist = s => Math.abs(face(s) - F[s].yaw), need = s => moving ? off(s) * Math.sign(m.vel) > .035 || twist(s) > .5 : Math.abs(off(s)) > .022 || twist(s) > .30 || Math.abs(deep(s) - F[s].z) > .05;
    const a = F.next, b = a === 'L' ? 'R' : 'L', pickOne = moving ? (off(a) * Math.sign(m.vel) > -.02 ? a : b) : need(a) ? a : need(b) ? b : null;
    if (pickOne && (moving || need(pickOne))) Object.assign(F[pickOne], { t: 0, x0: F[pickOne].x, z0: F[pickOne].z, yaw0: F[pickOne].yaw });
  }
  m.step = m.phase === undefined ? Math.PI / 2 : m.phase;
}
function footAt(m, s) { const f = m.feet[s]; return [(f.x - m.x) / U, f.y - f.z * .20, f]; }      // 越靠近我們的腳，在畫面上越低
function drawLegs(g, mirror) {
  const m = moth; if (!m.feet) return; const S = 640, fw = .38, fh = .26, order = ['L', 'R'].sort((a, b) => (m.feet[a].z - m.feet[b].z) * (mirror ? -1 : 1));
  for (const s of order) {
    const [x, y, f] = footAt(m, s), turn1 = mirror ? Math.PI - f.yaw : f.yaw, yaw = Math.atan2(Math.sin(turn1), Math.cos(turn1)), side = yaw < 0 ? -1 : 1, k = Math.abs(yaw) / Math.PI * 12, tilt = f.t < 1 ? Math.sin(Math.PI * f.t) * .26 * -Math.sign(yaw || 1) * Math.min(1, Math.abs(Math.sin(yaw))) : 0, ay = y + .070;
    const kx = SIDE[s] * REST * .75 * view.c + Math.sin(m.lean) * .5, ky = .52 - m.crouch * .5;
    bone(g, 'shin', kx, ky, x, ay + .035, .36);
    g.save(); g.translate(x * U, -ay * U); g.rotate(tilt); g.scale(side, 1); const lo = Math.min(12, Math.round(k)); g.drawImage(img.foot, lo * fw * S, 0, fw * S, fh * S, -.19 * U, -.11 * U, fw * U, fh * U); g.restore();
  }
  // 斗篷底下照不到光，腿越往上越暗
  g.save(); g.globalCompositeOperation = 'source-atop'; const q = g.createLinearGradient(0, -.36 * U, 0, -.02 * U); q.addColorStop(0, 'rgba(14,10,7,.72)'); q.addColorStop(.42, 'rgba(14,10,7,.34)'); q.addColorStop(1, 'rgba(14,10,7,0)'); g.fillStyle = q; g.fillRect(-PX, -PY, PW, PH); g.restore();
}
// 轉到每一格時，靠近我們這一側的帽簷下緣：頭在它後面、在另一側的前面
const NEARBRIM = {"shadeV":[[-0.199,-0.214,-0.23,-0.237,-0.245,-0.253,-0.26,-0.268,-0.268,-0.276,-0.276,-0.283,-0.283,-0.283],[-0.207,-0.222,-0.23,-0.237,-0.253,-0.253,-0.26,-0.268,-0.276,-0.276,-0.283,-0.283,-0.283,-0.283],[-0.207,-0.222,-0.237,-0.245,-0.253,-0.26,-0.268,-0.268,-0.276,-0.283,-0.283,-0.283,-0.283,-0.276],[-0.214,-0.23,-0.237,-0.253,-0.26,-0.26,-0.268,-0.276,-0.276,-0.283,-0.283,-0.283,-0.283,-0.276],[-0.222,-0.23,-0.245,-0.253,-0.26,-0.268,-0.276,-0.276,-0.283,-0.283,-0.283,-0.283,-0.283,-0.276],[-0.222,-0.237,-0.253,-0.26,-0.268,-0.268,-0.276,-0.276,-0.283,-0.283,-0.283,-0.283,-0.276,-0.276],[-0.23,-0.245,-0.253,-0.26,-0.268,-0.276,-0.276,-0.283,-0.283,-0.283,-0.283,-0.283,-0.276,-0.268],[-0.23,-0.245,-0.26,-0.268,-0.268,-0.276,-0.276,-0.283,-0.283,-0.283,-0.283,-0.283,-0.276,-0.268],[-0.237,-0.253,-0.26,-0.268,-0.276,-0.276,-0.283,-0.283,-0.283,-0.283,-0.283,-0.276,-0.276,-0.26],[-0.245,-0.253,-0.268,-0.268,-0.276,-0.276,-0.283,-0.283,-0.283,-0.283,-0.283,-0.276,-0.268,-0.26],[-0.245,-0.26,-0.268,-0.276,-0.276,-0.283,-0.283,-0.283,-0.283,-0.283,-0.276,-0.276,-0.268,-0.253],[-0.253,-0.26,-0.268,-0.276,-0.283,-0.283,-0.283,-0.283,-0.283,-0.283,-0.276,-0.268,-0.26,-0.253],[-0.253,-0.268,-0.276,-0.276,-0.283,-0.283,-0.283,-0.283,-0.283,-0.276,-0.276,-0.268,-0.26,-0.245],[-0.26,-0.268,-0.276,-0.283,-0.283,-0.283,-0.283,-0.283,-0.283,-0.276,-0.268,-0.268,-0.253,-0.245],[-0.26,-0.276,-0.276,-0.283,-0.283,-0.283,-0.283,-0.283,-0.276,-0.276,-0.268,-0.26,-0.253,-0.237],[-0.268,-0.276,-0.283,-0.283,-0.283,-0.283,-0.283,-0.283,-0.276,-0.268,-0.268,-0.26,-0.245,-0.237],[-0.268,-0.276,-0.283,-0.283,-0.283,-0.283,-0.283,-0.276,-0.276,-0.268,-0.26,-0.253,-0.245,-0.23],[-0.268,-0.276,-0.283,-0.283,-0.283,-0.283,-0.276,-0.276,-0.268,-0.268,-0.26,-0.253,-0.237,-0.222],[-0.276,-0.283,-0.283,-0.283,-0.283,-0.283,-0.276,-0.268,-0.268,-0.26,-0.253,-0.245,-0.237,-0.222],[-0.276,-0.283,-0.283,-0.283,-0.283,-0.276,-0.276,-0.268,-0.26,-0.26,-0.253,-0.245,-0.23,-0.214],[-0.276,-0.283,-0.283,-0.283,-0.276,-0.276,-0.276,-0.268,-0.26,-0.253,-0.245,-0.237,-0.222,-0.214],[-0.283,-0.283,-0.283,-0.283,-0.276,-0.276,-0.268,-0.26,-0.253,-0.245,-0.237,-0.23,-0.222,-0.207],[-0.283,-0.283,-0.283,-0.283,-0.276,-0.268,-0.268,-0.26,-0.253,-0.245,-0.237,-0.23,-0.214,-0.199],[-0.283,-0.283,-0.283,-0.276,-0.276,-0.268,-0.26,-0.253,-0.245,-0.237,-0.23,-0.222,-0.214,-0.199],[-0.283,-0.283,-0.283,-0.276,-0.268,-0.268,-0.26,-0.253,-0.245,-0.237,-0.23,-0.222,-0.207,-0.191],[-0.283,-0.283,-0.276,-0.276,-0.268,-0.26,-0.253,-0.245,-0.237,-0.23,-0.222,-0.214,-0.207,-0.191],[-0.283,-0.283,-0.276,-0.268,-0.268,-0.26,-0.253,-0.237,-0.23,-0.23,-0.214,-0.207,-0.199,-0.191],[-0.283,-0.283,-0.276,-0.268,-0.26,-0.253,-0.245,-0.237,-0.23,-0.222,-0.214,-0.207,-0.199,-0.184],[-0.283,-0.276,-0.268,-0.268,-0.26,-0.245,-0.245,-0.23,-0.222,-0.214,-0.207,-0.199,-0.191,-0.184],[-0.283,-0.276,-0.268,-0.26,-0.253,-0.245,-0.237,-0.23,-0.222,-0.214,-0.207,-0.199,-0.191,-0.184],[-0.283,-0.276,-0.268,-0.26,-0.245,-0.237,-0.23,-0.222,-0.214,-0.207,-0.199,-0.191,-0.184,-0.184],[-0.283,-0.276,-0.26,-0.253,-0.245,-0.237,-0.222,-0.222,-0.214,-0.207,-0.199,-0.191,-0.184,-0.176],[-0.283,-0.268,-0.26,-0.253,-0.237,-0.23,-0.222,-0.214,-0.207,-0.199,-0.191,-0.191,-0.184,-0.184],[-0.283,-0.268,-0.253,-0.245,-0.237,-0.23,-0.222,-0.214,-0.207,-0.199,-0.191,-0.184,-0.184,-0.184],[-0.276,-0.26,-0.253,-0.237,-0.23,-0.222,-0.214,-0.207,-0.199,-0.191,-0.191,-0.184,-0.184,-0.184],[-0.276,-0.26,-0.245,-0.237,-0.23,-0.222,-0.207,-0.207,-0.199,-0.191,-0.184,-0.184,-0.176,-0.184],[-0.276,-0.253,-0.245,-0.23,-0.222,-0.214,-0.207,-0.199,-0.191,-0.191,-0.184,-0.184,-0.176,-0.191]],"shadeM":[[-0.191,-0.176,-0.184,-0.184,-0.191,-0.191,-0.199,-0.207,-0.214,-0.222,-0.23,-0.245,-0.253,-0.276],[-0.191,-0.184,-0.176,-0.184,-0.184,-0.191,-0.199,-0.199,-0.207,-0.214,-0.23,-0.237,-0.253,-0.276],[-0.199,-0.184,-0.176,-0.184,-0.184,-0.191,-0.191,-0.199,-0.207,-0.214,-0.222,-0.23,-0.245,-0.268],[-0.199,-0.184,-0.176,-0.176,-0.184,-0.184,-0.191,-0.191,-0.199,-0.207,-0.214,-0.23,-0.245,-0.268],[-0.199,-0.184,-0.176,-0.176,-0.184,-0.184,-0.184,-0.191,-0.199,-0.207,-0.214,-0.222,-0.237,-0.26],[-0.207,-0.191,-0.184,-0.176,-0.176,-0.184,-0.184,-0.191,-0.191,-0.199,-0.207,-0.222,-0.237,-0.26],[-0.214,-0.191,-0.184,-0.184,-0.176,-0.184,-0.184,-0.184,-0.191,-0.199,-0.207,-0.214,-0.23,-0.253],[-0.214,-0.191,-0.184,-0.184,-0.176,-0.176,-0.184,-0.184,-0.191,-0.191,-0.199,-0.207,-0.222,-0.253],[-0.222,-0.199,-0.184,-0.184,-0.176,-0.176,-0.176,-0.184,-0.184,-0.191,-0.199,-0.207,-0.222,-0.245],[-0.222,-0.199,-0.191,-0.184,-0.184,-0.176,-0.176,-0.184,-0.184,-0.191,-0.191,-0.199,-0.214,-0.245],[-0.23,-0.207,-0.191,-0.184,-0.184,-0.184,-0.176,-0.184,-0.184,-0.184,-0.191,-0.199,-0.214,-0.237],[-0.237,-0.207,-0.191,-0.191,-0.184,-0.184,-0.176,-0.176,-0.184,-0.184,-0.191,-0.191,-0.207,-0.237],[-0.237,-0.214,-0.199,-0.191,-0.184,-0.184,-0.184,-0.176,-0.184,-0.184,-0.184,-0.191,-0.199,-0.23],[-0.245,-0.214,-0.199,-0.191,-0.191,-0.184,-0.184,-0.176,-0.176,-0.184,-0.184,-0.191,-0.199,-0.222],[-0.245,-0.222,-0.207,-0.199,-0.191,-0.184,-0.184,-0.184,-0.176,-0.176,-0.184,-0.184,-0.199,-0.222],[-0.253,-0.222,-0.207,-0.199,-0.191,-0.191,-0.184,-0.184,-0.176,-0.176,-0.184,-0.184,-0.191,-0.214],[-0.253,-0.23,-0.214,-0.207,-0.199,-0.191,-0.184,-0.184,-0.184,-0.176,-0.184,-0.184,-0.191,-0.214],[-0.26,-0.237,-0.222,-0.207,-0.199,-0.191,-0.191,-0.184,-0.184,-0.176,-0.176,-0.184,-0.184,-0.207],[-0.26,-0.237,-0.222,-0.214,-0.207,-0.199,-0.191,-0.184,-0.184,-0.184,-0.176,-0.184,-0.184,-0.207],[-0.268,-0.245,-0.23,-0.214,-0.207,-0.199,-0.191,-0.191,-0.184,-0.184,-0.176,-0.176,-0.184,-0.199],[-0.268,-0.245,-0.23,-0.222,-0.214,-0.207,-0.199,-0.191,-0.191,-0.184,-0.184,-0.176,-0.184,-0.199],[-0.276,-0.253,-0.237,-0.23,-0.214,-0.207,-0.199,-0.199,-0.191,-0.184,-0.184,-0.176,-0.184,-0.191],[-0.276,-0.253,-0.245,-0.23,-0.222,-0.214,-0.207,-0.199,-0.191,-0.191,-0.184,-0.184,-0.176,-0.191],[-0.276,-0.26,-0.245,-0.237,-0.23,-0.214,-0.207,-0.199,-0.199,-0.191,-0.184,-0.184,-0.176,-0.184],[-0.276,-0.26,-0.253,-0.237,-0.23,-0.222,-0.214,-0.207,-0.199,-0.191,-0.191,-0.184,-0.184,-0.184],[-0.283,-0.268,-0.253,-0.245,-0.237,-0.23,-0.222,-0.214,-0.199,-0.199,-0.191,-0.184,-0.184,-0.184],[-0.283,-0.268,-0.26,-0.253,-0.237,-0.23,-0.222,-0.214,-0.207,-0.199,-0.191,-0.191,-0.184,-0.184],[-0.283,-0.276,-0.26,-0.253,-0.245,-0.237,-0.23,-0.222,-0.214,-0.207,-0.199,-0.191,-0.184,-0.176],[-0.283,-0.276,-0.268,-0.26,-0.245,-0.237,-0.23,-0.222,-0.214,-0.207,-0.199,-0.191,-0.184,-0.184],[-0.283,-0.276,-0.268,-0.26,-0.253,-0.245,-0.237,-0.23,-0.214,-0.214,-0.207,-0.199,-0.191,-0.184],[-0.283,-0.276,-0.268,-0.268,-0.253,-0.253,-0.237,-0.237,-0.222,-0.214,-0.207,-0.199,-0.191,-0.184],[-0.283,-0.283,-0.276,-0.268,-0.26,-0.253,-0.245,-0.237,-0.23,-0.222,-0.214,-0.207,-0.191,-0.184],[-0.283,-0.283,-0.276,-0.268,-0.26,-0.26,-0.253,-0.245,-0.237,-0.23,-0.214,-0.207,-0.199,-0.191],[-0.283,-0.283,-0.276,-0.276,-0.268,-0.26,-0.253,-0.245,-0.237,-0.23,-0.222,-0.214,-0.199,-0.191],[-0.283,-0.283,-0.283,-0.276,-0.268,-0.268,-0.253,-0.253,-0.245,-0.237,-0.23,-0.214,-0.207,-0.191],[-0.283,-0.283,-0.283,-0.276,-0.276,-0.268,-0.26,-0.253,-0.245,-0.237,-0.23,-0.222,-0.214,-0.199],[-0.283,-0.283,-0.283,-0.276,-0.276,-0.268,-0.268,-0.26,-0.253,-0.245,-0.237,-0.23,-0.214,-0.199]]};
const BRIM = .31, SHAFT = [2.302, 2.303, 2.305, 2.309, 2.314, 2.32, 2.327, 2.334, 2.342, 2.351, 2.359, 2.367, 2.376, 2.383, 2.391, 2.398, 2.404, 2.41, 2.415, 2.419, 2.422, 2.424, 2.425, 2.426, 2.425, 2.423, 2.42, 2.416, 2.411, 2.404, 2.397, 2.388, 2.379, 2.368, 2.356, 2.343, 2.329, 2.314, 2.298, 2.281, 2.263, 2.244, 2.223, 2.202, 2.18, 2.157, 2.133, 2.108, 2.081];      // 帽簷半徑；觸角中間那根梗的高度
function drawMoth(g, time, mirror = false) {
  // 頭先轉，身體慢一點跟上
  const seat = moth.sit > .001 && !mirror ? seated() : null, spin = seat ? seat.yaw / Math.PI : ease((moth.turn - .08) / .92), look = seat ? seat.yaw * 7 / 13 / Math.PI : ease(moth.turn / .84), side = v => (mirror ? 1 - v : v) * FRAMES, fB = side(spin), fH = side(look), back = fB > FRAMES / 2;      // f = 看到第幾格：0 是正面，36 是背面
  view.c = Math.cos(Math.PI * spin); view.s = Math.sin(Math.PI * spin); view.mirror = mirror;
  const m = moth, tilt = m.tilt * view.c, c = -m.crouch - (seat ? 0 : .025 * view.s), breath = Math.sin(time * 1.6) * .008, up = c + breath + Math.abs(Math.cos(m.step)) * .020 * m.walk, bow = up - .040 * m.nod;
  const mix = n => n === 'shade' && act && act.name === 'shade' && act.first && !ITEMS.shade.worn ? clamp((act.t - HAND) / (PICK - HAND), 0, .99) : ITEMS[n].mix, full = n => mix(n) >= 1;
  // 依照已經長好的物件選圖；正在長的那一個，用淡入疊上去
  const grow = (list, draw) => { draw(list.filter(full)); const k = list.find(n => mix(n) > 0 && !full(n)); if (k) { g.globalAlpha = ease(mix(k)); draw(list.filter(n => full(n) || n === k)); g.globalAlpha = 1; } };
  drawLegs(g, mirror);
  g.save(); g.rotate(m.lean * view.c);
  if (m.shake) g.translate(Math.sin(time * 70) * 4 * m.shake, 0);
  // 腳
  const cordNear = nearer(CORD.x, CORD.z) > -.10 && !back, cord = () => {
    const c0 = chainAt(), x = px(c0[0], CORD.z) * U, y = -(c0[1] + breath - .14) * U, t = m.lean * view.c - (seat ? seat.lean * view.s : 0) - (m.sway * .30 + Math.sin(time * 1.5) * .006), v = [Math.sin(t), Math.cos(t)];      // 永遠朝正下方，走動時才稍微落後
    let pts = [[x, y], [x + v[0] * 400, y + v[1] * 400]];
    if (act && act.tug && m.holdL.k > .5) { const h = m.holdL.at, e = [h[0] * U, -h[1] * U]; pts = [[x, y], e, [e[0] + v[0] * 200, e[1] + v[1] * 200]]; }
    if (cordNear) { g.save(); g.globalCompositeOperation = 'source-atop'; g.lineCap = 'round'; const L = CORD.n * 5.5 + 24, q = pts.length > 2 ? pts[1] : [x + v[0] * L, y + v[1] * L]; for (const [w, a] of [[9, .10], [6, .13], [3.4, .16]]) { g.strokeStyle = `rgba(20,14,9,${a})`; g.lineWidth = w; g.beginPath(); g.moveTo(x + 7, y + 8); g.lineTo(q[0] + 8, q[1] + 9); g.stroke(); } g.restore(); }      // 落在領子和衣服上的淡影
    beads(g, pts);
  };
  // 坐著的時候，頭和領子跟著上身一起往下、往前
  const above = draw => { if (!seat) return draw(); const [x, y] = seat.torso(0, 1.8); g.save(); g.translate(x * U, -y * U); g.rotate(-seat.lean * view.s); g.translate(0, 1.8 * U); draw(); g.restore(); };
  // 觸角
  const tw = Math.sin(time * 1.1) * .035 + m.twitch * Math.sin(time * 26) * .10, hx = Math.sin(tilt) * .3;
  if (ITEMS.shade.worn && !cordNear) above(cord);
  const feelers = q => { q.save(); q.translate(hx * U, 0); if (fH > 0) turned(q, 'antV', fH, 0, 2.24, tilt + tw * .5, bow); else { part(q, 'antL', -.1, 2.24, tilt + tw, bow); part(q, 'antR', .1, 2.24, tilt - tw * .8, bow); } q.restore(); };
  // 戴上燈罩之後：觸角從帽簷底下伸出來，跟著帽子一起傾斜；轉身時照立體位置分前後
  const pressed = near => {      // 沿著一條往下折的曲線，把觸角一小段一小段轉過去；靠近帽簷的細齒被壓扁
    const keep = [view.c, view.s]; view.c = Math.cos(Math.PI * look); view.s = Math.sin(Math.PI * look); const [hx0, hy, ha] = wornAt('shade'), f = m.flat, F = Math.min(1, f), y0 = hy + breath - .040 * m.nod, N = 170, SW = 323 / N; g.save(); g.translate(hx0 * view.c * U, -y0 * U); g.rotate(ha * view.c * F * .7);
    const at = (side, k) => { const u = 22 + 323 * k, n = u / 8, a = Math.min(SHAFT.length - 2, Math.floor(n)), sh = SHAFT[a] + (SHAFT[a + 1] - SHAFT[a]) * (n - a), r = 1 - k, b0 = r * r * r, b1 = 3 * r * r * k, b2 = 3 * r * k * k, b3 = k * k * k, x = b0 * .13 + b1 * .37 + b2 * .33 + b3 * .47, y = b0 * -.06 + b1 * -.17 + b2 * -.52 + b3 * -.80 - .10 * side * r; return [u / 400 * (1 - f) + x * f, (bow + sh - y0) * (1 - f) + y * f, sh, u]; };
    const swing2 = k => (m.b2 * 1.3 + m.hatA * 1.1 + Math.sin(time * 1.2) * .008) * k * k * F;
    for (const side of [-1, 1]) { if (nearer(side * .4, 0) > .13 !== near) continue; const im = side < 0 ? img.antL : img.antR;
      for (let i = 0; i < N; i++) { const k = i / N, A = at(side, k); if (F > .8 && A[1] > -.10) continue; const B = at(side, (i + 1.35) / N), tx = B[0] - A[0], ty = B[1] - A[1], l = Math.hypot(tx, ty) || 1e-6, nx = -ty / l, ny = tx / l, w = Math.min(1, Math.max(0, (k - .22) / .30)), slim = (1 + (.30 + .70 * w * w * (3 - 2 * w) - 1) * F) / 400 * U;
        const X = px(side * A[0]) + swing2(k), Y = A[1] + nearer(side * A[0], 0) * .06; g.save(); g.transform(px(side * tx) * U / SW, -ty * U / SW, -px(side * nx) * slim, ny * slim, X * U, -Y * U); g.drawImage(im, side < 0 ? im.width - A[3] - SW : A[3], 0, SW, im.height, 0, -(2.56 - A[2]) * 400, SW, .66 * 400 * im.height / im.height); g.restore(); } }
    g.restore(); [view.c, view.s] = keep; };
  above(() => m.flat < .01 ? feelers(g) : pressed(false));
  // 翅膀大衣：切成橫條，越下面晃得越多。假牙已經縫在這張圖裡，會跟著一起晃
  const [cx, cy, cw, ch] = META.cloak, N = 150, top = cy + up, tall = ch + up;
  const w8 = m.walk, st = m.step * (m.vel < 0 ? -1 : 1), lag = k => m.b1 * k + (m.b2 - m.b1) * k ** 2.4 + w8 * .010 * k ** 2 * Math.sin(m.step * 2 - k * 2.4) + Math.sin(time * 1.3 + k * 3) * .010 * k;      // 每一層往旁邊偏多少：越下面越慢跟上
  const wide = k => 1 + k * k * (w8 * (.022 + .010 * Math.abs(Math.cos(m.step))) + Math.min(.02, Math.abs(m.v2) * .03)), bump = (u, c) => Math.exp(-(((u - c) / .34) ** 2));
  const rise = u => w8 * (.022 * Math.max(0, -Math.cos(m.step)) * bump(u, -.30) + .022 * Math.max(0, Math.cos(m.step)) * bump(u, .30)) + clamp(-m.v2 * u * .02, -.010, .010) + Math.sin(time * 1.1 + u * 5) * .003;      // 膝蓋抬起來的那一側，衣襬會被頂高
  const held = act && NAMES.includes(act.name) && flying(act.name) ? act.name : null, lamp = act && (act.name === 'shade' || act.name === 'record' || act.tug), tugging = act && act.tug && m.holdL.k > .5;
  m.seam = y => lag(clamp((top - y) / tall, 0, 1)) - .004; for (const s of ['L', 'R']) solveArm(s, 1.50 + up);
  const ahead = s => nearer(.25 * SIDE[s], .12) > .001, over = s => !seat && nearer(.17 * SIDE[s], 0) > .09;      // 前臂、上臂在斗篷前面嗎
  if (back) { fingers(g); if (held && held !== 'shade') drawHeld(g, held); }      // 從背後看，手上的東西在身體前面，會被身體擋住
  for (const s of ['L', 'R']) { if (!ahead(s)) lower(g, s); if (!over(s)) upper(g, s); }
  if (seat) { const [l, t, w, h] = TURN.cloakS; g.drawImage(frameOf('cloakS', m.sit * FRAMES), l * U, -t * U, w * U, h * U); }
  else {
    const im = fB > 0 ? frameOf('cloakV', fB) : img.cloak, iw = im.width, ih = im.height, ix = 0, iy = 0, S = 1.6, w = cloth.width, h = Math.round(tall * U * S), mid = w / 2; clothG.clearRect(0, 0, w, cloth.height);
    for (let y = 0; y < h; y += 4) { const k = y / h, ww = cw * U * S * wide(k); clothG.drawImage(im, ix, iy + ih * k, iw, Math.min(ih * 4 / h, ih * (1 - k)), mid + ((cx + cw / 2) + lag(k)) * U * S - ww / 2, y, ww, 4.6); }
    for (let x = 0; x < w; x += 3) { const u = (x + 1.5 - mid) / (cw * U * S / 2); if (Math.abs(u) > 1.5) continue; g.drawImage(cloth, x, 0, 3, h, (x - mid) / S, -top * U, 3.5 / S, h / S * (1 - rise(clamp(u, -1, 1)))); }
  }
  // 縫在胸口的假牙：整塊跟著身體走，不會像布一樣晃
  above(() => grow(['teeth'], on => { if (!on.length || fB > 24) return; const x = lag(.28); if (fB > 0) turned(g, 'mouthV', fB, x, 1.47, 0, up); else { g.save(); g.translate(x * U, 0); part(g, m.jaw > .5 ? 'mouthO' : 'mouthT', 0, 1.47, 0, up); g.restore(); } }));
  // 燈罩：先畫整頂（遠側在頭後面），頭畫好之後再畫靠近我們的這一側
  const kH = look * FRAMES, hat = front => { const [x, y, a] = wornAt('shade'), ch = Math.cos(Math.PI * look), name = (glow > .02 ? 'shadeon' : 'shade') + (mirror ? 'M' : 'V'), [l, t, w, h] = TURN[name];
    g.save(); g.translate((x - .02) * ch * U, -(y + breath - .040 * m.nod) * U); g.rotate(a * ch);
    if (front) { const T = NEARBRIM[mirror ? 'shadeM' : 'shadeV'], lo = Math.min(FRAMES - 1, Math.floor(kH)), f = kH - lo; g.beginPath(); g.moveTo(-U, -U); g.lineTo(-U, -T[lo][0] * U); for (let i = 0; i < 14; i++) g.lineTo((-.325 + .05 * i) * U, -(T[lo][i] + (T[lo + 1][i] - T[lo][i]) * f - .006) * U); g.lineTo(U, -T[lo][13] * U); g.lineTo(U, -U); g.clip(); }
    if (kH > 0 || mirror) g.drawImage(frameOf(name, kH), l * U, -(t - 2.44) * U, w * U, h * U); else { const [L, Q, w2, h2] = META.shade; g.drawImage(img[glow > .02 ? 'shadeon' : 'shade'], L * U, -(Q - 2.44) * U, w2 * U, h2 * U); }
    g.restore(); };
  if (ITEMS.shade.worn && kH > 0 || ITEMS.shade.worn && mirror) above(() => hat(false));
  // 頭：戴上燈罩後，臉會落在燈罩的陰影裡
  const h = m.eyes && m.blink <= 0 ? 'head' : 'headc';
  above(() => grow(['shade'], on => fH > 0 ? turned(g, on.length ? 'headSV' : 'headV', fH, 0, 1.93, tilt, bow) : part(g, on.length ? h + 'S' : h, 0, 1.93, tilt, bow)));
  if (m.holdR.cross > .02) { g.globalAlpha = m.holdR.cross; upper(g, 'R'); g.globalAlpha = 1; }
  if (seat) { g.globalAlpha = step01(.30, .55, m.sit); upper(g, 'R'); g.globalAlpha = 1; }
  for (const s of ['L', 'R']) { if (over(s)) upper(g, s); if (ahead(s)) lower(g, s); }      // 掌心在物件後面
  if (!back && held === 'phone') { g.save(); g.rotate(-m.lean); g.translate(-m.x, -FLOOR); g.globalCompositeOperation = 'source-atop'; drawCord(g, cordPath()); g.restore(); }   // 線只會出現在牠身上看得到的地方
  if (!back && held && held !== 'shade') { drawHeld(g, held); }   // 物件夾在掌心和手指中間
  for (const n of ['teeth', 'brush']) if (!back && act && act.name === n && act.first && ITEMS[n].worn && mix(n) < 1) { g.globalAlpha = 1 - ease(mix(n) * 1.3 - .3); drawItem(g, n, ...wornAt(n)); g.globalAlpha = 1; }   // 慢慢長進去，不會突然消失
  if (!back && !lamp) fingers(g);      // 手指繞到物件前面
  // 領毛：牙刷是插在毛裡面的
  const fC = spin * FRAMES;
  above(() => grow(['brush'], on => { const a = tilt * .3; if (on.includes('brush')) { if (mirror ? fC > 0 : fC > 0) turned(g, mirror ? 'collarBM' : 'collarBV', fC, 0, 1.8, a, up); else part(g, mirror ? 'collarRB' : 'collarB', 0, 1.8, a, up); } else if (fB > 0) turned(g, 'collarV', fB, 0, 1.8, a, up); else part(g, 'collar', 0, 1.8, a, up); }));
  if (held === 'shade') { const c = chainAt(itemPos('shade')), v = act.t > LIFT ? Math.sin((act.t - LIFT) * 5.2) * 13 * Math.exp(-(act.t - LIFT) * .9) : 0; beads(g, [[(c[0] + .10 * (1 - ease((act.t - LIFT) / (HAND - LIFT)))) * U, -c[1] * U]], CORD.n, v); drawHeld(g, 'shade'); }      // 搬動時繩子會盪
  if (m.flat >= .01) above(() => pressed(true));
  if (ITEMS.shade.worn && cordNear) above(cord);
  if (ITEMS.shade.worn) above(() => {
    hat(true);
  });
  if (!back && lamp && act.name !== 'record') fingers(g);
  g.restore();
}

// ── 4. 每個物件的行為 ──
// t 是「放到身上之後過了幾秒」。at(秒, 動作) 會在那一刻執行一次；want 是身體想擺的姿勢
function at(sec, fn) { if (act.t0 >= sec && !act.done[sec]) { act.done[sec] = true; fn(); } }
const between = (t, a, b) => t > a && t < b;
const beat = (rate, t, fn) => { const b = Math.floor(t * rate); if (act.b !== b) { act.b = b; fn(b); } };
const tugAt = (t, times, want) => { act.tug = null; for (const p of times) { if (between(t, p - .85, p + .42)) { act.tug = { on: t > p - .30 && t < p + .26 }; want.tug = between(t, p - .06, p + .16) ? 1 : 0; want.pull = want.tug; want.crouch = want.tug ? .035 : 0; want.tilt = -.05 + want.tug * .10; } at(p, SOUND.click); } };
const BEHAVIOR = {
  shade(t, want, first) {
    const L = T().shade.first, pulls = first ? [2.4, 3.8, 5.1] : [1.0];
    if (first) { at(.4, () => say(L[0])); at(4.0, () => say(L[1])); at(5.9, () => say(L[2]));  }
    if (first && between(t, 1.4, 5.5)) want.handL = [-.50, 1.60]; tugAt(t, pulls, want);      // 兩次之間，手停在旁邊等
    if (first && t > 5.7) want.tilt = Math.sin(t * 3) * .05;
    return first ? 8 : 2.1;
  },
  brush(t, want, first) {
    const L = T().brush.first, end = first ? 4.7 : 3.75, right = t < (first ? end / 2 : 2.4);
    if (first) { at(.7, () => say(L[0])); }
    if (t < end && (first || t > .6)) { want.handR = [(right ? .40 : -.05) + Math.sin(t * BRUSH) * .062, .90]; want.tilt = right ? .16 : -.12; want.crouch = .10; beat(BRUSH / Math.PI, t - Math.PI / 2 / BRUSH + 10, n => SOUND.scrub(n)); }
    else if (t < end + .8) want.handR = [.34, 1.75];
    return first ? 7.4 : 4.5;
  },
  teeth(t, want, first) {
    const L = T().teeth.first; if (first) at(.2, () => say(L[0]));
    if (between(t, .6, first ? 4.6 : 2.4)) { want.jaw = (t * 3.4) % 1 < .5 ? 1 : 0; beat(3.4, t + .15, SOUND.clack); want.handL = [-.56 + Math.sin(t * 7) * .10, 2.12]; want.lean = Math.sin(t * 3.4) * .03; }
    if (first && between(t, 4.7, 5.3)) want.jaw = 1;
    return first ? 5.6 : 2.8;
  },
  clock(t, want) {
    const L = act.lines, stop = 4.6; at(.1, () => say(L[0])); at(act.again ? 5.4 : 2.5, () => say(L[1]));      // 再點時，第二句等牠開始放回去才出現
    want.handL = [-.19, 1.10]; want.handR = [.19, 1.10];
    if (between(t, .5, stop)) { loopOn('ring', .6); want.shake = 1; moth.spin += .09; moth.twitch = 1; act.run = Math.sin((t - .5) * 3.1) > 0 ? 1.7 : -1.7; return 1e9; }
    if (t >= stop) loopOff('ring'); act.run = 0;
    if (t > 5.4) { const d = ITEMS.clock.stand - moth.x; if (Math.abs(d) > 5) { act.run = Math.sign(d) * Math.min(1, .25 + Math.abs(d) / 60); return 1e9; } return t > 7 ? 0 : 1e9; }
    want.tilt = .14; return 1e9;
  },
  phone(t, want) {
    const L = act.lines, puzzled = act.again > 0 && act.again % 2 === 0; at(.2, () => L[0] && say(L[0]));      // 再打一次：點頭；再下一次：先歪頭，然後點頭
    if (puzzled && t < 2.9) want.tilt = t > .5 ? .30 : .06; else { const n = Math.sin(t * 5.2) > .1; want.nod = n ? 1 : 0; want.tilt = n ? .02 : .08; want.crouch = n ? .015 : 0; }
    beat(1.1, t, b => b < 4 && SOUND.line()); return puzzled ? 4.7 : 4.0;
  },
  record(t, want) {
    const L = act.lines, tug = Math.sin((t - 5.3) * 4.2) * .5 + .5;
    at(.5, () => play('put', .5)); at(.75, () => loopOn('music', .9)); at(1.4, () => say(L[0])); at(4.8, () => L.length > 2 && say(L[1])); at(9.2, () => loopOff('music', 1.5)); at(10.9, () => say(L[L.length - 1]));
    if (t < .9) want.handL = toLocal(402, 497);                                                    // 碰到唱臂
    else if (t < 3.2) { moth.twitch = 1; want.lean = .10; want.tilt = .12; want.handL = [-.34, 1.98]; want.handR = [.36, 1.90]; }   // 嚇一跳
    else if (t < 4.8) { want.lean = -.11; want.tilt = -.20; want.handL = [-.42, 1.15]; }          // 往喇叭裡看
    else if (t < 9.6) { want.lean = -.05 + tug * .15; want.crouch = tug * .06; }   // 用力拉
    else if (t < 10.9) { const d = 674 - moth.x; act.run = Math.abs(d) > 4 ? Math.sign(d) * Math.min(.62, .15 + Math.abs(d) / 90) : 0; want.tilt = -.10; if (t > 10.1) want.handL = [-.74, 1.02]; }
    else { act.run = 0; const [a, b] = toLocal(454, 366), p = Math.max(0, Math.sin((t - 11.3) * 6)); if (t < 13.7) want.handL = [a + .02, b + .045 + p * .085]; want.lean = -.03; want.tilt = -.10; }   // 拍拍喇叭
    return 14.4;
  },
  bed(t, want) {
    const L = act.lines, m = moth, SIT = 2.85, UP = 13.4; (L.length > 3 ? [[.2, 0], [3.9, 1], [6.2, 2], [8.0, 3], [9.8, 4], [11.8, 5]] : [[.2, 0], [4.4, 1], [10.6, 2]]).forEach(([s, i]) => at(s, () => say(L[i]))); act.run = 0;
    if (t < 2.75) {      // 慢慢按兩下，棉被跟著陷下去
      const p = t > .5 ? Math.abs(Math.sin((t - .5) * Math.PI / 1.1)) ** .8 * (t < 2.7 ? 1 : 0) : 0, [a, b] = toLocal(BED.x - 5, BED.y - 24 + (t < .5 ? -14 : 0) + p * BED.deep); want.handR = [a, b]; want.press = p; want.tilt = .14; want.lean = .07; want.crouch = .16 + p * .02;
    } else if (t > UP + 2.2) { const d = 985 - m.x; act.run = Math.abs(d) > 4 ? Math.sign(d) * Math.min(.7, .15 + Math.abs(d) / 80) : 0; }      // 起身之後走開
    else m.x = ITEMS.bed.stand + (SEAT.x - ITEMS.bed.stand) * step01(.05, .55, m.sit);
    const glide = x => { x = clamp(x, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); };      // 起步和停下都很輕
    m.sit = glide((t - SIT) / 2.1) * (1 - glide((t - UP) / 2.1)); m.sit = clamp((m.sit - .035) / .965, 0, 1); want.sag = step01(.50, 1, m.sit); at(SIT + 1.15, () => play('board0', .13, .1)); at(UP + .55, () => play('board1', .11, .1));
    if (m.sit > .98) { want.tilt = t > 11.8 ? .13 : t > 8.0 ? -.05 : Math.sin(t * .7) * .05; }
    if (t > 1.1) dusk = true; want.night = !dusk ? 0 : t < 5.4 ? .44 : between(t, 5.4, 11) ? .70 : .60; return UP + 3.2;   // 手一碰到床，天就黑了，之後不會再亮
  },
  early(t, want) { at(.1, () => say(T().mirrorEarly)); want.tilt = t < 2 ? .16 : -.08; if (t > .9) want.handR = [.86, 1.60]; return 4.6; },
  finale(t, want) {
    const F = T().finale; [[.2, 0], [3.8, 1], [7.6, 2], [12.75, 3], [16.4, 4]].forEach(([s, i]) => at(s, () => say(F[i])));
    at(.3, () => showBelief(100)); at(11.95, () => { const h = play('hum', .8); if (h) { const n = ac.currentTime; h.g.gain.setValueAtTime(.8, n + .16); h.g.gain.linearRampToValueAtTime(0, n + .34); h.s.stop(n + .4); } }); tugAt(t, [11.9], want);
    if (between(t, 2.0, 3.4)) { want.lean = .13; want.crouch = .10; want.tilt = .12; }
    if (between(t, 3.8, 7)) { want.handR = [.88 + Math.sin(t * 7) * .05, 1.64 + Math.sin(t * 7) * .10]; want.jaw = Math.sin(t * 21) > 0 ? 1 : 0; beat(3.3, t, SOUND.clack); }
    want.night = t > 7.6 ? .88 : .64;
    want.eyes = !between(t, 11.86, 12.34); moth.nextBlink = Math.max(moth.nextBlink, t > 9 && t < 15 ? 1 : 0);      // 只是眨了一下眼
    glow = between(t, 11.94, 12.27) ? (t < 12.01 ? .75 : t < 12.05 ? .25 : 1 - ease((t - 12.16) / .11)) : 0;      // 燈閃了一下，牠沒看到
    if (t > 16.4) { want.tilt = .15; want.crouch = .05; }
    at(20.6, () => { ended = true; idle = 0; say(''); $('endText').textContent = cc(T().end); $('end').classList.add('on'); });
    return 1e9;
  },
};
function start(name) {
  if (act || ended) return; const it = ITEMS[name], first = it ? !it.taken : true;
  if (it && it.room !== place) return;
  act = { name, first, again: it && it.done ? (it.again = (it.again || 0) + 1) : 0, lines: it ? (it.done ? T()[name].again : T()[name].first) : null, put: 0, t: 0, t0: 0, dt: 0, done: {} }; moth.goal = moth.then = null; clearTimeout(reset.t);
  if (it) { last = name; if (!first) { const a = T()[name].again; say(a[it.count++ % a.length]); } }
}

function update(dt, time) {
  const m = moth, want = { handL: [-.40, .86], handR: [.40, .86], tilt: 0, lean: 0, crouch: 0, jaw: 0, shake: 0, pull: 0, tug: 0, nod: 0, press: 0, sag: 0, z: 0, night: dusk ? .64 : 0, eyes: true };
  idle += dt; m.twitch = Math.max(0, m.twitch - dt * 1.5); m.nextBlink -= dt; m.blink -= dt;
  if (m.nextBlink < 0) { m.blink = .13; m.nextBlink = 2 + Math.random() * 4; if (Math.random() < .4) m.twitch = 1; }
  let v = 0;
  if (!started) idle = 0;
  if (trans) {                                  // 換房間
    trans.t += dt; v = trans.t < .45 ? (trans.right ? 1 : -1) : 0;
    if (trans.t >= .55 && trans.to !== place) { goTabs(trans.to); say(flagsReady ? T().ready : '', flagsReady); m.x = trans.right ? 95 : 1505; }
    if (trans.t >= .55) { m.goal = trans.right ? 300 : 1395; v = trans.right ? 1 : -1; }
    if (trans.t > 1.1) trans = null; idle = 0;
  } else if (act) {
    act.t += dt; act.dt = dt; const it = ITEMS[act.name], pick = !it || it.kind === 'use' ? 0 : it.kind === 'hold' ? HAND + .05 : act.first ? PICK : 0;
    if (act.t < pick) {
      const dx = (it.x - m.x) / U, n = act.name;
      if (n === 'shade') { const k = ease((act.t - LIFT) / .6); want.lean = -.05 * (1 - k); want.crouch = -.07; want.tilt = -.10 * (1 - k); }
      else if (act.t < LIFT) { want.lean = Math.sign(dx) * .07; want.tilt = Math.sign(dx) * .12; }
      else if (n === 'brush' && act.t > HAND) want.handR = [.40, 1.06];
      if (act.t >= GRAB && !it.taken) { it.taken = true; SOUND.grab(act.name); }
    } else {
      act.t0 = act.t - pick; const len = BEHAVIOR[act.name](act.t0, want, act.first); v = act.run || 0;
      if (it && !it.done && (it.kind !== 'wear' || act.t >= landing(act.name))) { it.done = true; showBelief(); }
      if (it && it.kind === 'wear' && act.t >= landing(act.name)) { it.worn = true; if (act.name === 'shade') it.mix = 1; }
      if (act.t0 > len) {
        if (it && it.kind === 'hold' && act.put < 1.80) {       // 放回原來的位置
          act.put += dt; want.lean = Math.sign(it.x - m.x) * .07 * (act.put < 1.27 ? 1 : 0); want.tilt = 0; if (act.put >= 1.27 && it.taken) { it.taken = false; SOUND.put(act.name); }
        } else {
          if (it && it.kind === 'hold') it.taken = false;
          const all = doneCount() === NAMES.length && !flagsReady; act = null; if (all) { flagsReady = true; say(T().ready, true); }
        }
      }
    }
    if (ended && idle > 25 && away2 < 0) { reset(); return; }   // 結局後沒人按，自動換下一隻
    if (!ended) idle = 0;
  } else {
    const key = (keys.has('ArrowRight') || keys.has('KeyD') ? 1 : 0) - (keys.has('ArrowLeft') || keys.has('KeyA') ? 1 : 0);
    if (key) { v = key; m.goal = m.then = null; idle = 0; }
    else if (m.goal !== null) { const d = m.goal - m.x; if (Math.abs(d) < 5) { m.goal = null; if (m.then) { start(m.then); m.then = null; } } else v = Math.sign(d) * Math.min(1, .25 + Math.abs(d) / 60); }
    else { want.tilt = hover ? clamp((hover.x - m.x) / 3000, -.14, .14) : Math.sin(time * .35) * .05; }   // 看著滑鼠；沒人時自己張望
    if (started && idle > LEAVE && (doneCount() || place !== 'living')) { reset(); return; }
  }
  for (const n of NAMES) ITEMS[n].mix = clamp(ITEMS[n].mix + (ITEMS[n].worn && !flying(n) ? dt / .55 : -dt / .15), 0, 1);
  m.vel = lerpTo(m.vel, v, 9, dt); const R = ROOMS[place], lo = R.left ? 80 : 150, hi = act && act.name === 'bed' ? 1100 : R.max || (R.right ? 1520 : 1450);
  m.x = clamp(m.x + m.vel * SPEED * dt, lo, hi);
  if (!act && !trans && !ended) { if (R.left && m.x <= 90 && v < 0) goRoom(R.left, 'left'); else if (R.right && m.x >= 1510 && v > 0) goRoom(R.right, 'right'); }
  m.walk = lerpTo(m.walk, Math.min(1, Math.abs(v)), 9, dt); walkFeet(m, dt, v);
  {      // 帽子慢半拍；戴上的瞬間往下沉一下，觸角被帽簷壓平，也會跟著彈一下
    const on = ITEMS.shade.worn || act && act.name === 'shade' && act.first && act.t > PICK - .30, acc = (m.vel - (m.velOld || 0)) / Math.max(dt, .004); m.velOld = m.vel;
    if (ITEMS.shade.worn && !m.hatOn) { m.hatOn = true; m.hatW = -.62; m.flatV += 1.2; } if (!ITEMS.shade.worn) m.hatOn = false;
    const h = dt / 2; for (let i = 0; i < 2; i++) { m.hatV += (-130 * m.hatA - 13 * m.hatV - acc * .50 + m.tug * 1.2) * h; m.hatA = clamp(m.hatA + m.hatV * h, -.09, .09); m.hatW += (-210 * m.hatY - 19 * m.hatW) * h; m.hatY = clamp(m.hatY + m.hatW * h, -.045, .03); m.flatV += (80 * ((on ? 1 : 0) - m.flat) - 11 * m.flatV) * h; m.flat += m.flatV * h; }
  }
  want.lean += m.vel * .030; m.sway = lerpTo(m.sway, -m.vel * .20, 5, dt);
  if (m.walk > .3 && !act) { want.handL = [-.40 + Math.sin(m.step) * .07, .88 + Math.max(0, Math.sin(m.step)) * .04]; want.handR = [.40 + Math.sin(m.step) * .07, .88 + Math.max(0, -Math.sin(m.step)) * .04]; }
  for (const k of ['tilt', 'lean', 'crouch', 'pull', 'shake']) m[k] = lerpTo(m[k], want[k], 9, dt);
  m.jaw = lerpTo(m.jaw, want.jaw, 24, dt); m.eyes = want.eyes;
  m.z = lerpTo(m.z, want.z, 3.2, dt); m.sag = lerpTo(m.sag, want.sag, want.sag > m.sag ? 9 : 2.4, dt); m.press = lerpTo(m.press, want.press, want.press > m.press ? 11 : 3.2, dt); m.nod = lerpTo(m.nod, want.nod, 13, dt); m.tug = lerpTo(m.tug, want.tug, want.tug ? 26 : 13, dt);
  // 握住的那隻手完全跟著物件走；還沒碰到、或已經放開的手，才自己慢慢移動
  const q = grasp(), drives = act && act.name === 'brush' && (act.first ? between(act.t, HAND, PICK + 4.8) : between(act.t, .55, 3.75));      // 刷牙時是手帶著牙刷
  if (drives) act.anchor = null; else if (act && act.name === 'brush' && !act.anchor) act.anchor = [...m.handR];      // 刷完之後，牙刷從這個位置收回領毛裡
  for (const s of ['L', 'R']) {
    const h = 'hand' + s, w = m['hold' + s], t = q[s]; if (t && !drives) want[h] = [t.x, t.y];
    m[h] = m[h].map((a, i) => lerpTo(a, want[h][i], 11, dt));
    if (t) { w.A = w.k > .02 ? nearAngle(w.A, t.A, 1 - Math.exp(-22 * dt)) : t.A; w.x = t.x; w.y = t.y; } else { w.x = lerpTo(w.x, m[h][0], 14, dt); w.y = lerpTo(w.y, m[h][1], 14, dt); }
    w.k = clamp(w.k + (t && t.on ? dt / (dip() && act.t < GRAB ? .42 : .15) : -dt / .20), 0, 1); if (t && w.k > .9 && !drives) m[h] = [t.x, t.y];
  }
  { const up = act && act.name === 'phone' ? act.put ? step01(.10, .55, act.put) : 1 - step01(LIFT - .1, HAND, act.t) : 0; m.high = act && act.name === 'phone' ? up : lerpTo(m.high, 0, 5, dt); }      // 拿電話時手肘抬高，放下後才慢慢垂回來
  const now = grasp(); for (const s of ['L', 'R']) if (now[s]) Object.assign(m['hold' + s], { x: now[s].x, y: now[s].y });      // 身體動完之後再對準一次，手才不會慢一格
  // 布料：上半跟著身體，下襬慢半拍，停下來時會多晃一下
  for (let i = 0; i < 2; i++) { const h = dt / 2; m.v1 += (70 * (-m.vel * .026 - m.b1) - 16.5 * m.v1) * h; m.b1 += m.v1 * h; m.v2 += (34 * (m.b1 - m.vel * .050 - m.b2) - 10.8 * m.v2) * h; m.b2 += m.v2 * h; }
  // 照鏡子時牠退後一步、轉過去背對我們
  const looking = act && (act.name === 'finale' || act.name === 'early'); m.turn += clamp((looking ? 1 : 0) - m.turn, -dt / 1.9, dt / 1.9);
  m.spin += dt * .02; night = lerpTo(night, want.night, 1.5, dt);
  // 鏡頭：互動時慢慢推近
  const end = act && act.name === 'finale', hat = ITEMS.shade.worn, up = act && act.name === 'shade' && act.first && act.t < PICK + .6;   // 舉起燈罩時鏡頭抬高、不推近，燈罩才不會出鏡
  const near = act && act.name === 'early'; const z = end ? 1 + .88 * ease(act.t / 3.4) : near ? 1.5 : !act ? 1 : up ? 1 : hat ? 1.04 : 1.12, eye = end ? 326 : near ? 350 : up ? 398 : act && act.name === 'bed' && act.t0 > 2.8 ? 486 : hat ? 452 : act ? 470 : EYE;
  cam.z = lerpTo(cam.z, z, 1.3, dt); const hw = W / 2 / cam.z, hh = V / 2 / cam.z;
  cam.x = clamp(lerpTo(cam.x, act ? (end || near ? 1262 : act.name === 'bed' ? 1090 : m.x) : W / 2, 1.6, dt), hw, W - hw); cam.y = clamp(lerpTo(cam.y, eye, up ? 3 : 1.6, dt), hh, H - hh);
  if (opening && !intro) { opening.drop = Math.min(1, opening.drop + dt / 1.5); if (opening.t >= 0) { opening.t += dt; if (opening.t > 3.2) opening = null; } }
}

// ── 水：假牙拿出來時的水滴 ──
function updateWater(dt) {
  if (act && act.name === 'teeth' && act.first && act.t > GRAB + .25 && act.t < PICK + 3.2) {
    const p = itemPos('teeth'), age = act.t - GRAB - .25, rate = 34 * Math.exp(-age * 1.5) + 1.7, [x, y0] = toWorld(p[0], p[1]), y = y0 + .10 * p[3] * U;
    if (Math.random() < rate * dt) drops.push({ x: x + (Math.random() - .5) * .30 * p[3] * U, y, vx: moth.vel * 40 + (Math.random() - .5) * 14, vy: 10, r: .9 + Math.random() * 1.5, end: FLOOR + 4 + Math.random() * 26 });
  }
  for (const d of drops) {
    d.vy += 1500 * dt; d.x += d.vx * dt; d.y += d.vy * dt;
    if (Math.abs(d.x - 1192) < 21 && d.y > 517 && d.y < 552 && place === 'bath') { d.dead = true; rings.push({ x: d.x, y: 518, t: 0, k: 1 }); if (Math.random() < .5) play(pick('drip', 3), .16, .2); }   // 滴回杯子裡
    else if (d.y > d.end) { d.dead = true; spots.push({ x: d.x, y: d.end, r: d.r * (2.2 + Math.random() * 2), t: 0 }); rings.push({ x: d.x, y: d.end, t: 0, k: 0 }); if (Math.random() < .6) play(pick('drip', 3), .11, .3); }
  }
  drops = drops.filter(d => !d.dead); for (const a of [spots, rings]) for (const q of a) q.t += dt; spots = spots.filter(q => q.t < 14); rings = rings.filter(q => q.t < .5);
  if (place === 'bath' && started && !trans && (nextDrip -= dt) < 0) { nextDrip = 4 + Math.random() * 7; play(pick('far', 3), .22, .15); }   // 遠處的水龍頭
}
function water(g) {
  if (place !== 'bath') return;
  for (const q of rings) { const k = q.t / .5; g.strokeStyle = `rgba(222,232,220,${.42 * (1 - k)})`; g.lineWidth = 1; g.beginPath(); g.ellipse(q.x, q.y, (q.k ? 9 : 8) * k + 1, 2.5 * k + .4, 0, 0, 7); g.stroke(); }
  for (const d of drops) { const l = Math.min(9, d.vy * .011); g.fillStyle = 'rgba(38,48,44,.35)'; g.beginPath(); g.ellipse(d.x + .5, d.y, d.r * .85, d.r + l, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(226,236,224,.72)'; g.beginPath(); g.ellipse(d.x - .2, d.y - l * .2, d.r * .48, d.r * .7 + l * .75, 0, 0, 7); g.fill(); }
}
function wetFloor(g) {
  if (place !== 'bath') return;
  for (const q of spots) { const a = Math.min(1, q.t * 8) * (1 - q.t / 14); g.fillStyle = `rgba(14,16,13,${.40 * a})`; g.beginPath(); g.ellipse(q.x, q.y, q.r * 1.5, q.r * .5, 0, 0, 7); g.fill(); g.fillStyle = `rgba(225,232,214,${.30 * a})`; g.beginPath(); g.ellipse(q.x - q.r * .4, q.y - q.r * .12, q.r * .5, q.r * .12, 0, 0, 7); g.fill(); }
}

// 房間的透視：鏡頭在 6.5 單位外、高 1.4。z 是前後，越大越靠近我們
const chainAt = (p = wornAt('shade')) => { const [x, y, a, z] = p; return [x + CORD.x * Math.cos(a) * z, y - CORD.x * Math.sin(a) * z]; };      // 繩子掛在燈罩裡面
const near1 = z => 6.5 / (6.5 - z), stageX = (x, z) => W / 2 + (x - W / 2) * near1(z), stageY = (y, z) => H / 2 + (y - H / 2) * near1(z);
const depthOf = () => .60 * ease(moth.turn) + moth.z, ghostZ = () => 2 * MIRROR.z - depthOf();      // 平面鏡：倒影在鏡子後面，和本人離鏡面一樣遠
// ── 5. 畫面 ──
const PW = 900, PH = 800, PX = 450, PY = 750;   // 蛾的暫存畫布
function filmSize() { const bar = $('bar').offsetHeight, w = Math.floor(Math.min(windowWidth, (windowHeight - bar * 2) * 21 / 9)); return [w, Math.round(w * 9 / 21)]; }
function setup() {
  const [w, h] = filmSize();
  createCanvas(w, h).parent('film'); pixelDensity(density(w)); film = w / W; $('film').style.setProperty('--w', w + 'px');
  const make = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  puppet = make(PW * 1.6, PH * 1.6); pg = puppet.getContext('2d'); cloth = make(960, 800); clothG = cloth.getContext('2d'); twin = make(PW * 1.6, PH * 1.6); wg = twin.getContext('2d'); tiny = make(PW / 4, PH / 4); tg = tiny.getContext('2d'); tg.imageSmoothingQuality = pg.imageSmoothingQuality = 'high';
  for (let k = 0; k < 6; k++) {      // 底片顆粒：不規則的明暗小點，帶一點點顏色
    const N = 320, c = make(N, N), x = c.getContext('2d'), d = x.createImageData(N, N), n = new Float32Array(N * N), rnd = () => Math.random() + Math.random() + Math.random() - 1.5; for (let i = 0; i < n.length; i++) n[i] = rnd();
    for (let y = 0; y < N; y++) for (let i = 0; i < N; i++) { const at = (a, b) => n[((b + N) % N) * N + (a + N) % N], v = at(i, y) * .62 + (at(i + 1, y) + at(i - 1, y) + at(i, y + 1) + at(i, y - 1)) * .30, j = (y * N + i) * 4, l = v > 0 ? 255 : 0; d.data[j] = l ? 255 : 10 + rnd() * 20; d.data[j + 1] = l ? 246 + rnd() * 9 : 8 + rnd() * 20; d.data[j + 2] = l ? 228 + rnd() * 20 : 8 + rnd() * 24; d.data[j + 3] = Math.min(255, Math.abs(v) * 58); }
    x.putImageData(d, 0, 0); grain.push(c);
  }
  // 手工的痕跡：角色身上深淺不一的斑駁，才不會像光滑的塑膠
  { const N = 512, c = make(N, N), x = c.getContext('2d'); for (const [cell, a] of [[128, .16], [46, .15], [15, .15], [5, .13]]) { const m = Math.ceil(N / cell) + 1, q = make(m, m), y = q.getContext('2d'), d = y.createImageData(m, m); for (let i = 0; i < m * m; i++) { const v = Math.random() * 2 - 1; d.data[i * 4] = v > 0 ? 226 : 40; d.data[i * 4 + 1] = v > 0 ? 210 : 30; d.data[i * 4 + 2] = v > 0 ? 176 : 20; d.data[i * 4 + 3] = Math.abs(v) * 255 * a; } y.putImageData(d, 0, 0); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(q, 0, 0, m * cell, m * cell); } worn = c; }
  lensA = make(2, 2); lensB = make(2, 2); lensC = make(2, 2);
  reset(); setLang(lang);
  const files = [...Object.keys(META), ...Object.keys(PATCH), 'room_bath', 'room_living', 'room_bed', 'mirrorbg', 'patina', 'bulb0', 'bulb1', 'bulbG', 'foot', 'wingFL', 'wingFR', 'wingHL', 'wingHR', 'mothB', 'bead', 'pull', 'in_sky', 'in_cloud', 'in_far', 'in_lawn', 'in_house', 'in_win', 'in_tuft', 'in_front', ...Object.keys(TURN)]; let left = files.length;
  for (const n of files) { const i = new Image(); i.onload = () => { if (!--left) { ready = true; wake(); setLang(lang); } }; i.onerror = () => say(`圖片載入失敗：${n}`); i.src = `assets/${n}.webp`; img[n] = i; }
}
// 前導：牠背對我們站在草地上看著房子。鏡頭越過牠，靠近二樓那扇開著的窗，窗裡的黑就是開始畫面那個沒開燈的房間
// 每一層都有自己的距離 d（鏡頭在 30 單位外，1 單位在 1 單位遠的地方是 1710 像素），鏡頭往前走多少，各層就各自變大多少
function drawIntro(g, time, dt) {
  const o = intro; o.t += dt; if (o.out) o.out += dt; const t = Math.floor(o.t * 24) / 24, p = clamp(t / 9.7, 0, 1), sm = p * p * p * (p * (p * 6 - 15) + 10), q = .032 * p + .968 * sm ** 2.3, m = 30 - 30 * Math.exp(-3.05 * q), k = ease(q * 1.75), end = 1 - ease((q - .55) / .4);
  const n = (f, s) => Math.sin(t * f + s) * .6 + Math.sin(t * f * 2.17 + s * 3) * .3 + Math.sin(t * f * 4.3 + s) * .1, gust = .55 + .45 * n(.9, 1);      // 每秒 24 格；手持的輕微晃動；一陣一陣的風
  const cx = -1.087 * k + n(.8, 2) * .055 * end, cy = 1.6 + 1.88 * k + n(1.05, 5) * .035 * end, yc = 610 - 160 * k, F = 1710, sx = (X, d) => 800 + (X - cx) * F / d, sy = (Y, d) => yc - (Y - cy) * F / d;
  g.save(); g.scale(film, film); g.translate(800, V / 2); g.rotate(n(.7, 8) * .0016 * end); g.scale(1.012, 1.012); g.translate(-800, -450); g.imageSmoothingQuality = 'high';
  const far = (im, w, d, dx = 0) => { const s = d / (d - m); g.drawImage(im, 800 + (-900 + dx) * s - cx * F / d, yc - 550 * s + (cy - 1.6) * F / d, w * s, 580 * s); };
  far(img.in_sky, 1800, 600); far(img.in_cloud, 2600, 500, -520 + t * 9); far(img.in_far, 1800, 210);
  const lawn = (a, b) => { const im = img.in_lawn, H0 = 2; for (let y = a; y < b; y += H0) { const d = 2736 / (y + .01 - 610), e = 2736 / (y + H0 - 610) - m; if (e < .5) break; const f = Math.max(.5, d - m), s = d / f, y0 = yc + cy * F / f, y1 = yc + cy * F / e; if (y0 > 820) break; const w = Math.sin(d * 1.9 - t * 3.1) * gust * 9 / d * s; g.drawImage(im, 0, (y - 600) * 1.5, 2700, H0 * 1.5, 800 + (-900 * s) - cx * F / f + w, y0, 1800 * s, y1 - y0 + 1); } };
  const blob = (op, X, Y, d, rx, ry, c) => { const e = d - m; if (e < 1.2) return; g.save(); g.globalCompositeOperation = op; g.translate(sx(X, e), sy(Y, e)); g.scale(rx * F / e, ry * F / e); const v = g.createRadialGradient(0, 0, 0, 0, 0, 1); v.addColorStop(0, c(1)); v.addColorStop(.55, c(.6)); v.addColorStop(1, c(0)); g.fillStyle = v; g.fillRect(-1, -1, 2, 2); g.restore(); };
  lawn(612, 714);
  const dh = 30 - m, S = 30 / dh, at = (x, y) => [sx((x - 800) / 57, dh), sy((610 - y) / 57 + 1.6, dh)];
  { const [x, y] = at(330, 160); g.drawImage(img.in_house, x, y, 550 * S, 560 * S); if (S > 1.7) { const [a, b] = at(658, 458); g.globalAlpha = ease((S - 1.7) / .8); g.drawImage(img.in_win, a, b, 160 * S, 90 * S); g.globalAlpha = 1; } }
  curtain(g, at, t, gust);
  lawn(714, 798);
  for (const [X, d, r] of [[-20, 34, 12], [-4, 62, 20], [26, 44, 14]]) blob('multiply', X + t * 1.5, 0, d, r, r * .11, a => `rgba(74,84,84,${a * .62})`);      // 雲影慢慢掃過草地
  for (let i = 0; i < 4; i++) { const d = 27 - ((t * 2.6 + i * 6.4) % 17); blob('soft-light', -1 + Math.sin(i * 9) * 7, 0, d, 5.5, .10, a => `rgba(255,226,150,${a * .5 * gust})`); }      // 風吹過去，草浪亮一下
  const dm = 19 - m; if (dm > .7) {      // 牠站著不動，只有風在動
    const s = .33 * 19 / dm, x = sx(-1.78, dm), y = sy(0, dm); g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .50; g.translate(x, y); g.transform(s, s * .075, -s * 1.42, s * .115, 0, 0); g.drawImage(tiny, -PX, -PY, PW, PH); g.restore();
    g.globalAlpha = clamp((dm - .7) / 1.2, 0, 1); g.save(); g.translate(x, y); g.scale(s, s); g.drawImage(puppet, -PX, -PY, PW, PH); g.restore();
    const w = 140 * 19 / dm, h = 50 * 19 / dm; g.drawImage(img.in_tuft, x - w * .5, y - h + 5 * 19 / dm, w, h); g.globalAlpha = 1;
  }
  const df = 6.2 - m; if (df > .5) { const s = 6.2 / df, y = sy(0, df) - 232 * s; g.save(); g.globalAlpha = clamp(df / 3, 0, 1) * .92; g.translate(800 - cx * F / df, y); g.transform(1, 0, .06 + gust * .10 + Math.sin(t * 2.3) * .035, 1, 0, 0); g.drawImage(img.in_front, -950 * s, -165 * s, 1900 * s, 170 * s); g.restore(); }
  // 逆光裡飄著的草絮：每一顆都有自己的遠近，鏡頭會從它們中間穿過去
  g.globalCompositeOperation = 'screen'; for (let i = 0; i < 70; i++) { const r = j => { const v = Math.sin(i * 12.99 + j * 78.2) * 43758.5; return v - Math.floor(v); }, d = 3 + r(1) * 24 - m; if (d < .5) continue; const X = -11 + ((r(2) * 20 + t * (.35 + .4 * r(3))) % 20) + Math.sin(t * .8 + i) * .2, Y = .1 + r(4) * 4.6 + Math.sin(t * .6 + i * 2) * .22, blur = 1 + Math.abs(d - 12) * .16, z = Math.min(46, (1.3 + r(5) * 1.8) * (12 / d) * blur); g.globalAlpha = clamp(d / 2, 0, 1) * (.75 / blur) * (.6 + .4 * Math.sin(t * 1.9 + i * 4)); g.drawImage(mote, sx(X, d) - z, sy(Y, d) - z, z * 2, z * 2); }
  g.globalAlpha = 1; g.restore();
  // 光線：左邊低低的太陽、偶爾漏進來的光、四角暗下去
  g.save(); g.scale(film, film); const sun = g.createRadialGradient(-60, 330, 0, -60, 330, 1150), a = (.50 + .05 * n(.6, 4)) * (1 - k * .75); sun.addColorStop(0, `rgba(255,206,128,${a})`); sun.addColorStop(.35, `rgba(255,170,92,${a * .36})`); sun.addColorStop(1, 'rgba(255,150,70,0)'); g.globalCompositeOperation = 'screen'; g.fillStyle = sun; g.fillRect(0, 0, W, V);
  const lk = Math.max(0, n(.55, .3) - .35) * .5 * (1 - k); if (lk > 0) { const l = g.createLinearGradient(W, 0, W - 420, 60); l.addColorStop(0, `rgba(255,104,40,${lk})`); l.addColorStop(1, 'rgba(255,90,30,0)'); g.fillStyle = l; g.fillRect(0, 0, W, V); }
  g.globalCompositeOperation = 'soft-light'; g.globalAlpha = .21; g.fillStyle = '#2c6f6c'; g.fillRect(0, 0, W, V); g.globalAlpha = 1; g.globalCompositeOperation = 'multiply'; const vg = g.createRadialGradient(W / 2, V * .48, 330, W / 2, V * .5, 1010); vg.addColorStop(0, '#fff'); vg.addColorStop(1, 'rgb(98,104,104)'); g.fillStyle = vg; g.fillRect(0, 0, W, V); g.restore();
  // 動態模糊：留一點上一格的殘影
  if (!ghost) ghost = document.createElement('canvas'); const gc = g.canvas, gx = ghost.getContext('2d'); if (ghost.width !== gc.width || ghost.height !== gc.height) { ghost.width = gc.width; ghost.height = gc.height; o.blur = false; }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); if (o.blur) { g.globalAlpha = .34; g.drawImage(ghost, 0, 0); } gx.globalCompositeOperation = 'copy'; gx.drawImage(gc, 0, 0); o.blur = true; g.restore();
  const dark = Math.max(1 - ease(t / 2.2), ease((4.4 - dh) / 2.7), o.out ? ease(o.out / .55) : 0); if (dark > 0) { g.fillStyle = `rgba(4,5,5,${dark})`; g.fillRect(0, 0, width, height); }
  if (p >= .87 || o.out > .6) { intro = null; veil = 1; moth.turn = 0; moth.b1 = moth.b2 = 0; opening.drop = 0; document.body.classList.remove('intro'); setTimeout(() => { if (opening && opening.t < 0) $('start').classList.add('on'); }, 700); }
}
// 二樓窗口的舊窗簾：被風吹出窗外，一鼓一收
let ghost = null, mist = null; const mote = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), v = x.createRadialGradient(32, 32, 0, 32, 32, 32); v.addColorStop(0, 'rgba(255,236,196,1)'); v.addColorStop(.45, 'rgba(255,224,168,.55)'); v.addColorStop(1, 'rgba(255,214,150,0)'); x.fillStyle = v; x.fillRect(0, 0, 64, 64); return c; })();
function curtain(g, at, t, gust) {
  const N = 64, K = 26, P = (u, v) => { const w = v ** 1.6, blow = 3 + 11 * gust; return at(714 + u * (20 + 7 * w) + w * (blow * (.45 + .55 * u) + Math.sin(t * 2.2 - v * 2.8 + u * 1.5) * 2.2) + Math.sin(u * 17 + v * 2.4 - t * 1.2) * .5 * v, 482 + v * (39.5 - 6 * w * gust * (.3 + u)) + Math.sin(u * 15 + v * 2 - t * 1.6) * .75 * w); };
  g.save(); { const [a, b] = at(712.8, 482.6), [c] = at(790, 0), [, d] = at(0, 545); g.beginPath(); g.rect(a, b, c - a, d - b); g.clip(); } g.globalAlpha = .96;
  for (let j = 0; j < K; j++) for (let i = 0; i < N; i++) { const u = i / N, v = j / K, z = u + .035 * Math.sin(v * 3.1 + t * .9), f = Math.sin(z * 19 + v * 1.3) * .42 + Math.sin(z * 43 + 1 + v * 2.2) * .22 + Math.sin(z * 8 - v * 3 + t * .7) * .30, l = (.70 + .24 * f) * (.42 + .58 * Math.min(1, v * 1.7 + .1)) * (.985 + .015 * Math.sin(v * 9 + u * 7)), a = P(u, v), b = P(u + 1.3 / N, v), c = P(u + 1.3 / N, v + 1.25 / K), d = P(u, v + 1.25 / K);
    g.fillStyle = `rgb(${Math.round(248 * l)},${Math.round(220 * l)},${Math.round(168 * l + 6)})`; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.fill(); }
  g.restore();
}
const skipIntro = () => { if (intro && !intro.out && ready) { wake(); intro.out = .001; } };      // 點一下、按任何鍵可以跳過
window.addEventListener('pointerdown', skipIntro); window.addEventListener('keydown', skipIntro);
// 開場：黑暗的房間裡垂著一顆燈泡。拉一下，閃幾下，亮了，然後燈泡被收上去
function drawOpening(g, time) {
  const o = opening, t = o.t, on = t < .22 ? 0 : t < .30 ? .8 : t < .40 ? 0 : t < .47 ? 1 : t < .62 ? .12 : 1, gone = ease((t - 1.7) / 1.4);
  const pull = t < 0 ? 0 : t < .16 ? ease(t / .16) : Math.exp(-(t - .16) * 5) * Math.cos((t - .16) * 16), sway = Math.sin(time * .9) * .010 + (t < 0 ? 0 : Math.sin(t * 5) * .022 * Math.exp(-t * .9));
  const y0 = -72 - 330 * (1 - ease(o.drop)) - 420 * gone, w = 160, h = w * 1160 / 520, by = y0 + h - 76, mixc = (a, b) => Math.round(a + (b - a) * on), out = c => Math.round(c + (255 - c) * gone);
  g.save(); g.scale(film, film); g.globalCompositeOperation = 'multiply';
  g.fillStyle = `rgb(${out(mixc(40, 255))},${out(mixc(46, 226))},${out(mixc(50, 178))})`; g.fillRect(0, 0, W, V);
  const v = g.createRadialGradient(W / 2, by, 120, W / 2, by + 60, 980); v.addColorStop(0, '#fff'); v.addColorStop(1, `rgb(${out(96)},${out(88)},${out(80)})`); g.fillStyle = v; g.fillRect(0, 0, W, V);
  if (on) { g.globalCompositeOperation = 'lighter'; for (const [r, a] of [[760, .30]]) { const q = g.createRadialGradient(W / 2, by, 0, W / 2, by, r), k = a * on * (1 - gone); for (let i = 0; i <= 12; i++) { const u = i / 12; q.addColorStop(u, `rgba(255,${Math.round(176 - 30 * u)},${Math.round(98 - 40 * u)},${k * (Math.exp(-u * 4.2) - .015) * (1 - u ** 3)})`); } g.fillStyle = q; g.fillRect(W / 2 - r, by - r, r * 2, r * 2); } }
  g.globalCompositeOperation = 'source-over'; g.translate(W / 2, y0 - 300); g.rotate(sway); g.translate(0, 300);
  g.save(); g.translate(w * .322, h * .418); g.scale(1.05, 1.05); g.rotate(-sway * 1.6); chain(g, 0, 0, (o.hover && t < 0 ? 5 : 2.5) * Math.sin(time * 1.7), pull * 1.1); g.restore();
  g.globalAlpha = 1; g.drawImage(img.bulb0, -w / 2, 0, w, h);
  if (on) {
    const u = w / 520, G = 1400 * u, breathe = 1 + Math.sin(time * 47) * .012; g.globalAlpha = on * .85; g.drawImage(img.bulb1, -w / 2, 0, w, h);
    g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.min(1, on * breathe); g.drawImage(img.bulbG, -G / 2, 920 * u - G / 2, G, G); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
  g.restore();
}
// 2000 年前後的 35mm 底片：畫面乾淨、對比紮實，暗部帶一點青、亮部偏暖，亮處輕輕暈開，顆粒很細
function glass(g, fr) {
  const c = g.canvas, w = c.width, h = c.height, size = (k, a, b) => { if (k.width !== a || k.height !== b) { k.width = a; k.height = b; } return k.getContext('2d'); };
  const sw = Math.round(Math.min(w, 1500)), sh = Math.round(h * sw / w), a = size(lensA, sw, sh), n = size(lensC, Math.round(sw / 9), Math.round(sh / 9));
  a.imageSmoothingQuality = 'high'; a.globalCompositeOperation = 'copy'; a.drawImage(c, 0, 0, sw, sh); n.globalCompositeOperation = 'copy'; n.imageSmoothingQuality = 'high'; n.drawImage(lensA, 0, 0, lensC.width, lensC.height);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingQuality = 'high'; const paint = (op, al, x) => { g.globalCompositeOperation = op; g.globalAlpha = al; if (typeof x === 'string') { g.fillStyle = x; g.fillRect(0, 0, w, h); } else g.drawImage(x, 0, 0, w, h); };
  paint('source-over', .38, lensA);            // 一點點柔
  paint('soft-light', .27, lensA);             // 對比與彩度一起拉開
  paint('screen', .11, lensC);                 // 亮部暈光
  paint('soft-light', .10, '#d9bd96');         // 亮部偏暖
  paint('lighten', 1, 'rgb(7,12,14)');         // 暗部帶青，不死黑
  const k = grain[fr % grain.length], u = Math.max(.8, w / 1900), N = k.width * u, ox = -((fr * 97) % k.width) * u, oy = -((fr * 57) % k.height) * u; g.globalCompositeOperation = 'source-over'; g.globalAlpha = .085; for (let y = oy; y < h; y += N) for (let x = ox; x < w; x += N) g.drawImage(k, x, y, N, N);
  g.restore();
}
function windowResized() { fitCaption(); const [w, h] = filmSize(); resizeCanvas(w, h); pixelDensity(density(w)); film = w / W; $('film').style.setProperty('--w', w + 'px'); }
// 解析度：電影畫面不需要比 1600 點更細。如果電腦還是跟不上，就自動再降一點，讓動作保持流暢
let quality = 1, avgDt = 0; const density = w => clamp(1600 / w, .5, Math.max(1, window.devicePixelRatio || 1)) * quality;
function pace(dt) { if (document.hidden || dt > .2) return; avgDt += (dt - avgDt) * .03; if (avgDt > .027 && quality > .6 && frameCount > 90) { quality *= .85; avgDt = .017; pixelDensity(density(width)); } }
function draw() {
  const g = drawingContext, dt = Math.min(.25, deltaTime / 1000), time = millis() / 1000;
  background(8, 7, 6); if (!ready) return;
  document.body.classList.toggle('acting', !!act); for (let k = Math.max(1, Math.ceil(dt / .034)), i = 0; i < k; i++) { update(dt / k, time - dt * (1 - (i + 1) / k)); updateWater(dt / k); } pace(dt); g.imageSmoothingQuality = 'high';
  // 先把蛾畫好
  // turn：0 = 面向我們，1 = 背對我們。鏡子拍到的永遠是我們看不到的那一面，左右不變
  const body = (c, mirror) => { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, puppet.width, puppet.height); c.setTransform(1.6, 0, 0, 1.6, PX * 1.6, PY * 1.6); drawMoth(c, time, mirror); c.save(); c.globalCompositeOperation = 'source-atop'; c.globalAlpha = .34; c.drawImage(worn, -PX, -PY, 512, 512); c.drawImage(worn, -PX + 512, -PY, 512, 512); c.drawImage(worn, -PX, -PY + 512, 512, 512); c.drawImage(worn, -PX + 512, -PY + 512, 512, 512); c.restore(); };
  if (intro) { moth.turn = 1; const w = Math.floor(intro.t * 24) / 24; moth.b1 = .016 + Math.sin(w * 1.3) * .012; moth.b2 = .050 + Math.sin(w * 1.3 - .7) * .034 + Math.sin(w * 3.1) * .010; }
  body(pg, false);
  if (intro) { pg.setTransform(1.6, 0, 0, 1.6, PX * 1.6, PY * 1.6); pg.globalCompositeOperation = 'source-atop'; const q = pg.createLinearGradient(-.62 * U, 0, .62 * U, 0); q.addColorStop(0, 'rgba(255,170,60,.40)'); q.addColorStop(.35, 'rgba(214,132,52,.30)'); q.addColorStop(.62, 'rgba(66,50,32,.44)'); q.addColorStop(1, 'rgba(10,24,28,.70)'); pg.fillStyle = q; pg.fillRect(-PX, -PY, PW, PH); pg.globalCompositeOperation = 'source-over'; }      // 夕陽從左邊來
  if (place === 'living' && !intro) { body(wg, true); wg.setTransform(1, 0, 0, 1, 0, 0); wg.globalCompositeOperation = 'source-atop'; wg.fillStyle = 'rgba(24,25,20,.20)'; wg.fillRect(0, 0, twin.width, twin.height); wg.globalCompositeOperation = 'source-over'; }   // 朝鏡子的那一面背光，比較暗
  // 縮小再放大 = 模糊的影子
  tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, tiny.width, tiny.height); tg.drawImage(puppet, 0, 0, tiny.width, tiny.height); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#17150f'; tg.fillRect(0, 0, tiny.width, tiny.height);

  if (intro) { drawIntro(g, time, dt); glass(g, Math.floor(time * 24)); return; }

  g.save(); g.scale(film, film); g.translate(W / 2, V / 2); g.scale(cam.z, cam.z); g.translate(-cam.x + Math.sin(time * 1.1) * .25, -cam.y + Math.sin(time * .9) * .2);   // 放映機的微微晃動
  g.drawImage(img['room_' + place], 0, 0, W, H);
  // 還在家具上的物件，影子和本體分開：拿起來時影子會慢慢離開
  const lay = (k, a = 1, dx = 0) => { if (a <= 0 || !PATCH[k]) return; const [x, y, w, h] = PATCH[k]; g.globalAlpha = a; g.drawImage(img[k], x + dx, y, w, h); g.globalAlpha = 1; };
  const depth = -(cam.x - W / 2 / cam.z) * .10;       // 前景移動得比較快，產生遠近感
  lay('fgsh_' + place, .95, depth * .5);
  for (const n of NAMES) if (ITEMS[n].room === place && PATCH['ob_' + n]) {
    const it = ITEMS[n], mine = act && act.name === n && it.taken && !it.worn;
    if (n === 'clock' && mine) {      // 牆上的影子跟著鬧鐘移動、越遠越淡；桌面上的接觸影在離開桌面時散開
      const p = itemPos(n), [wx, wy] = toWorld(p[0], p[1]), dx = wx - it.x, dy = wy - it.y, far = Math.hypot(dx, dy), [x, y, w, h] = PATCH.sh_clock, TB = 594;
      if (far < 190) { g.save(); g.beginPath(); g.rect(0, 0, 1102, TB); g.clip(); g.globalAlpha = 1 - ease(far / 190); g.drawImage(img.sh_clock, x + dx * 1.12, y + dy * 1.12, w, h); g.globalAlpha = 1; g.restore(); g.save(); g.beginPath(); g.rect(1037, 558.5, 39.5, 40.5); g.ellipse(1077, 579, 8, 13, 0, 0, 7); g.clip(); g.drawImage(img.room_bed, 0, 0, W, H); g.restore(); }
      if (far < 90) { g.save(); g.beginPath(); g.rect(0, TB, W, 60); g.clip(); lay('sh_clock', (1 - far / 90) ** 1.6); g.restore(); }
    } else lay('sh_' + n, !it.taken ? 1 : !mine ? 0 : act.put ? ease((act.put - .45) / .8) : 1 - ease((act.t - GRAB) / 1.15));
    if (!it.taken) { if (n === 'shade') beads(g, [[it.x - .085 * it.far * U, it.y]], CORD.n, Math.sin(time * 1.1) * 3); lay('ob_' + n); if (n === 'clock') { g.save(); g.translate(0, FLOOR); clockFace(g, it.x / U, (FLOOR - it.y) / U, 0, it.far); g.restore(); } }
  }
  if (place === 'bed' && moth.press > .01) { dent(moth.press); g.drawImage(dentC, 1124, 566, 180, 84); }
  const onBed = place === 'bed' && (moth.sit > .02 || moth.sag > .01); if (onBed) { sagBed(); g.drawImage(sagC, ZONE.x, ZONE.y, ZONE.w, ZONE.h); if (moth.press > .01) g.drawImage(dentC, 1124, 566, 180, 84); }
  if (place === 'living') { drawCord(g, cordPath()); lay('ob_base'); if (!ITEMS.phone.taken) lay('ob_phone'); }   // 話機和小圓桌擋在電話線前面
  if (hover && hover.name && !act && !trans) {
    const it = ITEMS[hover.name] || TOYS[hover.name] || (hover.name === 'mirror' ? { x: MIRROR.x, y: MIRROR.y, rx: 130, ry: 260 } : { x: hover.name === 'left' ? 113 : 1487, y: 500, rx: 90, ry: 270 });
    g.save(); g.globalCompositeOperation = 'soft-light'; g.translate(it.x, it.y); g.scale(it.rx * 1.4, it.ry * 1.4); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, 'rgba(255,240,200,.85)'); q.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
  }
  const soft = (x, y, rx, ry, a) => { g.save(); g.translate(x, y); g.scale(rx, ry); const r = g.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, `rgba(12,9,6,${a})`); r.addColorStop(1, 'rgba(12,9,6,0)'); g.fillStyle = r; g.fillRect(-1, -1, 2, 2); g.restore(); };
  // 牠的影子
  const hidden = opening && opening.t < .22;      // 燈亮之前，看不到牠
  if (!hidden) {
    const M = 10, k = tiny.width / PW; if (!mist) { mist = document.createElement('canvas'); mist.width = tiny.width + M * 2; mist.height = tiny.height + M * 2; } const q = mist.getContext('2d'); q.clearRect(0, 0, mist.width, mist.height); q.globalAlpha = .070;
    for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 3 + i * 1.15; q.drawImage(tiny, M + Math.cos(a) * r * k, M + Math.sin(a) * r * k); } g.globalAlpha = .66; g.drawImage(mist, stageX(moth.x, moth.z) - PX + 62 - M / k, stageY(FLOOR, moth.z) - PY - 34 - M / k, mist.width / k, mist.height / k * .98); g.globalAlpha = 1;
  }
  // 鏡中倒影
  const M = MIRROR; if (place === 'living') {
    g.save(); g.beginPath(); g.ellipse(M.x, M.y, M.rx, M.ry, 0, 0, 7); g.clip(); g.drawImage(img.mirrorbg, M.x - M.rx, M.y - M.ry, M.rx * 2, M.ry * 2);   // 房間的另一面
    if (night > 0) { g.fillStyle = `rgba(16,22,38,${night * .62})`; g.fillRect(M.x - M.rx, M.y - M.ry, M.rx * 2, M.ry * 2); }      // 天黑之後，鏡中的窗外也暗下來
    const gz = ghostZ(), gs = near1(gz); g.save(); g.translate(stageX(moth.x, gz), stageY(FLOOR, gz)); g.scale(gs, gs); if (!hidden) g.drawImage(twin, -PX, -PY, PW, PH); g.restore();
    g.fillStyle = 'rgba(30,34,28,.20)'; g.fillRect(M.x - 130, M.y - 260, 260, 520);                                                    // 玻璃吃掉一點光
    const sh = g.createLinearGradient(M.x - 150, M.y - 60, M.x + 70, M.y + 90), sx = clamp((moth.x - 800) / 5000, -.08, .08); for (const [p, a] of [[.18, 0], [.27, .055], [.40, .04], [.46, 0], [.50, 0], [.53, .035], [.58, 0]]) sh.addColorStop(p + sx, `rgba(232,232,214,${a})`); g.fillStyle = sh; g.fillRect(M.x - 130, M.y - 260, 260, 520);   // 斜斜的窗光，會隨牠移動
    g.drawImage(img.patina, M.x - M.rx, M.y - M.ry, M.rx * 2, M.ry * 2);
    const inner = g.createRadialGradient(0, 0, .86, 0, 0, 1); inner.addColorStop(0, 'rgba(6,6,4,0)'); inner.addColorStop(.7, 'rgba(6,6,4,.22)'); inner.addColorStop(1, 'rgba(6,6,4,.78)');            // 框投在玻璃上的陰影
    g.save(); g.translate(M.x, M.y); g.scale(M.rx, M.ry); g.fillStyle = inner; g.fillRect(-1.1, -1.1, 2.2, 2.2); g.restore();
    g.lineWidth = 1; for (const [d, c, a0, a1] of [[8, 'rgba(236,236,216,.34)', 2.4, 4.4], [8, 'rgba(236,236,216,.10)', 4.4, 8.6], [9.4, 'rgba(8,9,7,.30)', 0, 7]]) { g.strokeStyle = c; g.beginPath(); g.ellipse(M.x, M.y, M.rx - d, M.ry - d, 0, a0, a1); g.stroke(); }   // 斜邊的亮線
    g.restore();
  }
  wetFloor(g);
  // 蛾永遠在家具前面
  if (!hidden) { const z = depthOf(), k = near1(z); g.save(); g.translate(stageX(moth.x, z), stageY(FLOOR, z)); g.scale(k, k); soft(26, 1, 128, 17, .46);
    if (moth.feet) for (const s of ['L', 'R']) { const [x, y, f] = footAt(moth, s), up = clamp(f.y / .075, 0, 1), fx = x * U, fy = f.z * .20 * U; g.save(); g.translate(fx + 4 + up * 9, fy - 1); g.rotate(-.13); g.scale(1, .30); g.translate(26, 0); soft(0, 0, 50, 17, .50 * (1 - up * .75)); g.restore(); soft(fx - Math.sin(f.yaw) * 9, fy + 1.5, 21, 5.5, .78 * (1 - up * .8)); soft(fx - Math.sin(f.yaw) * 12, fy + 2.5, 13, 3, .60 * (1 - up)); } if (place === 'bed') sink(); g.drawImage(puppet, -PX, -PY, PW, PH); g.restore(); if (onBed) g.drawImage(lipC, ZONE.x, ZONE.y, ZONE.w, ZONE.h); }
  if (act && act.name === 'record' && Math.max(moth.holdL.k, moth.holdR.k) > .4) {      // 掌心在喇叭後面、手指扣在前面
    g.save(); g.beginPath(); g.rect(300, 300, 210, 200); g.clip(); lay('ob_gram'); g.restore();
    view.c = 1; view.s = 0; view.mirror = false; g.save(); g.translate(moth.x, FLOOR); g.rotate(moth.lean); fingers(g); g.restore();
  }
  // 杯子在前面：手和假牙伸進水杯、牙刷插在杯子裡時，要被杯子擋住
  const inFront = (x, y, w, h, a) => { g.save(); g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w * .94, y + h); g.lineTo(x + w * .06, y + h); g.clip(); g.globalAlpha = a; g.drawImage(img['room_' + place], 0, 0, W, H); if (!ITEMS[act.name].taken) g.drawImage(img['ob_' + act.name], ...PATCH['ob_' + act.name]); g.restore(); };
  if (act && act.first && act.name === 'teeth' && act.t < LIFT + .3) inFront(1167, 502, 50, 54, .56);
  if (act && act.first && act.name === 'brush' && act.t > GRAB && act.t < LIFT + .1) inFront(823, 472, 36, 38, 1);
  water(g);
  // 前景家具擋在牠前面
  lay('fg_' + place, 1, depth);
  // 整體調暗
  g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgb(${ROOMS[place].dim})`; g.fillRect(0, 0, W, H);
  const vg = g.createRadialGradient(W / 2, 430, 360, W / 2, 470, 1020); vg.addColorStop(0, 'rgb(255,255,255)'); vg.addColorStop(1, 'rgb(134,124,116)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  // 夜晚與燈光
  if (night > 0) {
    g.fillStyle = `rgba(62,70,96,${night * .93})`; g.fillRect(0, 0, W, H);
    if (glow > .02) { g.globalCompositeOperation = 'lighter'; for (const [x, y, r, a] of [[stageX(moth.x, depthOf()), stageY(FLOOR - 2.40 * U, depthOf()), 430, .30], [stageX(moth.x, depthOf()), stageY(FLOOR - 2.40 * U, depthOf()), 150, .24], [stageX(moth.x, ghostZ()), stageY(FLOOR - 2.40 * U, ghostZ()), 90, place === 'living' ? .20 : 0]]) { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(255,190,96,${a * glow})`); q.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } }
  }
  g.globalCompositeOperation = 'source-over'; g.restore();
  if (opening) drawOpening(g, time);
  if (veil > 0) { g.fillStyle = `rgba(4,5,5,${ease(veil)})`; g.fillRect(0, 0, width, height); veil = Math.max(0, veil - dt / 1.6); }
  drawLeaving(time, dt);
  // 膠片顆粒、
  const fr = Math.floor(time * 24), rnd = k => { const v = Math.sin(fr * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
  glass(g, fr);
  g.save(); g.scale(film, film);
  g.restore();
  if (trans) { const k = trans.t < .55 ? ease(trans.t / .5) : 1 - ease((trans.t - .6) / .5); g.fillStyle = `rgba(8,7,6,${k})`; g.fillRect(0, 0, width, height); }
}

// ── 6. 操作：一定要點，牠才會去碰 ──
function stagePoint(e) { const r = document.querySelector('#film canvas').getBoundingClientRect(); return [((e.clientX - r.left) / film - W / 2) / cam.z + cam.x, ((e.clientY - r.top) / film - V / 2) / cam.z + cam.y]; }
function whatIsAt(x, y) {
  const lx = (x - moth.x) / U, ly = (FLOOR - y) / U, R = { teeth: .19, brush: .20, shade: .30 };
  const glassHit = place === 'living' && Math.hypot((x - MIRROR.x) / 135, (y - MIRROR.y) / 290) < 1; if (flagsReady && glassHit) return 'mirror';      // 七樣都碰過後，牠擋在鏡子前面也點得到鏡子
  for (const n in R) if (ITEMS[n].worn) { const [a, b] = wornAt(n); if (Math.hypot(a - lx, b - ly) < R[n]) return n; }   // 長在身上的
  for (const n in TOYS) { const q = TOYS[n]; if (q.room === place && Math.hypot((q.x - x) / Math.max(q.rx, 26 / film), (q.y - y) / Math.max(q.ry, 26 / film)) < 1) return n; }
  let best = null, d = 1; for (const n of NAMES) { const it = ITEMS[n]; if (it.room !== place || it.taken) continue; const min = 34 / film, k = Math.hypot((it.x - x) / Math.max(it.rx, min), (it.y - y) / Math.max(it.ry, min)); if (k < d) { d = k; best = n; } }
  if (!best && glassHit) best = 'mirror';
  if (!best && y > 230 && y < 790) { if (x < 205 && ROOMS[place].left) best = 'left'; if (x > 1395 && ROOMS[place].right) best = 'right'; }
  return best;
}
function choose(n) {                          // 走過去，到了才開始互動
  if (act || ended || trans || !ready) return;
  if (n === 'left' || n === 'right') { moth.goal = n === 'left' ? 70 : 1530; moth.then = null; }
  else if (n === 'mirror') { moth.goal = MIRROR.stand; moth.then = doneCount() === NAMES.length ? 'finale' : 'early'; }
  else if (ITEMS[n].taken) start(n); else { moth.goal = ITEMS[n].stand; moth.then = n; }
}
$('film').addEventListener('pointerdown', e => {
  if (!started || ended || trans || !ready) return; wake(); idle = 0; const [x, y] = stagePoint(e), n = whatIsAt(x, y);
  if (TOYS[n]) { SOUND[n](); return; }      // 小鴨：只叫一聲
  if (act) return;
  if (n) choose(n); else { moth.goal = clamp(x, 150, ROOMS[place].max || 1450); moth.then = null; }
});
$('film').addEventListener('pointermove', e => { if (!ready || e.pointerType === 'touch') return; const [x, y] = stagePoint(e), name = whatIsAt(x, y); hover = { x, name: name && !(ITEMS[name] && ITEMS[name].taken) ? name : null }; $('film').style.cursor = name && !act ? 'pointer' : 'default'; });
$('film').addEventListener('pointerleave', () => { hover = null; });
window.addEventListener('keydown', e => { if (!started) return; wake(); idle = 0; keys.add(e.code);  });
window.addEventListener('keyup', e => keys.delete(e.code));
window.addEventListener('blur', () => keys.clear());
// 齒輪：聲音大小和語言
try { const v = parseFloat(localStorage.getItem('volume')); if (v >= 0 && v <= 1) volume = v; soundOn = localStorage.getItem('sound') !== 'off'; } catch (e) {}
const showVolume = () => { $('volume').value = Math.round(volume * 100); $('volume').style.setProperty('--v', volume * 100 + '%'); $('panel').classList.toggle('muted', !soundOn); for (const b of document.querySelectorAll('#mute button')) b.setAttribute('aria-current', (b.dataset.on === '1') === soundOn); };
const setSound = on => { soundOn = on; if (on && volume === 0) volume = .5; wake(); showVolume(); try { localStorage.setItem('sound', on ? 'on' : 'off'); localStorage.setItem('volume', volume); } catch (e) {} };
for (const b of document.querySelectorAll('#mute button')) b.onclick = () => setSound(b.dataset.on === '1');
$('volume').oninput = e => { volume = e.target.value / 100; if (volume > 0 && !soundOn) setSound(true); wake(); showVolume(); try { localStorage.setItem('volume', volume); } catch (e) {} }; showVolume();
const panel = open => { $('panel').classList.toggle('on', open); $('gear').setAttribute('aria-expanded', open); };
$('gear').onclick = () => panel(!$('panel').classList.contains('on'));
document.addEventListener('pointerdown', e => { if (!e.target.closest('#settings')) panel(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') panel(false); });
// 結尾：點一下那隻蛾，牠飛走之後開始下一輪
let away2 = -1;      // 飛走幾秒了，-1 = 還停在那裡
function drawLeaving(time, dt) {
  const c = $('leaving'); if (!ended || !ready) { away2 = -1; return; } if (away2 >= 0) away2 += dt;
  const r = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); }
  const g = c.getContext('2d'), t = Math.max(0, away2), fly = away2 >= 0, u = w * .072, go = ease(t / 2.3); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); g.imageSmoothingQuality = 'high';
  // 路徑：先往下沉一點，再繞著弧線飛出畫面
  const x = w * .5 + (Math.sin(t * 3.1) * .10 * Math.min(1, t) + .62 * Math.max(0, t - .7) ** 1.7 * .55) * w, y = h * .46 + Math.sin(Math.min(t, .35) / .35 * Math.PI) * u * .10 - (Math.max(0, t - .22) ** 1.55) * h * .42 + Math.sin(t * 34) * u * .04 * (fly ? 1 : 0), size = u * (1 - .25 * go), turn = fly ? Math.sin(t * 3.1 + 1) * .30 * Math.min(1, t) + .35 * go : Math.sin(time * .8) * .012;
  const rest = .90 + Math.sin(time * 1.3) * .035 + (c.dataset.near ? Math.sin(time * 9) * .06 - .10 : 0), beat = Math.sin(t * 2 * Math.PI * 8.5), open = fly ? .56 + .44 * beat : rest, k = size / 300, S = 620 * k * .5;
  if (y < -u * 1.6 || t > 3) { away2 = -1; reset(false); return; }
  g.save(); g.translate(x, y); g.rotate(turn); const wing = (name, q, d) => { const o = Math.max(.07, Math.abs(q)); for (const s of [-1, 1]) { const im = img[name + (s > 0 ? 'R' : 'L')]; g.save(); g.scale(s * o, 1); g.rotate(d - (1 - o) * .16); g.translate(.03 * S, 0); g.drawImage(im, -.05 * S, -.68 * S, im.width / 630 * S, im.height / 630 * S); g.restore(); } };
  g.save(); g.globalAlpha = 1; wing('wingH', fly ? .56 + .44 * Math.sin(t * 2 * Math.PI * 8.5 - .7) : rest * .985, fly ? 0 : -.05); wing('wingF', open, fly ? 0 : .10); g.restore();
  const b = img.mothB; g.drawImage(b, -b.width / 630 * S / 2, -.44 * S, b.width / 630 * S, b.height / 630 * S); g.restore();
}
$('again').onclick = () => { if (away2 >= 0 || !ended) return; idle = 0; away2 = 0; $('end').classList.add('gone'); };
$('again').onpointerenter = () => { $('leaving').dataset.near = 1; }; $('again').onpointerleave = () => { delete $('leaving').dataset.near; };
// 開始：拉一下燈泡的繩子
$('go').onpointerenter = () => { if (opening) opening.hover = true; }; $('go').onpointerleave = () => { if (opening) opening.hover = false; };
$('go').onclick = () => { if (!ready || !opening || opening.t >= 0) return; wake(); opening.drop = 1; opening.t = 0; SOUND.click(); $('start').classList.remove('on'); setTimeout(begin, 1300); };
$('rooms').innerHTML = ORDER.map(k => `<button type="button" data-room="${k}"></button>`).join('');
for (const b of document.querySelectorAll('#rooms button')) b.onclick = () => { if (!started) return; wake(); idle = 0; goRoom(b.dataset.room); };
// 中英切換：把正在顯示的句子也換成另一種語言
for (const b of document.querySelectorAll('#langs button')) b.onclick = () => setLang(b.dataset.l);
const flat = o => typeof o === 'string' ? [o] : Object.values(o).flatMap(flat);
function setLang(to) {
  const a = flat(STORY[lang]), b = flat(STORY[to]), tr = t => { const i = a.indexOf(t); return i < 0 ? t : b[i]; }, now = $('caption').dataset.now;
  lang = to; document.documentElement.lang = to === 'zh' ? 'zh-Hant' : 'en'; document.body.dataset.lang = to;
  if (act && act.lines) act.lines = act.lines.map(tr);
  if (now && tr(now) !== now) say(tr(now), say.stay);
  for (const b of document.querySelectorAll('#rooms button')) b.textContent = T().rooms[b.dataset.room];
  $('soundText').textContent = T().sound; $('volumeText').textContent = T().volume; for (const b of document.querySelectorAll('#mute button')) b.textContent = b.dataset.on === '1' ? T().on : T().off; $('langText').textContent = T().language; $('gear').setAttribute('aria-label', T().settings); $('volume').setAttribute('aria-label', T().volume); for (const b of document.querySelectorAll('#langs button')) b.setAttribute('aria-current', b.dataset.l === to);
  $('go').setAttribute('aria-label', T().start); $('go').disabled = !ready; $('again').setAttribute('aria-label', T().again);
  if (ended) $('endText').textContent = cc(T().end); showBelief(act && act.name === 'finale' ? 100 : undefined);
}
