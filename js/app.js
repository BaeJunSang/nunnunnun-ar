import * as THREE from 'three';
import { createLiving, loadLiving } from './living.js';
import { cleanName, nameHash, readName } from './story.js';

const ASPECT = 789 / 1168;
const $ = (id) => document.getElementById(id);
const show = (id, on = true) => { $(id).hidden = !on; };
const DBG = new URLSearchParams(location.search);

$('name').value = readName(location.hash);
const assetsReady = loadLiving();
assetsReady.catch(() => {});   // 실패는 begin()에서 알린다

$('begin').addEventListener('click', () => begin(false));
$('view').addEventListener('click', () => begin(true));
$('name-form').addEventListener('submit', (e) => { e.preventDefault(); $('name').blur(); });
if (DBG.has('view')) begin(true);   // ?view 로 들어오면 엽서 없이 바로 재생(팀 공유용 링크)

async function begin(noMarker) {
  const name = cleanName($('name').value);
  // 아이폰은 기울기 센서를 버튼을 누른 그 순간에만 허락받을 수 있다
  const tilt = noMarker && typeof DeviceOrientationEvent !== 'undefined'
    ? (DeviceOrientationEvent.requestPermission ? DeviceOrientationEvent.requestPermission().then((r) => r === 'granted', () => false) : Promise.resolve(true))
    : Promise.resolve(false);
  history.replaceState(null, '', location.pathname + location.search + (name ? nameHash(name) : ''));
  for (const a of document.querySelectorAll('a[data-name]')) a.href = a.getAttribute('href').split('#')[0] + (name ? nameHash(name) : '');
  show('start', false); show('loading');
  if (noMarker) $('loading-text').textContent = '장면을 준비하고 있습니다';
  let assets;
  try {
    [assets] = await Promise.all([assetsReady, ...['800', '700'].map((w) => document.fonts.load(`${w} 64px "Noto Serif KR"`, name + '에게눈처럼쌓인마음을전해보세요').catch(() => {}))]);
  } catch (err) {
    console.error(err); $('loading-text').textContent = '그림을 불러오지 못했습니다'; $('loading-hint').textContent = '연결 상태를 확인하고 페이지를 새로 고쳐 주세요.';
    return;
  }
  if (noMarker) return startFallback(assets, name, await tilt);
  try { await startAR(assets, name); }
  catch (err) { console.warn('AR unavailable, fallback:', err); $('ar').replaceChildren(); startFallback(assets, name, false); }
}

function loop(renderer, scene, camera, story, isRunning, beforeRender) {
  let last = performance.now();
  renderer.setAnimationLoop((now = performance.now()) => {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (isRunning()) {
      story.update(dt);
      if (story.done && $('end').hidden) { show('end'); show('lost', false); }
    }
    if (beforeRender) beforeRender(now);
    renderer.render(scene, camera);
  });
}

async function startAR(assets, name) {
  const { MindARThree } = await import('mindar-image-three');
  const mind = new MindARThree({
    container: $('ar'), imageTargetSrc: 'assets/postcard.mind',
    uiScanning: 'no', uiLoading: 'no', uiError: 'no', filterMinCF: 0.0005, filterBeta: 10, warmupTolerance: 3, missTolerance: 8,
  });
  const { renderer, scene, camera } = mind;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  const anchor = mind.addAnchor(0);
  let story = null, found = false;
  // 엽서를 놓치면 장면도 멈췄다가, 다시 잡으면 이어 간다
  anchor.onTargetFound = () => { story ??= createLiving(anchor.group, assets, name); found = true; show('guide', false); show('lost', false); };
  anchor.onTargetLost = () => { found = false; if (story && !story.done) show('lost'); };
  await mind.start();
  show('loading', false); show('guide');
  const proxy = { update: (dt) => story.update(dt), get done() { return story.done; }, restart: () => story.restart() };
  loop(renderer, scene, camera, proxy, () => found && !!story);
  bindEnd(proxy);
}

function startFallback(assets, name, tilt) {
  show('loading', false); show('guide', false);
  show('mode-badge');
  let tilting = false;   // 센서 값이 실제로 들어온 뒤에만 기울기 안내로 바꾼다(센서 없는 기기)
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, stencil: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  $('ar').classList.add('stage'); $('ar').appendChild(renderer.domElement);
  const scene = new THREE.Scene();   // 배경은 #ar의 CSS 그라데이션
  const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.01, 10);
  // 엽서를 정면에서. 천천히 좌우로 흔들리고, 끌거나 휴대폰을 기울이면 창 속 깊이가 보인다.
  const view = { yaw: +DBG.get('yaw') || 0, pitch: +DBG.get('pitch') || 0, dragYaw: 0, dragPitch: 0, tiltYaw: 0, tiltPitch: 0, dist: 1, lookY: 0 };
  const still = DBG.has('yaw') || DBG.has('seek');
  const fit = () => {
    camera.aspect = innerWidth / innerHeight;
    const tan = Math.tan(THREE.MathUtils.degToRad(20)), portrait = camera.aspect < 1;
    // 세로 화면: 엽서 폭을 화면에 꽉 채우고, 끝 화면 시트에 가리지 않게 위쪽에 둔다
    view.dist = portrait ? 0.53 / (tan * camera.aspect) : Math.max(0.62 / (tan * camera.aspect), 1.0);
    view.lookY = portrait ? -0.36 * tan * view.dist : -0.02;
    camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight);
  };
  const place = (time) => {
    const d2r = THREE.MathUtils.degToRad, clamp = THREE.MathUtils.clamp, sway = still || tilting ? 0 : 9 * Math.sin(time * 0.0004);
    const yaw = d2r(clamp(view.yaw + sway + view.dragYaw + view.tiltYaw, -32, 32)), pitch = d2r(clamp(view.pitch + view.dragPitch + view.tiltPitch, -24, 24));
    camera.position.set(Math.sin(yaw) * Math.cos(pitch) * view.dist, Math.sin(pitch) * view.dist + view.lookY, Math.cos(yaw) * Math.cos(pitch) * view.dist);
    camera.lookAt(0, view.lookY, 0);
  };
  let drag = null;
  renderer.domElement.style.touchAction = 'none';
  renderer.domElement.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw: view.dragYaw, pitch: view.dragPitch }; });
  addEventListener('pointermove', (e) => { if (!drag) return; view.dragYaw = drag.yaw - (e.clientX - drag.x) * 0.18; view.dragPitch = drag.pitch + (e.clientY - drag.y) * 0.14; });
  addEventListener('pointerup', () => { drag = null; }); addEventListener('pointercancel', () => { drag = null; });
  if (tilt) {
    let base = null;   // 처음 쥔 자세를 기준으로 삼는다
    addEventListener('deviceorientation', (e) => {
      if (e.beta == null || e.gamma == null) return;
      if (!tilting) { tilting = true; $('mode-badge').textContent = '엽서 없이 보기 · 휴대폰을 기울여 보세요'; }
      base ??= { b: e.beta, g: e.gamma };
      view.tiltYaw = -(e.gamma - base.g) * 0.9; view.tiltPitch = (e.beta - base.b) * 0.7;
    });
  }
  fit(); addEventListener('resize', fit);
  const story = createLiving(scene, assets, name);
  const seek = +DBG.get('seek');   // 점검용: ?seek=12 이면 12초 장면에서 멈춘다. ?seek=0 은 첫 화면
  if (DBG.has('seek')) for (let k = 0; k < seek * 10; k++) story.update(0.1);
  loop(renderer, scene, camera, story, () => !DBG.has('seek'), place);
  bindEnd(story);
}

function bindEnd(story) {
  $('replay').onclick = () => { story.restart(); show('end', false); show('save-note', false); };
  $('save').onclick = () => show('save-note');
}
