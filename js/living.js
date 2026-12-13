// 새벽안개 우표가 살아 움직이는 장면.
// 좌표(MindAR 앵커와 같음): 엽서 폭 1, 높이 = aspect, 원점 중앙, 위 = +y, 보는 사람 쪽 = +z.
// 우표 그림 창 안은 깊이를 가진 상자다. 배경 눈밭이 가장 깊고(z = -DEPTH) 트리, 썰매, 앞 가지(z = 0) 순이다.
// 창 밖으로 나간 부분은 스텐실로 잘라 낸다. 0초 화면은 인쇄본과 같다(모든 층이 z = 0, 효과 0).
// 에셋과 좌표는 tools/build_living.py 가 만든다(assets/living/).
import * as THREE from 'three';
import { DURATION, messageLines } from './story.js';

const BASE = 'assets/living/';
const DEPTH = 0.07;          // 배경 눈밭 깊이(엽서 폭 단위, 약 10mm)
const VIEW = 1.4;            // 깊어진 층의 크기 보정에 쓰는 보통 관람 거리
const INK = '#3a3468', PAPER = '#fbf6ee';
const TRAVEL = [0.031, 0.0095];   // 썰매가 자국을 따라 트리 쪽으로 나아가는 거리

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
const win = (t, a, b) => clamp01((t - a) / (b - a));

// 그림 창 안에만 그려지는 재질
const inWindow = (m) => Object.assign(m, {
  transparent: true, depthTest: false, depthWrite: false,
  stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc,
});
const flat = (m) => Object.assign(m, { transparent: true, depthTest: false, depthWrite: false });

const POINT_VERT = `
  attribute float aSize; attribute float aSeed;
  uniform float uScale, uTime, uDepth; uniform vec3 uBox, uFall;
  varying float vSeed;
  void main() {
    vec3 p = position;
    #ifdef FALLING
      // 상자 안에서 떨어지고, 바닥에 닿으면 위에서 다시 나온다
      p.y = uBox.y * 0.5 - mod(uBox.y * 0.5 - p.y + uFall.y * (0.7 + 0.6 * aSeed) * uTime, uBox.y);
      p.x = mod(p.x + uBox.x * 0.5 + uFall.x * uTime + sin(uTime * 0.9 + aSeed * 40.0) * 0.012, uBox.x) - uBox.x * 0.5;
      p.z *= uDepth;
    #endif
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * projectionMatrix[1][1] * uScale / -mv.z;
    vSeed = aSeed;
  }`;
const POINT_FRAG = `
  uniform float uOpacity, uTime; uniform vec3 uColor;
  varying float vSeed;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float a = exp(-d * d * 3.5) * step(d, 1.0) * uOpacity;
    #ifdef FLICKER
      a *= 0.72 + 0.28 * sin(uTime * 6.0 + vSeed * 50.0) * sin(uTime * 2.3 + vSeed * 17.0);
    #endif
    gl_FragColor = vec4(uColor * a, a);
  }`;

const bufSize = new THREE.Vector2();
function points(positions, sizes, { color, defines = {}, additive = false, masked = false }) {
  const n = sizes.length, geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(Float32Array.from(sizes), 1));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(Float32Array.from({ length: n }, Math.random), 1));
  const mat = new THREE.ShaderMaterial({
    vertexShader: POINT_VERT, fragmentShader: POINT_FRAG, defines,
    uniforms: { uScale: { value: 400 }, uTime: { value: 0 }, uDepth: { value: 1 }, uOpacity: { value: 0 },
      uBox: { value: new THREE.Vector3(1, 1, 1) }, uFall: { value: new THREE.Vector3(0.012, 0.05, 0) }, uColor: { value: new THREE.Color(color) } },
    blending: additive ? THREE.AdditiveBlending : THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  });
  (masked ? inWindow : flat)(mat);
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false;
  pts.onBeforeRender = (r) => { r.getDrawingBufferSize(bufSize); mat.uniforms.uScale.value = bufSize.y / 2; };
  return pts;
}

// 상자(w, h) 안에 흩어 놓은 눈송이. z는 [z0, z1].
function snow(n, w, h, z0, z1, size, opts) {
  const pos = new Float32Array(n * 3), sizes = [];
  for (let i = 0; i < n; i++) {
    pos.set([(Math.random() - 0.5) * w, (Math.random() - 0.5) * h, z0 + Math.random() * (z1 - z0)], i * 3);
    sizes.push(size * (0.5 + Math.random()));
  }
  const p = points(pos, sizes, { color: '#ffffff', defines: { FALLING: 1 }, ...opts });
  p.material.uniforms.uBox.value.set(w, h, 1);
  return p;
}

// 메시지: 눈송이가 글자 자리에 내려앉고(0~0.5), 그 자리에 잉크가 왼쪽부터 번진다(0.35~0.85).
function makeMessage(name) {
  const W = 1400, H = 430, PW = 0.66, PH = PW * H / W;
  const [l1, l2] = messageLines(name);
  const lines = [{ text: l1, font: '800 118px "Noto Serif KR", serif', y: 150 }, { text: l2, font: '700 84px "Noto Serif KR", serif', y: 310 }];
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const group = new THREE.Group();
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), flat(new THREE.MeshBasicMaterial({ map: tex })));
  plane.renderOrder = 31; group.add(plane);
  const each = (ctx, fn) => { ctx.textBaseline = 'alphabetic'; for (const l of lines) { ctx.font = l.font; fn(l.text, (W - ctx.measureText(l.text).width) / 2, l.y); } };

  const sc = document.createElement('canvas'); sc.width = W; sc.height = H;
  const sg = sc.getContext('2d', { willReadFrequently: true }); each(sg, (t, x, y) => sg.fillText(t, x, y));
  const data = sg.getImageData(0, 0, W, H).data, targets = [];
  for (let y = 0; y < H; y += 7) for (let x = 0; x < W; x += 7) if (data[(y * W + x) * 4 + 3] > 140) targets.push([(x / W - 0.5) * PW, (0.5 - y / H) * PH]);
  const N = Math.min(targets.length, 1200), step = targets.length / Math.max(N, 1);
  const from = new Float32Array(N * 3), to = new Float32Array(N * 3), cur = new Float32Array(N * 3).fill(99), delay = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const [tx, ty] = targets[Math.floor(i * step)];
    to.set([tx, ty, 0.002], i * 3);
    from.set([tx + (Math.random() - 0.5) * 0.12 - 0.03, ty + 0.16 + Math.random() * 0.2, 0.03 + Math.random() * 0.06], i * 3);
    delay[i] = (tx / PW + 0.5) * 0.2 + Math.random() * 0.1;
  }
  const flakes = points(cur, new Array(N).fill(0.008), { color: '#ffffff' }); flakes.renderOrder = 32; group.add(flakes);

  function draw(p) {
    for (let i = 0; i < N; i++) {
      const k = clamp01((p - delay[i]) / 0.3), e = 1 - (1 - k) ** 3;
      for (let a = 0; a < 3; a++) cur[i * 3 + a] = from[i * 3 + a] + (to[i * 3 + a] - from[i * 3 + a]) * e;
      cur[i * 3] += Math.sin(p * 9 + i) * 0.006 * (1 - k);
    }
    flakes.geometry.attributes.position.needsUpdate = true;
    flakes.material.uniforms.uOpacity.value = clamp01(p / 0.05) * (1 - win(p, 0.6, 0.85));
    g.clearRect(0, 0, W, H);
    const ink = win(p, 0.35, 0.85);
    if (ink > 0) {
      g.save(); g.lineJoin = 'round'; g.strokeStyle = PAPER; g.lineWidth = 16; g.globalAlpha = 0.9;
      each(g, (t, x, y) => g.strokeText(t, x, y));
      g.globalAlpha = 1; g.fillStyle = INK; each(g, (t, x, y) => g.fillText(t, x, y));
      const e = ink * 1.3, a = Math.min(e - 0.3, 0.999), grad = g.createLinearGradient(0, 0, W, 0);
      grad.addColorStop(0, '#000'); grad.addColorStop(clamp01(a), '#000'); grad.addColorStop(clamp01(Math.max(e, a + 1e-3)), 'rgba(0,0,0,0)');
      g.globalCompositeOperation = 'destination-in'; g.fillStyle = grad; g.fillRect(0, 0, W, H); g.restore();
    }
    tex.needsUpdate = true;
  }
  return { group, draw };
}

// 에셋을 미리 읽는다. 실패하면 던진다(앱이 알림을 띄운다).
export async function loadLiving() {
  const spec = await (await fetch(BASE + 'living.json')).json();
  const loader = new THREE.TextureLoader();
  const tex = async (file) => { const t = await loader.loadAsync(BASE + file); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const [frame, mist, ...layers] = await Promise.all([tex(spec.frame), tex(spec.mist), ...spec.layers.map((l) => tex(l.file))]);
  mist.wrapS = THREE.RepeatWrapping;
  return { spec, frame, mist, layers };
}

export function createLiving(parent, assets, name) {
  const { spec } = assets, H = spec.aspect, root = new THREE.Group(); parent.add(root);
  const cx = spec.window.reduce((s, p) => s + p[0], 0) / 4, cy = spec.window.reduce((s, p) => s + p[1], 0) / 4;
  const xs = spec.window.map((p) => p[0]), ys = spec.window.map((p) => p[1]);
  const WW = Math.max(...xs) - Math.min(...xs), WH = Math.max(...ys) - Math.min(...ys);

  // 그림 창 모양을 스텐실에 적는다(틀에 살짝 겹치도록 1% 넓힌다)
  const shape = new THREE.Shape(spec.window.map(([x, y]) => new THREE.Vector2(cx + (x - cx) * 1.01, cy + (y - cy) * 1.01)));
  const mask = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({
    colorWrite: false, depthTest: false, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp }));
  mask.renderOrder = 0; root.add(mask);

  // 층: 창 가운데를 축으로 깊어지고, 깊어진 만큼 커져서 정면에서는 크기가 그대로 보인다
  const groups = {};
  spec.layers.forEach((L, i) => {
    const grp = new THREE.Group(); grp.position.set(cx, cy, 0);
    grp.userData.z = L.depth >= 0.9 ? 0 : -(1 - L.depth) * DEPTH;   // 앞 가지는 창에 붙여 둔다(잘린 가장자리가 드러나지 않게)
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(L.w, L.h), inWindow(new THREE.MeshBasicMaterial({ map: assets.layers[i] })));
    mesh.position.set(L.x - cx, L.y - cy, 0); mesh.renderOrder = 2 + i * 3;
    grp.add(mesh); grp.userData.mesh = mesh; root.add(grp); groups[L.name] = grp;
    const mine = spec.lights.filter((l) => l.layer === L.name);
    if (mine.length) {   // 촛불과 가지의 작은 등: 그림 위에 겹치는 따뜻한 빛
      const pos = new Float32Array(mine.length * 3); mine.forEach((l, k) => pos.set([l.x - cx, l.y - cy, 0], k * 3));
      const pts = points(pos, mine.map((l) => Math.min(0.07, l.r * 5)), { color: '#ffbf73', defines: { FLICKER: 1 }, additive: true, masked: true });
      pts.renderOrder = 3 + i * 3; (L.name === 'convoy' ? mesh : grp).add(pts); grp.userData.lights = pts;
    }
  });
  const convoy = groups.convoy.userData.mesh, convoyHome = convoy.position.clone();

  // 새벽안개: 트리 앞과 썰매 앞, 두 띠가 다른 빠르기로 흐른다
  const mists = [[groups.tree, 4, 0.02, 0.055, 1.25], [groups.convoy, 10, -0.075, 0.09, 1.0]].map(([grp, order, y, speed, rep]) => {
    const t = assets.mist.clone(); t.repeat.x = rep; t.needsUpdate = true;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(WW * 1.5, WH * 0.75), inWindow(new THREE.MeshBasicMaterial({ map: t, color: '#f4ecfa', opacity: 0 })));
    m.position.set(0, y, 0); m.renderOrder = order; grp.add(m);
    return { m, t, speed };
  });

  const inner = snow(380, WW * 1.3, WH * 1.3, -DEPTH, 0, 0.007, { masked: true }); inner.position.set(cx, cy, 0); inner.renderOrder = 19; root.add(inner);
  // 메시지 때 그림을 눈안개로 덮어 글자가 읽히게 한다
  const veil = new THREE.Mesh(new THREE.PlaneGeometry(WW * 1.2, WH * 1.2), inWindow(new THREE.MeshBasicMaterial({ color: '#f1e8f6', opacity: 0 })));
  veil.position.set(cx, cy, 0); veil.renderOrder = 20; root.add(veil);

  const frame = new THREE.Mesh(new THREE.PlaneGeometry(1, H), flat(new THREE.MeshBasicMaterial({ map: assets.frame })));
  frame.renderOrder = 25; root.add(frame);
  const outer = snow(150, 1.25, H + 0.35, 0.01, 0.16, 0.011, {}); outer.renderOrder = 30; root.add(outer);

  let msg = null;
  const setName = (n) => { if (msg) root.remove(msg.group); msg = makeMessage(n); msg.group.position.set(cx, cy + 0.01, 0.012); root.add(msg.group); };
  setName(name);

  let t = 0, clock = 0;
  function apply() {
    const open = ease(win(t, 0.6, 3.0));
    for (const grp of Object.values(groups)) { grp.position.z = grp.userData.z * open; grp.scale.setScalar(1 - grp.userData.z * open / VIEW); }
    const go = ease(win(t, 2.0, 15.0)), trot = Math.sin(Math.PI * win(t, 2.0, 15.0));   // 달리는 동안만 통통 튄다
    convoy.position.set(convoyHome.x + TRAVEL[0] * go, convoyHome.y + TRAVEL[1] * go + Math.abs(Math.sin(clock * 8.2)) * 0.0011 * trot, 0);
    convoy.scale.setScalar(1 - 0.04 * go); convoy.rotation.z = Math.sin(clock * 4.1) * 0.004 * trot;
    const glow = win(t, 0.5, 2.5) * (0.5 + 0.35 * win(t, 13, 16));
    for (const grp of Object.values(groups)) if (grp.userData.lights) { const u = grp.userData.lights.material.uniforms; u.uOpacity.value = glow; u.uTime.value = clock; }
    const fog = 0.42 * win(t, 1, 4.5);
    for (const { m, t: tx, speed } of mists) { m.material.opacity = fog; tx.offset.x = -clock * speed * 0.1; }
    for (const s of [inner, outer]) { s.material.uniforms.uTime.value = clock; s.material.uniforms.uOpacity.value = 0.9 * win(t, 0.3, 2.2); }
    inner.material.uniforms.uDepth.value = Math.max(open, 0.02);
    veil.material.opacity = 0.5 * win(t, 14, 16);
    msg.draw(win(t, 14.5, 19));
  }
  apply();
  return {
    update(dt) { clock += dt; t = Math.min(DURATION, t + dt); apply(); },
    get done() { return t >= DURATION; },
    restart() { t = 0; apply(); },
    setName,
  };
}
