// ===========================================
// STORES 3D — small matte scenes beside the text, one per section (Three.js via import map)
//   city  (hero)      little shops pop up, then a score column grows out of every roof;
//                     each few seconds a round of ticks passes and the scores refresh
//   chart (featured)  the same shops leave their street and stack up by score
//   loop      (about)      an SOP sheet, ticked tasks, KPI columns
//   tools     (skills)     one object per skill card
//   steps     (experience) a staircase with one step per role; the shop hops to the role being read
//   screens   (projects)   four small app screens stand up
//   books     (education)  one book per entry, then the cap
//   talk      (contact)    two shops chatting across the closing words
// Each scene draws into its own canvas INSIDE its section, so it scrolls with the page,
// stands next to the text (never under it) and no card can cover it.
// Phones and narrow windows get a still picture from CSS instead: no Three.js download.
// ===========================================

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const slots = [...document.querySelectorAll('.stores')];

let booted = false;
function maybeBoot() {
  if (booted || !slots.length || innerWidth < 900) return;
  booted = true;
  init().catch(err => { slots.forEach(s => s.remove()); console.warn('stores-3d disabled:', err); });
}
maybeBoot();
addEventListener('resize', maybeBoot);
document.addEventListener('visibilitychange', maybeBoot);

async function init() {
  const THREE = await import('three');
  const isDark = () => document.documentElement.dataset.theme === 'dark';
  const { clamp, lerp, smoothstep } = THREE.MathUtils;
  const seeded = (i, j = 1) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
  const backOut = t => { const u = t - 1; return 1 + 2.4 * u * u * u + 1.4 * u * u; };

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const SLAB = 0xe9edf6, WHITE = 0xffffff, BLUE = 0x2563eb, SKY = 0x60a5fa, VIOLET = 0x7c3aed, TEAL = 0x0d9488, AMBER = 0xf59e0b, PINK = 0xec4899, LINE = 0xc6cfde;
  const NIGHT = { [WHITE]: 0xd9d4ca, [SLAB]: 0x45423c, [LINE]: 0x9a968c }; // the neutrals dim in dark mode, the colours stay

  /* ---------- the shop, as a handful of merged boxes ---------- */
  // [w, h, d, x, y, z, tiltX] → one geometry per colour group, so 24 shops = 6 draw calls
  function merged(boxes) {
    const pos = [], nor = [], idx = [];
    for (const [w, h, d, x, y, z, rx = 0] of boxes) {
      const g = new THREE.BoxGeometry(w, h, d); g.rotateX(rx); g.translate(x, y, z);
      const base = pos.length / 3;
      pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array);
      idx.push(...Array.from(g.index.array, i => i + base));
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    out.setIndex(idx);
    return out;
  }
  const SHOP_H = 0.74, STRIPES = 7, SW = 1.08 / STRIPES;
  const awning = odd => Array.from({ length: STRIPES }, (_, i) => i).filter(i => i % 2 === odd)
    .map(i => [SW, 0.05, 0.36, (i - (STRIPES - 1) / 2) * SW, 0.5, 0.62, 0.5]);
  const PARTS = {
    wall: merged([[1, 0.68, 0.94, 0, 0.34, 0], [1.06, 0.06, 1, 0, 0.71, 0]]),
    glass: merged([[0.44, 0.27, 0.02, -0.19, 0.24, 0.48], [0.02, 0.24, 0.5, -0.505, 0.36, 0], [0.02, 0.24, 0.5, 0.505, 0.36, 0]]),
    paint: merged([...awning(0), [0.22, 0.38, 0.02, 0.27, 0.19, 0.48], [0.8, 0.1, 0.02, 0, 0.63, 0.485]]),
    white: merged(awning(1)),
    tower: (() => { const g = new THREE.BoxGeometry(0.66, 1, 0.62); g.translate(0, 0.5, 0); return g; })()
  };
  const tickGeo = (() => { // a round badge with a check mark, drawn facing the camera
    const disc = new THREE.CircleGeometry(0.29, 28);
    const s = new THREE.Shape(); s.moveTo(-0.15, 0.0); s.lineTo(-0.05, -0.1); s.lineTo(0.16, 0.11); s.lineTo(0.11, 0.16); s.lineTo(-0.05, 0.0); s.lineTo(-0.1, 0.05); s.closePath();
    const mark = new THREE.ShapeGeometry(s); mark.translate(0, -0.02, 0.02);
    return { disc, mark };
  })();
  const flat = opt => new THREE.MeshLambertMaterial(opt);

  const paints = new Map(); // one matte material per colour, shared by every scene
  const matte = hex => { if (!paints.has(hex)) paints.set(hex, flat({ color: hex })); return paints.get(hex); };

  // a flat shape with rounded corners, centred on x and y
  function rounded(w, h, r) {
    const x = w / 2, y = h / 2, sh = new THREE.Shape();
    sh.moveTo(-x + r, -y); sh.lineTo(x - r, -y); sh.quadraticCurveTo(x, -y, x, -y + r); sh.lineTo(x, y - r); sh.quadraticCurveTo(x, y, x - r, y);
    sh.lineTo(-x + r, y); sh.quadraticCurveTo(-x, y, -x, y - r); sh.lineTo(-x, -y + r); sh.quadraticCurveTo(-x, -y, -x + r, -y);
    return sh;
  }
  const solid = (geo, hex) => { const m = new THREE.Mesh(geo, matte(hex)); m.castShadow = m.receiveShadow = true; return m; };
  const at = (m, x, y, z = 0) => { m.position.set(x, y, z); return m; };
  const cut = (shape, depth, hex) => solid(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 16 }), hex); // back at z = 0
  const box = (w, h, d, hex, foot = true) => { const g = new THREE.BoxGeometry(w, h, d); if (foot) g.translate(0, h / 2, 0); return solid(g, hex); }; // stands on y = 0
  const bar = (w, h, hex) => { const g = new THREE.BoxGeometry(w, h, 0.05); g.translate(w / 2, 0, 0); return solid(g, hex); }; // grows from its left end
  const group = (...kids) => { const g = new THREE.Group(); g.add(...kids); return g; };
  const badge = (hex = TEAL, size = 1) => {
    const g = group(new THREE.Mesh(tickGeo.disc, new THREE.MeshBasicMaterial({ color: hex })), new THREE.Mesh(tickGeo.mark, new THREE.MeshBasicMaterial({ color: WHITE })));
    g.scale.setScalar(size); g.userData.size = size; return g;
  };
  const show = (m, k, axis) => { const v = Math.max(k, 1e-4); m.visible = k > 1e-3; axis ? m.scale[axis] = v : m.scale.setScalar(v * (m.userData.size || 1)); };
  const part = (p, from, len = 0.3) => clamp((p - from) / len, 0, 1);

  function stage({ az, el, ground, shadow = 1024 }) {
    const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 80);
    const hemi = new THREE.HemisphereLight(0xffffff, 0xdfe6f5, 1.9), sun = new THREE.DirectionalLight(0xfff4e2, 2.1);
    sun.position.set(6, 13, 7); sun.castShadow = true; sun.shadow.mapSize.set(shadow, shadow); sun.shadow.radius = 5; sun.shadow.normalBias = 0.03;
    Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 34 });
    const slab = cut(rounded(ground[0], ground[1], 0.5), 0.16, SLAB);
    slab.rotation.x = -Math.PI / 2; slab.position.y = -0.16; slab.castShadow = false;
    scene.add(hemi, sun, slab);
    return {
      scene, camera, rest: 1,
      theme() { const d = isDark(); hemi.intensity = d ? 1.25 : 1.9; hemi.groundColor.setHex(d ? 0x3a3f55 : 0xdfe6f5); sun.intensity = d ? 1.9 : 2.1; },
      look(nudge = 0) {
        const a = az + nudge; camera.position.set(Math.sin(a) * Math.cos(el) * 30, Math.sin(el) * 30, Math.cos(a) * Math.cos(el) * 30);
        camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
      }
    };
  }

  // how much of the camera plane a finished scene covers
  function measure(w) {
    w.look(); w.draw(w.pose ?? 3, w.rest); w.scene.updateMatrixWorld(true);
    const view = w.camera.matrixWorldInverse.copy(w.camera.matrixWorld).invert(), all = new THREE.Box3(), one = new THREE.Box3(), m = new THREE.Matrix4();
    w.scene.traverse(o => {
      if (!o.isMesh) return;
      o.geometry.computeBoundingBox();
      for (let i = 0; i < (o.count ?? 1); i++) { m.copy(o.matrixWorld); if (o.isInstancedMesh) { o.getMatrixAt(i, one.m ||= new THREE.Matrix4()); m.multiply(one.m); } all.union(one.copy(o.geometry.boundingBox).applyMatrix4(m.premultiply(view))); }
    });
    return { x: [all.min.x - 0.1, all.max.x + 0.1], y: [all.min.y - 0.1, all.max.y + 0.1 + (w.air || 0)] };
  }

  function shops(st, count) {
    const { scene, camera } = st, mesh = {}, paint = flat(), tower = flat();
    const mats = { wall: matte(WHITE), glass: matte(0x33507a), paint, white: matte(WHITE), tower };
    for (const k in PARTS) { const m = mesh[k] = new THREE.InstancedMesh(PARTS[k], mats[k], count); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); }
    const tag = {
      disc: new THREE.InstancedMesh(tickGeo.disc, new THREE.MeshBasicMaterial({ color: TEAL }), count),
      mark: new THREE.InstancedMesh(tickGeo.mark, new THREE.MeshBasicMaterial({ color: WHITE }), count)
    };
    for (const k in tag) { tag[k].frustumCulled = false; scene.add(tag[k]); }
    const o = new THREE.Object3D(), c = new THREE.Color();
    return {
      // one shop: position, size, column on the roof, badge size
      put(i, x, y, z, size, tower = 0, tick = 0, ry = 0) {
        o.quaternion.identity(); o.rotation.set(0, ry, 0); o.position.set(x, y, z); o.scale.setScalar(Math.max(size, 1e-4)); o.updateMatrix();
        for (const k of ['wall', 'glass', 'paint', 'white']) mesh[k].setMatrixAt(i, o.matrix);
        o.position.y = y + SHOP_H * size; o.scale.set(Math.max(size, 1e-4), Math.max(tower, 1e-4), Math.max(size, 1e-4)); o.updateMatrix(); mesh.tower.setMatrixAt(i, o.matrix);
        o.position.y += tower + 0.42; o.quaternion.copy(camera.quaternion); o.scale.setScalar(Math.max(tick, 1e-4)); o.updateMatrix();
        tag.disc.setMatrixAt(i, o.matrix); tag.mark.setMatrixAt(i, o.matrix);
      },
      paint(i, hex) { c.setHex(hex); mesh.paint.setColorAt(i, c); mesh.tower.setColorAt(i, c); mesh.paint.instanceColor.needsUpdate = mesh.tower.instanceColor.needsUpdate = true; },
      flush() { for (const k in mesh) mesh[k].instanceMatrix.needsUpdate = true; for (const k in tag) tag[k].instanceMatrix.needsUpdate = true; }
    };
  }

  /* ---------- hero: the city ---------- */
  const BLUES = [0x2563eb, 0x3b82f6, 0x60a5fa, 0x1d4ed8], ACCENTS = [0x7c3aed, 0x0d9488, 0xf59e0b, 0xec4899];
  function city(COLS = 6, ROWS = 4) {
    const DX = 1.32, DZ = 1.78, n = COLS * ROWS, ROUND = 7;
    const st = stage({ az: -0.56, el: 0.47, ground: [COLS * DX + 0.5, ROWS * DZ + 0.7], shadow: 2048 }), s = shops(st, n);
    const list = Array.from({ length: n }, (_, i) => {
      const col = i % COLS, row = Math.floor(i / COLS); // row 0 = back
      const base = 0.35 + (1 - row / (ROWS - 1)) * 1.5 + (col / (COLS - 1)) * 0.8;
      s.paint(i, seeded(i, 5) > 0.36 ? BLUES[i % 4] : ACCENTS[Math.floor(seeded(i, 13) * 4)]);
      return { x: (col - (COLS - 1) / 2) * DX, z: (row - (ROWS - 1) / 2) * DZ - 0.2, base, order: (col / COLS + (ROWS - 1 - row) / ROWS) / 2 };
    });
    const score = (sh, i, day) => sh.base * (0.62 + 0.62 * seeded(i + 1, day + 2));
    return {
      ...st, fit: COLS === 6 ? { x: [-6.05, 6.05], y: [-3.75, 5.6] } : { x: [-4.35, 4.35], y: [-2.75, 4.35] },
      animate: true,
      draw(t) {
        list.forEach((sh, i) => {
          const pop = clamp((t - sh.order * 0.5) / 0.5, 0, 1), grow = clamp((t - 0.45 - sh.order * 0.55) / 0.8, 0, 1);
          const clock = Math.max(t - 2.6 - sh.order * 3.2, 0), day = Math.floor(clock / ROUND), f = clock - day * ROUND;
          const h = clock ? lerp(score(sh, i, day), score(sh, i, day + 1), smoothstep(f, 0.25, 1.15)) : score(sh, i, 0);
          const tick = clock ? smoothstep(f, 0, 0.22) * (1 - smoothstep(f, 1.0, 1.3)) : 0;
          s.put(i, sh.x, 0, sh.z, backOut(pop), h * (1 - Math.pow(1 - grow, 3)), tick);
        });
        s.flush();
      }
    };
  }

  /* ---------- featured: the same shops, stacked by score ---------- */
  function chart() {
    const STACK = [1, 3, 4, 5, 5, 4, 2], RANK = [0xf59e0b, 0xf59e0b, 0x60a5fa, 0x3b82f6, 0x2563eb, 0x0d9488, 0x0d9488];
    const DX = 1.42, STEP = SHOP_H + 0.02, list = [];
    STACK.forEach((k, col) => { for (let y = 0; y < k; y++) list.push({ tx: (col - (STACK.length - 1) / 2) * DX, ty: y * STEP, col, y }); });
    const n = list.length, st = stage({ az: -0.42, el: 0.24, ground: [STACK.length * DX + 0.5, 3.4], shadow: 2048 }), s = shops(st, n);
    // start: two rows of one street, in shuffled order
    const seat = list.map((_, i) => i).sort((a, b) => seeded(a, 9) - seeded(b, 9));
    seat.forEach((shop, k) => { const half = Math.ceil(n / 2), back = k >= half; Object.assign(list[shop], { sx: ((k % half) - (half - 1) / 2) * 0.82, sz: back ? -1.05 : 0.75, small: 0.72 }); });
    list.forEach((sh, i) => s.paint(i, RANK[sh.col]));
    return {
      ...st, fit: { x: [-5.6, 5.6], y: [-1.15, 4.35] },
      animate: false,
      draw(_t, p) {
        list.forEach((sh, i) => {
          const from = (sh.y / 6) * 0.45 + (sh.col / 6) * 0.15, m = smoothstep(p, from, from + 0.4);
          const x = lerp(sh.sx, sh.tx, m), z = lerp(sh.sz, 0, m), y = lerp(0, sh.ty, m) + Math.sin(m * Math.PI) * (1.1 + sh.y * 0.12);
          s.put(i, x, y, z, lerp(sh.small, 1, m), 0, 0, Math.sin(m * Math.PI) * 0.5);
        });
        s.flush();
      }
    };
  }

  /* ---------- about: SOP sheet → ticked tasks → KPI columns ---------- */
  function loop() {
    const s = stage({ az: -0.13, el: 0.25, ground: [13.4, 2.2] });
    const page = (w, h, hex) => group(cut(rounded(w, h, 0.14).clone(), 0.12, WHITE), at(box(w - 0.3, 0.26, 0.05, hex, false), 0, h / 2 - 0.3, 0.14));
    const back = page(1.8, 2.3, SKY), sop = page(1.8, 2.3, BLUE), lines = [1.3, 1.05, 1.3, 0.8].map((w, i) => at(bar(w, 0.12, i === 3 ? SKY : LINE), -0.65, 0.35 - i * 0.34, 0.14));
    sop.add(...lines); at(back, -4.75, 1.2, -0.75); at(sop, -5.25, 1.15, 0.1);
    const board = page(2.7, 2.3, VIOLET), ticks = [];
    [0.32, -0.2, -0.72].forEach((y, i) => { board.add(at(cut(rounded(0.4, 0.4, 0.1), 0.05, 0xddd6fe), -0.95, y, 0.12), at(bar([1.4, 1.1, 1.3][i], 0.13, LINE), -0.55, y, 0.14)); const b = badge(TEAL, 0.86); ticks.push(b); board.add(at(b, -0.95, y, 0.2)); });
    at(board, 0, 1.15, 0);
    const cols = [[0.8, AMBER], [1.25, SKY], [1.6, BLUE], [2.05, VIOLET], [2.5, TEAL]].map(([h, hex], i) => at(box(0.52, h, 0.7, hex), 4 + i * 0.66, 0, 0));
    const tip = new THREE.Shape(); tip.moveTo(-0.5, -0.13); tip.lineTo(0.1, -0.13); tip.lineTo(0.1, -0.36); tip.lineTo(0.6, 0); tip.lineTo(0.1, 0.36); tip.lineTo(0.1, 0.13); tip.lineTo(-0.5, 0.13); tip.closePath();
    const arrows = [-2.75, 2.55].map((x, i) => { const a = cut(tip, 0.12, [BLUE, VIOLET][i]); a.rotation.x = -Math.PI / 2; return at(a, x, 0, 0.3); });
    s.scene.add(back, sop, board, ...cols, ...arrows);
    return {
      ...s,
      draw(_t, p) {
        show(back, backOut(part(p, 0, 0.2))); show(sop, backOut(part(p, 0.04, 0.2))); lines.forEach((l, i) => show(l, part(p, 0.14 + i * 0.04, 0.14), 'x'));
        show(arrows[0], backOut(part(p, 0.26, 0.14))); show(board, backOut(part(p, 0.32, 0.2))); ticks.forEach((b, i) => show(b, backOut(part(p, 0.46 + i * 0.08, 0.12))));
        show(arrows[1], backOut(part(p, 0.62, 0.14))); cols.forEach((c, i) => show(c, backOut(part(p, 0.68 + i * 0.05, 0.12)), 'y'));
      }
    };
  }

  /* ---------- skills: one object per card (gear, bars, trend, wrench, tick, globe) ---------- */
  function tools() {
    const s = stage({ az: -0.5, el: 0.4, ground: [9.4, 5] });
    const gear = (() => {
      const sh = new THREE.Shape(), T = 8;
      for (let i = 0; i < T * 4; i++) { const a = (i + 0.5) / (T * 4) * Math.PI * 2, r = i % 4 < 2 ? 0.86 : 0.64; sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
      sh.closePath(); const hole = new THREE.Path(); hole.absarc(0, 0, 0.26, 0, Math.PI * 2, true); sh.holes.push(hole);
      return at(cut(sh, 0.34, BLUE), 0, 0.92, -0.17);
    })();
    const bars = [[0.7, SKY], [1.15, BLUE], [1.65, VIOLET]].map(([h, hex], i) => at(box(0.42, h, 0.5, hex), (i - 1) * 0.52, 0));
    const pts = [[-0.8, 0.5], [-0.35, 0.85], [0.1, 0.7], [0.75, 1.3]], trend = group(at(cut(rounded(2.1, 1.5, 0.14), 0.12, WHITE), 0, 0.88, -0.1));
    pts.slice(1).forEach(([x, y], i) => { const [a, b] = pts[i], m = at(bar(Math.hypot(x - a, y - b) + 0.06, 0.12, TEAL), a, b, 0.06); m.rotation.z = Math.atan2(y - b, x - a); trend.add(m); });
    pts.forEach(([x, y]) => trend.add(at(cut(rounded(0.24, 0.24, 0.12), 0.08, TEAL), x, y, 0.04)));
    const wrench = (() => {
      const sh = new THREE.Shape(); sh.absarc(0, 1.5, 0.46, Math.PI * 0.68, Math.PI * 2.32, false); sh.lineTo(0.17, 1.52); sh.lineTo(-0.17, 1.52); sh.closePath();
      const m = group(cut(sh, 0.24, AMBER), at(box(0.32, 1.3, 0.24, AMBER), 0, 0, 0.12)); m.rotation.z = -0.42; return at(m, -0.3, 0.08, -0.12);
    })();
    const done = group(at(cut(rounded(1.5, 1.5, 0.36), 0.3, 0x10b981), 0, 0.8, -0.15), at(new THREE.Mesh(tickGeo.mark, matte(WHITE)), 0, 0.8, 0.17)); done.children[1].scale.setScalar(2.9);
    const ring = (ry, rx = 0) => { const m = solid(new THREE.TorusGeometry(0.82, 0.05, 8, 40), WHITE); m.rotation.set(rx, ry, 0); return m; };
    const globe = at(group(solid(new THREE.SphereGeometry(0.8, 32, 20), SKY), ring(0.4), ring(1.45), ring(0, Math.PI / 2)), 0, 0.86, 0);
    const items = [gear, group(...bars), trend, wrench, done, globe].map((m, i) => {
      const back = i < 3, pod = box(2.1, back ? 1 : 0.34, 1.7, WHITE), g = group(pod, at(group(m), 0, back ? 1 : 0.34, 0.05));
      s.scene.add(at(g, (i % 3 - 1) * 2.9, 0, back ? -1.15 : 1.2)); return g;
    });
    return {
      ...s,
      draw(_t, p) {
        items.forEach((g, i) => { show(g.children[0], part(p, i * 0.05, 0.2), 'y'); show(g.children[1], backOut(part(p, 0.16 + i * 0.09, 0.28))); });
        gear.rotation.z = p * 2.6; globe.rotation.y = p * 2; bars.forEach((b, i) => show(b, backOut(part(p, 0.4 + i * 0.12, 0.25)), 'y'));
      }
    };
  }

  /* ---------- experience: one step per role, the shop stands on the one being read ---------- */
  function steps(sec) {
    const n = sec.querySelectorAll('.timeline-item').length, RISE = 0.62, s = stage({ az: -0.62, el: 0.36, ground: [n * 1.25 + 0.7, 2.7] }), one = shops(s, 1);
    const HUE = [SKY, 0x3b82f6, BLUE, VIOLET, 0x0ea5a0, TEAL], pale = new THREE.Color(), c = new THREE.Color();
    const blocks = Array.from({ length: n }, (_, i) => { const b = at(box(1.25, RISE * (i + 1), 1.9, WHITE), (i - (n - 1) / 2) * 1.25, 0); b.material = flat(); s.scene.add(b); return b; });
    one.paint(0, AMBER);
    return {
      ...s, rest: n - 1, air: 0.7,
      draw(_t, p) {
        pale.setHex(isDark() ? 0x6a665d : 0xdbe2ee);
        blocks.forEach((b, i) => b.material.color.copy(pale).lerp(c.setHex(HUE[i % HUE.length]), smoothstep(p, i - 0.75, i - 0.15))); // steps not reached yet stay pale
        const i = Math.floor(p), f = p - i, k = smoothstep(f, 0, 1);
        one.put(0, (p - i ? i + k : i) * 1.25 - (n - 1) / 2 * 1.25, RISE * (i + 1 + k) + Math.sin(k * Math.PI) * 0.75, 0.1, 1.05, 0, smoothstep(p, n - 1.2, n - 1)); one.flush();
      }
    };
  }

  /* ---------- projects: four little app screens stand up ---------- */
  function screens() {
    const s = stage({ az: -0.36, el: 0.3, ground: [13.8, 3.4] });
    const frame = hex => group(at(cut(rounded(2.9, 2.2, 0.16), 0.14, WHITE), 0, 1.22, 0), at(box(2.6, 0.24, 0.05, hex, false), 0, 2.06, 0.16));
    const tasks = frame(VIOLET), rows = [[2, TEAL], [1.7, TEAL], [1.2, AMBER], [0.7, 0xdc2626]].map(([w, hex], i) => { const y = 1.68 - i * 0.36; tasks.add(at(bar(2.2, 0.16, LINE), -1.1, y, 0.14)); const b = at(bar(w, 0.18, hex), -1.1, y, 0.17); tasks.add(b); return b; });
    const heat = frame(0xdc2626), cells = Array.from({ length: 18 }, (_, i) => { const m = at(cut(rounded(0.34, 0.34, 0.07), 0.06, [0xfecaca, 0xfca5a5, 0xef4444, 0xe5e7eb][Math.floor(seeded(i, 21) * 4)]), (i % 6 - 2.5) * 0.41, 1.62 - Math.floor(i / 6) * 0.46, 0.13); heat.add(m); return m; });
    const mix = frame(BLUE), cols = [0.45, 0.8, 0.6, 1.05, 1.3].map((h, i) => { const m = at(box(0.34, h, 0.08, [SKY, BLUE, SKY, BLUE, TEAL][i]), (i - 2) * 0.47, 0.36, 0.17); mix.add(m); return m; });
    const home = frame(AMBER), tiles = [[-0.85, 1.35, SKY], [0, 1.35, AMBER], [0.85, 1.35, PINK], [-0.85, 0.62, TEAL], [0, 0.62, VIOLET], [0.85, 0.62, SKY]].map(([x, y, hex]) => { const m = at(cut(rounded(0.62, 0.56, 0.12), 0.09, hex), x, y, 0.13); home.add(m); return m; });
    const all = [tasks, heat, mix, home].map((g, i) => { s.scene.add(at(g, (i - 1.5) * 3.3, 0.02, i % 2 ? -0.45 : 0.35)); return g; });
    return {
      ...s,
      draw(_t, p) {
        all.forEach((g, i) => { g.rotation.x = -Math.PI / 2 * (1 - backOut(part(p, i * 0.09, 0.3))) - 0.08; });
        rows.forEach((b, i) => show(b, part(p, 0.28 + i * 0.05, 0.25), 'x')); cells.forEach((m, i) => show(m, backOut(part(p, 0.34 + i * 0.012, 0.2))));
        cols.forEach((m, i) => show(m, backOut(part(p, 0.48 + i * 0.05, 0.22)), 'y')); tiles.forEach((m, i) => show(m, backOut(part(p, 0.56 + i * 0.04, 0.2))));
      }
    };
  }

  /* ---------- education: one book per entry, the cap lands last ---------- */
  function books(sec) {
    const n = sec.querySelectorAll('.education-item').length || 4, s = stage({ az: -0.5, el: 0.34, ground: [5.4, 3.6] }), H = 0.46;
    const pile = Array.from({ length: n }, (_, i) => {
      const w = 3.5 - i * 0.16, d = 2.3 - i * 0.08, hex = [BLUE, VIOLET, TEAL, AMBER, PINK][i % 5];
      const g = group(box(w, 0.07, d, hex), at(box(w, 0.07, d, hex), 0, H - 0.07), at(box(0.09, H, d, hex), -w / 2 + 0.045, 0), at(box(w - 0.16, H - 0.14, d - 0.14, WHITE), 0.02, 0.07));
      g.rotation.y = (seeded(i, 31) - 0.5) * 0.34; s.scene.add(g); return g;
    });
    const NAVY = 0x33507a, brim = box(1.75, 0.1, 1.75, NAVY), cap = group(solid(new THREE.CylinderGeometry(0.62, 0.68, 0.42, 32).translate(0, 0.21, 0), NAVY), at(brim, 0, 0.42), at(box(0.05, 0.05, 1, AMBER), 0.3, 0.53, 0.42), at(box(0.09, 0.62, 0.09, AMBER), 0.3, -0.06, 0.92));
    brim.rotation.y = 0.6; s.scene.add(cap);
    return {
      ...s, air: 0.25,
      draw(_t, p) {
        pile.forEach((g, i) => { const k = part(p, i * 0.13, 0.26); show(g, Math.min(k * 4, 1)); g.position.y = lerp(n * H + 0.35, i * H, k * k); }); // starts inside the frame, or the edge would cut it
        const k = part(p, n * 0.13 + 0.1, 0.32); show(cap, Math.min(k * 4, 1)); cap.position.y = n * H + 0.25 * (1 - k); cap.rotation.y = (1 - k) * 2.4;
      }
    };
  }

  /* ---------- contact: two shops chatting across the closing words ---------- */
  function talk(_sec, slot) {
    const right = slot.dataset.side === 'right', dir = right ? -1 : 1, s = stage({ az: dir * 0.42, el: 0.32, ground: [3.3, 2.9] }), one = shops(s, 1), hex = right ? VIOLET : BLUE;
    one.paint(0, hex);
    const sh = rounded(1.9, 1.05, 0.3), tail = new THREE.Shape(); tail.moveTo(-0.28 * dir, -0.4); tail.lineTo(-0.5 * dir, -0.95); tail.lineTo(0.22 * dir, -0.4); tail.closePath();
    const bubble = group(cut(sh, 0.16, hex), cut(tail, 0.16, hex)), dots = [-0.45, 0, 0.45].map(x => { const d = at(new THREE.Mesh(new THREE.CircleGeometry(0.14, 24), matte(WHITE)), x, 0, 0.2); bubble.add(d); return d; });
    s.scene.add(at(bubble, 0.5 * dir, 3.1, 0.3));
    return {
      ...s, animate: true, air: 0.15, pose: right ? 5 : 2,
      draw(t) {
        const f = right ? (t + 3) % 6 : t % 6, k = right && t < 3 ? 0 : backOut(part(f, 0.5, 0.4)) * (1 - part(f, 3.9, 0.25)); // left speaks, right answers
        one.put(0, 0, 0, 0, 1.75 * backOut(part(t, 0, 0.5)), 0, 0, dir * 0.12); one.flush();
        bubble.quaternion.copy(s.camera.quaternion); show(bubble, k); dots.forEach((d, i) => { d.position.y = Math.max(Math.sin(f * 5.2 - i * 0.9), 0) * 0.13; });
      }
    };
  }

  /* ---------- slots: where each scene stands, measured from the text next to it ---------- */
  const textRight = el => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().right; };
  // layout offsets, not client rects: a card still sliding in must not move the shops
  const topIn = (el, sec) => { let y = 0; for (; el && el !== sec; el = el.offsetParent) y += el.offsetTop; return y; };
  const PLACE = {
    city(sec) { // right of the thesis line, standing on the numbers panel
      const tag = sec.querySelector('.tagline');
      const left = textRight(tag) + 16, right = document.documentElement.clientWidth - 20;
      if (right - left >= 330) return { left, top: 8, width: right - left, bottom: topIn(sec.querySelector('.hero-stats'), sec) + 16 };
      const l2 = Math.max(...['h1', '.role'].map(q => textRight(sec.querySelector(q)))) + 20; // narrower: right of the name, above the thesis
      return { left: l2, top: 8, width: right - l2, bottom: topIn(tag, sec) - 4 };
    },
    chart(sec) { // right of the heading, standing on the project card
      const card = sec.querySelector('.featured-project-card'), left = textRight(sec.querySelector('h2')) + 40;
      return { left, top: 14, width: card.getBoundingClientRect().right - left - 12, bottom: topIn(card, sec) + 2 };
    }
  };

  const heading = (sec, below) => { // right of the heading and its lede, standing on the cards
    const lede = sec.querySelector('.section-lede'), wrap = sec.querySelector('.wrap').getBoundingClientRect(), pad = 40;
    const left = Math.max(textRight(sec.querySelector('h2')), lede ? textRight(lede) : 0) + 40;
    return { left, top: 14, width: wrap.right - pad - left, bottom: topIn(sec.querySelector(below), sec) + 2, end: true };
  };
  Object.assign(PLACE, {
    loop(sec) { // under the long heading, right of the lede
      const h2 = sec.querySelector('h2'), left = textRight(sec.querySelector('.section-lede')) + 40;
      return { left, top: topIn(h2, sec) + h2.offsetHeight + 2, width: sec.querySelector('.wrap').getBoundingClientRect().right - 40 - left, bottom: topIn(sec.querySelector('.about-grid'), sec) - 3, end: true };
    },
    tools: sec => heading(sec, '#skills-grid'),
    screens: sec => heading(sec, '#projects-grid'),
    books: sec => heading(sec, '#education-list'),
    steps(sec) { // the empty column beside the timeline; stays in view while the roles scroll by
      const line = sec.querySelector('.timeline'), left = Math.max(...[...line.querySelectorAll('li, h3')].map(textRight)) + 36, top = topIn(line, sec);
      const width = Math.min(document.documentElement.clientWidth - 24 - left, 470);
      return { left, top, width, bottom: top + line.offsetHeight, view: Math.min(width * 0.95, innerHeight * 0.6) };
    },
    talk(sec, slot) { // either side of the centred words
      const box = Math.max(...[...sec.querySelectorAll('h2, .contact-body, .contact-reasons li, .contact-buttons a, .email-plain')].map(textRight)) + 34, W = document.documentElement.clientWidth;
      const width = Math.min(W - box - 40, 290), mid = topIn(sec.querySelector('.contact-reasons'), sec) + 20;
      return { left: slot.dataset.side === 'right' ? box : W - box - width, top: mid - 150, width, bottom: mid + 130 };
    }
  });

  const make = { city, chart, loop, tools, steps, screens, books, talk };
  const views = slots.map(slot => {
    const v = { slot, sec: slot.closest('section, .hero'), kind: slot.dataset.scene, world: null, canvas: slot.querySelector('canvas'), seen: false, p: 0, start: 0, dirty: true };
    v.ctx = v.canvas.getContext('2d');
    v.world = v.kind === 'city' ? city() : make[v.kind](v.sec, slot);
    v.world.fit ||= measure(v.world);
    return v;
  });

  function layout(v) {
    const r = PLACE[v.kind](v.sec, v.slot), w = Math.round(r.width), tall = Math.round(r.bottom - r.top), h = Math.round(r.view || tall);
    v.ok = w > 150 && h > 80;
    v.slot.style.cssText = v.ok ? `left:${r.left}px;top:${r.top}px;width:${w}px;height:${tall}px` : 'display:none';
    if (!v.ok) return;
    if (r.view) v.canvas.style.cssText = `position:sticky;top:calc(50vh - ${Math.round(h * 0.42)}px);height:${h}px`;
    const { x, y } = v.world.fit, cam = v.world.camera, unit = Math.min(w / (x[1] - x[0]), h / (y[1] - y[0]));
    cam.bottom = y[0]; cam.top = y[0] + h / unit; // feet stay on the panel edge below
    cam.right = r.end ? x[1] : (x[0] + x[1] + w / unit) / 2; cam.left = cam.right - w / unit; cam.updateProjectionMatrix();
    Object.assign(v, { w, h, dirty: true });
    const dpr = renderer.getPixelRatio(); v.canvas.width = w * dpr; v.canvas.height = h * dpr;
  }
  const size = { w: 0, h: 0 };
  function paint(v, t) {
    // one buffer, big enough for every scene: resizing it per scene would reallocate it each frame
    if (v.w > size.w || v.h > size.h) { size.w = Math.max(size.w, v.w); size.h = Math.max(size.h, v.h); renderer.setSize(size.w, size.h, false); }
    renderer.setViewport(0, size.h - v.h, v.w, v.h);
    v.world.draw(t, v.p);
    renderer.render(v.world.scene, v.world.camera);
    v.ctx.clearRect(0, 0, v.canvas.width, v.canvas.height);
    v.ctx.drawImage(renderer.domElement, 0, 0, v.canvas.width, v.canvas.height, 0, 0, v.canvas.width, v.canvas.height);
  }
  const target = v => {
    if (v.kind === 'steps') { // newest role = top step; the role crossing the middle of the window is the one being read
      const roles = [...v.sec.querySelectorAll('.timeline-item')], i = roles.findLastIndex(r => r.getBoundingClientRect().top < innerHeight * 0.55);
      return roles.length - 1 - Math.max(i, 0);
    }
    const r = v.slot.getBoundingClientRect(); return clamp((innerHeight * 0.92 - r.bottom) / (innerHeight * 0.42), 0, 1);
  };

  let mx = 0, nudge = 0, looping = false;
  if (!reduced) addEventListener('pointermove', e => { mx = (e.clientX / innerWidth - 0.5) * 2; }, { passive: true });
  function frame(now) {
    const live = views.filter(v => v.seen && v.ok);
    if (!live.length || document.hidden) { looping = false; return; }
    requestAnimationFrame(frame);
    const was = nudge; nudge += (mx * -0.07 - nudge) * 0.06;
    for (const v of live) {
      const p = v.world.animate ? 0 : target(v), next = Math.abs(p - v.p) < 0.002 ? p : v.p + (p - v.p) * 0.14;
      if (!v.world.animate && !v.dirty && next === v.p && Math.abs(nudge - was) < 1e-4) continue; // nothing moved: draw nothing
      v.p = next; v.dirty = false; v.start ||= now;
      v.world.look(nudge); paint(v, (now - v.start) / 1000);
    }
  }
  const still = v => { v.p = v.world.rest; v.world.look(); paint(v, v.world.pose ?? 3); }; // reduced motion: one finished picture
  function wake() { if (reduced) return views.forEach(v => v.ok && still(v)); if (!looping) { looping = true; requestAnimationFrame(frame); } }

  const relayout = () => { if (innerWidth < 900) return; views.forEach(layout); wake(); };
  views.forEach(v => {
    new IntersectionObserver(([e]) => { v.seen = e.isIntersecting; v.dirty = true; if (v.seen) wake(); }, { rootMargin: '80px' }).observe(v.sec);
    new ResizeObserver(relayout).observe(v.sec);
  });
  document.fonts.ready.then(relayout);
  addEventListener('resize', relayout);
  document.addEventListener('visibilitychange', wake);
  const theme = () => { const d = isDark(); paints.forEach((m, hex) => m.color.setHex(d ? NIGHT[hex] ?? hex : hex)); views.forEach(v => { v.world.theme(); v.dirty = true; }); };
  theme();
  new MutationObserver(() => { theme(); wake(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  relayout();
  window.__stores = { views, paint, city }; // city: also used to render the still picture for phones
}
