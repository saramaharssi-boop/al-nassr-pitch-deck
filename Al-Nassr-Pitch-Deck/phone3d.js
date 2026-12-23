/* 3D flip phone (same model as the portfolio's Phone3D: phone.glb), recoloured Al Nassr navy.
   Every [data-phone3d] element gets one. data-screens = comma list of screen images; the slide's scroll
   step picks the screen: the phone does a full turn and swaps the screen while its back faces you.
   Also: [data-field] = immersive dot-stadium background (IBM / future slides). Needs http:// (not file://). */
import * as THREE from 'three';
import { GLTFLoader } from './vendor/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from './vendor/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from './vendor/addons/environments/RoomEnvironment.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const NAVY = { Titanium_Brushed_Bronze: 0x1b2a55, Titanium_Polished_Edges: 0x3a4f8f, Bronze_Antenna_Insulators: 0x0d1530,
  Camera_Island_Bronze_Glass: 0x16224a, Bronze_Satin_Back_Glass: 0x0f1a3c };
let gltfP = null;
const loadPhone = () => gltfP || (gltfP = new GLTFLoader().loadAsync('vendor/phone.glb'));
const texCache = {};
const loadTex = (src) => texCache[src] || (texCache[src] = new THREE.TextureLoader().loadAsync(src).then((t) => { t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }));
/* phones: 3D starts only on its own slide and is shut down after you leave it, drawn at screen size (memory) */
const MOBILE = matchMedia('(pointer: coarse)').matches || Math.min(screen.width, screen.height) < 820;
const PR = () => MOBILE ? Math.max(0.35, Math.min(1, Math.min(devicePixelRatio, 2) * Math.min(innerWidth / 1920, innerHeight / 1080) * 1.25)) : Math.min(devicePixelRatio, 2);
const slideOn = (el) => { const s = el.closest('.slide'); return !s || s.classList.contains('on'); };

class FlipPhone {
  constructor(mount) {
    this.mount = mount;
    this.screens = mount.dataset.screens.split(',').map((s) => s.trim());
    this.idx = 0; this.shown = 0; this.turn = 0; this.turnFrom = 0; this.turnT = 1; this.intro = 0;
    const r = (this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }));
    r.setClearColor(0, 0); r.setPixelRatio(PR());
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.1;
    mount.appendChild(r.domElement);
    const scene = (this.scene = new THREE.Scene());
    const pm = new THREE.PMREMGenerator(r); const room = new RoomEnvironment();
    scene.environment = pm.fromScene(room, 0.04).texture; room.dispose(); pm.dispose();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x101830, 0.8));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-3, 5, 4); scene.add(key);
    const rim = new THREE.DirectionalLight(0x5279e8, 3); rim.position.set(4, 2, -3); scene.add(rim);
    const rim2 = new THREE.DirectionalLight(0xffdf00, 1.2); rim2.position.set(-4, -1, -3); scene.add(rim2);
    this.cam = new THREE.PerspectiveCamera(28, 1, 0.01, 100);
    this.pose = new THREE.Group(); scene.add(this.pose);
    this.stage = new THREE.Group(); this.pose.add(this.stage);
    this.radius = 1;
    (this.ro = new ResizeObserver(() => this.fit())).observe(mount);
    this.ptr = { x: 0, y: 0 }; this.tilt = { x: 0, y: 0 };
    addEventListener('pointermove', (this.onPtr = (e) => { const b = mount.getBoundingClientRect(); this.ptr.x = ((e.clientX - b.left) / b.width) * 2 - 1; this.ptr.y = ((e.clientY - b.top) / b.height) * 2 - 1; }));
    this.load();
    const slide = mount.closest('.slide');
    this.slideEl = slide; this.onStep = (e) => this.go(e.detail.step);
    if (slide) slide.addEventListener('deckstep', this.onStep);
    const auto = +mount.dataset.auto;
    if (auto) this.iv = setInterval(() => { if (this.mat && slideOn(this.mount)) this.go((this.idx + 1) % this.screens.length); }, auto);
    this.clock = new THREE.Clock(); this.time = 0;
    r.setAnimationLoop(() => this.frame());
  }
  async load() {
    try {
      const [g, ...tex] = await Promise.all([loadPhone(), ...this.screens.map(loadTex)]);
      if (this.dead) return;
      this.tex = tex;
      const src = g.scene.getObjectByName('PHONE_ROOT');
      g.scene.updateMatrixWorld(true);
      const p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
      src.matrixWorld.decompose(p, q, s);
      const root = src.clone(true);
      this.stage.add(root); root.position.copy(p); root.quaternion.setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)); root.scale.copy(s);
      this.stage.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(root);
      this.stage.position.sub(box.getCenter(new THREE.Vector3()));
      this.radius = box.getBoundingSphere(new THREE.Sphere()).radius;
      root.traverse((o) => {
        if (!o.isMesh) return;
        const m = o.material.clone(); o.material = m;
        if (NAVY[m.name] !== undefined) { m.color = new THREE.Color(NAVY[m.name]); m.metalness = Math.max(m.metalness, 0.55); m.roughness = Math.min(m.roughness ?? 0.4, 0.38); }
        m.envMapIntensity = o.name === 'Screen_Glass_Blank' ? 0.15 : 1.3;
      });
      const scr = root.getObjectByName('Screen_Glass_Blank');
      const c0 = Math.min(this.screens.length - 1, +(this.mount.closest('.slide')?.dataset.cur || 0)); this.idx = this.shown = c0;
      this.mat = new THREE.MeshBasicMaterial({ map: tex[c0], toneMapped: false });
      scr.material = this.mat;
      this.fit();
      this.mount.classList.add('ready');
    } catch (err) { console.error('phone3d', err); this.mount.classList.add('failed'); }
  }
  fit() {
    const w = Math.max(this.mount.clientWidth, 1), h = Math.max(this.mount.clientHeight, 1);
    this.renderer.setSize(w, h, false); this.renderer.domElement.style.width = '100%'; this.renderer.domElement.style.height = '100%';
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    const vf = THREE.MathUtils.degToRad(this.cam.fov), hf = 2 * Math.atan(Math.tan(vf / 2) * this.cam.aspect);
    this.cam.position.set(0, 0, (this.radius / Math.sin(Math.min(vf, hf) / 2)) * 0.8); this.cam.lookAt(0, 0, 0);
  }
  go(i) {
    i = Math.max(0, Math.min(this.screens.length - 1, i));
    if (i === this.idx) return;
    const dir = i > this.idx ? 1 : -1; this.idx = i;
    this.turnFrom = this.turn; this.turnTo = this.turn + dir * Math.PI * 2; this.turnT = 0;
  }
  frame() {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    if (!this.mat || !slideOn(this.mount)) { this.intro = 0; return; }
    this.time += dt;
    if (this.intro < 1) this.intro = Math.min(1, this.intro + dt / 1.8);
    const ei = 1 - Math.pow(1 - this.intro, 4);
    if (this.turnT < 1) {
      this.turnT = reduced ? 1 : Math.min(1, this.turnT + dt / 1.15);
      const k = this.turnT < 0.5 ? 4 * this.turnT ** 3 : 1 - Math.pow(-2 * this.turnT + 2, 3) / 2;
      this.turn = this.turnFrom + (this.turnTo - this.turnFrom) * k;
      if (this.turnT > 0.5 && this.shown !== this.idx) { this.shown = this.idx; this.mat.map = this.tex[this.idx]; this.mat.needsUpdate = true; }
    } else if (this.shown !== this.idx) { this.shown = this.idx; this.mat.map = this.tex[this.idx]; this.mat.needsUpdate = true; }
    /* idle: after the intro flip it faces front, then sways on its own (no mouse needed) */
    const idle = reduced ? 0 : ei * ei;
    const tx = idle * (Math.sin(this.time * 0.55) * 0.07 + Math.sin(this.time * 0.23) * 0.03);
    const ty = idle * (Math.sin(this.time * 0.42) * 0.26 + Math.sin(this.time * 0.17) * 0.08);
    this.tilt.x += (tx - this.tilt.x) * Math.min(1, dt * 3);
    this.tilt.y += (ty - this.tilt.y) * Math.min(1, dt * 3);
    const intro = (1 - ei) * -Math.PI * 2;
    const base = { x: 0, y: 0, z: 0 };
    this.pose.rotation.set(base.x + this.tilt.x, base.y + this.tilt.y + this.turn + intro, base.z + (reduced ? 0 : Math.sin(this.time * 0.7) * 0.02 * idle));
    this.pose.position.y = (reduced ? 0 : Math.sin(this.time * 1.1) * 0.03 * idle) * this.radius - (1 - ei) * this.radius * 0.3;
    this.renderer.render(this.scene, this.cam);
  }
}

/* immersive dot stadium: a bowl of tiers made of points, fans as yellow/blue dots, light pulses running round */
/* real 3D stadium: instanced seats (base + back) on concrete tiers, two rings, striped pitch, roof with floodlights */
class Field {
  constructor(mount) {
    this.mount = mount;
    const r = (this.r = new THREE.WebGLRenderer({ alpha: true, antialias: true }));
    r.setPixelRatio(PR()); r.setClearColor(0, 0); mount.appendChild(r.domElement);
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.1;
    const S = (this.scene = new THREE.Scene()); S.fog = new THREE.Fog(0x03060f, 160, 420);
    this.cam = new THREE.PerspectiveCamera(42, 1, 0.5, 900);
    S.add(new THREE.HemisphereLight(0xbcd0ff, 0x0b1430, 0.9));
    const sun = new THREE.DirectionalLight(0xfff2d0, 1.6); sun.position.set(60, 140, 40); S.add(sun);
    const rim = new THREE.DirectionalLight(0x5279e8, 0.8); rim.position.set(-80, 60, -90); S.add(rim);

    // superellipse bowl (rounded rectangle like a football ground)
    const N = 4.2, A0 = 62, B0 = 44;
    const pt = (a, b, t) => { const c = Math.cos(t), s = Math.sin(t); return [a * Math.sign(c) * Math.abs(c) ** (2 / N), b * Math.sign(s) * Math.abs(s) ** (2 / N)]; };
    const nrm = (a, b, x, z) => { const gx = Math.sign(x) * Math.abs(x / a) ** (N - 1) / a, gz = Math.sign(z) * Math.abs(z / b) ** (N - 1) / b, l = Math.hypot(gx, gz) || 1; return [gx / l, gz / l]; };
    const rows = [];
    for (let k = 0; k < 17; k++) rows.push({ d: k * 1.55, y: 1.2 + k * 0.78, tier: 0 });
    for (let k = 0; k < 19; k++) rows.push({ d: 17 * 1.55 + 5 + k * 1.5, y: 1.2 + 17 * 0.78 + 7 + k * 1.05, tier: 1 });
    this.rimY = rows[rows.length - 1].y; this.rimD = rows[rows.length - 1].d;

    // seat geometry: base + back, local +z faces the pitch
    const base = new THREE.BoxGeometry(0.78, 0.14, 0.62); base.translate(0, 0.42, 0.05);
    const back = new THREE.BoxGeometry(0.78, 0.62, 0.12); back.translate(0, 0.74, -0.3); back.rotateX(-0.12);
    const leg = new THREE.BoxGeometry(0.12, 0.36, 0.12); leg.translate(0, 0.18, 0);
    const seatG = mergeGeometries([base, back, leg]);
    const seatM = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.05 });
    const cnt = []; let total = 0;
    for (const rw of rows) { const a = A0 + rw.d, b = B0 + rw.d; const per = 2 * Math.PI * Math.sqrt((a * a + b * b) / 2) * 1.04; const n = Math.floor(per / 0.95); cnt.push(n); total += n; }
    const seats = new THREE.InstancedMesh(seatG, seatM, total);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), sc = new THREE.Vector3(1, 1, 1), pv = new THREE.Vector3(), col = new THREE.Color();
    const Y = new THREE.Color(0xffd400), Bl = new THREE.Color(0x1d3fb8), Wh = new THREE.Color(0xe9eef8);
    let idx = 0;
    // concrete steps
    const sv = [], si = []; let vb = 0;
    rows.forEach((rw, ri) => {
      const a = A0 + rw.d, b = B0 + rw.d, n = cnt[ri];
      for (let i = 0; i < n; i++) {
        const t = (i / n) * Math.PI * 2;
        const sec = Math.floor((i / n) * 28);
        const inSec = (i / n) * 28 - sec;
        if (inSec < 0.035) { m4.makeScale(0, 0, 0); seats.setMatrixAt(idx++, m4); continue; } // aisle
        const [x, z] = pt(a, b, t); const [nx, nz] = nrm(a, b, x, z);
        q.setFromAxisAngle(up, Math.atan2(-nx, -nz));
        pv.set(x, rw.y, z); m4.compose(pv, q, sc); seats.setMatrixAt(idx, m4);
        // Al-Awwal Park look: yellow bowl, blue bands + blue sections, a few white
        const blue = (rw.tier === 1 && (sec % 7 === 3 || ri % 9 === 0)) || (rw.tier === 0 && (ri < 2 || sec % 7 === 0));
        col.copy(blue ? Bl : Y); if (Math.random() < 0.02) col.copy(Wh);
        col.multiplyScalar(0.85 + Math.random() * 0.2); seats.setColorAt(idx, col); idx++;
      }
      // step ring for this row
      const seg = 180, a2 = a + (ri + 1 < rows.length ? rows[ri + 1].d - rw.d : 1.6), b2 = b + (a2 - a), y2 = ri + 1 < rows.length ? rows[ri + 1].y : rw.y + 0.8;
      for (let s = 0; s <= seg; s++) {
        const t = (s / seg) * Math.PI * 2; const [x1, z1] = pt(a - 0.9, b - 0.9, t); const [x2, z2] = pt(a2 - 0.9, b2 - 0.9, t);
        sv.push(x1, rw.y, z1, x2, rw.y, z2, x2, y2, z2);
        if (s < seg) { const o = vb + s * 3, n2 = o + 3; si.push(o, n2, o + 1, o + 1, n2, n2 + 1, o + 1, n2 + 1, o + 2, o + 2, n2 + 1, n2 + 2); }
      }
      vb += (seg + 1) * 3;
    });
    seats.instanceMatrix.needsUpdate = true; seats.instanceColor.needsUpdate = true; S.add(seats);
    const stepG = new THREE.BufferGeometry(); stepG.setAttribute('position', new THREE.Float32BufferAttribute(sv, 3)); stepG.setIndex(si); stepG.computeVertexNormals();
    S.add(new THREE.Mesh(stepG, new THREE.MeshStandardMaterial({ color: 0x2a3550, roughness: 0.9, side: THREE.DoubleSide })));

    // pitch: mowing stripes + lines on a canvas
    const cv = document.createElement('canvas'); cv.width = 1050; cv.height = 680; const g = cv.getContext('2d');
    for (let s = 0; s < 14; s++) { g.fillStyle = s % 2 ? '#2f8a3a' : '#2a7d34'; g.fillRect(s * 75, 0, 75, 680); }
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 5;
    g.strokeRect(10, 10, 1030, 660); g.beginPath(); g.moveTo(525, 10); g.lineTo(525, 670); g.stroke();
    g.beginPath(); g.arc(525, 340, 91, 0, 7); g.stroke();
    g.strokeRect(10, 138, 165, 404); g.strokeRect(875, 138, 165, 404); g.strokeRect(10, 248, 55, 184); g.strokeRect(985, 248, 55, 184);
    const pt2 = new THREE.CanvasTexture(cv); pt2.colorSpace = THREE.SRGBColorSpace; pt2.anisotropy = 8;
    const pitch = new THREE.Mesh(new THREE.PlaneGeometry(105, 68), new THREE.MeshStandardMaterial({ map: pt2, roughness: 0.9 }));
    pitch.rotation.x = -Math.PI / 2; S.add(pitch);
    const apron = new THREE.Mesh(new THREE.CircleGeometry(1, 64), new THREE.MeshStandardMaterial({ color: 0x23652c, roughness: 1 }));
    apron.scale.set(A0 + 1, B0 + 1, 1); apron.rotation.x = -Math.PI / 2; apron.position.y = -0.05; S.add(apron);

    // roof ring + floodlights
    const roofPts = []; const ra = A0 + this.rimD, rb = B0 + this.rimD;
    for (let s = 0; s <= 160; s++) { const [x, z] = pt(ra + 2, rb + 2, (s / 160) * Math.PI * 2); roofPts.push(new THREE.Vector3(x, this.rimY + 9, z)); }
    const roof = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(roofPts, true), 200, 1.2, 6, true), new THREE.MeshStandardMaterial({ color: 0x9aa6c0, metalness: 0.6, roughness: 0.4 }));
    S.add(roof);
    this.lights = [];
    const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(0.3, 'rgba(255,240,190,.5)'); gr.addColorStop(1, 'rgba(255,240,190,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
    for (let s = 0; s < 48; s++) {
      const [x, z] = pt(ra, rb, (s / 48) * Math.PI * 2);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xfff6d8, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      sp.position.set(x, this.rimY + 8, z); sp.scale.setScalar(9); S.add(sp); this.lights.push(sp);
    }
    // phone flashes in the crowd
    this.flashes = [];
    for (let k = 0; k < 40; k++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: k % 4 ? 0xffffff : 0xffdf00, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
      sp.userData = { rows, A0, B0, pt, ph: Math.random() * 6, sp: 0.6 + Math.random() * 1.2 }; this.place(sp); S.add(sp); this.flashes.push(sp);
    }
    (this.ro = new ResizeObserver(() => this.fit())).observe(mount); this.fit();
    this.clock = new THREE.Clock(); this.time = 2;
    r.setAnimationLoop(() => this.frame());
  }
  buildModel() {
    this.scene.fog = null; this.plinth = true; const S = this.scene;
    const N = 4.2, A0 = 62, B0 = 44, RD = this.rimD, RY = this.rimY;
    const pt = (a, b, t) => { const c = Math.cos(t), s = Math.sin(t); return [a * Math.sign(c) * Math.abs(c) ** (2 / N), b * Math.sign(s) * Math.abs(s) ** (2 / N)]; };
    const shape = (a, b, n = 200) => { const sh = new THREE.Shape(); for (let i = 0; i <= n; i++) { const [x, z] = pt(a, b, (i / n) * Math.PI * 2); i ? sh.lineTo(x, -z) : sh.moveTo(x, -z); } return sh; };
    const slab = (a, b, h, y, col, rough = 0.9, em = 0) => { const g = new THREE.ExtrudeGeometry(shape(a, b), { depth: h, bevelEnabled: false, curveSegments: 1 }); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: col, roughness: rough, emissive: em ? col : 0x000000, emissiveIntensity: em })); m.position.y = y; S.add(m); return m; };
    const oa = A0 + RD + 3, ob = B0 + RD + 3;
    slab(oa + 34, ob + 34, 9, -10.6, 0x111a3a);                 // base block
    slab(oa + 33, ob + 33, 0.3, -1.6, 0xffdf00, 0.5, 0.6);     // yellow edge line
    slab(oa + 32, ob + 32, 0.4, -1.4, 0x1a2350);                // road
    slab(oa + 14, ob + 14, 0.5, -1.2, 0x2b355a);                // plaza
    // outer facade wall with lit windows
    const wc = document.createElement('canvas'); wc.width = 512; wc.height = 256; const w = wc.getContext('2d');
    w.fillStyle = '#0e1a44'; w.fillRect(0, 0, 512, 256);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 16; c++) { const on = Math.random() < 0.7; w.fillStyle = on ? (Math.random() < 0.25 ? '#ffe680' : '#9fb4ff') : '#16245a'; w.fillRect(c * 32 + 8, r * 40 + 22, 16, 18); }
    w.fillStyle = '#1746c7'; w.fillRect(0, 0, 512, 10); w.fillStyle = '#ffdf00'; w.fillRect(0, 246, 512, 10);
    const wt = new THREE.CanvasTexture(wc); wt.wrapS = THREE.RepeatWrapping; wt.repeat.set(26, 1); wt.colorSpace = THREE.SRGBColorSpace;
    const seg = 240, fv = [], fu = [], fi = [];
    for (let i = 0; i <= seg; i++) { const [x, z] = pt(oa, ob, (i / seg) * Math.PI * 2); fv.push(x, -1.2, z, x, RY + 3, z); fu.push(i / seg, 0, i / seg, 1); if (i < seg) { const o = i * 2; fi.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); } }
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(fv, 3)); fg.setAttribute('uv', new THREE.Float32BufferAttribute(fu, 2)); fg.setIndex(fi); fg.computeVertexNormals();
    S.add(new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ map: wt, emissiveMap: wt, emissive: 0xffffff, emissiveIntensity: 0.55, roughness: 0.7, side: THREE.DoubleSide })));
    // top cap between rim and facade
    const cap = new THREE.ShapeGeometry((() => { const s = shape(oa + 0.5, ob + 0.5); s.holes.push(shape(A0 + RD - 1, B0 + RD - 1)); return s; })(), 1); cap.rotateX(-Math.PI / 2);
    const cm = new THREE.Mesh(cap, new THREE.MeshStandardMaterial({ color: 0x1b2b66, roughness: 0.8, side: THREE.DoubleSide })); cm.position.y = RY + 3; S.add(cm);
    // roof canopies over both long sides
    for (const c0 of [Math.PI / 2, -Math.PI / 2]) {
      const cv = [], ci = [], n = 80, t0 = c0 - 1.05, t1 = c0 + 1.05;
      for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n; const [x1, z1] = pt(oa + 1, ob + 1, t), [x2, z2] = pt(A0 + 30, B0 + 30, t); cv.push(x1, RY + 12, z1, x2, RY + 7, z2); if (i < n) { const o = i * 2; ci.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); } }
      const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(cv, 3)); cg.setIndex(ci); cg.computeVertexNormals();
      S.add(new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ color: 0xc9d3ea, roughness: 0.5, metalness: 0.3, transparent: true, opacity: 0.72, side: THREE.DoubleSide })));
      const ln = []; for (let i = 0; i <= n; i += 4) { const t = t0 + (t1 - t0) * i / n; const [x1, z1] = pt(oa + 1, ob + 1, t), [x2, z2] = pt(A0 + 30, B0 + 30, t); ln.push(x1, RY + 12.2, z1, x2, RY + 7.2, z2); }
      const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(ln, 3)); S.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x6f7fa8 })));
    }
    // floodlight towers at the four corners
    const gt = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(.35, 'rgba(255,240,200,.5)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
    for (const t of [Math.PI / 4, 3 * Math.PI / 4, 5 * Math.PI / 4, 7 * Math.PI / 4]) {
      const [x, z] = pt(oa + 18, ob + 18, t), H = RY + 38;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.6, H, 8), new THREE.MeshStandardMaterial({ color: 0x8c97b5, metalness: 0.6, roughness: 0.4 })); pole.position.set(x, H / 2 - 1.2, z); S.add(pole);
      const hd = new THREE.Mesh(new THREE.BoxGeometry(12, 7, 1.5), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3c8, emissiveIntensity: 1.6, toneMapped: false })); hd.position.set(x, H, z); hd.lookAt(0, 0, 0); S.add(hd);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: gt, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.position.set(x, H, z); sp.scale.setScalar(30); S.add(sp);
    }
  }
  place(sp) { const u = sp.userData, rw = u.rows[(Math.random() * u.rows.length) | 0]; const [x, z] = u.pt(u.A0 + rw.d, u.B0 + rw.d, Math.random() * Math.PI * 2); sp.position.set(x, rw.y + 1.4, z); sp.scale.setScalar(2.2); }
  fit() { const w = Math.max(this.mount.clientWidth, 1), h = Math.max(this.mount.clientHeight, 1); this.r.setSize(w, h, false); this.r.domElement.style.width = '100%'; this.r.domElement.style.height = '100%'; this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  frame() {
    if (!slideOn(this.mount)) return;
    const dt = Math.min(this.clock.getDelta(), 0.05); this.time += reduced ? 0 : dt;
    if (this.mount.dataset.iso != null) {
      if (!this.plinth) {
        this.buildModel();
        this.tags = [...(this.mount.closest('.slide') || document).querySelectorAll('[data-anchor]')].map(el => ({ el, v: new THREE.Vector3(...el.dataset.anchor.split(',').map(Number)) }));
        this.svg = (this.mount.closest('.slide') || document).querySelector('.anln');
      }
      const a = 0.95 + Math.sin(this.time * 0.12) * 0.22; Field.ecoA = a; this.cam.position.set(Math.cos(a) * 330, 270, Math.sin(a) * 330); this.cam.lookAt(0, -10, 0);
      this.cam.updateMatrixWorld();
      if (!this.svg && this.tags.length) { const W = this.mount.clientWidth, H = this.mount.clientHeight, ox = this.mount.offsetLeft, oy = this.mount.offsetTop;
        for (const t of this.tags) { const p = t.v.clone().project(this.cam); t.el.style.left = (ox + (p.x + 1) / 2 * W).toFixed(1) + 'px'; t.el.style.top = (oy + (1 - p.y) / 2 * H).toFixed(1) + 'px'; } }
      if (this.svg) { const W = this.mount.clientWidth, H = this.mount.clientHeight, ox = this.mount.offsetLeft, oy = this.mount.offsetTop; let d = '';
        for (const t of this.tags) { const p = t.v.clone().project(this.cam), x = ox + (p.x + 1) / 2 * W, y = oy + (1 - p.y) / 2 * H;
          const r = t.el.getBoundingClientRect(), sr = this.svg.getBoundingClientRect(), k = sr.width / 1920, side = t.el.classList.contains('l');
          const sx = ((side ? r.right : r.left) - sr.left) / k, sy = (r.top + r.height / 2 - sr.top) / k;
          t.dot = t.dot || this.svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'circle')); t.dot.setAttribute('cx', x); t.dot.setAttribute('cy', y); t.dot.setAttribute('r', 7);
          d += `M${sx} ${sy} L${sx + (side ? 40 : -40)} ${sy} L${x} ${y} `; }
        this.svg.querySelector('path').setAttribute('d', d); }

      for (const f of this.flashes) { const u = f.userData; u.ph += dt * u.sp; const v = Math.max(0, Math.sin(u.ph * 3)); f.material.opacity = v ** 6; if (u.ph > 6.28) { u.ph = 0; this.place(f); } }
      return this.r.render(this.scene, this.cam); }
    const a = 0.9 + this.time * 0.045;
    this.cam.position.set(Math.cos(a) * 175 - 40, 120 + Math.sin(this.time * 0.15) * 6, Math.sin(a) * 140);
    this.cam.lookAt(-Math.cos(a) * 10 - 40, -6, -Math.sin(a) * 8 + 18);
    for (const f of this.flashes) { const u = f.userData; u.ph += dt * u.sp; const v = Math.max(0, Math.sin(u.ph * 3)); f.material.opacity = v ** 6; if (u.ph > 6.28) { u.ph = 0; this.place(f); } }
    this.r.render(this.scene, this.cam);
  }
}


/* [data-findseat] = the app's 3D stadium: overview, then fly down to the fan's seat (F9) */
class FindSeat extends Field {
  constructor(mount) {
    super(mount);
    const S = this.scene, N = 4.2, A0 = 62, B0 = 44, d = 5 * 1.55, y = 1.2 + 5 * 0.78, t = Math.PI / 2 + 0.32;
    const c = Math.cos(t), s = Math.sin(t);
    const x = (A0 + d) * Math.sign(c) * Math.abs(c) ** (2 / N), z = (B0 + d) * Math.sign(s) * Math.abs(s) ** (2 / N);
    const gx = Math.sign(x) * Math.abs(x / (A0 + d)) ** (N - 1) / (A0 + d), gz = Math.sign(z) * Math.abs(z / (B0 + d)) ** (N - 1) / (B0 + d), l = Math.hypot(gx, gz);
    this.n = new THREE.Vector3(gx / l, 0, gz / l);           // outward normal
    this.seat = new THREE.Vector3(x, y, z);
    const g = new THREE.BoxGeometry(1.2, 1.2, 1.1);
    this.tSeat = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3a0, emissiveIntensity: 1.2, toneMapped: false }));
    this.tSeat.position.set(x, y + 0.6, z); this.tSeat.rotation.y = Math.atan2(-this.n.x, -this.n.z); S.add(this.tSeat);
    const pl = new THREE.PointLight(0xffd400, 40, 14, 1.5); pl.position.set(x - this.n.x * 1.5, y + 3, z - this.n.z * 1.5); S.add(pl);
    // light beam + ring + label
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.9, 40, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xffdf00, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    beam.position.set(x, y + 20, z); S.add(beam); this.beam = beam;
    this.ring = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.35, 48), new THREE.MeshBasicMaterial({ color: 0xffdf00, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    this.ring.rotation.x = -Math.PI / 2; this.ring.position.set(x, y + 0.15, z); S.add(this.ring);
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 200; const x2 = cv.getContext('2d');
    x2.fillStyle = '#ffdf00'; x2.beginPath(); x2.roundRect(8, 8, 496, 150, 40); x2.fill();
    x2.beginPath(); x2.moveTo(226, 156); x2.lineTo(256, 196); x2.lineTo(286, 156); x2.fill();
    x2.fillStyle = '#080d20'; x2.textAlign = 'center'; x2.textBaseline = 'middle'; x2.font = 'italic 900 64px Archivo, Arial'; x2.fillText('F9', 256, 64);
    x2.font = '700 30px Archivo, Arial'; x2.fillText('Block 112 · your seat', 256, 122);
    this.tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), depthTest: false, transparent: true })); this.tag.scale.set(9, 3.5, 1); S.add(this.tag);
    this.cam.fov = 58; this.cam.updateProjectionMatrix(); S.background = new THREE.Color(0x070c1e);
    const gc = document.createElement('canvas'); gc.width = gc.height = 128; const gg = gc.getContext('2d'); const gr = gg.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,230,1)'); gr.addColorStop(.3, 'rgba(255,223,0,.6)'); gr.addColorStop(1, 'rgba(255,223,0,0)'); gg.fillStyle = gr; gg.fillRect(0, 0, 128, 128);
    this.glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    this.glow.position.set(x, y + 0.8, z); S.add(this.glow);
    this.tag.material.toneMapped = false; this.ring.material.toneMapped = false; this.ring.material.color.set(0xffffff);
    this.cycle = 13; this.tl = [3, 7, 11, 13];
    if (mount.dataset.real != null) { this.tl = [2, 5.5, 12, 14]; this.cycle = 14; this.realMode = true; }
    this.sceneEl = mount.closest('.scene'); this.wasOn = false;
  }
  frame() {
    if (!slideOn(this.mount)) return;
    const dt = Math.min(this.clock.getDelta(), 0.05); this.time += reduced ? 0 : dt;
    const on = !this.sceneEl || this.sceneEl.classList.contains('son');
    if (on && !this.wasOn) this.time = 0; this.wasOn = on;
    if (!on) { if (this.drawnOff) return; this.drawnOff = true; } else this.drawnOff = false;
    const T = this.time % this.cycle, ss = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
    const [ta, tb, tc, td] = this.tl;   // overview, fly to seat, hold, back out
    const k = T < tc ? ss(ta, tb, T) : 1 - ss(tc, td, T);
    if (this.realMode && this.sceneEl) this.sceneEl.classList.toggle('real', on && T >= tb - 0.3 && T < tc);
    const a = 1.25 + T * 0.04;
    const over = new THREE.Vector3(Math.cos(a) * 70, 205, Math.sin(a) * 190), overL = new THREE.Vector3(0, 0, 4);
    const inn = this.realMode ? this.seat.clone().addScaledVector(this.n, 9).add(new THREE.Vector3(0, 8, 0)) : this.seat.clone().addScaledVector(this.n, -34).add(new THREE.Vector3(0, 22, 0));
    const innL = this.realMode ? new THREE.Vector3(0, 0, 0) : this.seat.clone().add(new THREE.Vector3(0, 1, 0));
    this.cam.position.lerpVectors(over, inn, k);
    this.cam.lookAt(new THREE.Vector3().lerpVectors(overL, innL, k));
    const p = 0.5 + 0.5 * Math.sin(this.time * 3.4);
    this.ring.scale.setScalar(1 + p * 1.2); this.ring.material.opacity = 1 - p * 0.85;
    this.tSeat.material.emissiveIntensity = 0.8 + p;
    this.tag.position.set(this.seat.x, this.seat.y + 9 - 3 * k + Math.sin(this.time * 2) * 0.3, this.seat.z);
    this.tag.scale.set(14 * (1 - 0.5 * k), 5.5 * (1 - 0.5 * k), 1);
    this.beam.material.opacity = 0.2 * (1 - k);
    this.glow.scale.setScalar((5 + p * 3) * (1 + (1 - k) * 2.5));
    for (const f of this.flashes) { const u = f.userData; u.ph += dt * u.sp; const v = Math.max(0, Math.sin(u.ph * 3)); f.material.opacity = v ** 6; if (u.ph > 6.28) { u.ph = 0; this.place(f); } }
    this.r.render(this.scene, this.cam);
  }
}


/* [data-seqseat] = one stadium across 3 steps: 1 bowl overview, 2 fly into seat F9 -> 360 real view, 3 shrink into the phone showing the seat */
class SeqSeat extends FindSeat {
  constructor(mount) {
    super(mount); this.slide = mount.closest('.slide'); this.seq = mount.closest('.sq');
    this.buildModel(); this.scene.background = null;
    this.cur = -1; this.tw = null; this.P = new THREE.Vector3(); this.L = new THREE.Vector3(); this.off = 0; this.K = 0;
  }
  pose(c, t) {
    if (c <= 1) { const a = 1.25 + t * 0.035; return { P: new THREE.Vector3(Math.cos(a) * 70, 205, Math.sin(a) * 190), L: new THREE.Vector3(0, 0, 4), off: 0, K: 0 }; }
    if (c === 2) { const w = Math.sin(t * 0.25) * 1.5; return { P: this.seat.clone().addScaledVector(this.n, 9).add(new THREE.Vector3(w, 8, 0)), L: new THREE.Vector3(0, 0, 0), off: 0, K: 1 }; }
    const w = Math.sin(t * 0.3) * 5; return { P: this.seat.clone().addScaledVector(this.n, -30).add(new THREE.Vector3(w, 20, 0)), L: this.seat.clone().add(new THREE.Vector3(0, 1, 0)), off: 1, K: 1 };
  }
  frame() {
    if (!slideOn(this.mount)) return;
    const dt = Math.min(this.clock.getDelta(), 0.05); this.time += reduced ? 0 : dt;
    const sh = +(this.mount.dataset.shift || 0), raw = +(this.slide.dataset.cur || 0) + sh, t = this.time, cur = Math.max(1, raw), vis = raw >= 1;
    if (!vis) { this.cur = -1; this.seq && this.seq.classList.remove('real'); if (this.drawnOff) return; this.drawnOff = true; } else this.drawnOff = false;
    const now = performance.now() / 1000;
    if (cur !== this.cur) {
      const first = this.cur < 0, fromEco = first && document.body.dataset.dir === 'f' && this.slide.previousElementSibling && this.slide.previousElementSibling.classList.contains('was') && this.slide.previousElementSibling.classList.contains('anat');
      if (fromEco) { const a0 = Field.ecoA != null ? Field.ecoA : 0.95; /* exact angle the ecosystem camera stopped at */ this.P.set(Math.cos(a0) * 330, 270, Math.sin(a0) * 330); this.L.set(0, -10, 0); this.fovS = 48; this.offY = -75; }
      // 1->2: 3.4 s flight; 2->3: wait for the real view to fade back to 3D, then 2.4 s; back moves 2.4 s
      const delay = this.cur === 2 ? 0.5 : 0, dur = first ? 0 : (cur === 2 && this.cur === 1 ? 3.4 : 2.2);
      this.tw = { from: { P: this.P.clone(), L: this.L.clone(), off: this.off, K: this.K, fov: this.fovS || 58, oy: this.offY || 0 }, to: cur, t0: now + (fromEco ? 0.15 : delay), dur: fromEco ? 2.8 : dur, arc: fromEco ? 30 : (cur === 2 && this.cur === 1 ? 40 : 14), eco: fromEco };
      this.fovS = 0; this.offY = 0;
      this.cur = cur; this.seq && this.seq.classList.remove('real');
    }
    const to = this.pose(cur, t), tw = this.tw;
    let u = tw.dur ? Math.min(1, Math.max(0, (now - tw.t0) / tw.dur)) : 1;
    const e = u * u * u * (u * (u * 6 - 15) + 10);           // smootherstep
    const f = tw.from, mid = f.P.clone().lerp(to.P, 0.5).add(new THREE.Vector3(0, tw.arc, 0));
    const q = 1 - e; this.P.set(0, 0, 0).addScaledVector(f.P, q * q).addScaledVector(mid, 2 * q * e).addScaledVector(to.P, e * e);
    if (tw.dur === 0) this.P.copy(to.P);
    const fovE = tw.eco ? tw.from.fov + (58 - tw.from.fov) * e : 58, oyE = tw.eco ? tw.from.oy * (1 - e) : 0;
    this.L.lerpVectors(f.L, to.L, e); this.off = f.off + (to.off - f.off) * e; this.K = f.K + (to.K - f.K) * e;
    const W = this.mount.clientWidth || 1920, H = this.mount.clientHeight || 1080;
    this.cam.setViewOffset(W, H, -this.off * W * 0.232, oyE, W, H);
    this.cam.fov = fovE - 8 * (cur === 2 ? e : 0); this.cam.updateProjectionMatrix();
    this.cam.position.copy(this.P); this.cam.lookAt(this.L);
    if (this.seq) this.seq.classList.toggle('real', cur === 2 && u > 0.82);
    const k = this.K, p = 0.5 + 0.5 * Math.sin(t * 3.4);
    this.ring.scale.setScalar(1 + p * 1.2); this.ring.material.opacity = 1 - p * 0.85;
    this.tSeat.material.emissiveIntensity = 0.8 + p;
    this.tag.position.set(this.seat.x, this.seat.y + 9 - 3 * k + Math.sin(t * 2) * 0.3, this.seat.z);
    this.tag.scale.set(14 * (1 - 0.5 * k), 5.5 * (1 - 0.5 * k), 1);
    this.tag.material.opacity = cur === 2 ? 1 - e : 1;
    this.beam.material.opacity = 0.2 * (1 - k);
    this.glow.scale.setScalar((5 + p * 3) * (1 + (1 - k) * 2.5));
    for (const fl of this.flashes) { const v0 = fl.userData; v0.ph += dt * v0.sp; const v = Math.max(0, Math.sin(v0.ph * 3)); fl.material.opacity = v ** 6; if (v0.ph > 6.28) { v0.ph = 0; this.place(fl); } }
    this.r.render(this.scene, this.cam);
  }
}

/* [data-seatnav] = close-up 3D seat block with route to the fan's seat (Find my seat) */
class SeatNav {
  constructor(mount) {
    this.mount = mount; this.scene0 = mount.closest('.scene');
    const r = (this.r = new THREE.WebGLRenderer({ alpha: true, antialias: true }));
    r.setPixelRatio(PR()); r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15; mount.appendChild(r.domElement);
    const S = (this.S = new THREE.Scene()); S.background = new THREE.Color(0x050914); S.fog = new THREE.Fog(0x050914, 14, 34);
    this.cam = new THREE.PerspectiveCamera(72, 1, 0.1, 100);
    S.add(new THREE.HemisphereLight(0xc8d6ff, 0x0a1022, 1.1));
    const key = new THREE.DirectionalLight(0xfff1d6, 1.4); key.position.set(4, 10, 8); S.add(key);
    const ROWS = 12, PER = 11, dz = 0.95, dy = 0.48, sx = 0.62, aisle = 0.75;
    this.target = new THREE.Vector3(aisle + 8 * sx, 5 * dy + 0.75, -5 * dz);
    // seat geometry
    const base = new THREE.BoxGeometry(0.5, 0.09, 0.42); base.translate(0, 0.38, 0.02);
    const back = new THREE.BoxGeometry(0.5, 0.48, 0.08); back.translate(0, 0.62, -0.2); back.rotateX(-0.1);
    const leg = new THREE.BoxGeometry(0.08, 0.34, 0.08); leg.translate(0, 0.17, 0);
    const seatG = mergeGeometries([base, back, leg]);
    const seats = new THREE.InstancedMesh(seatG, new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.1 }), ROWS * PER * 2);
    const m4 = new THREE.Matrix4(), col = new THREE.Color(), Bl = new THREE.Color(0x1d3fb8), Nv = new THREE.Color(0x14286e);
    let i = 0;
    for (let k = 0; k < ROWS; k++) for (const side of [-1, 1]) for (let s = 0; s < PER; s++) {
      const x = side * (aisle + s * sx), y = k * dy, z = -k * dz;
      m4.makeTranslation(x, y, z); seats.setMatrixAt(i, m4);
      const isT = side === 1 && k === 5 && s === 8;
      col.copy(isT ? new THREE.Color(0x000000) : ((s + k) % 5 === 0 ? Nv : Bl)).multiplyScalar(0.85 + Math.random() * 0.2);
      seats.setColorAt(i++, col);
    }
    S.add(seats);
    // target seat (separate, glowing yellow)
    const tm = new THREE.MeshStandardMaterial({ color: 0xffdf00, emissive: 0xffc800, emissiveIntensity: 0.9, roughness: 0.3 });
    this.tSeat = new THREE.Mesh(seatG, tm); this.tSeat.position.set(aisle + 8 * sx, 5 * dy, -5 * dz); S.add(this.tSeat);
    const pl = new THREE.PointLight(0xffd400, 6, 4, 1.6); pl.position.set(this.tSeat.position.x, this.tSeat.position.y + 1.1, this.tSeat.position.z + 0.3); S.add(pl);
    // ring under target
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 48), new THREE.MeshBasicMaterial({ color: 0xffdf00, transparent: true, side: THREE.DoubleSide }));
    this.ring.rotation.x = -Math.PI / 2; this.ring.position.set(this.tSeat.position.x, this.tSeat.position.y + 0.02, this.tSeat.position.z + 0.1); S.add(this.ring);
    // concrete terraces (one slab per row) + aisle steps
    const cm = new THREE.MeshStandardMaterial({ color: 0x2b3550, roughness: 0.95 });
    const W = 2 * (aisle + PER * sx) + 1;
    for (let k = 0; k < ROWS; k++) {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(W, dy, dz), cm); slab.position.set(0, k * dy - dy / 2, -k * dz); S.add(slab);
    }
    const sm = new THREE.MeshStandardMaterial({ color: 0x3a4666, roughness: 0.9 });
    for (let k = 0; k < ROWS * 2; k++) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(aisle * 2 - 0.2, 0.04, 0.06), new THREE.MeshBasicMaterial({ color: 0xffdf00 }));
      st.position.set(0, k * dy / 2 + 0.01, -k * dz / 2 + dz / 2 - 0.02); st.material.transparent = true; st.material.opacity = 0.35; S.add(st);
    }
    // row letters at the aisle
    const letter = (ch, hot) => {
      const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
      g.fillStyle = hot ? '#ffdf00' : 'rgba(8,13,32,.85)'; g.beginPath(); g.roundRect(14, 14, 100, 100, 22); g.fill();
      g.fillStyle = hot ? '#080d20' : '#fff'; g.font = '900 72px Archivo, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, 64, 70);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false })); sp.scale.set(0.62, 0.62, 1); return sp;
    };
    for (let k = 0; k < ROWS; k++) { const sp = letter('ABCDEFGHIJKL'[k], k === 5); sp.position.set(aisle - 0.25, k * dy + 0.95, -k * dz + 0.1); S.add(sp); }
    // seat label
    const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d');
    g.fillStyle = '#ffdf00'; g.beginPath(); g.roundRect(8, 8, 240, 100, 26); g.fill();
    g.fillStyle = '#080d20'; g.font = 'italic 900 64px Archivo, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('F9', 128, 62);
    this.tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false })); this.tag.scale.set(1.5, 0.75, 1);
    this.tag.position.set(this.tSeat.position.x, this.tSeat.position.y + 1.55, this.tSeat.position.z); S.add(this.tag);
    // route: up the aisle to row F, then right along the row to seat 9
    const fy = 5 * dy, fz = -5 * dz + 0.42;
    const pts = [new THREE.Vector3(0, 0.08, 2.2), new THREE.Vector3(0, 0.08, 0.6)];
    for (let k = 0; k <= 10; k++) pts.push(new THREE.Vector3(0, (k / 10) * fy + 0.08, 0.3 - (k / 10) * (0.3 - fz)));
    pts.push(new THREE.Vector3(0.5, fy + 0.08, fz), new THREE.Vector3(this.tSeat.position.x - 0.2, fy + 0.08, fz));
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.1);
    S.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 200, 0.1, 8), new THREE.MeshBasicMaterial({ color: 0xffdf00, transparent: true, opacity: 0.55 })));
    // chevrons travelling on the route
    const ch = new THREE.Shape(); ch.moveTo(-0.22, -0.1); ch.lineTo(0, 0.12); ch.lineTo(0.22, -0.1); ch.lineTo(0.22, -0.2); ch.lineTo(0, 0.02); ch.lineTo(-0.22, -0.2); ch.closePath();
    const chG = new THREE.ShapeGeometry(ch); this.curve = curve; this.chev = [];
    for (let n = 0; n < 9; n++) { const mm = new THREE.Mesh(chG, new THREE.MeshBasicMaterial({ color: 0xfff27a, transparent: true, side: THREE.DoubleSide, depthTest: false })); S.add(mm); this.chev.push(mm); }
    // distant floodlights
    for (const [x, y, z] of [[-9, 11, -20], [9, 11, -20], [0, 13, -24]]) {
      const c2 = document.createElement('canvas'); c2.width = c2.height = 128; const g2 = c2.getContext('2d'); const gr = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(220,230,255,.5)'); gr.addColorStop(1, 'rgba(220,230,255,0)'); g2.fillStyle = gr; g2.fillRect(0, 0, 128, 128);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c2), transparent: true, depthWrite: false })); sp.scale.set(6, 6, 1); sp.position.set(x, y, z); S.add(sp);
    }
    this.t0 = performance.now(); this.resize(); addEventListener('resize', () => this.resize());
    const loop = () => { if (this.dead) return; requestAnimationFrame(loop); if (!this.scene0 || this.scene0.classList.contains('son') || !this.drawn) this.draw(); };
    loop();
  }
  resize() { const w = this.mount.clientWidth || 400, h = this.mount.clientHeight || 860; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  draw() {
    this.drawn = true; const t = (performance.now() - this.t0) / 1000;
    const p = 0.5 - 0.5 * Math.cos(t * 0.35);           // slow ping-pong walk
    this.cam.position.set(1.4 + p * 2.2, 8.6 - p * 1.2, 7.8 - p * 1.4);
    const look = new THREE.Vector3(2.7 + p * 0.5, 1.4, -3.4);
    this.cam.lookAt(look);
    const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
    this.ring.scale.setScalar(1 + pulse * 0.5); this.ring.material.opacity = 1 - pulse * 0.8;
    this.tSeat.material.emissiveIntensity = 0.6 + pulse * 0.6;
    this.tag.position.y = this.tSeat.position.y + 1.8 + Math.sin(t * 2) * 0.06;
    const n = this.chev.length;
    this.chev.forEach((m, k) => {
      const u = ((k / n) + t * 0.08) % 1; const pt = this.curve.getPointAt(u), tg = this.curve.getTangentAt(u);
      m.position.copy(pt).add(new THREE.Vector3(0, 0.05, 0));
      m.lookAt(pt.clone().add(new THREE.Vector3(0, 1, 0))); // lie flat
      m.rotateZ(Math.atan2(-tg.x, -tg.z));
      m.material.opacity = Math.sin(u * Math.PI); m.scale.setScalar(1.5);
    });
    this.r.render(this.S, this.cam);
  }
}

const KINDS = [['[data-phone3d]', FlipPhone], ['[data-field]', Field], ['[data-seatnav]', SeatNav], ['[data-findseat]', FindSeat], ['[data-seqseat]', SeqSeat]];
const make = (m, C) => { try { return new C(m); } catch (e) { console.error(e); if (C === FlipPhone) m.classList.add('failed'); return null; } };
const kill = (o) => {
  o.dead = true; const r = o.renderer || o.r;
  r.setAnimationLoop(null); clearInterval(o.iv); if (o.ro) o.ro.disconnect();
  if (o.onPtr) removeEventListener('pointermove', o.onPtr);
  if (o.onStep && o.slideEl) o.slideEl.removeEventListener('deckstep', o.onStep);
  (o.scene || o.S).traverse((x) => { if (x.geometry) x.geometry.dispose(); });
  r.dispose(); r.forceContextLoss(); r.domElement.remove(); o.mount.classList.remove('ready');
};
for (const [sel, C] of KINDS) document.querySelectorAll(sel).forEach((m) => {
  const s = m.closest('.slide');
  if (!MOBILE || !s) { make(m, C); return; }
  let inst = null, t = null;
  const sync = () => {
    if (s.classList.contains('on')) { clearTimeout(t); t = null; if (!inst) inst = make(m, C); }
    else if (inst && !t) t = setTimeout(() => { t = null; if (inst && !s.classList.contains('on')) { kill(inst); inst = null; } }, 900);
  };
  new MutationObserver(sync).observe(s, { attributes: true, attributeFilter: ['class'] }); sync();
});
