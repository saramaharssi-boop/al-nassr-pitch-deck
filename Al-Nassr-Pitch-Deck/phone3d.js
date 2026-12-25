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
const loadTex = (src) => texCache[src] || (texCache[src] = new THREE.TextureLoader().setCrossOrigin(undefined).loadAsync(src).then((t) => { t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }));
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
      /* show the phone as soon as the model + the first screen are in; the other screens load after */
      const c0 = Math.min(this.screens.length - 1, +(this.mount.closest('.slide')?.dataset.cur || 0));
      const [g, t0] = await Promise.all([loadPhone(), loadTex(this.screens[c0])]);
      if (this.dead) return;
      const tex = this.tex = this.screens.map((u, i) => (i === c0 || u === this.screens[c0] ? t0 : null));
      this.screens.forEach((u, i) => { if (!tex[i]) loadTex(u).then((t) => { tex[i] = t; }).catch(() => {}); });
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
      this.idx = this.shown = c0;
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
      if (this.turnT > 0.5 && this.shown !== this.idx && this.tex[this.idx]) { this.shown = this.idx; this.mat.map = this.tex[this.idx]; this.mat.needsUpdate = true; }
    } else if (this.shown !== this.idx && this.tex[this.idx]) { this.shown = this.idx; this.mat.map = this.tex[this.idx]; this.mat.needsUpdate = true; }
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
        (this.seatInfo || (this.seatInfo = [])).push([idx, t, ri, sec, inSec]);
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
    seats.instanceMatrix.needsUpdate = true; seats.instanceColor.needsUpdate = true; S.add(seats); this.seats = seats; this.rowsInfo = rows;
    const stepG = new THREE.BufferGeometry(); stepG.setAttribute('position', new THREE.Float32BufferAttribute(sv, 3)); stepG.setIndex(si); stepG.computeVertexNormals();
    S.add(this.stepMesh = new THREE.Mesh(stepG, new THREE.MeshStandardMaterial({ color: 0x2a3550, roughness: 0.9, side: THREE.DoubleSide })));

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
    S.add(roof); this.roofTube = roof;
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
    /* Al-Awwal Park: rounded-square bowl, thick white roof ring with perforated fascia, yellow columns, boxy main stand, white podium */
    this.scene.fog = null; this.plinth = true; const S = this.scene;
    const N = 4.2, A0 = 62, B0 = 44, RD = this.rimD, RY = this.rimY;
    const pt = (a, b, t) => { const c = Math.cos(t), s = Math.sin(t); return [a * Math.sign(c) * Math.abs(c) ** (2 / N), b * Math.sign(s) * Math.abs(s) ** (2 / N)]; };
    const ptN = (a, b, t, n) => { const c = Math.cos(t), s = Math.sin(t); return [a * Math.sign(c) * Math.abs(c) ** (2 / n), b * Math.sign(s) * Math.abs(s) ** (2 / n)]; };
    const shape = (a, b, n = 200, nn = N) => { const sh = new THREE.Shape(); for (let i = 0; i <= n; i++) { const [x, z] = ptN(a, b, (i / n) * Math.PI * 2, nn); i ? sh.lineTo(x, -z) : sh.moveTo(x, -z); } return sh; };
    const slab = (a, b, h, y, col, rough = 0.9, em = 0, nn = N) => { const g = new THREE.ExtrudeGeometry(shape(a, b, 200, nn), { depth: h, bevelEnabled: false, curveSegments: 1 }); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: col, roughness: rough, emissive: em ? col : 0x000000, emissiveIntensity: em })); m.position.y = y; S.add(m); return m; };
    const band = (a1, b1, y1, a2, b2, y2, mat, seg = 240) => { const v = [], uv = [], ix = []; for (let i = 0; i <= seg; i++) { const t = (i / seg) * Math.PI * 2, [x1, z1] = pt(a1, b1, t), [x2, z2] = pt(a2, b2, t); v.push(x1, y1, z1, x2, y2, z2); uv.push(i / seg, 0, i / seg, 1); if (i < seg) { const o = i * 2; ix.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); S.add(m); return m; };
    const tex = (w, h, draw, rx = 1) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(rx, 1); t.anisotropy = 8; return t; };
    const oa = A0 + RD + 3, ob = B0 + RD + 3;
    if (this.roofTube) this.roofTube.visible = false;
    if (this.stepMesh) this.stepMesh.material.color.set(0xa8891a);   // same terraces on the ecosystem slide and the seat slide


    // seats: all yellow like the real bowl, dark tunnel mouths (seat lettering tried, too small to read at deck size)
    if (this.seats && this.seatInfo) {   // all-yellow bowl like the real stadium
      const rows = this.rowsInfo, R0 = 17, R1 = 30;
      const lc = document.createElement('canvas'); lc.width = 1100; lc.height = R1 - R0; const lg = lc.getContext('2d');
      lg.fillStyle = '#000'; lg.font = 'italic 900 ' + (R1 - R0) + 'px Archivo, Arial'; lg.textAlign = 'center'; lg.textBaseline = 'middle'; lg.fillText('AL NASSR FC', 550, (R1 - R0) / 2 + 1);
      const ld = lg.getImageData(0, 0, lc.width, lc.height).data, tA = -Math.PI / 2 - 0.62, tB = -Math.PI / 2 + 0.62;
      const Bl = new THREE.Color(0x5a9be8), Y = new THREE.Color(0xffd21a), D = new THREE.Color(0x141824), col = new THREE.Color();
      for (const [idx, t0, ri, sec, inSec] of this.seatInfo) {
        let t = t0 > Math.PI ? t0 - 2 * Math.PI : t0, dark = false;
        if (ri >= R0 && ri <= R0 + 3 && sec % 2 === 0 && inSec > 0.42 && inSec < 0.58) dark = true;      // vomitories
        if (false && ri >= R0 && ri < R1 && t > tA && t < tB) { const u = (t - tA) / (tB - tA), px = Math.floor(u * lc.width), py = (R1 - 1) - ri; if (ld[(py * lc.width + px) * 4 + 3] > 110) dark = true; }
        const blue = !dark && t > Math.PI / 2 - 0.05 && t < Math.PI / 2 + 0.6;   // main-stand section: sky blue, both tiers
        col.copy(dark ? D : blue ? Bl : Y); if (!dark) col.multiplyScalar(0.86 + Math.random() * 0.18);
        this.seats.setColorAt(idx, col);
      }
      this.seats.instanceColor.needsUpdate = true;
    }

    // dark stair aisles between the 28 seating sections
    if (this.rowsInfo) { const rows = this.rowsInfo, ag = new THREE.BoxGeometry(1.2, 0.35, 1.6), am = new THREE.MeshStandardMaterial({ color: 0x141824, roughness: 0.9 });
      const al = new THREE.InstancedMesh(ag, am, 28 * rows.length), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), m = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1); let k = 0;
      for (let sct = 0; sct < 28; sct++) { const t = (sct / 28) * Math.PI * 2 + 0.006; for (const rw of rows) { const a = A0 + rw.d, b = B0 + rw.d, [x, z] = pt(a, b, t); const gx = Math.sign(x) * Math.abs(x / a) ** (N - 1) / a, gz = Math.sign(z) * Math.abs(z / b) ** (N - 1) / b; q.setFromAxisAngle(up, Math.atan2(gx, gz)); m.compose(new THREE.Vector3(x, rw.y + 0.2, z), q, one); al.setMatrixAt(k++, m); } }
      al.count = k; S.add(al); }
    // white podium with a thin yellow edge
    slab(oa + 26, ob + 30, 9, -10.6, 0x9aa3b4, 0.9, 0, 14);
    slab(oa + 24.6, ob + 28.6, 0.4, -1.4, 0xc9cfda, 0.9, 0, 14);
    slab(oa + 8, ob + 8, 0.5, -1.2, 0xd6dbe4);

    const GY = 13;   // top of the ground floor / bottom of the fascia
    // recessed ground floor behind the columns (lit concourse)
    const cw = tex(512, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a4152'); gr.addColorStop(1, '#8a92a3'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, 30);
    band(oa - 4, ob - 4, -1.2, oa - 4, ob - 4, GY, new THREE.MeshStandardMaterial({ map: cw, emissiveMap: cw, emissive: 0xffffff, emissiveIntensity: 0.06, roughness: 0.8, side: THREE.DoubleSide }));
    // yellow columns all round
    const colG = new THREE.CylinderGeometry(1.5, 1.5, GY + 1.2, 10); colG.translate(0, (GY + 1.2) / 2 - 1.2, 0);
    const per = 2 * Math.PI * Math.sqrt((oa * oa + ob * ob) / 2) * 1.04, nc = Math.floor(per / 8.5);
    const cols = new THREE.InstancedMesh(colG, new THREE.MeshStandardMaterial({ color: 0xeadf98, roughness: 0.6, emissive: 0x7a7030, emissiveIntensity: 0.15 }), nc);
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < nc; i++) { const [x, z] = pt(oa - 0.6, ob - 0.6, (i / nc) * Math.PI * 2); m4.makeTranslation(x, 0, z); cols.setMatrixAt(i, m4); }
    S.add(cols);
    // perforated white fascia, leaning out as it rises
    const ft = tex(2048, 256, (g, w, h) => { g.fillStyle = '#eceff4'; g.fillRect(0, 0, w, h);
      for (let x = 4; x < w; x += 9) for (let y = 14; y < h - 14; y += 13) { const k = 0.5 + 0.5 * Math.sin(x * 0.018 + Math.sin(y * 0.05) * 2.2) * Math.cos(y * 0.02 - x * 0.004); if (Math.random() < 0.15 + k * 0.75) { g.fillStyle = k > 0.65 ? '#8f97a6' : '#b4bac6'; g.fillRect(x, y, 3, 6 + k * 5); } }
      g.fillStyle = '#f4f6f9'; g.fillRect(0, 0, w, 12); g.fillStyle = '#aab2c2'; g.fillRect(0, h - 6, w, 6); }, 16);
    const fm = new THREE.MeshStandardMaterial({ map: ft, roughness: 0.6, emissive: 0xffffff, emissiveMap: ft, emissiveIntensity: 0.42, side: THREE.DoubleSide });
    const BR = 6, BY = RY + 3;   // bullnose radius / height where the curve starts
    band(oa + 1, ob + 1, GY, oa + 3.5, ob + 3.5, BY, fm);
    // soffit under the fascia (dark) so the columns read as tucked underneath
    band(oa - 4, ob - 4, GY, oa + 1, ob + 1, GY, new THREE.MeshStandardMaterial({ color: 0x9aa3b4, roughness: 0.9, side: THREE.DoubleSide }));
    // roof ring: inner opening sweeps in along the near side (the Al-Awwal Park "swoosh"), rising toward the pitch
    const W0 = RD - 9, wrap = d => ((d % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI, gs = (t, c, w) => Math.exp(-((wrap(t - c) / w) ** 2)), sweep = t => 24 * gs(t, Math.PI / 2 - 0.55, 0.62) + 6 * gs(t, Math.PI / 2 + 0.9, 0.5);
    const inner = t => pt(A0 + W0 - sweep(t), B0 + W0 - sweep(t), t);
    const roofStrip = (fa, fb, mat, seg = 320) => { const v = [], ix = []; for (let k = 0; k <= seg; k++) { const t = (k / seg) * Math.PI * 2, a = fa(t), b = fb(t); v.push(a[0], a[1], a[2], b[0], b[1], b[2]); if (k < seg) { const o = k * 2; ix.push(o, o + 2, o + 1, o + 1, o + 2, o + 3); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); S.add(m); return m; };
    const roofM = new THREE.MeshStandardMaterial({ color: 0xe6eaf1, roughness: 0.6, metalness: 0.05, emissive: 0x6070a0, emissiveIntensity: 0.08, side: THREE.DoubleSide });
    roofStrip(t => { const [x, z] = pt(oa + 3.5 - BR, ob + 3.5 - BR, t); return [x, BY + BR, z]; }, t => { const [x, z] = inner(t); return [x, RY + 13 - sweep(t) * 0.06, z]; }, roofM);
    // inner lip + lights follow the sweep
    roofStrip(t => { const [x, z] = inner(t); return [x, RY + 13 - sweep(t) * 0.06, z]; }, t => { const [x, z] = inner(t); return [x, RY + 10.5 - sweep(t) * 0.06, z]; }, new THREE.MeshStandardMaterial({ color: 0xcfd5df, roughness: 0.7, side: THREE.DoubleSide }));
    const lp = []; for (let s2 = 0; s2 <= 240; s2++) { const t = (s2 / 240) * Math.PI * 2, [x, z] = inner(t); lp.push(new THREE.Vector3(x * 0.995, RY + 10.6 - sweep(t) * 0.06, z * 0.995)); }
    S.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lp, true), 300, 0.35, 5, true), new THREE.MeshStandardMaterial({ color: 0xfff6d8, emissive: 0xfff3c8, emissiveIntensity: 1.2, toneMapped: false })));
    { const fh = BY - GY, scr = new THREE.Mesh(new THREE.BoxGeometry(0.6, fh * 0.82, 30), new THREE.MeshStandardMaterial({ color: 0x0b0e16, roughness: 0.3, metalness: 0.2 }));
      scr.position.set(oa + 2.9, GY + fh * 0.5, -10); scr.rotation.z = -Math.atan2(2.5, fh); S.add(scr); }
    // seamless bullnose: one quarter-round from the fascia up into the roof (no pipe, no ledge)
    { const bm = new THREE.MeshStandardMaterial({ color: 0xe6eaf1, roughness: 0.55, metalness: 0.05, emissive: 0x6070a0, emissiveIntensity: 0.08, side: THREE.DoubleSide });
      const n = 14, P = []; for (let k = 0; k <= n; k++) { const f = (k / n) * Math.PI / 2; P.push([3.5 - BR + BR * Math.cos(f), BY + BR * Math.sin(f)]); }
      const sg = 320, v = [], ix = []; for (let i = 0; i <= sg; i++) { const t = (i / sg) * Math.PI * 2; for (let k = 0; k <= n; k++) { const [x, z] = pt(oa + P[k][0], ob + P[k][0], t); v.push(x, P[k][1], z); if (i < sg && k < n) { const o = i * (n + 1) + k, q = o + n + 1; ix.push(o, q, o + 1, o + 1, q, q + 1); } } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals(); S.add(new THREE.Mesh(g, bm)); }
    if (this.lights) this.lights.forEach((sp, k) => { const t = (k / this.lights.length) * Math.PI * 2, [x, z] = inner(t); sp.position.set(x * 0.99, RY + 10 - sweep(t) * 0.06, z * 0.99); sp.scale.setScalar(6); });

    // main stand: light-grey block, paired green window slits, vents at the base, plant on the roof deck
    const mt = tex(1024, 256, (g, w, h) => { g.fillStyle = '#dde1e8'; g.fillRect(0, 0, w, h);
      const slit = x => { g.fillStyle = '#c3c9d3'; g.fillRect(x - 3, 52, 22, 138); g.fillStyle = '#3f8079'; g.fillRect(x, 56, 16, 130); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x, 56, 4, 130); };
      [70, 118, 420, 480, 540, 860, 908].forEach(slit);
      g.fillStyle = '#2c3446'; [[60, 120], [380, 140], [600, 120], [840, 120]].forEach(([x, wd]) => g.fillRect(x, h - 30, wd, 8));
      g.fillStyle = '#c8cdd6'; g.fillRect(0, h - 12, w, 12); });
    const plain = new THREE.MeshStandardMaterial({ color: 0xd9dde5, roughness: 0.75 }), deckM = new THREE.MeshStandardMaterial({ color: 0xb9bfca, roughness: 0.85 }),
      front = new THREE.MeshStandardMaterial({ map: mt, roughness: 0.75, emissive: 0xffffff, emissiveMap: mt, emissiveIntensity: 0.08 });
    const BW = 74, BH = BY - 7, BD = 22, BX = -30, BZ = ob + 7, FZ = ob + 3.5;   // FZ = face of the fascia
    const box = new THREE.Mesh(new THREE.BoxGeometry(BW, BH, BD), [plain, plain, deckM, plain, front, plain]);
    box.position.set(BX, BH / 2 - 1.2, BZ); S.add(box);
    const TY = BH - 1.2;   // roof deck height
    // parapet round the deck
    for (const [w, d, x, z] of [[BW, 0.8, 0, BD / 2 - 0.4], [0.8, BD, -BW / 2 + 0.4, 0], [0.8, BD, BW / 2 - 0.4, 0]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 1.4, d), plain); m.position.set(BX + x, TY + 0.7, BZ + z); S.add(m); }
    // dark open concourse at the back of the deck, with the roof truss over it
    const dk = new THREE.Mesh(new THREE.BoxGeometry(BW - 2, BY + 2 - TY, 3), new THREE.MeshStandardMaterial({ color: 0x161b27, roughness: 0.9 })); dk.position.set(BX, (BY + 2 + TY) / 2, FZ + 1.2); S.add(dk);
    const trc = tex(1024, 64, (g, w, h) => { g.fillStyle = '#141925'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4a5368'; g.lineWidth = 3; g.beginPath(); for (let x = 0; x < w; x += 32) { g.moveTo(x, 4); g.lineTo(x + 16, h - 4); g.lineTo(x + 32, 4); } g.moveTo(0, 4); g.lineTo(w, 4); g.moveTo(0, h - 4); g.lineTo(w, h - 4); g.stroke(); });
    const trs = new THREE.Mesh(new THREE.PlaneGeometry(BW - 2, 2.4), new THREE.MeshStandardMaterial({ map: trc, transparent: false, side: THREE.DoubleSide, roughness: 0.8 })); trs.position.set(BX, BY - 0.4, FZ + 2.9); S.add(trs);
    for (let k = 0; k < 9; k++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.6, 6, 0.6), new THREE.MeshStandardMaterial({ color: 0x2a3142 })); c.position.set(BX - BW / 2 + 4 + k * ((BW - 8) / 8), TY + 3, FZ + 2.95); S.add(c); }
    // yellow seats peeking out at the left end, under the roof
    const ys = new THREE.Mesh(new THREE.BoxGeometry(16, 3, 4), new THREE.MeshStandardMaterial({ color: 0xf2cf2a, emissive: 0x7a6400, emissiveIntensity: 0.3 })); ys.position.set(BX - BW / 2 + 10, TY + 3.2, FZ + 3.2); ys.rotation.x = -0.5; S.add(ys);
    // rooftop plant: boxes and round vents
    for (const [x, z, w, h, d] of [[-33, 2, 5, 3.4, 4], [-14, -1, 6, 3.6, 5], [16, 3, 7, 4, 5.5], [30, 6, 4, 3, 4], [-30, 7, 4, 3, 3.5]]) { const u = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plain); u.position.set(BX + x, TY + h / 2, BZ + z); S.add(u); }
    const ventM = new THREE.MeshStandardMaterial({ color: 0x3a4152, roughness: 0.8 });
    for (let k = 0; k < 12; k++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.6, 12), ventM); v.position.set(BX - 22 + k * 3.6 + (k > 5 ? 6 : 0), TY + 0.3, BZ + (k % 2 ? 0.5 : -2)); S.add(v); }
    // stairs from the concourse down to the podium on the open sides
    const stM = new THREE.MeshStandardMaterial({ color: 0xc3c9d4, roughness: 0.8 });
    for (const t of [0.25, 0.6, -0.25, -0.6, Math.PI + 0.3, Math.PI - 0.3, -Math.PI / 2 + 0.4, -Math.PI / 2 - 0.4]) {
      const [x, z] = pt(oa + 2, ob + 2, t), [nx, nz] = (() => { const gx = Math.sign(x) * Math.abs(x / (oa + 2)) ** (N - 1) / (oa + 2), gz = Math.sign(z) * Math.abs(z / (ob + 2)) ** (N - 1) / (ob + 2), l = Math.hypot(gx, gz); return [gx / l, gz / l]; })();
      for (let k = 0; k < 5; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(5, 0.5, 1.4), stM); st.position.set(x + nx * k * 1.4, -1.2 + (4 - k) * 0.5, z + nz * k * 1.4); st.rotation.y = Math.atan2(nx, nz); S.add(st); }
    }
    // ---- detail pass ----
    // roof panel seams radiating from the fascia to the inner edge
    if (false) { const ln = []; const n = 132; for (let k = 0; k < n; k++) { const t = (k / n) * Math.PI * 2, [x1, z1] = pt(oa + 3.2, ob + 3.2, t), [x2, z2] = inner(t), y2 = RY + 13.05 - sweep(t) * 0.06; ln.push(x1, RY + 9.15, z1, x2, y2 + 0.05, z2); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(ln, 3)); S.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xb9c1d0, transparent: true, opacity: 0.6 }))); }
    // darker band on the roof just behind the inner edge (underside shading read from above)
    roofStrip(t => { const [x, z] = inner(t); return [x, RY + 13.08 - sweep(t) * 0.06, z]; }, t => { const [x, z] = pt(A0 + W0 - sweep(t) + 5, B0 + W0 - sweep(t) + 5, t); return [x, RY + 12.85 - sweep(t) * 0.06, z]; }, new THREE.MeshStandardMaterial({ color: 0xe6eaf1, roughness: 0.6, emissive: 0x6070a0, emissiveIntensity: 0.08, side: THREE.DoubleSide }));
    // LED ad boards ring the pitch
    { const c = document.createElement('canvas'); c.width = 1024; c.height = 32; const g = c.getContext('2d'); g.fillStyle = '#0b1640'; g.fillRect(0, 0, 1024, 32);
      const words = ['NASSR', 'AL-AWWAL PARK', 'NASSR CLUB', 'HUMAIN', 'SAHL']; let x = 6; g.font = 'italic 900 22px Archivo, Arial'; g.textBaseline = 'middle';
      for (let k = 0; x < 1024; k++) { const w = words[k % words.length], bg = k % 2 ? '#1746c7' : '#0b1640'; const tw = g.measureText(w).width + 28; g.fillStyle = bg; g.fillRect(x, 0, tw, 32); g.fillStyle = k % 2 ? '#ffffff' : '#ffdf00'; g.fillText(w, x + 14, 17); x += tw; }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping;
      const bm = new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.9, toneMapped: false, side: THREE.DoubleSide });
      const PW = 57.5, PH = 38.5, H = 1.3; const sides = [[0, PH, 2 * PW, 0], [0, -PH, 2 * PW, Math.PI], [PW, 0, 2 * PH, Math.PI / 2], [-PW, 0, 2 * PH, -Math.PI / 2]];
      for (const [x0, z0, L, ry] of sides) { const tt = t.clone(); tt.repeat.set(L / 60, 1); tt.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(L, H), bm.clone()); m.material.map = tt; m.material.emissiveMap = tt; m.position.set(x0, H / 2, z0); m.rotation.y = ry; S.add(m); } }
    // goals + dugouts
    { const wm = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.4 });
      for (const sx of [-1, 1]) { const X = sx * 52.6; const post = (z) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.44, 6), wm); m.position.set(X, 1.22, z); S.add(m); }; post(-3.66); post(3.66);
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 7.32, 6), wm); bar.rotation.x = Math.PI / 2; bar.position.set(X, 2.44, 0); S.add(bar);
        const net = new THREE.Mesh(new THREE.BoxGeometry(2, 2.44, 7.32), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, depthWrite: false })); net.position.set(X + sx * 1, 1.22, 0); S.add(net); }
      for (const dx of [-12, 12]) { const d = new THREE.Mesh(new THREE.BoxGeometry(9, 1.6, 2.2), new THREE.MeshStandardMaterial({ color: 0x1746c7, emissive: 0x1746c7, emissiveIntensity: 0.35, transparent: true, opacity: 0.85 })); d.position.set(dx, 0.8, 36.6); S.add(d); } }
    // paved podium: grid paving, walkways to the gates, lamp posts
    { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#cdd3de'; g.fillRect(0, 0, 256, 256);
      g.strokeStyle = 'rgba(110,120,140,0)'; g.lineWidth = 2; for (let i = 0; i <= 256; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); }
      const pv = new THREE.CanvasTexture(c); pv.wrapS = pv.wrapT = THREE.RepeatWrapping; pv.repeat.set(1 / 16, 1 / 16); pv.colorSpace = THREE.SRGBColorSpace;
      const pg = new THREE.ShapeGeometry(shape(oa + 24.4, ob + 28.4, 200, 14)); pg.rotateX(-Math.PI / 2);
      const pm = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ map: pv, roughness: 0.9 })); pm.position.y = -0.98; S.add(pm);
      const wk = new THREE.MeshStandardMaterial({ color: 0xe3e7ee, roughness: 0.85 });
      if (false) for (const t of [0, Math.PI, -Math.PI / 2, Math.PI / 2 + 0.75, -0.6, 0.6, Math.PI - 0.6, Math.PI + 0.6]) { const [x1, z1] = pt(oa + 1, ob + 1, t), [x2, z2] = ptN(oa + 24, ob + 28, t, 14); const L = Math.hypot(x2 - x1, z2 - z1); const m = new THREE.Mesh(new THREE.BoxGeometry(6, 0.12, L), wk); m.position.set((x1 + x2) / 2, -0.9, (z1 + z2) / 2); m.rotation.y = Math.atan2(x2 - x1, z2 - z1); S.add(m); }
      const lg = (() => { const c2 = document.createElement('canvas'); c2.width = c2.height = 64; const x = c2.getContext('2d'); const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,240,200,1)'); gr.addColorStop(.4, 'rgba(255,220,140,.35)'); gr.addColorStop(1, 'rgba(255,220,140,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c2); })();
      const poleM = new THREE.MeshStandardMaterial({ color: 0x8c97b5, metalness: 0.6, roughness: 0.4 });
      if (false) for (let k = 0; k < 44; k++) { const t = (k / 44) * Math.PI * 2, [x, z] = ptN(oa + 16, ob + 19, t, 8); if (z > ob - 2 && x > -74 && x < 14) continue;
        const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 6, 6), poleM); pl.position.set(x, 2, z); S.add(pl);
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: lg, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.position.set(x, 5.2, z); sp.scale.setScalar(7); S.add(sp); } }
    // soft contact shadow so the bowl sits on the podium
    { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const gr = g.createRadialGradient(128, 128, 60, 128, 128, 128); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
      const m = new THREE.Mesh(new THREE.PlaneGeometry((oa + 12) * 2, (ob + 12) * 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = -0.92; S.add(m);
      const cs = new THREE.Mesh(new THREE.ShapeGeometry(shape(oa + 6, ob + 6, 160, N)), new THREE.MeshBasicMaterial({ color: 0x1a2030, transparent: true, opacity: 0.28, depthWrite: false })); cs.rotation.x = -Math.PI / 2; cs.position.set(-12, -0.9, 10); S.add(cs); }
    // AL NASSR FC in dark seats across the left end stand, like the real bowl
    { const k0 = 1, k1 = 13, y0 = 1.2 + 17 * 0.78 + 7 + k0 * 1.05, y1 = 1.2 + 17 * 0.78 + 7 + k1 * 1.05, d0 = 17 * 1.55 + 5 + k0 * 1.5, d1 = 17 * 1.55 + 5 + k1 * 1.5;
      const run = d1 - d0, rise = y1 - y0, L = Math.hypot(run, rise), Wd = 74;
      const c = document.createElement('canvas'); c.width = 2048; c.height = Math.round(2048 * L / Wd); const g = c.getContext('2d');
      g.fillStyle = '#0d1226'; let fs = Math.round(c.height * 0.8); g.font = 'italic 900 ' + fs + 'px Archivo, Arial'; const mw = g.measureText('AL NASSR FC').width; if (mw > c.width * 0.94) { fs = Math.floor(fs * c.width * 0.94 / mw); g.font = 'italic 900 ' + fs + 'px Archivo, Arial'; } g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('AL NASSR FC', 1024, c.height * 0.53);
      const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(Wd, L), new THREE.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      const u = new THREE.Vector3(0, 0, -1), v = new THREE.Vector3(-run, rise, 0).normalize(), n = new THREE.Vector3().crossVectors(u, v);
      pl.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(u, v, n));
      pl.position.set(-(A0 + (d0 + d1) / 2), (y0 + y1) / 2 + 1.15, -6); S.add(pl); }
    // soft glow under the bowl so the model sits in the night
    const gc = document.createElement('canvas'); gc.width = gc.height = 128; const gg = gc.getContext('2d'); const gr = gg.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(82,121,232,.55)'); gr.addColorStop(1, 'rgba(82,121,232,0)'); gg.fillStyle = gr; gg.fillRect(0, 0, 128, 128);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(420, 360), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false })); glow.rotation.x = -Math.PI / 2; glow.position.y = -10.8; S.add(glow);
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
    const sh = +(this.mount.dataset.shift || 0), mp = this.mount.dataset.map ? this.mount.dataset.map.split(',').map(Number) : null, sc = +(this.slide.dataset.cur || 0), raw = mp ? (mp[sc] ?? sc + sh) : sc + sh, t = this.time, cur = Math.max(1, raw), vis = raw >= 1;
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


/* [data-vseat] = 180° live stream from a camera fitted to an empty pitchside premium seat */
class VSeat extends Field {
  constructor(mount) {
    super(mount); this.buildModel(); this.slide = mount.closest('.slide');
    const S = this.scene; this.pl = [];
    const body = new THREE.CapsuleGeometry(0.6, 1.4, 4, 8); body.translate(0, 1.3, 0);
    const mY = new THREE.MeshStandardMaterial({ color: 0xffd21a, emissive: 0x6a5400, emissiveIntensity: 0.45 }), mW = new THREE.MeshStandardMaterial({ color: 0xf2f4fa, emissive: 0x3a3f55, emissiveIntensity: 0.35 });
    const form = [[-50, 0], [-36, -22], [-37, -7], [-37, 8], [-36, 23], [-20, -15], [-21, 1], [-19, 16], [-6, -26], [-8, 0], [-6, 25]];
    for (const side of [1, -1]) form.forEach(([x, z]) => { const m = new THREE.Mesh(body, side > 0 ? mY : mW); m.userData = { hx: side * x * 0.95, hz: side * z * 0.95, ph: Math.random() * 6.28, sp: 0.35 + Math.random() * 0.5, amp: 3 + Math.random() * 4 }; S.add(m); this.pl.push(m); });
    this.ball = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.6 })); S.add(this.ball);
    const L = new THREE.PointLight(0xfff4dc, 1.3, 0, 0); L.position.set(0, 90, 0); S.add(L);
    this.cam.fov = 60; this.cam.near = 0.3; this.cam.updateProjectionMatrix();
    this.drag = 0; this.dv = 0; let x0 = null;
    mount.addEventListener('pointerdown', e => { x0 = e.clientX; mount.setPointerCapture(e.pointerId); });
    mount.addEventListener('pointermove', e => { if (x0 == null) return; this.drag = Math.max(-1.2, Math.min(1.2, this.drag - (e.clientX - x0) * 0.004)); x0 = e.clientX; });
    mount.addEventListener('pointerup', () => { x0 = null; });
  }
  frame() {
    if (!slideOn(this.mount)) return;
    const dt = Math.min(this.clock.getDelta(), 0.05); this.time += reduced ? 0 : dt; const t = this.time;
    const bx = Math.sin(t * 0.23) * 32 + Math.sin(t * 0.61) * 8, bz = Math.sin(t * 0.37) * 18;
    this.ball.position.set(bx, 0.5 + Math.abs(Math.sin(t * 2.2)) * 0.7, bz);
    for (const m of this.pl) { const u = m.userData; m.position.set(u.hx + (bx - u.hx) * 0.25 + Math.sin(t * u.sp + u.ph) * u.amp, 0, u.hz + (bz - u.hz) * 0.2 + Math.cos(t * u.sp * 0.8 + u.ph) * u.amp * 0.6); }
    this.drag *= 0.995;
    const yaw = Math.max(-1.1, Math.min(1.1, Math.sin(t * 0.16) * 0.62 + this.drag));
    this.cam.position.set(0, 9, -46);
    this.cam.lookAt(Math.sin(yaw) * 70, -2, -46 + Math.cos(yaw) * 70);
    if (this.slide) this.slide.style.setProperty('--yaw', (yaw * 57.3).toFixed(1) + 'deg');
    this.r.render(this.scene, this.cam);
  }
}

/* [data-vbowl] = the stadium behind the virtual-seat slide: glowing 180° camera seats on the far front row */
class VBowl extends Field {
  constructor(mount) {
    super(mount); this.buildModel(); this.slide = mount.closest('.slide');
    const S = this.scene; this.cams = [];
    const gc = document.createElement('canvas'); gc.width = gc.height = 64; const g = gc.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,235,120,1)'); gr.addColorStop(0.35, 'rgba(255,223,0,.5)'); gr.addColorStop(1, 'rgba(255,223,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const gt = new THREE.CanvasTexture(gc), bm = new THREE.MeshStandardMaterial({ color: 0x0d1220, roughness: 0.4, metalness: 0.5 }), lm = new THREE.MeshBasicMaterial({ color: 0xffdf00, toneMapped: false });
    for (let k = -3; k <= 3; k++) {
      const x = k * 14, z = -45.2, grp = new THREE.Group(); grp.position.set(x, 1.6, z);
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.2, 1.2), bm); body.position.y = 0.8; grp.add(body);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.5, 16), lm); lens.rotation.x = Math.PI / 2; lens.position.set(0, 0.8, 0.8); grp.add(lens);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: gt, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); sp.position.y = 1; sp.scale.setScalar(k === 0 ? 14 : 8); grp.add(sp);
      S.add(grp); this.cams.push({ grp, sp, k });
    }
    this.v = new THREE.Vector3();
  }
  frame() {
    if (!slideOn(this.mount)) return;
    const dt = Math.min(this.clock.getDelta(), 0.05); this.time += reduced ? 0 : dt; const t = this.time;
    const a = Math.PI / 2 + Math.sin(t * 0.1) * 0.16;
    this.cam.fov = 40; this.cam.updateProjectionMatrix();
    this.cam.position.set(Math.cos(a) * 330, 300, Math.sin(a) * 330); this.cam.lookAt(0, -70, 10); this.cam.updateMatrixWorld();
    for (const c of this.cams) { const p = 0.5 + 0.5 * Math.sin(t * 2.6 + c.k); c.sp.material.opacity = c.k === 0 ? 0.75 + p * 0.25 : 0.45 + p * 0.3; }
    const W = this.mount.clientWidth || 1920, H = this.mount.clientHeight || 1080;
    this.v.set(0, 3.4, -45.2).project(this.cam);
    if (this.slide) { this.slide.style.setProperty('--mx', ((this.v.x + 1) / 2 * W).toFixed(1) + 'px'); this.slide.style.setProperty('--my', ((1 - this.v.y) / 2 * H).toFixed(1) + 'px'); const ln = this.slide.querySelector('.vlink'); if (ln) ln.setAttribute('d', `M${((this.v.x + 1) / 2 * W).toFixed(1)} ${((1 - this.v.y) / 2 * H).toFixed(1)} L960 360`); }
    this.r.render(this.scene, this.cam);
  }
}

const KINDS = [['[data-phone3d]', FlipPhone], ['[data-field]', Field], ['[data-seatnav]', SeatNav], ['[data-findseat]', FindSeat], ['[data-seqseat]', SeqSeat], ['[data-vseat]', VSeat], ['[data-vbowl]', VBowl]];
const make = (m, C) => { try { return new C(m); } catch (e) { console.error(e); if (C === FlipPhone) m.classList.add('failed'); return null; } };
const kill = (o) => {
  o.dead = true; const r = o.renderer || o.r;
  r.setAnimationLoop(null); clearInterval(o.iv); if (o.ro) o.ro.disconnect();
  if (o.onPtr) removeEventListener('pointermove', o.onPtr);
  if (o.onStep && o.slideEl) o.slideEl.removeEventListener('deckstep', o.onStep);
  (o.scene || o.S).traverse((x) => { if (x.geometry) x.geometry.dispose(); if (x.material) [].concat(x.material).forEach((m) => { for (const k in m) if (m[k] && m[k].isTexture) m[k].dispose(); m.dispose(); }); });
  if (MOBILE) for (const k in texCache) delete texCache[k]; /* phones: drop cached screen images so memory does not pile up */
  r.dispose(); r.forceContextLoss(); r.domElement.remove(); o.mount.classList.remove('ready');
};
for (const [sel, C] of KINDS) document.querySelectorAll(sel).forEach((m) => {
  const s = m.closest('.slide');
  if (MOBILE && !s?.classList.contains('aiz')) return; /* phones: no 3D except the AI slide, other slides show a picture instead */
  if (!s) { make(m, C); return; }
  if (!MOBILE) { /* desktop: build the current/next slides' 3D now, the rest one by one after the first slide is up */
    const S = [...document.querySelectorAll('.slide')], k = S.indexOf(s), cur = () => Math.max(0, S.findIndex((x) => x.classList.contains('on')));
    let done = false, mo = null; const go = () => { if (!done) { done = true; if (mo) mo.disconnect(); make(m, C); } };
    if (k <= cur() + 1 || location.search.includes('shot')) { go(); return; }
    mo = new MutationObserver(() => { if (Math.abs(k - cur()) <= 2) go(); }); S.forEach((x) => mo.observe(x, { attributes: true, attributeFilter: ['class'] }));
    const later = () => setTimeout(go, 2500 + 900 * k);
    if (document.readyState === 'complete') later(); else addEventListener('load', later);
    return;
  }
  let inst = null, t = null;
  const sync = () => {
    if (s.classList.contains('on')) { clearTimeout(t); t = null; if (!inst) inst = make(m, C); }
    else if (inst && !t) t = setTimeout(() => { t = null; if (inst && !s.classList.contains('on')) { kill(inst); inst = null; } }, 900);
  };
  new MutationObserver(sync).observe(s, { attributes: true, attributeFilter: ['class'] }); sync();
});
