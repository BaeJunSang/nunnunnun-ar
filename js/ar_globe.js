// 스노볼 엽서(3번, 4번)를 비추면 엽서 위에 스노볼이 팝업북처럼 일어선다: 받침이 솟고, 누워 있던 전나무와 큰 나무,
// 썰매가 차례로 일어서고, 유리 덮개(0.3초에 이미 보인다)가 닫히며 불이 켜진다(1초 안). 받침 밖으로 나가는 화환, 리본, 솔방울은 AR에서 뺀다.
// 첫 궁(1.2초)에 눈이 유리 위로 터져 나오고, 카메라가 유리 속으로 날아 들어간다: 스노볼이 화면을 채우고 카메라 화면은 어두워진다.
// 11/17 밤(r17 시안): 끝나면 바로 웹(그 밤)으로 넘어가므로 순서를 '나왔다가 들어간다'로 바꿨다(r16은 들어갔다 나와서 끝나 순서가 거꾸로였다).
// 팝업 뒤 첫 궁에 썰매가 유리를 뚫고 엽서 위로 뛰쳐나와 커지고, 스노볼 둘레를 한 바퀴 달린 뒤 다시 유리 속으로 뛰어든다.
// 카메라가 따라 들어가 숲길을 내달리는 썰매를 쫓고, 썰매가 눈 내리는 밤 속으로 멀어지면 검게 닫히며 웹 허브로 넘어간다.
// 원작 줄거리 자막(길을 나섬, 길이 지워짐, 물음)과 끝 제목은 쓰지 않는다(웹이 이어받는다).
// 11/17 밤 r19(r17 다듬기): 눈은 거리마다 크기, 빠르기, 흐림이 다르다(가까운 몇 송이만 크고 부드럽게). 숲은 무더기로, 나무마다 모양과 색이 조금씩 다르다.
// 말은 땅을 딛고 미는 동안과 공중에서 다리를 접어 내미는 동안이 다르고, 앞발이 닿을 때 몸이 내려앉는다(종이 무대 r18은 되돌림).
// 11/17 밤 r20: 썰매가 나가기 전에 유리 덮개가 위로 열리고, 돌아와 뛰어든 뒤 다시 내려와 닫힌다. 들어가는 동안 안개를 카메라 거리만큼 밀어 둬서
// 받침이 유리와 따로 놀지 않는다. 소리는 없다. 끝은 남색 종이 막 두 장이 양옆에서 가운데로 닫힌 뒤 검게, 웹으로.
// 11/17 저녁: 인형이 움직인다. 불이 켜지면 말이 걷기 시작해 썰매를 끌고(다리는 뼈대 없이 정점 셰이더로 네 박자 걸음), 두 사람은 고개를 돌린다.
// 눈보라가 셀수록 느려지고, 길이 지워지면 멈춰 서서 말은 고개를 떨군다.
// 11/17: 유리 속도 끝까지 같은 3D로 이어 그린다(예전 Cycles 렌더 레이어로 넘어가면 3D가 갑자기 납작한 2.5D로 바뀌어 보였다).
// 들어간 뒤에도 카메라는 멈추지 않고 두 사람 쪽으로 천천히 다가가며 돈다. 눈보라는 저절로 세 번 거세지고 흔들거나 누르면 앞당겨진다.
// 세 번째 뒤 "길이 지워졌습니다" 동안 촛불이 꺼지고 안개가 짙어진다(두 사람은 실루엣으로 남는다).
// 자막 세 줄(길을 나섬, 길이 지워짐, 물음) 뒤 채운 단추 하나, 또는 화면 아무 데나 누르면 검게 닫히며 웹 허브로 넘어간다. 가만히 있어도 9초 남짓에 넘어간다.
// 움직임 줄이기 설정이면 날아 들어가는 대신 어둡게 바뀐다.
// 10초 안에 엽서를 못 찾으면 스노볼 정지 화면 위로 눈이 내리고 검게 닫히며 같은 곳으로 넘어간다.
// 새 인형(toys_v3.glb: horse, sledge, master, servant)이 있으면 옛 말, 썰매, 두 사람, 멍에, 끌채를 숨기고 옛 썰매 자리에 앉힌다. 없으면 옛 인형 그대로.
// 점검용: ?sim=1 또는 ?sim=2 (4번 엽서, 11/16 저녁부터 엽서는 4번 한 장), ?sim=miss (엽서 없음) 은 카메라 대신 엽서 그림을 쓴다.
//         &seek=초 는 그 순간에서 멈추고, &stay 는 끝나도 넘어가지 않는다. &capture 는 저절로 돌지 않고 window.__step(dt)로 한 장씩 그린다(녹화용, 북은 window.__beats).
//         &tilt=도 는 휴대폰이 엽서 법선에서 기운 각도(기본 47, 0이면 정면), &zoom=배 는 안내 틀보다 가까이(1 = 엽서가 틀에 꼭 맞음).
//         &toys=경로 는 새 인형 파일 대신 다른 GLB로 시험한다. &art=폴더 는 sim 엽서 그림(card3.jpg, card4.jpg)을 그 폴더에서 읽는다(마커를 다시 만들기 전 새 엽서 시험).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const Q = new URLSearchParams(location.search);
const HUB = '_drafts_1115/proto/globe.html?from=ar';
const GLOBE_DIR = '_drafts_1115/proto/globe/';   // 허브와 같은 파일: 여기서 받아 두면 허브는 캐시에서 바로 연다
const WAIT = 10;        // 엽서를 이만큼(초) 못 찾으면 넘어간다
// 휴대폰이 엽서를 정면에 가깝게 비추면 스노볼을 뒤로 기울여 늘 조금 위에서 보이게 한다.
// 법선에서 FULL도 안쪽일 때만, 최대 MAX도. 받침 '뒤쪽' 모서리를 축으로 기울이므로 받침은 엽서 면 밑으로 내려가지 않는다.
const LEAN = { full: 40, max: 35 };
const JERK = 14;        // 흔들기 감지(m/s², 이웃한 두 측정값의 차). 폰마다 다르면 여기서 조정
const GRACE = 1.6;      // 흔드는 동안 엽서를 놓쳐도 이만큼(초)은 마지막 자리에 그대로 둔다
// compile_globe_marker.py 순서. at = 받침 가운데(엽서 폭 = 1, 가운데 원점, 위쪽 +y), s = 유리구 반지름(엽서 폭 대비).
// 받침 반지름은 1.285s = 0.27(지름은 엽서 짧은 변 0.676의 80%). 받침이 엽서 아래 가장자리에서 0.035 안쪽에 든다.
// 최종 v2 엽서(07_AR엽서/스노우볼_최종_v2)는 둘 다 왼쪽 위에 제목 묶음(x -0.44..-0.21, y 0.14..0.29), 오른쪽 위에 로고
// (3번 x 0.39..0.48, 4번 x 0.28..0.36, y 0.27..0.30). 받침 원(엽서 면)에서 제목 묶음 모서리(-0.21, 0.14)까지 0.32 넘게,
// 로고까지 0.37 넘게 떨어져 있어 겹치지 않는다. 3번은 그림 속 스노볼 가운데(가로 58% = x 0.08)에 맞췄다.
// 예전 엽서(제목 x -0.45..-0.2, y 0.23..0.29)에서도 같은 자리가 맞는다. 엽서 그림이 바뀌면 여기만 고친다
// 11/16 저녁: 엽서는 4번(유리 속으로) 한 장. 제목 묶음이 글자 B(솔뫼 김대건)로 커져 x -0.41..-0.14, y 0.12..0.31 이지만
// 받침 원(가운데 0.06, -0.03, 반지름 0.27)은 x -0.14 에서 y 0.15 까지만 올라와 제목 아래 끝(0.24)에 닿지 않는다
const CARDS = [
  { img: 'assets/globe/card_v9.jpg', mind: 'assets/globe/postcard_globe_v9.mind', plate: 'assets/globe/plate_v9.jpg', matte: 'assets/globe/matte_v9.png', at: [0.1374, -0.1359], s: 0.1749 },   // r32(11/18): plate/matte = 07_AR엽서/스노우볼_목각구도_1117/v9_재현/clean_plate.png, globe_matte.png 을 card_v9.jpg 크기(1024x692)로 줄인 것. r31(11/18): 앞면 확정 = 07_AR엽서/스노우볼_목각구도_1117/v9/앞면_옆에서.png. at/s = fit_card_globe.py --print(v9 그림에서 잰 돔 -0.0729..0.3759 위 0.2956, 받침 -0.1346..0.4234 아래 -0.295. layout_card.json 카메라 투영은 v9 돔보다 오른쪽이 0.027 넓다). v13 마커(card4.jpg, postcard_globe.mind)는 그대로 둔다
  // 예전 줄: { img: 'assets/globe/card4.jpg', mind: 'assets/globe/postcard_globe.mind', plate: null, matte: null, at: [0.1591, -0.1691], s: 0.1951 },   // r27: 앞면이 바뀌면 img, mind(마커), plate/matte(클린 플레이트), at/s만 바꾼다. 받침·화환·배치는 globe3d/card_set.json(허브와 같이 읽는다)   // 11/17 저녁: 탁자 위 스노우볼 앞면. 인쇄된 받침 가운데(가로 64.6%)에서, 비스듬히 볼 때 3D 유리가 인쇄된 유리 위에 겹치게
];
const CARD_H = 100 / 148;   // 엽서 세로(가로 = 1)
// r24: 엽서 네 변을 스노볼 뿌리 좌표로(가로 x, 앞이 +z). 스노볼 자리 at, 배율 s(엽서 단위/뿌리 단위)
const CARD_ROOT = (({ at: [ax, ay], s }) => ({ w: 1 / s, d: CARD_H / s, x: -ax / s, z: ay / s }))(CARDS[0]);
// 장면 시각(초). 팝업: 받침, 왼쪽 작은 전나무 둘, 큰 나무, 썰매 순서로 일어서고 유리 덮개가 닫힌다
// r26b 등장(사용자 11/18 "불쑥 나타나는 느낌"): 층마다 일어서는 팝업 대신 스노볼 전체가 엽서 면에서 솟는다(POP). 층은 처음부터 서 있다
const T = { base: [-0.2, -0.1], s1: [-0.2, -0.1], s2: [-0.2, -0.1], tree: [-0.2, -0.1], team: [-0.2, -0.1], lid: [-0.2, -0.1], on: 0.45 };   // r26: 덮개는 처음부터 닫힌 채 받침과 함께 솟는다(내려와 닫혔다가 1초에 다시 열리는 같은 동작 두 번을 없앴다)   // r22: 덮개는 받침이 선 뒤 낮게서 내려와 닫힌다
// 눈보라가 저절로 거세지는 시각(1, 2, 3번째). 첫 번째 궁에 유리 속으로 날아 들어간다. 사람이 흔들면 바로 다음 단계로 가고, 그 뒤 일정은 남은 만큼 당겨진다
const GUST = [1.3, 2.7, 6.6];   // r28: 덮개가 열릴 때 첫 궁, 내려앉을 때 둘째, 다가와 채울 때 셋째
//   // 유리 속으로 날아 들어가는 동안(초): 썰매가 뛰어든 뒤 따라 들어간다. 스노볼이 화면을 채우고 카메라 화면은 어두워진다
const CAP0 = [2.0, 3.5];       // 첫 자막: 길을 나서다
// 북 장단: 단계마다 [언제(초), 궁이면 1/딱이면 0, 세기]. 빛 고리와 번쩍임이 쓴다(r20: 소리는 없다)
const HITS = [[], [[0, 1, 0.6]], [[0, 1, 0.75], [0.15, 0, 0.3]], [[0, 1, 0.9], [0.15, 0, 0.3], [0.3, 0, 0.3], [0.46, 1, 0.9]]];
// 세 번째로 흔든 뒤(초): 유리 속이 하얗게, 주변이 어두워짐, 첫 문구, 물음과 단추, 검게 닫히며 넘어감
const E3 = { fog: [0.1, 1.3], line: 0.4, ask: 1.9, go: 4.6 };
// 엽서 위(초): out = 유리를 뚫고 뛰쳐나옴, lap = 스노볼 둘레 한 바퀴, in = 다시 유리 속 제자리로 뛰어듦.
// LAP = 도는 길(유리 반지름 기준 가로, 앞뒤. 세로 화면이라 옆으로 좁게), BIG = 나와서 커지는 배율
const BASE_K = +(Q.get('basek') ?? 1);   // r25: 1로 되돌림(받침만 넓히니 돔이 작아 보였다). 인쇄본 맞춤은 전체 배율과 자리(CARDS at/s)로 한다
//   // r23: 셋째 = 도는 길 가운데 x. 받침 반지름이 1.285라 r22(1.42, 가운데 -.22)는 오른쪽 끝에서 썰매가 받침에 겹쳐 서 보였다. 오른쪽 끝 1.48 ± 썰매 반폭 .19: 받침 밖, 엽서 끝(1.77) 안(실제 인식 화면에서 1.58은 썰매가 엽서 밖에 걸쳤다)   // r20: 2배면 유리보다 길어지고 엽서 밖 허공을 달렸다
// r28 흐름(사용자 11/18 "너무 이상하고 애니메이션이 너무 빨라요", 이어서 "스노우볼에서 튀어나온 후 스노우볼 주변을 한바퀴 돌고 화면 중앙으로 꽉 채워지면서 트랜지션", 약 13초):
// 스노볼이 부드럽게 솟고(①), 유리 속 눈이 천천히 돌고(②), 덮개가 부드럽게 열리면(③) 썰매가 유리 위로 완만한 포물선을 그리며 받침 앞 오른쪽에 내려앉는다(④).
// 받침 둘레를 일정한 빠르기로 한 바퀴 돌고(⑤), 휴대폰 쪽으로 방향을 틀어 화면 가운데로 다가오며 커지다 끝에 옆으로 틀어 몸통과 썰매가 가운데를 채우고,
// 썰매가 일으킨 눈발이 화면을 덮는다(⑥, 다 덮인 SWAP에 들판으로). 걷히면 카메라는 썰매 뒤쪽 비스듬한 자리에 있고 썰매가 천천히 멀어진다(⑦).
// 바람 따라 비스듬히 흐르는 눈보라가 세지고(⑧) 남색 막이 닫힌다(⑨). 방사형 꼬리 눈, 정면 돌진, 구름 덩어리 덮개는 없다
const LID = { open: [1.3, +(Q.get('lid1') ?? 1.9)] },   // 감속하며 열리고 2%만 넘친다
  LID_OPEN = +(Q.get('lida') ?? 1.35);   // r23: 77도. 뒤 경첩으로 젖혀져 서 있는 덮개로 읽히게
// r29(사용자 11/18 "스노우볼을 돌고 다가올 때 부자연스럽다, 웹페이지로 넘어가는 트랜지션도 부자연스럽다"): ⑥ 뒤따라 들어가기, ⑨ 밤하늘로 올려다보기.
// TURN = ④ 이륙 전부터 도는 때(정면을 지나는 순간은 유리 속 바닥에서), RUN = ⑥ 엽서 위를 계속 달려 받침 앞을 지나 휴대폰에서 멀어진다.
// 가상 카메라(camV)가 RUN[0]에 AR 자리에서 떨어져 낮게 내려오며 썰매 뒤에 붙고(SWAP에 썰매 등판이 화면 폭을 채운다), SWAP..SWAP+XF 동안 엽서 세상과 들판을 겹쳐 바꾼다.
// SWAP은 받침이 아직 화면 오른쪽에 있을 때(6.9): 7.3이면 받침이 먼저 화면 밖으로 빠져 밝기가 94→72로 내려갔다가 들판에서 다시 올랐다
const SWAP = +(Q.get('swap') ?? 6.85),   // r33: 테두리 없는 새 플레이트로 6.9를 다시 재도 같은 왕복(75 -> 70 -> 76, FAIL)이라 6.85 유지. r32: 6.9 -> 6.85. 클린 플레이트로 인쇄된 받침(밝은 크림)이 빠지자 썰매 뒤 낮은 화면에 어두운 탁자가 0.2초 남아 밝기가 75 -> 70 -> 76으로 왕복했다(seam FAIL). 들판이 0.05초 먼저 밝아지면 왕복 2.8
      XF = +(Q.get('xf') ?? 0.4), TURN = [1.3, 1.9], LEAP = [+(Q.get('leap0') ?? 1.72), 2.7], LAPT = [2.7, 5.7], RUN = [5.7, SWAP + XF];
// 도는 길(유리 반지름 단위): [옆 반지름, 앞 반지름, 가운데 x, 뒤 반지름]. tools/_fit.json의 lap(fit_card_globe.py --lap-only: 받침을 밟지 않고 인쇄된 소품을 가리지 않는 가장 작은 타원, r26과 같은 값)
// LAP_A0 = 출발 각(앞 오른쪽, 내려앉는 자리이자 한 바퀴 끝). 시계 반대 방향(위에서 볼 때)이라 휴대폰 쪽으로 오는 구간은 받침 오른쪽, 휴대폰에서 먼 쪽이라 비스듬하다
// r35c (12/07, 사용자: 휴대폰에서 무엇이 움직이는지 잘 보여야 한다): 유리 밖으로 나온 썰매가 화면 폭의 10%(약 40px)라 알아보기 어려웠다. 1.15 -> 1.8배로 자라고, 도는 길을 1.2배로 넓혀 받침에 걸치지 않게
const LAPK = +(Q.get('lapk') ?? 1.2), LAP = [1.5 * LAPK, 1.5 * LAPK * +(Q.get('lapf') ?? 1), +(Q.get('lapx') ?? 0.05), 1.45 * LAPK * +(Q.get('lapb') ?? 1)], LAP_A0 = Math.PI / 2 - 0.6, BIG = +(Q.get('big') ?? 1.8), LEAP_H = +(Q.get('leaph') ?? 1.6);   // r30: 썰매가 말보다 안쪽으로 따라 돌아 0.05 넓혔다(받침 금테를 스치지 않게). 덮개가 열려 있어 낮게 뛴다
// r30 ④(사용자 11/18 "말과 썰매가 묶여서 같은 위치에서 회전"): 제자리에서 돌지 않는다. 말이 유리 속 눈 위를 반지름 UP_R(썰매 길이 0.64 이상)로 짧게 달려 TH_T 쪽을 잡고,
// 그 방향 그대로 뛰어오른다(공중에서 방향을 틀지 않는다). 내려앉으면 SW_R로 돌아 나가 받침 둘레를 넓게 감으며 A_M에서 한 바퀴 길에 붙는다
// r30 최종: 1.85–1.9초에 앞발이 눈 원판 높이 그대로 화환 위에 서 있었다(받침 테두리에 걸쳐 보였다). 도는 각을 -75→-68도로 줄이고 반지름을 0.7→0.66(썰매 길이 0.64 이상)으로 해 원판 끝에서 뛰고(1.9→1.72초, -55도는 오른쪽 화면 밖으로 나갔다),
// 앞발이 원판 끝에 닿을 무렵부터 앞을 0.5 rad까지 들며(0.25초), 조금 더 높이 뛴다(LEAP_H 1.4→1.6). 원판 밖(r>0.86) 말의 가장 낮은 점이 늘 원판보다 7cm 이상 위
// r35c: 썰매가 1.8배가 되자 -68도로 뛰면 4.6~4.9초에 오른쪽 화면 밖으로 나갔다. -90도(화면 쪽 정면)로 뛰어 화환을 넘는다(-80, -90 비교, 화환에 걸치지 않음)
const RUNUP0 = 1.45, TH_T = +(Q.get('tht') ?? -90) * Math.PI / 180, UP_R = +(Q.get('upr') ?? 0.66), PRE = +(Q.get('pre') ?? 0.5), PRE_T = +(Q.get('pret') ?? 0.25), SW_R = 0.65, A_M = 200 * Math.PI / 180;
// ⑥ 뒤따라 붙는 자리(인형 묶음 자체 좌표, 썰매 뒤끝 x = -0.82, 폭 SLED_W): fill = 썰매 등판 폭이 화면 폭에서 차지하는 몫(거리는 이것으로 정한다),
// h = 눈 높이, side = 오른쪽(+)으로 비킨 만큼, look = 보는 곳 [x, y]
// r31: 끝(go)은 하늘이 아직 남색일 때. 하늘은 END_NAVY(허브 첫 화면의 남색, globe.html .ar .fade와 같은 값)로 고르게 바뀌고 허브가 그 남색 위에서 바로 이어진다(검은 공백 없음)
const END_T = +(Q.get('endt') ?? 13.4), END_NAVY = 0x2b3844, SHK1 = +(Q.get('shk1') ?? 1.7);
const SLED_W = 0.93, CHASE = { fill: +(Q.get('fill') ?? 0.86), h: +(Q.get('ch') ?? 1.3), side: +(Q.get('cside') ?? 0.15), look: (Q.get('clook') ?? '1.2,0.85').split(',').map(Number) };
// 유리 속(초): run = 걸음에서 질주로, calm = 들판에서 고요해지는 때, away = 카메라가 늦춰지고 썰매가 멀어지기 시작, storm = 눈보라, up = 밤하늘로 올려다보며 검게
const RIDE = { run: [RUNUP0 + 0.05, RUNUP0 + 0.4], calm: [7.75, 9.15], away: SWAP + XF, storm: [10.7, 12.7] };   // r34: ⑨ 올려다보기(up)를 뺐다. 눈보라 끝(storm[1])에서 END_T까지 남색으로 닫힌다
const SPEED = 2.6;   // 숲이 뒤로 흘러가는 빠르기(유리 반지름/초)
// 유리 속 카메라 길(인형 묶음 가운데 기준): [초, 방위(도, +z에서 말이 보는 +x 쪽으로), 높이(도), 거리]. r28: 걷히면 썰매 뒤쪽 오른편(휴대폰 옆을 스쳐 간 쪽)에서 시작해 천천히 뒤로 돈다
// r29: 첫 점은 enter()가 붙인다(SWAP+XF까지 썰매 바로 뒤에 붙은 자리). 거기서 뒤로 물러나며 썰매 뒷모습(⑦)
const RCAM = [[SWAP + XF + 1.3, -80, 9, 2.45], [RIDE.storm[0], -80, 12, 2.55], [RIDE.storm[1], -84, 14, 2.6], [14.2, -86, 16, 2.65]];
const TOYS = Q.get('toys') ?? '_drafts_1115/globe3d/toys_v8/toys_v8.glb';   // r35: v7의 썰매 나뭇결과 일꾼 회색 외투 얼룩만 차분하게(근접샷에서 사탕 포장지, 시멘트처럼 읽혔다). 모양은 v7 그대로   // r26: v7(고삐 고침, 발굽 아래 1/6만 검게). 노드 이름, 원점, 자세, 다리와 끌채 영역이 v6과 같다   // r25: v6(말 정점 53,694, 니키타 회갈색 천 외투와 밧줄 띠)   // r24: 인형 모델은 여기 한 곳에서 바꾼다(엽서 트랙 v5: 두가 아치, 옆구리 끌채, 고삐, 짙은 구렁말. 노드 넷의 이름, 원점, 크기, 자세는 v3과 같다)
const LAYOUT = '_drafts_1115/globe3d/layout_card.json';   // card_set.json에 layout이 없을 때
// r27: 스노우볼 구성(AR과 허브가 같이 읽는다). { layout, base: 받침 GLB 경로(있으면 scene.glb의 옛 받침 대신), wreath: false면 화환을 뺀다, lidY: 덮개가 앉는 높이 }. 경로는 08_AR웹 기준
const CARD_SET = Q.get('set') ?? '_drafts_1115/globe3d/card_set.json';   // r24: 엽서 구도의 구 안 배치(아래 applyLayout). 없으면 그대로
const BL2GL = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1);   // 블렌더 (x,y,z) → three (x,z,-y)
//    // 11/17 r22: v3에서 끌채 끝만 멍에 발치까지 줄인 판(v3는 끝이 말 가슴 앞으로 0.11 m 나와 가슴을 꿰뚫은 듯 보였다). 허브는 v3 그대로
// 유리 속 전나무 색(선형): 잎, 눈이 얹히는 기울기(smoothstep 시작, 끝). 엽서의 초록 트리에 맞춘 값
const FIR_GREEN = Q.get('fg') ?? '.035,.12,.05', FIR_SNOW = `${Q.get('fs') ?? '.86,.93'},sn`;
const SIM = Q.get('sim'), SEEK = Q.has('seek') ? +Q.get('seek') : null;
// r35b (12/07): OS의 '애니메이션 줄이기'(Windows 애니메이션 표시 끔, iOS 동작 줄이기)를 따르지 않는다. 그 설정이면 r28 이후 손보지 않은 줄인 동작으로 돌아
// 덮개가 닫힌 채 썰매가 유리를 뚫고 나오고, 들판에서 썰매가 서 있었다(사용자 PC가 그 설정). 엽서를 비춰 방문자가 직접 연 장면이라 허브(r16)처럼 끝까지 재생하고,
// 원치 않으면 건너뛰기로 나간다. 줄인 동작 점검은 주소 뒤 &reduce
const reduce = Q.has('reduce');

const $ = (id) => document.getElementById(id);
const { clamp, degToRad, radToDeg } = THREE.MathUtils;
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const out3 = (u) => 1 - (1 - u) ** 3;
const inOut = (u) => (u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2);
const back = (u) => 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2;   // 7% 넘쳤다 자리 잡기
const lidE = (u) => 1 + 1.8 * (u - 1) ** 3 + 0.8 * (u - 1) ** 2;   // r28 덮개: 감속하며 열리고 2%만 넘친다(r27a back은 7%로 튕겼다)
const drop = (u) => (u < 0.72 ? (u / 0.72) ** 2 : 1 - 0.06 * Math.sin(Math.PI * (u - 0.72) / 0.28));   // 떨어져 닿고 살짝 튄다
const rnd = (a = 1, b = 0) => b + Math.random() * (a - b);
// r28 등장: 크기 0 → 1.06(0.3초) → 1(0.5초). 알파 페이드는 없다
const POP = 0.5, sm01 = (u) => u * u * (3 - 2 * u);
// r26b 강약: 들판에 내려앉으면 넓고 고요하게(숲이 흐르는 빠르기와 말 걸음 0.65배), 눈보라와 함께 다시 빨라진다(크레셴도)
// r27 ⑩ 크레셴도: 눈보라 바람은 막이 닫히기 시작할 때까지 점점 빠르게 세진다(안개 흰빛 ws는 7.6초쯤 다 차지만 바람은 계속 커진다)
// r29 ⑨: 올려다보는 동안 바람이 잦아든다(눈이 렌즈 쪽으로 내려온다)
const gust = (t) => (reduce ? 0 : seg(t, ...RIDE.storm) ** 1.6);   // r34: 눈보라 끝에서 가장 세고, 닫히는 동안 그대로
// r28: 들판에 들어서면 0.6배로 천천히 고요해지고 눈보라와 함께 다시 빨라진다
const rideCalm = (t) => (reduce ? 1 : 1 - 0.4 * sm01(seg(t, SWAP, RIDE.calm[1])) * (1 - sm01(seg(t, RIDE.storm[0], RIDE.storm[0] + 1.2))));
const popK = (t) => { const u = t / POP; return u >= 1 ? 1 : u < 0.6 ? 1.06 * out3(u / 0.6) : 1.06 - 0.06 * sm01((u - 0.6) / 0.4); };
// r32 clean plate: 인쇄된 스노볼을 지운 판이 [시작, 끝] 동안 서서히 덮인다. r28 이후 솟는 스노볼은 0.185초에야 제 크기(1.0)가 되어, r27의 0.09초 한 번에 바꾸기는
// 70% 크기의 3D 뒤에서 인쇄본이 통째로 사라져 튀었다(엽서 칸 프레임 차이 6.4 -> 11.4). 점검: &p0=, &p1=
const PLATE_T = [+(Q.get('p0') ?? 0.07), +(Q.get('p1') ?? 0.22)];
// r26b 텐션 비트(사용자 11/18 "강약 조절"): [이름, 세기, 시작, 끝, 이음새 판정에서 뺄지]. cap_ar.py가 사이드카에 적고 seam_check.py가 강 박의 산과 약 박의 골을 잰다
const BEAT_PLAN = [['① 등장', '강', 0, POP, 1], ['② 숨', '약', POP, LID.open[0], 0], ['③ 덮개', '강', LID.open[0], LID.open[1], 1],
  ['④ 출발', '중', LEAP[0], LEAP[1], 0], ['⑤ 한 바퀴', '중', LAPT[0], LAPT[1], 0], ['⑥ 뒤따라 들어가기', '강', RUN[0], RUN[1], 1],
  ['⑦ 들판', '약', RUN[1], RIDE.storm[0], 0], ['⑧ 눈보라', '중→강', RIDE.storm[0], RIDE.storm[1], 0], ['⑨ 남색으로 닫힘', '중', RIDE.storm[1], END_T, 0]];
// r34(사용자 11/19 "애니메이션이 너무 빠르게 지나가는 느낌, 특히 처음 등장하고 이펙트와 유리가 열리는 순간"): 위의 장면 시각(초)은 모두 그대로 두고
// 장면 시계가 흐르는 빠르기만 구간마다 늦춘다(RATE_K = [장면 초, 빠르기], 사이는 곧게 이어 빠르기가 끊기지 않는다). 실제 시각으로
// 등장 1.0초, 숨 1.45, 덮개 1.4(3.8초에 다 열림), 출발부터 한 바퀴까지 1.2배(한 바퀴 3.65), 뒤따라 들어가기 1.1배, 들판 1.15배,
// 눈보라는 0.95에서 1.05로 빨라지며 가장 세지고, 0.67초에 남색으로 닫힌다(전체 약 16.9초). GUST, CAP0, E3, SWAP 이음새는 장면 시각을 따른다.
// 흔들릴 때 스노볼이 들썩이는 움직임만 실제 시계로 친다(늦추면 물렁하게 출렁였다). 점검: &rate=1 이면 r33과 같은 빠르기
const RATE_K = Q.get('rate') ? [[0, +Q.get('rate')], [1, +Q.get('rate')]] : [[0, 0.5], [0.45, 0.5], [0.6, 0.57], [1.22, 0.57], [1.32, 0.34], [1.6, 0.34], [1.85, 0.82], [5.55, 0.82], [5.7, 0.9], [7.4, 0.9], [7.75, 0.85], [10.3, 0.85], [10.7, 0.95], [12.7, 1.05]];
const RATE = (t) => { let i = 0; while (i < RATE_K.length - 2 && t > RATE_K[i + 1][0]) i++; const [a, ra] = RATE_K[i], [b, rb] = RATE_K[i + 1]; return t >= b ? rb : ra + (rb - ra) * seg(t, a, b); };
const S2R = (x) => { let r = 0; for (let t = 0; t < x - 1e-9; t += 0.002) { const h = Math.min(0.002, x - t); r += h / RATE(t + h / 2); } return +r.toFixed(3); };   // 장면 시각 -> 실제 시각
window.__beatPlan = { beats: BEAT_PLAN.map(([n, k, a, b, x]) => [n, k, S2R(a), S2R(b), x]), plate: PLATE_T.map(S2R) };   // r34: seam_check.py는 영상(실제) 시각으로 잰다
const B = (x, y, z) => new THREE.Vector3(x, z, -y);   // Blender (x,y,z) -> three
// r30 들판 달밤(사용자 r29c "눈길에서 쭉 지나가는 장면 자체의 퀄리티가 낮다"): MOON = 하늘에 그리는 달 자리, MOON_L = 달빛이 오는 쪽(들판 좌표, 썰매는 +x로 달린다).
// 카메라는 썰매 뒤(-x)에서 앞을 보므로 달은 앞 왼쪽 낮게(화면 위쪽에 들어오게), 빛은 그보다 높게 둔다(그림자가 카메라 쪽으로 너무 길지 않게)
const MOON = new THREE.Vector3(0.93, 0.21, -0.3).normalize(), MOON_L = new THREE.Vector3(0.8, 0.55, -0.3).normalize();
const LK = (k, d) => +(Q.get(k) ?? d);   // 룩뎁 조절값(주소 뒤 &키=값)
const canvasTex = (n, draw) => { const c = document.createElement('canvas'); c.width = c.height = n; draw(c.getContext('2d'), n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const radial = (stops, n = 128) => canvasTex(n, (g) => { const r = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); stops.forEach(([o, s]) => r.addColorStop(o, s)); g.fillStyle = r; g.fillRect(0, 0, n, n); });
const U = { uH: { value: 800 }, uT: { value: 0 } };   // 화면 높이(px)와 시간: 눈송이 셰이더가 함께 쓴다
// 점 크기를 물체 크기 기준으로: MindAR 장면은 단위가 픽셀이라 고정값으로는 맞출 수 없다
const POINT_SIZE = 'float pxPer(vec4 mv){return length(modelViewMatrix[0].xyz)*projectionMatrix[1][1]*uH*.5/-mv.z;}';

let phase = 'boot', stage = null, show = null, globe = null, gone = false, flurry = null, flakeScale = 1, flakeCount = 1, flakeDepth = 0;   // r30 flakeDepth: 들판 화면 눈의 깊이 차(1 = 먼 송이는 작고 옅게, 가까운 송이는 크고 흐릿하게)
const globeReady = loadGlobe();
globeReady.then((g) => { globe = g; show?.attach(g); }, (err) => console.error('스노볼을 불러오지 못했습니다', err));
window.__ar = { get phase() { return phase; }, get t() { return show?.t ?? 0; }, get level() { return show?.level ?? 0; }, get ready() { return !!globe; }, get toys() { return !!globe?.toys; }, get baseR() { return globe?.baseR; }, found: -1 };
if (Q.has('probe')) { Object.defineProperty(window.__ar, 'globe', { get: () => globe }); Object.defineProperty(window.__ar, 'stage', { get: () => stage }); }   // 점검용
boot();

/* ---------- 흐름 ---------- */
async function boot() {
  if (!Q.has('capture')) {
    if ('requestIdleCallback' in window) requestIdleCallback(prefetchHub, { timeout: 1500 });
    else setTimeout(prefetchHub, 500);
  }
  $('skip').onclick = () => (phase === 'play' ? fadeGo() : leave());
  $('next').onclick = (e) => { e.preventDefault(); fadeGo(); };
  addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });   // 허브에서 뒤로 오면 처음부터
  addEventListener('pointerdown', poke);
  for (const t of ['touchend', 'pointerup']) addEventListener(t, askMotion, { capture: true, passive: true });   // r13: 무엇을 눌렀든 첫 손길에서 움직임 허락을 묻는다
  if (!window.DeviceMotionEvent?.requestPermission) listenMotion();   // 안드로이드: 허락 없이 바로
  try { stage = SIM ? simStage() : await mindStage(); }
  catch (err) {
    console.warn('카메라를 쓸 수 없음', err);
    phase = 'wait'; say('카메라를 켤 수 없습니다', '브라우저에서 카메라를 허용한 뒤 새로고침해 주세요.');
    return;
  }
  const { renderer, scene } = stage;
  renderer.setPixelRatio(Math.min(1.5, devicePixelRatio));   // 유리 속은 화면 전체를 3D로 그린다. 도중에 해상도를 바꾸면 캔버스를 다시 잡느라 멈칫한다
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.AgXToneMapping; renderer.toneMappingExposure = 1.35;   // 허브와 같은 톤
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.environment = envMap(renderer);
  phase = 'wait'; $('frame').hidden = false;
  say('엽서 앞면을 틀 안에 비춰 주세요', '네 모서리가 보이도록 엽서를 잠시 움직이지 말아 주세요.');
  if (SIM) {
    setTimeout(() => phase === 'wait' && leave(), WAIT * 1000);
  } else {
    setTimeout(() => {
      if (phase === 'wait') say(undefined, '엽서 앞면 전체가 틀에 들어오게 하고, 빛 반사를 피해 주세요.');
    }, WAIT * 1000);
  }
  stage.onFound = async (i) => {
    if (show) { if (i === show.index) show.lost = false; return; }
    if (phase !== 'wait') return;
    phase = 'play'; window.__ar.found = i;
    for (const id of ['frame', 'msg', 'sub']) $(id).hidden = true;
    $('skip').textContent = '건너뛰기'; $('skip').classList.add('quiet'); $('skip').hidden = true;
    show = createShow(stage.groups[i], i);
    if (globe) show.attach(globe);
    if (SEEK != null) { await globeReady; stage.scene.updateMatrixWorld(); for (let k = 0; k < SEEK * 30; k++) show.step(1 / 30); }
  };
  stage.onLost = (i) => { if (show && i === show.index) show.lost = true; };
  if (stage.visibleTarget != null) stage.onFound(stage.visibleTarget);
  let last = performance.now(), size = new THREE.Vector2();
  const frame = (dt) => {
    U.uH.value = renderer.getDrawingBufferSize(size).y;
    if (show && SEEK == null && (phase === 'play' || phase === 'end')) show.step(dt);
    if (stage.under) { stage.camera.layers.set(1); stage.under.render(scene, stage.camera); stage.camera.layers.set(0); }
    if (!show?.render()) renderer.render(scene, stage.camera);
  };
  if (Q.has('capture')) window.__step = frame;   // 녹화용: 정해진 시간만큼 한 장씩
  else renderer.setAnimationLoop((now) => { const dt = Math.min(0.05, (now - last) / 1000); last = now; frame(dt); });
}

function say(msg, sub) {
  if (msg !== undefined) { $('msg').hidden = !msg; $('msg').textContent = msg || ''; }
  if (sub !== undefined) { $('sub').hidden = !sub; $('sub').textContent = sub || ''; }
}

// 엽서 없이: 유리 속 장면(엽서 4번 그림)이 떠오르고 썰매 쪽으로 다가가는 사이 작은 눈이 내리다가 검게 닫힌다
function leave() {
  if (phase === 'leave' || gone) return;
  phase = 'leave';
  for (const id of ['frame', 'msg', 'sub', 'lost', 'skip', 'ask']) $(id).hidden = true;
  const D = 3, t0 = performance.now(); let last = t0;
  const tick = (now) => {
    const k = (now - t0) / 1000, dt = Math.min(0.05, (now - last) / 1000); last = now;
    $('still').style.opacity = out3(seg(k, 0, 0.8));
    $('still').style.transform = `scale(${1 + 0.3 * inOut(seg(k, 0, D))})`;
    veil(dt, seg(k, 0.3, 1.6), 0, seg(k, 2.3, 3) ** 2);
    if (k >= D) go(); else requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// 화면 위 덮개: 작은 눈(dens), 가장자리 어둠(dim), 검게 닫힘(dark)
function veil(dt, dens, dim, dark, wind = 0) {
  $('veil').hidden = false;
  flurry ??= makeFlurry($('flurry'));
  flurry(dt, dens, wind);
  $('vig').style.opacity = dim;
  $('fade').style.opacity = dark;
}

function fadeGo() {
  if (gone) return;
  $('fade').style.transition = 'opacity .35s ease'; $('veil').hidden = false; $('fade').style.opacity = 1;
  setTimeout(go, reduce ? 0 : 350);
}

// 허브 파일만 미리 받아 AR과 다음 화면의 WebGL 렌더링이 겹치지 않게 한다.
function prefetchHub() {
  const T170 = 'https://cdn.jsdelivr.net/npm/three@0.170.0/';
  const urls = [HUB, GLOBE_DIR + 'ground.json', '_drafts_1115/globe3d/hub_plate/r5/plate.webp', '_drafts_1115/globe3d/hub_plate/r5/plate.json',
    T170 + 'build/three.module.js', '_drafts_1115/proto/web/fonts/solmoe.woff2',
    '_drafts_1115/proto/web/cards/hub2-orig.webp', '_drafts_1115/proto/web/cards/hub2-show.webp'];
  for (const href of urls) {
    const l = document.createElement('link'); l.rel = 'prefetch'; l.href = href;
    if (l.relList.supports('prefetch')) {
      if (href.startsWith('http')) l.crossOrigin = 'anonymous';
      document.head.appendChild(l);
    } else {
      fetch(href, { priority: 'low' }).catch(() => {});
    }
  }
}

function go() {
  if (gone) return;
  gone = true; window.__ar.done = true;
  try { if (flurry?.state) sessionStorage.setItem('ar_flurry', JSON.stringify({ ...flurry.state(), at: Date.now() })); } catch { /* 못 남기면 허브가 같은 밀도로 새로 뿌린다 */ }
  try { stage?.renderer.setAnimationLoop(null); stage?.stop?.(); } catch { /* 이미 멈춤 */ }
  window.nnnCount?.(phase === 'end' ? 'ar-done' : phase === 'play' ? 'ar-skip' : 'ar-leave');   // r58: how the AR ended, by entry (js/count.js)
  if (!Q.has('stay')) location.href = HUB;
}

/* ---------- 흔들기: 휴대폰 움직임, 또는 화면 누르기 ---------- */
let asked = false, motionOn = false;
// r13: 아이폰은 움직임 사용을 손길(touchend, pointerup) 안에서만 물을 수 있다. 그래서 AR 페이지의 첫 손길이 무엇이든(엽서 없이 보기 같은 단추도) 여기서
// 묻고, 단추는 제 할 일을 그대로 한다. 사파리는 이 허락을 같은 출처에 기억하므로, 허브는 열리자마자 터치 없이 물어도 곧바로 granted를 받는다
function askMotion() {
  if (asked) return; asked = true;
  const ask = (C) => C?.requestPermission?.().catch(() => 'denied');
  Promise.all([ask(window.DeviceMotionEvent), ask(window.DeviceOrientationEvent)]).then(([m]) => { if (m === 'granted') listenMotion(); });
}
function poke(e) {
  if (e?.target?.closest?.('button, a')) return;
  if (phase === 'end') { fadeGo(); return; }   // 끝에서는 화면 아무 데나 누르면 넘어간다
  show?.poke();
}

let tiltX = 0, tiltY = 0;   // 휴대폰 기울기(-1..1): 유리 속 카메라가 살짝 따라 돈다
function listenMotion() {
  if (motionOn) return; motionOn = true;
  let pa = null, lastAt = 0;
  addEventListener('devicemotion', (e) => {
    const a = e.accelerationIncludingGravity; if (!a || a.x == null) return;
    const now = performance.now();
    if (pa && Math.hypot(a.x - pa.x, a.y - pa.y, a.z - pa.z) > JERK && now - lastAt > 350) { lastAt = now; show?.poke(); }
    pa = { x: a.x, y: a.y, z: a.z };
    tiltX += (clamp(a.x / 6, -1, 1) - tiltX) * 0.08; tiltY += (clamp((a.y - 6) / 6, -1, 1) - tiltY) * 0.08;
  });
}

/* ---------- 카메라 ---------- */
async function mindStage() {
  const { MindARThree } = await import('mindar-image-three');
  const mind = new MindARThree({
    container: $('ar'), imageTargetSrc: Q.get('mind') ?? CARDS[0].mind, maxTrack: 1,
    uiScanning: 'no', uiLoading: 'no', uiError: 'no', filterMinCF: 0.0005, filterBeta: 10, warmupTolerance: 1, missTolerance: 12,
  });
  const anchors = CARDS.map((_, i) => mind.addAnchor(i));
  const st = { renderer: mind.renderer, scene: mind.scene, camera: mind.camera, groups: anchors.map((a) => a.group), stop: () => mind.stop(), pause: () => mind.pause?.(true) };   // r29: 가상 카메라가 떠나면 추적을 멈춘다(엽서가 그 자리에 선다)
  // r29 ⑥: 지금 카메라 영상 한 장과, 렌더 화면 uv(0..1, 아래가 0) → 그 그림 uv로 옮기는 [더할 x, y, 곱할 x, y](영상은 화면을 덮도록 잘려 있다)
  st.grab = () => {
    const v = mind.video ?? $('ar').querySelector('video'), c = document.createElement('canvas');
    c.width = v.videoWidth; c.height = v.videoHeight; c.getContext('2d').drawImage(v, 0, 0);
    const V = v.getBoundingClientRect(), C = mind.renderer.domElement.getBoundingClientRect();
    return { img: c, uv: [(C.left - V.left) / V.width, 1 - (C.bottom - V.top) / V.height, C.width / V.width, C.height / V.height] };
  };
  anchors.forEach((a, i) => {
    a.onTargetFound = () => { st.visibleTarget = i; st.onFound?.(i); };
    a.onTargetLost = () => { if (st.visibleTarget === i) st.visibleTarget = null; st.onLost?.(i); };
  });
  await mind.start();   // 아이폰도 탭 없이 카메라 허락을 묻는다(소리 없는 inline 영상)
  return st;
}

// 카메라 대신: 어두운 탁자 위 엽서를 휴대폰으로 비스듬히 내려다본 화면. 엽서가 안내 틀에 맞게, 가운데가 틀 가운데(화면 높이 52%)에 온다.
// 스노볼이 엽서 위로 솟으므로 엽서를 조금 아래에 두면 엽서와 스노볼이 함께 화면 가운데에 든다
function simStage() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }), under = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });   // under: 탁자와 엽서(실제 AR의 카메라 화면 자리). r29: 한 장 떠 가므로 버퍼를 남긴다
  $('ar').classList.add('sim'); $('ar').appendChild(under.domElement); $('ar').appendChild(renderer.domElement); under.setPixelRatio(Math.min(1.5, devicePixelRatio));
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(60, 1, 0.01, 200);
  const fit = () => { renderer.setSize(innerWidth, innerHeight); under.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
  fit(); addEventListener('resize', fit);
  const idx = 0, zoom = +(Q.get('zoom') ?? 1), d = 2.23 / zoom;   // 2.23: 세로 화면에서 엽서 폭이 안내 틀(화면 폭 84%)에 꼭 맞는 거리
  const pose = new THREE.Group(); pose.position.set(-(+(Q.get('pan') ?? 0)), -0.04 * d * Math.tan(Math.PI / 6) - +(Q.get('panY') ?? 0), -d); pose.rotation.x = -degToRad(+(Q.get('tilt') ?? 47)); scene.add(pose);   // &pan=, &panY= : 점검용으로 엽서를 옆, 위로 민다
  const groups = CARDS.map(() => { const g = new THREE.Group(); g.visible = false; pose.add(g); return g; });
  const flat = (w, h, map, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false })); m.position.z = z; m.renderOrder = -2; m.layers.set(1); pose.add(m); return m; };
  flat(300, 300, null, -0.002).material.color.set(0x1d140e);
  const tex = new THREE.TextureLoader().load(Q.has('art') ? `${Q.get('art')}/card4.jpg` : CARDS[idx].img); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  if (SIM !== 'miss') flat(1, 100 / 148, tex, 0);   // 깊이를 쓰는 진짜 면: 스노볼이 엽서 밑으로 내려가면 여기서 잘려 보인다(점검용)
  const st = { renderer, scene, camera, groups, under };
  st.grab = () => { const c = document.createElement('canvas'); c.width = under.domElement.width; c.height = under.domElement.height; c.getContext('2d').drawImage(under.domElement, 0, 0); return { img: c, uv: [0, 0, 1, 1] }; };   // 화면 = 카메라 영상
  if (SIM !== 'miss') setTimeout(() => { groups[idx].visible = true; st.onFound?.(idx); }, SEEK != null ? 0 : 1600);
  return st;
}

/* ---------- 엽서 위 장면 ---------- */
const POOL = radial([[0, 'rgba(255,214,160,.9)'], [0.3, 'rgba(255,170,90,.35)'], [0.7, 'rgba(255,130,60,.06)'], [1, 'rgba(255,120,50,0)']]);
const SHADOW = radial([[0, 'rgba(10,6,4,.6)'], [0.5, 'rgba(10,6,4,.35)'], [1, 'rgba(10,6,4,0)']]);
const CONTACT = radial([[0, 'rgba(8,5,3,.85)'], [0.84, 'rgba(8,5,3,.8)'], [0.93, 'rgba(8,5,3,.35)'], [1, 'rgba(8,5,3,0)']], 256);   // 받침 바로 밑 접지 그림자
const RING = radial([[0, 'rgba(255,255,255,0)'], [0.93, 'rgba(255,255,255,0)'], [0.965, 'rgba(255,255,255,1)'], [1, 'rgba(255,255,255,0)']], 512);   // 가는 빛 고리(반지름 = 판 크기의 0.48)

function createShow(anchor, index) {
  const { at: [ax, ay], s: S } = CARDS[index];
  const v = new THREE.Vector3(), cam = new THREE.Vector3(), up = new THREE.Vector3(0, 0, 1), grav = new THREE.Vector3(), tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  const flat = (map, blending, order) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map, blending, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }));
    m.position.set(ax, ay, 0.002); m.renderOrder = order; anchor.add(m); return m;
  };
  const soft = flat(SHADOW, THREE.NormalBlending, 1), contact = flat(CONTACT, THREE.NormalBlending, 1), pool = flat(POOL, THREE.AdditiveBlending, 2);
  const ripples = [flat(RING, THREE.AdditiveBlending, 2)];   // r23: 덮개가 닫힐 때 받침 둘레로 퍼지던 두 번째 고리는 뺐다(비스듬히 보면 받침을 감싼 더 큰 유리구처럼 보였다)
  const rings = Array.from({ length: 6 }, () => flat(RING, THREE.AdditiveBlending, 2));   // 북 칠 때마다 하나씩 돌려 쓴다
  const beats = [];
  const pivot = new THREE.Group(), spinner = new THREE.Group();
  anchor.add(pivot); pivot.add(spinner);
  const snow = makeSnow(reduce ? 600 : 2200); anchor.add(snow.points);
  let spray = null, gale = null;   // gale: ⑧ 눈보라 때 휴대폰으로 날아드는 꼬리 눈(돌진의 꼬리 눈과 같은 모양)
  // r27 clean plate(앞면 방향이 정해지면 CARDS[i].plate, matte 경로만 채운다. 점검: &plate=그림&matte=그림): 인쇄된 스노볼 자리를 지운 판으로 덮는다.
  // 매트(흰 = 스노볼 자리) 안쪽만, 솟는 스노볼이 인쇄본을 가리는 순간(PLATE_T)부터. 엽서와 같은 크기, 같은 자리
  const plateSrc = Q.get('plate') ?? CARDS[index].plate, matteSrc = Q.get('matte') ?? CARDS[index].matte, TL = new THREE.TextureLoader();
  const plate = plateSrc && matteSrc ? new THREE.Mesh(new THREE.PlaneGeometry(1, CARD_H), new THREE.MeshBasicMaterial({ map: TL.load(plateSrc, (x) => { x.colorSpace = THREE.SRGBColorSpace; }), alphaMap: TL.load(matteSrc), transparent: true, depthWrite: false, toneMapped: false })) : null;
  if (plate) { plate.position.z = 0.0008; plate.renderOrder = 0; plate.visible = false; anchor.add(plate); }
  let alpha = null, prev = 0, hold = 0, clock = 0, last = -9, yaw = 0, T3 = null, pending = 0, storm = 0, pace = 0, gait = 0, world = 0, camOff = 0, camOn = false, AR0 = null, xf = 0, keyK = 0;   // r29: camOn = 가상 카메라(camV)로 그림, AR0 = 떠날 때 멈춘 AR 자리, xf = 엽서 → 들판 겹침(0..1)
  const shakes = [], shakesC = [];   // r34 shakesC: 흔든 때의 실제 시계(들썩임과 출렁임은 실제 빠르기로)
  const S0 = { t: 0, index, lost: false, lostFor: 0, level: 0 };
  stage.renderer.domElement.style.opacity = 0;

  const at = (k) => prev < k && S0.t >= k;   // 이번 프레임에 k초를 지났나

  // r26 유리 속(포털): 바꿔치기 대신, 카메라가 휴대폰 자리에서 한 줄의 매끄러운 곡선(위치와 속도가 이어지는 Hermite)으로 유리 가운데 쪽으로 곧게 밀고 들어가
  // 들판 카메라 길로 이어진다. 첫 0.5초에 유리 안쪽(스텐실)에 들판 세상(남색 하늘, 안개, 숲)이 서서히 비치고, 유리가 부풀어 화면을 다 덮는 순간 포털을 끈다.
  // 들판은 처음부터 끝까지 같은 길로 그린다(rt에 그려 톤매핑하며 얹는다): 포털을 끄는 프레임 앞뒤가 같은 화면이다.
  // r25는 유리를 지나는 순간 받침을 들판으로 바꿔치기해 0.1초에 화면이 바뀌었고(scene 0.11~0.175), 카메라가 크게 돌아 스노볼이 오른쪽 아래로 미끄러졌다
  const inner = new THREE.Scene(), cam2 = new THREE.PerspectiveCamera(), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
  if (Q.has('probe')) Object.assign(window, { __inner: inner, __cam2: cam2, __T: THREE });   // r35 점검: 들판 장면의 물체를 화면 점으로 찾는다
  const quad = (fs, extra) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true,
    vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: fs, ...extra })); m.frustumCulled = false; return m; };
  const FLAT_FS = 'uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c,a);\n#include <colorspace_fragment>\n}';
  const dim = quad(FLAT_FS, { uniforms: { c: { value: new THREE.Color(END_NAVY) }, a: { value: 0 } } }); let endDim = 0;   // r31: 검정이 아니라 허브가 이어받는 남색   // r29 ⑨: 하늘이 허브의 검은 바탕으로 가라앉는다(r26~28: 막과 같은 남색)
  // 들판 합성: rt(선형, 톤매핑 전)를 화면 톤매핑으로 얹는다. 포털 동안은 유리가 보이는 곳(스텐실 1)에만, 알파 a로
  // r26b 노출 잠금: 들판의 평균 밝기(rt 맨 위 밉 = 화면 평균)를 달리는 장면의 밝기(AEREF)에 맞춘다(0.2~1.6배. 눈보라 휘도 0.29는 0.35배 바닥에 걸려 밝기가 4 올랐다). 포털 첫 장면부터 같은 밤 남색이고, 다이브(위에서 내려다본 흰 눈밭)와 눈보라가 밝게 튀지 않는다
  const AEREF = +(Q.get('aeref') ?? 0.115);   // 달리는 장면(5.3~6.5초)의 기하 평균 휘도 0.108~0.117. 노출 잠금이 없으면 다이브 0.13→0.24→0.12, 눈보라 0.28
  const comp = quad(`uniform sampler2D map,lum;uniform float a,ae,ref;varying vec2 vU;void main(){vec3 c=texture2D(map,vU).rgb;
#ifdef AE
float L=exp(textureLod(lum,vec2(.5),12.).r);c*=mix(1.,clamp(ref/max(L,1e-4),.2,1.6),ae);
#endif
gl_FragColor=vec4(c,a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`, {
    uniforms: { map: { value: null }, lum: { value: null }, a: { value: 0 }, ae: { value: Q.has('noae') ? 0 : 1 }, ref: { value: AEREF } }, defines: stage.renderer.capabilities.isWebGL2 ? { AE: 1 } : {}, toneMapped: true,
    stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc, stencilFail: THREE.KeepStencilOp, stencilZFail: THREE.KeepStencilOp, stencilZPass: THREE.KeepStencilOp });
  const R0 = stage.renderer, half = R0.extensions.has('EXT_color_buffer_float') || R0.extensions.has('EXT_color_buffer_half_float');
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: half ? THREE.HalfFloatType : THREE.UnsignedByteType, samples: R0.capabilities.isWebGL2 ? 4 : 0, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  // 노출 잠금용 로그 평균 휘도: rt(밉 4단 평균)를 64x128 판에 log 휘도로 옮기고, 그 판의 맨 위 밉 = 화면의 기하 평균(AgX 화면 밝기와 더 가깝다. 산술 평균은 고른 눈밭을 대비 큰 장면보다 밝게 남겼다)
  const lumRT = new THREE.WebGLRenderTarget(64, 128, { type: half ? THREE.HalfFloatType : THREE.FloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const lumQ = quad('uniform sampler2D map;varying vec2 vU;void main(){float L=dot(textureLod(map,vU,4.).rgb,vec3(.2126,.7152,.0722));gl_FragColor=vec4(log(L+1e-3),0.,0.,1.);}', { uniforms: { map: { value: rt.texture } }, transparent: false });
  comp.material.uniforms.lum.value = lumRT.texture;
  const aeP = Q.has('probe') ? { rt: new THREE.WebGLRenderTarget(1, 1, { type: THREE.FloatType }), px: new Float32Array(4), q: quad('uniform sampler2D map;void main(){gl_FragColor=vec4(exp(textureLod(map,vec2(.5),12.).r),0.,0.,1.);}', { uniforms: { map: { value: lumRT.texture } }, transparent: false }) } : null;
  comp.material.uniforms.map.value = rt.texture;
  const targetSize = new THREE.Vector2();
  const fitRT = () => { R0.getDrawingBufferSize(targetSize); if (rt.width !== targetSize.x || rt.height !== targetSize.y) rt.setSize(targetSize.x, targetSize.y); };
  const NIGHT = new THREE.Color(0x0a1224), HAZE = new THREE.Color(0x3a4a6a), WHITE = new THREE.Color(0x9aa6bd), fogCol = new THREE.Color();
  // r30: 달밤 들판의 낮게 깔린 안개(먼 눈밭과 지평선이 달빛에 밝게 풀린다). r29c는 남색 안개라 먼 눈밭이 검은 띠로 가라앉았다. 들판에 들어선 뒤 천천히 피어오른다
  const mistK = (t) => (reduce ? 1 : sm01(seg(t, RUN[0] + 0.3, SWAP + XF)));   // ⑥ 엽서 세상이 들판의 달밤 안개에 묻히며 들어간다
  const MIST = new THREE.Color().setRGB(...(Q.get('mist') ?? '.1,.13,.215').split(',').map(Number)), SKYN = new THREE.Color().setRGB(0.005, 0.009, 0.026);   // WHITE: 끝의 눈보라(희뿌연 푸른 회색)   // 4번 엽서처럼 밤 남색. 눈보라가 짙어지면 푸른 회색으로
  inner.fog = new THREE.Fog(0, 10, 40); inner.fog.color = fogCol;
  // r23: 유리 속 하늘. 지평선은 안개색(먼 숲이 이어서 묻힌다), 위로 갈수록 짙은 밤, 옅은 구름 결. 눈보라(ws)가 짙어지면 고르게 희뿌옇다
  const skyU = { c: { value: fogCol }, uN: { value: SKYN }, ws: { value: 0 }, hz: { value: 0 }, uMoon: { value: MOON }, uO: { value: new THREE.Vector3(-1.3, 0.5, 0.05) } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,   // r29: 화면에 바로 그릴 때(⑥ 엽서 세상)는 들판 합성과 같은 톤매핑. rt에 그릴 때는 three가 톤매핑을 빼므로 전과 같다
    vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    // r30: 단색 그라데이션 대신 지평선 위 밝은 띠, 옅은 구름 띠, 희미한 별, 달과 달무리, 안개에 잠기는 먼 언덕·숲 세 겹(uO = 들판 원점에서 본 카메라 자리, 달린 만큼 다가온다)
    fragmentShader: `uniform vec3 c,uMoon,uO,uN;uniform float ws,hz;varying vec3 vD;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
      // 전나무 실루엣: 숲과 빈터가 번갈아(낮은 잡음으로 무더기). r30 최종(룩뎁 "뾰족한 나무"): 머리를 반폭의 .55 반지름으로 둥글게(품도 넓게, 가장 큰 나무 2.6→2.2), 층마다 가지 끝이 둥글게 처지고,
      // 이웃 나무와 부드럽게 녹아 겹치며(smx), 열에 셋은 눈 얹힌 둥근 덩어리(키 작은 활엽·관목)
      float smx(float a,float b,float k){float q=clamp(.5+.5*(a-b)/k,0.,1.);return mix(b,a,q)+k*q*(1.-q);}
      float firs(float s,float cw,float h0,float h1,float keep,float sd){float fm=smoothstep(.42,.72,n(vec2(s/(9.*cw),sd+9.))),m=fm*h0*.5*(.4+.6*n(vec2(s/cw*.6,sd+4.))),ci=floor(s/cw);   // 숲 지붕(나무 사이를 메운 낮은 덩어리)
        for(int i=-2;i<=2;i++){float k=ci+float(i),x=(k+.5+.7*(h(vec2(k,sd+1.))-.5))*cw,kp=keep*smoothstep(.25,.55,n(vec2(x/(9.*cw),sd+9.)));
          if(h(vec2(k,sd))<kp){float ht=mix(h0,h1,pow(h(vec2(k,sd+2.)),1.6)),tr=0.;
            if(h(vec2(k,sd+7.))<.3){float u=abs(s-x)/(ht*.6);tr=u<1.?ht*.62*sqrt(1.-u*u)*(1.+.05*sin(u*11.+k*3.)):0.;}   // 둥근 덩어리
            else{float u=abs(s-x)/(ht*mix(.42,.56,h(vec2(k,sd+5.))));
              if(u<1.){float pr=1.-(sqrt(u*u+.3025)-.55)/.5913,q=pr*3.6+h(vec2(k,sd+6.));tr=ht*(pr+.08*(sqrt(max(1.-pow(2.*fract(q)-1.,2.),0.))-1.)*smoothstep(.95,.55,pr));}}   // 둥근 머리 + 층마다 둥근 가지 끝(반원 물결)
            if(tr>0.)m=smx(m,tr,.16*h0);}}   // 겹친 나무는 부드럽게 녹아 붙는다
        return m;}
      float sil(vec3 d,float D,float hA,float hF,float cw,float t0,float t1,float keep,float sd,out float y,out float top){
        vec2 o=uO.xz,dd=normalize(d.xz);float b=dot(o,dd),cc=dot(o,o)-D*D,t=-b+sqrt(max(b*b-cc,0.));
        vec2 p=o+t*dd;float s=atan(p.y,p.x)*D;y=uO.y+t*d.y/max(length(d.xz),1e-3);
        top=hA*(.6*n(vec2(s*hF,sd))+.3*n(vec2(s*hF*2.7,sd+3.))+.1*n(vec2(s*hF*6.,sd+5.)))+(cw>0.?firs(s,cw,t0,t1,keep,sd):0.);
        float aa=.0045*t;return smoothstep(aa,-aa,y-top)*smoothstep(-aa,aa,y);}   // 안개 속이라 가장자리가 부드럽다(r30 최종 .0032→.0045)
      void main(){vec3 d=normalize(vD);float e=d.y,eu=max(e,0.),k=1.-ws;
        vec3 col=mix(c,uN,pow(smoothstep(0.,.3,eu),.6)*k);   // 지평선 = 안개 빛, 위로 짙은 밤
        col+=c*.3*smoothstep(0.,.025,eu)*exp(-eu/.07)*k;   // 지평선 바로 위 밝은 띠(지평선 자체는 안개 빛 그대로: 눈밭 끝과 이어진다)
        float az=atan(d.z,d.x);vec2 cq=vec2(az*2.2,eu*13.);float cl=.55*n(cq)+.3*n(cq*2.1+4.)+.15*n(cq*4.7+9.);
        float cb=smoothstep(.52,.8,cl)*smoothstep(.03,.1,eu)*(1.-smoothstep(.22,.42,eu));
        float ma=sqrt(max(2.-2.*dot(d,uMoon),0.)),glow=.15*exp(-ma/.028)+.11*exp(-ma/.085)+.05*exp(-ma/.25),ring=.05*exp(-pow((ma-.16)/.036,2.));   // r30 최종: 달무리를 달 곁은 짙게, 바깥으로 길게
        col=mix(col,c*.95+vec3(.22,.25,.34)*glow*3.,cb*.62*k);   // 구름: 달 가까이는 밝게 비친다
        vec2 sg=vec2(az,asin(clamp(e,0.,1.)))*230.,si=floor(sg);
        float st=step(.984,h(si))*smoothstep(.3,.05,length(fract(sg)-.5-.4*(vec2(h(si+.7),h(si+1.9))-.5)))*(.3+.7*h(si+3.3));
        col+=vec3(.5,.56,.78)*.45*st*smoothstep(.07,.3,eu)*(1.-cb)*(1.-smoothstep(0.,.2,glow))*k;
        col+=mix(vec3(.55,.58,.68),vec3(.36,.44,.68),smoothstep(.0,.12,ma))*glow*k+vec3(.4,.46,.68)*ring*k;   // 달 곁은 흰빛, 멀어지며 푸르게
        {vec3 mt=normalize(cross(uMoon,vec3(0.,1.,0.))),mb=cross(mt,uMoon);vec2 mq=vec2(dot(d,mt),dot(d,mb))/.0085;   // r30 최종(룩뎁 "납작한 달"): 구면 음영(가장자리와 왼쪽 아래가 은은히 어둡다) + 큰 얼룩(바다) 두 겹
          float mz=sqrt(max(1.-dot(mq,mq),0.)),lam=clamp(dot(vec3(mq,mz),normalize(vec3(.4,.32,.86))),0.,1.),mar=.55*n(mq*1.7+7.)+.45*n(mq*3.6+2.);
          col=mix(col,vec3(1.85,1.9,2.05)*(.36+.64*pow(lam,.8))*(1.-.26*smoothstep(.42,.72,mar))*(1.-.07*n(mq*13.)),smoothstep(.0095,.0075,ma)*k);}
        float y,tp,a;
        a=sil(d,120.,8.,1./30.,0.,0.,0.,0.,1.,y,tp);col=mix(col,c*mix(.6,1.05,.45+.55*(1.-smoothstep(0.,.6*tp,y))),a*k);   // 먼 언덕(눈 덮인, 밑동은 높이 안개)
        a=sil(d,74.,2.6,1./18.,1.,1.1,2.2,.6,7.,y,tp);col=mix(col,c*mix(.36,1.02,.35+.55*(1.-smoothstep(0.,.7*tp,y))),a*k);   // 언덕 위 숲
        a=sil(d,46.,1.,1./12.,1.4,.9,2.2,.45,13.,y,tp);col=mix(col,c*mix(.28,1.,.3+.6*(1.-smoothstep(0.,.8*tp,y))),a*k);   // 가까운 전나무 무리
        col*=1.-hz*smoothstep(0.,.14,e);   // r29c ⑨: 지평선 바로 위 하늘을 눈밭(안개 빛)보다 조금 어둡게: 화면 폭 전체에 걸친 부드러운 밝기 경계
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  sky.renderOrder = -10; sky.frustumCulled = false; sky.visible = false; inner.add(sky);   // Fog는 색을 복사해 두므로 같은 색 객체를 물린다
  // r29 ⑥ 엽서 세상(가상 카메라가 AR 자리를 떠난 뒤): 떠나는 순간의 카메라 영상 한 장을 엽서 면(탁자 면)에 그 자리에서 비춰 둔다(엽서와 탁자는 한 평면이라
  // 카메라가 움직여도 맞는다). 엽서에서 멀수록, 영상 밖일수록 들판 안개색으로 묻힌다(k = 0이면 영상 그대로). 그 위 하늘은 들판 하늘(sky)
  const projU = { map: { value: null }, vp: { value: new THREE.Matrix4() }, uvT: { value: new THREE.Vector4(0, 0, 1, 1) }, fogc: { value: fogCol }, k: { value: 0 }, card: { value: new THREE.Vector2(0.5, CARD_H / 2) } };
  const projector = new THREE.Mesh(new THREE.PlaneGeometry(14, 14, 1, 1), new THREE.ShaderMaterial({
    uniforms: projU, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2,
    vertexShader: 'varying vec3 vW;varying vec2 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vP=position.xy;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `uniform sampler2D map;uniform mat4 vp;uniform vec4 uvT;uniform vec3 fogc;uniform float k;uniform vec2 card;varying vec3 vW;varying vec2 vP;
      void main(){vec4 c=vp*vec4(vW,1.);vec2 s=c.xy/max(c.w,1e-5)*.5+.5;
        float e=c.w>0.?smoothstep(0.,.04,min(min(s.x,1.-s.x),min(s.y,1.-s.y))):0.;
        vec3 col=texture2D(map,uvT.xy+clamp(s,0.,1.)*uvT.zw).rgb,f=fogc;
        #ifdef TONE_MAPPING
        f=toneMapping(f);
        #endif
        float d=length(max(abs(vP)-card,0.));
        gl_FragColor=vec4(mix(col,f,k*max(smoothstep(.15,1.1,d),1.-e)),1.);
        #include <colorspace_fragment>
      }`,
  }));
  projector.renderOrder = -1; projector.visible = false; anchor.add(projector);
  const camV = new THREE.PerspectiveCamera(), skyCam = new THREE.PerspectiveCamera(), cardTs = new THREE.Object3D(), qL = new THREE.Quaternion(), Zr = new THREE.Vector3(0, 0, -1);
  let lookOff = new THREE.Vector3(), fovL = 60;
  let inside = false, TC, KEYS, lean = 0, visW = 1, visH = 1;
  const fogF = [60, 120], frameShift = new THREE.Vector3(), pcR = new THREE.PerspectiveCamera(46, 1, 0.02, 60), smooth = (u) => u * u * (3 - 2 * u);
  // 카메라 길: 점마다 [초, 값...]. 이웃 점으로 기울기를 잡는 Catmull-Rom(시간 간격 반영) 3차 Hermite라 위치와 속도가 이어진다.
  // 첫 점은 서 있던 휴대폰에서 속도 0으로 출발하고, 끝 점 뒤로는 그 속도로 계속 흐른다(카메라가 서지 않는다)
  const spline = (t, K) => {
    const n = K.length - 1, d = K[0].length - 1;
    const m = (i) => Array.from({ length: d }, (_, j) => (i === 0 ? K.m0?.[j] ?? 0 : i === n ? (K[n][j + 1] - K[n - 1][j + 1]) / (K[n][0] - K[n - 1][0]) : (K[i + 1][j + 1] - K[i - 1][j + 1]) / (K[i + 1][0] - K[i - 1][0])));
    if (t <= K[0][0]) return K[0].slice(1);
    if (t >= K[n][0]) { const g = m(n); return K[n].slice(1).map((x, j) => x + g[j] * (t - K[n][0])); }
    let i = 0; while (t > K[i + 1][0]) i++;
    const h = K[i + 1][0] - K[i][0], u = (t - K[i][0]) / h, u2 = u * u, u3 = u2 * u, a = m(i), b = m(i + 1);
    return K[i].slice(1).map((x, j) => (2 * u3 - 3 * u2 + 1) * x + (u3 - 2 * u2 + u) * h * a[j] + (-2 * u3 + 3 * u2) * K[i + 1][j + 1] + (u3 - u2) * h * b[j]);
  };
  // r27a: 눈 덩어리가 화면을 다 덮은 순간 들판 세상으로. 썰매는 제자리(유리 속 받침 눈밭)에 앉아 길(+x)을 보고, 카메라는 그 앞에서 다가오는 썰매를 맞는다
  const enter = () => {
    inside = true;
    const root = globe.root, ts = globe.toySet;
    inner.add(root); root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.setScalar(1); root.updateMatrixWorld(true);
    if (ts) { if (ts.parent !== root) seat(ts); ts.position.copy(ts.userData.p0); ts.position.y += globe.fieldY - ts.userData.y0; ts.rotation.set(0, 0, 0); ts.scale.setScalar(TOY_SCALE); ts.updateMatrixWorld(true); }
    const P0 = stage.camera.projectionMatrix, cr = stage.renderer.domElement.getBoundingClientRect();
    visW = innerWidth / cr.width; visH = innerHeight / cr.height; pcR.aspect = P0.elements[5] / P0.elements[0];
    const c = new THREE.Box3().setFromObject(ts ?? root).getCenter(new THREE.Vector3());
    TC = c.add(new THREE.Vector3(0.08, 0.02, 0).multiplyScalar(TOY_SCALE / 0.28));   // 달리는 동안 카메라가 도는 가운데(인형 묶음 가운데보다 말 쪽으로 조금)
    // r29: 엽서 위에서 썰매 바로 뒤에 붙은 카메라(묶음 자체 좌표 AR0.camL, 보는 곳 AR0.tgtL)를 들판의 같은 묶음 자리로 옮긴다 = 같은 화면.
    // 거기서 SWAP+XF까지 붙어 있다가(엽서 세상과 겹쳐 바뀌는 동안) 속도 0에서 천천히 뒤로 물러난다
    const p = AR0.camL.clone().applyMatrix4(ts.matrix), sp = new THREE.Spherical().setFromVector3(p.sub(TC));
    lookOff = AR0.tgtL.clone().applyMatrix4(ts.matrix).sub(TC);
    fovL = radToDeg(2 * Math.atan(1 / P0.elements[5]));   // 휴대폰 화각에서 들판 화각으로(fly)
    const keys = [[SWAP + XF, radToDeg(sp.theta), 90 - radToDeg(sp.phi), sp.radius], ...RCAM.map(([k, az, el, dd]) => [k, az, el, dd * 1.1 * TOY_SCALE / 0.28])];
    for (let i = 1; i < keys.length; i++) keys[i][1] = keys[i - 1][1] + ((((keys[i][1] - keys[i - 1][1]) % 360) + 540) % 360) - 180;   // 방위는 짧은 쪽으로
    keys.m0 = [0, 0, 0];
    KEYS = keys;
    globe.flakeA = 0; globe.enterWorld();   // r29: 주광은 엽서 자리에서 들판 자리로 2초에 걸쳐 옮긴다(keyK, 바뀌는 순간 썰매 빛이 같다)
    clearPath();
    vigField();
    flakeScale = 1; flakeCount = 2.2;   // 유리 속: 작고 많고 옅은 눈
    stage.renderer.shadowMap.autoUpdate = false; fitRT();
  };
  // r26b 다이브 통로: 밀고 들어가는 동안(TB까지) 카메라에서 유리 가운데로 향하는 축 둘레 20도 원뿔 안의 나무, 그 뒤 들판 카메라 길에서 인형을 가리는 나무,
  // 잎은 화면에 보이는데 밑동은 화면 밖인 나무(하늘에 뜬 덩어리로 보였다), 카메라가 스치는 나무는 숲 줄을 따라(x) 다이브 뒤에 흘러 들어올 자리로 먼저 옮기고,
  // 안 되면 바깥(+z는 더 앞, -z는 더 뒤)으로 옮긴다. 그래도 안 되면 뺀다. 다이브가 끝난 뒤(들판 카메라)의 숲은 그대로 둔다
  const clearPath = () => {
    const trees = globe.forest?.children ?? [], F = globe.forestSpan, Y0 = globe.fieldY, cosB = Math.cos(degToRad(12)), NEAR = +(Q.get('treenear') ?? 3.6);
    const cams = [];
    for (let t = SWAP, w = 0; t <= END_T + 1e-6; t += 1 / 30) {   // r29b: 눈보라 끝까지   // r27a: 걷힘부터 눈보라 전까지. 들판이 흐른 거리는 북 박자 없이 빠르기 1.15배로 넉넉히 어림한다
      if (Math.round((t - SWAP) * 30) % 2 === 0) { fly(t, 0, 1, 0); cams.push({ t, w, c: cam2.clone(), toTC: TC.clone().sub(cam2.position).normalize(), dTC: cam2.position.distanceTo(TC) }); }
      w += SPEED * 1.15 * rideCalm(t) / 30;
    }
    const q = new THREE.Vector3(), d = new THREE.Vector3(), see = (p, c) => { q.copy(p).project(c); return Math.abs(q.x) < visW && Math.abs(q.y) < visH && q.z < 1 && q.z > -1; };
    const bad = (tr, z, x0 = tr.userData.x) => {
      const { ht, r } = tr.userData;
      for (const { w, c, toTC, dTC } of cams) {
        const x = THREE.MathUtils.euclideanModulo(x0 - w + F, 2 * F) - F, base = new THREE.Vector3(x, Y0, z);
        if (Math.hypot(x - c.position.x, z - c.position.z) < r + 0.35) return true;
        const pts = [[0, 0.35, 0], [0.7, 0.35, 0], [-0.7, 0.35, 0], [0, 0.35, 0.7], [0, 0.35, -0.7], [0, 0.65, 0], [0, 1, 0]].map(([a, b, e]) => new THREE.Vector3(x + a * r, Y0 + b * ht, z + e * r));
        let crown = false;
        for (const p of pts) {
          d.copy(p).sub(c.position); const L = d.length(); d.divideScalar(L);
          if (L < dTC && d.dot(toTC) > cosB) return true;
          crown ||= see(p, c);
        }
        if (crown && !see(base, c)) return true;
        if (crown && Math.hypot(x - c.position.x, z - c.position.z) < NEAR * ht) return true;   // r29b: 카메라 곁을 크게 스치는 나무(화면 높이의 1/3 넘게)는 바깥으로 옮기거나 뺀다
      }
      return false;
    };
    let moved = 0, off = 0;
    for (const tr of trees) {
      const z0 = tr.position.z, x0 = tr.userData.x, o = tr.userData.side > 0 ? 1 : -1;
      const tries = [[0, 0], [2, 0], [-2, 0], [4, 0], [-4, 0], [6, 0], [-6, 0], ...[1, 2, 3, 4, 5, 6].map((k) => [0, 0.6 * k * o])];
      const ok = tries.find(([dx, dz]) => !bad(tr, z0 + dz, x0 + dx));
      if (!ok) { tr.userData.off = true; tr.visible = false; off++; continue; }
      if (ok[0] || ok[1]) moved++;
      tr.userData.x = x0 + ok[0]; tr.position.z = z0 + ok[1];
    }
    if (Q.has('probe')) window.__clear = { trees: trees.length, moved, off };
  };
  // 카메라: 인형 묶음 가운데(TC)를 도는 구면 좌표 [방위, 높이, 거리]와 보는 곳을 같은 곡선으로. 화각은 휴대폰 카메라에서 들판 화각으로 서서히
  const fly = (t, hopIn, gal, dt) => {
    cam2.matrixAutoUpdate = true;
    cam2.scale.setScalar(1);
    const v = sm01(seg(t, SWAP + XF, SWAP + XF + 1.4));   // r29: 0 = 썰매 바로 뒤에 붙은 자리(엽서 위 카메라와 같은 화면), 1 = 들판 카메라 길
    const [az, el, dd] = spline(Math.max(t, KEYS[0][0]), KEYS);
    tmp2.setFromSphericalCoords(dd, degToRad(90 - el - 2 * tiltY * v), degToRad(az + 4 * tiltX * v));
    cam2.position.copy(TC).add(tmp2); cam2.position.x -= camOff;
    const sh = reduce ? 0 : 0.02 * gust(t) ** 2;   // 눈보라 바람에 점점 세게 흔들린다
    cam2.position.x += sh * Math.sin(t * 41); cam2.position.y += sh * Math.sin(t * 37 + 1) + hopIn * v; cam2.position.z += sh * Math.sin(t * 29 + 2);
    cam2.up.copy(Y); cam2.lookAt(tmp.copy(TC).add(frameShift).addScaledVector(lookOff, 1 - v));
    // r30: 썰매를 따라가는 손 흔들림(느린 출렁임 몇 겹 + 말 걸음 박자의 작은 들썩임). 붙어 있는 동안(v = 0)과 올려다볼 때는 없다
    const hk = reduce ? 0 : LK('shk', 1) * v;
    if (hk > 0) {
      const r = 0.0055 * hk;
      cam2.rotateY(r * (Math.sin(t * 1.7 + 0.4) + 0.55 * Math.sin(t * 3.1 + 2.2) + 0.25 * Math.sin(t * 6.3)));
      cam2.rotateX(r * (0.8 * Math.sin(t * 2.3 + 1.1) + 0.45 * Math.sin(t * 4.1 + 0.3)) + 0.003 * hk * gal * Math.sin(gait));
      cam2.rotateZ(0.6 * r * Math.sin(t * 1.3 + 2.7));
      cam2.position.y += 0.008 * hk * gal * Math.sin(gait - 0.5);
    }
    pcR.fov = fovL + (46 + 9 * gal - fovL) * v; pcR.updateProjectionMatrix(); cam2.projectionMatrix.copy(pcR.projectionMatrix);
    cam2.projectionMatrixInverse.copy(cam2.projectionMatrix).invert(); cam2.updateMatrixWorld();
    const a = cam2.projectionMatrix.elements;
    // r26: 썰매 묶음이 화면 가장자리 10% 안으로 들어오면 보는 곳을 그만큼 옮긴다(r25는 7.8초에 썰매가 왼쪽 끝에 잘렸다)
    const ts = globe.toySet;
    if (ts && !reduce && t > SWAP + XF + 0.6) {   // r34: 닫힐 때까지 썰매를 화면 안에 둔다   // r29: 붙어 있는 동안(썰매가 화면을 채운다)과 올려다볼 때는 옮기지 않는다
      const bb = new THREE.Box3().setFromObject(ts); let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (let i = 0; i < 8; i++) { tmp.set(i & 1 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 4 ? bb.max.z : bb.min.z).project(cam2); x0 = Math.min(x0, tmp.x / visW); x1 = Math.max(x1, tmp.x / visW); y0 = Math.min(y0, tmp.y / visH); y1 = Math.max(y1, tmp.y / visH); }
      const need = (lo, hi, m) => (hi - lo > 2 * m ? (lo + hi) / 2 : lo < -m ? lo + m : hi > m ? hi - m : 0);
      const nx = need(x0, x1, 0.8), ny = need(y0, y1, 0.78), k = 1 - Math.exp(-dt * 5), dist = cam2.position.distanceTo(TC);
      frameShift.addScaledVector(tmp.setFromMatrixColumn(cam2.matrixWorld, 0), nx * visW * dist / a[0] * k).addScaledVector(tmp2.setFromMatrixColumn(cam2.matrixWorld, 1), ny * visH * dist / a[5] * k);
    }
  };
  const cc = new THREE.Color();
  const fieldPose = new THREE.Matrix4(), cardPose = new THREE.Matrix4();
  const seamPosition = new THREE.Vector3(), seamRotation = new THREE.Quaternion(), seamScale = new THREE.Vector3();
  let seamMatched = false;
  // Match the field camera in the moving team's local space before blending to the authored shot.
  const matchSeam = (t) => {
    if (!seamMatched || xf < 1) {
      const team = globe.toySet;
      cardTs.updateMatrix();
      team.updateWorldMatrix(true, false);
      cardPose.multiplyMatrices(AR0.rootM, cardTs.matrix);
      fieldPose.copy(cardPose).invert().premultiply(team.matrixWorld).multiply(camV.matrixWorld);
      fieldPose.decompose(seamPosition, seamRotation, seamScale);
      seamMatched = true;
    }
    const blend = sm01(seg(t, SWAP + XF, SWAP + XF + 0.65));
    cam2.position.lerpVectors(seamPosition, cam2.position, blend);
    cam2.quaternion.slerp(seamRotation, 1 - blend);
    const projection = cam2.projectionMatrix.elements, source = camV.projectionMatrix.elements;
    for (const i of [0, 1, 3, 4, 5, 7, 8, 9, 11, 12, 13, 15]) projection[i] = source[i] + (projection[i] - source[i]) * blend;
    // Preserve camera XY framing, including the scale change between the card and field teams.
    cam2.scale.lerp(seamScale, 1 - blend);
    if (blend === 0) {
      cam2.matrixAutoUpdate = false;
      cam2.matrix.copy(fieldPose);
    }
    cam2.projectionMatrixInverse.copy(cam2.projectionMatrix).invert();
    cam2.updateMatrixWorld(true);
    sky.position.copy(cam2.position);
    skyU.uO.value.set(cam2.position.x + world, cam2.position.y - globe.fieldY, cam2.position.z);
    if (Q.has('probe') && xf < 1) {
      const a = tmp.set(1, 0.3, 0).applyMatrix4(cardPose).project(camV);
      const b = tmp2.set(1, 0.3, 0).applyMatrix4(globe.toySet.matrixWorld).project(cam2);
      const error = Math.hypot(a.x - b.x, a.y - b.y);
      window.__seam = { t, error, maxError: Math.max(error, window.__seam?.maxError ?? 0) };
    }
  };
  // r29 ⑥ 엽서 세상을 가상 카메라(camV)로: 들판 하늘(톤매핑) 위에 엽서 장면(비춘 영상 판, 스노볼, 썰매, 눈). 들판과 겹치는 동안(inside)은
  // 스노볼 뿌리를 이 판에서만 엽서 위 제자리로 되돌려 그리고(썰매는 엽서 위 달리던 자리 cardTs), 들판 판에서 다시 들판으로 옮긴다
  const cardPass = () => {
    const r = stage.renderer, root = globe.root, ts = globe.toySet, back = inside;
    let keep = null;
    if (back) {
      keep = [ts.position.clone(), ts.quaternion.clone(), ts.scale.x];
      spinner.add(root); AR0.local.decompose(root.position, root.quaternion, root.scale);
      ts.position.copy(cardTs.position); ts.quaternion.copy(cardTs.quaternion); ts.scale.copy(cardTs.scale);
      globe.pass('ar'); globe.keyAt(0); ts.traverse((m) => { if (m.isMesh) { m.userData.cs1 = m.castShadow; m.castShadow = false; } });
      root.updateMatrixWorld(true);
    }
    const sp = sky.position.clone(), ws0 = skyU.ws.value; sky.position.set(0, 0, 0); sky.visible = true; skyU.ws.value = 0;
    r.render(inner, skyCam); sky.visible = false; sky.position.copy(sp); skyU.ws.value = ws0;
    r.autoClear = false; r.clearDepth(); r.shadowMap.needsUpdate = true; r.render(stage.scene, camV); r.autoClear = true;
    if (back) {
      inner.add(root); root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.setScalar(1);
      ts.position.copy(keep[0]); ts.quaternion.copy(keep[1]); ts.scale.setScalar(keep[2]);
      ts.traverse((m) => { if (m.isMesh) m.castShadow = m.userData.cs1; });
      root.updateMatrixWorld(true);
    }
  };
  S0.render = () => {
    const r = stage.renderer;
    if (!camOn) return false;   // ①~⑤ 엽서 위: AR 카메라로 기본 그리기(눈발도 엽서 장면에 들어 있다)
    r.getClearColor(cc); const ca = r.getClearAlpha();
    if (!inside || xf < 1) cardPass();
    if (!inside) return true;
    fitRT(); globe.keyAt(keyK);
    // 들판(rt): 남색 하늘, 안개, 숲, 들판 눈, 인형과 트리. 노출 잠금을 걸어 화면에 얹는다
    globe.pass('field', world); sky.visible = true; if (spray) spray.points.visible = true; inner.fog.near = fogF[0]; inner.fog.far = fogF[1];
    r.setRenderTarget(rt); r.setClearColor(fogCol, 1); r.clear(); r.shadowMap.needsUpdate = true; r.render(inner, cam2); r.setRenderTarget(null); r.setClearColor(cc, ca);
    if (stage.renderer.capabilities.isWebGL2) { r.setRenderTarget(lumRT); r.render(lumQ, cam2); r.setRenderTarget(null); }
    if (aeP) { r.setRenderTarget(aeP.rt); r.render(aeP.q, cam2); r.readRenderTargetPixels(aeP.rt, 0, 0, 1, 1, aeP.px); r.setRenderTarget(null); window.__La = aeP.px[0]; }
    sky.visible = false; if (spray) spray.points.visible = false;
    r.autoClear = false;
    comp.material.stencilWrite = false; comp.material.uniforms.a.value = xf; r.render(comp, cam2);   // r29: 엽서 세상 위로 들판이 xf만큼(겹쳐 바뀐다)
    if (endDim > 0) { dim.material.uniforms.a.value = endDim; r.render(dim, cam2); }
    r.autoClear = true;
    return true;
  };
  // 빛 고리: 받침 반지름의 r0배에서 시작해 엽서 가장자리 0.03 안쪽까지(가로세로 따로) 퍼진다. reach = 그중 얼마나 가는지, u = 0..1
  const RX = Math.min(0.5 + ax, 0.5 - ax) - 0.03, RY = Math.min(CARD_H / 2 + ay, CARD_H / 2 - ay) - 0.03;
  const ringAt = (r, r0, reach, u) => {
    const base = (globe?.baseR ?? 1.285) * S * r0, e = reach * out3(u);
    r.scale.set((base + (Math.max(RX, base) - base) * e) / 0.48, (base + (Math.max(RY, base) - base) * e) / 0.48, 1);
  };
  const spawnRate = (rate, dt, fn) => { const n = rate * dt; for (let k = Math.floor(n + Math.random()); k > 0; k--) fn(); };
  // 받침 둘레에서 엽서 면을 따라 바깥으로 퍼지는 눈가루(등장, 덮개가 닫힐 때)
  const puff = (n, k) => {
    const R = (globe?.baseR ?? 1.285) * S;
    for (; n > 0; n--) { const a = rnd(6.28), r = R * rnd(1.12, 0.95), sp = rnd(0.55, 0.18) * k; snow.spawn(ax + Math.cos(a) * r, ay + Math.sin(a) * r, 0.006, Math.cos(a) * sp, Math.sin(a) * sp, rnd(0.32, 0.08) * k, rnd(1.1, 0.55), rnd(0.012, 0.005), 0); }
  };
  let gaitK = 1;   // 말 다리 박자: 들판에서 고요해진다
  // 인형 묶음을 받침 층에서 떼어 유리 뿌리에 바로 단다(자리는 그대로). p0 = 유리 속 제자리, c0 = 묶음 가운데(썰매 뒤끝~말 코끝의 가운데)
  const seat = (ts) => {
    const root = globe.root; root.updateMatrixWorld(true); root.attach(ts);
    const yaw0 = new THREE.Euler().setFromQuaternion(ts.quaternion, 'YXZ').y;
    Object.assign(ts.userData, { y0: ts.position.y, p0: ts.position.clone(), q0: ts.quaternion.clone(), yaw0, c0: ts.position.clone().add(new THREE.Vector3(Math.cos(yaw0), 0, -Math.sin(yaw0)).multiplyScalar(0.9 * TOY_SCALE)) });
    // 말 주둥이(묶음 자체 좌표): 말 정점 중 가장 앞(+x) 6 cm 안의 평균. 돌진 때 이 점을 휴대폰 시선 축에 맞춘다
    const h = globe.horse, inv = ts.matrixWorld.clone().invert(), w = new THREE.Vector3(), pts = [];
    h?.updateMatrixWorld(true);
    h?.traverse((m) => { if (!m.isMesh) return; const P = m.geometry.attributes.position; for (let i = 0; i < P.count; i += 7) pts.push(w.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld).applyMatrix4(inv).clone()); });
    const xm = pts.reduce((a, q) => Math.max(a, q.x), -1e9), tip = pts.filter((q) => q.x > xm - 0.06);
    ts.userData.nose = tip.length ? tip.reduce((a, q) => a.add(q), new THREE.Vector3()).divideScalar(tip.length) : new THREE.Vector3(3, 0.9, 0);
  };
  const teamShadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: SHADOW, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }));
  teamShadow.renderOrder = 1; teamShadow.visible = false; anchor.add(teamShadow);   // 엽서 위를 달리는 썰매 밑 그림자(r26과 같다)
  const cv = new THREE.Vector3(), cv1 = new THREE.Vector3(), cv2 = new THREE.Vector3(), cv3 = new THREE.Vector3(), fw = new THREE.Vector3(), qq = new THREE.Quaternion(), mx = new THREE.Matrix4(), mxv = new THREE.Vector3();
  // 도는 길(유리 좌표): ul = 0..1이 한 바퀴(LAP_A0에서 시계 반대). y는 엽서 면
  const lapAt = (a, o) => o.set(LAP[2] + LAP[0] * Math.cos(a), globe.minY, (Math.sin(a) < 0 ? LAP[3] : LAP[1]) * Math.sin(a));
  const lapP = (ul, o) => lapAt(LAP_A0 + 2 * Math.PI * ul, o);
  // r29 ⑥: 한 바퀴 빠르기 그대로 받침 앞을 지나(왼쪽 끝 a = π까지) 휴대폰에서 멀어지는 쪽(-z)으로 곧게. o = 묶음 가운데, h = 나아가는 쪽
  const runAt = (t, o, h) => {
    const w = 2 * Math.PI / (LAPT[1] - LAPT[0]), a = LAP_A0 + w * (t - RUN[0]);
    if (a < Math.PI) { lapP((a - LAP_A0) / (2 * Math.PI), o); h?.set(-LAP[0] * Math.sin(a), 0, LAP[1] * Math.cos(a)).normalize(); return o; }
    lapP((Math.PI - LAP_A0) / (2 * Math.PI), o); o.z -= LAP[1] * w * (t - RUN[0] - (Math.PI - LAP_A0) / w); h?.set(0, 0, -1); return o;
  };
  // r30 A ④⑤⑥: 묶음 가운데 J(끌채가 썰매 앞에 붙는 점, 인형 x 0.9)가 가는 길. 말은 J가 나아가는 쪽을 보고, 썰매 가운데(x 0.04)는 J에 끌려 뒤따른다(트레일러).
  // 공중에서는 말도 썰매도 방향을 틀지 않는다(썰매 각은 이륙 때 그대로). 코부터 내려앉아 0.3초에 수평이 된다(앞발굽 자리 PF를 길 위에 둔다).
  // 5.7초(LAPT 끝)에 r29 ⑥ 길(runAt)과 같은 자리, 같은 빠르기. 표(240Hz) = [x, z, 말 방향(이어진 각), 썰매 각(말 기준), 안쪽 기울기]
  const PJ = 0.9, PA = 0.04, PF = 2.66, PT = 1 / 240, nr = (th, o) => o.set(Math.sin(th), 0, Math.cos(th)), dv = (th, o) => o.set(Math.cos(th), 0, -Math.sin(th));
  const scAt = (t) => (t < LEAP[0] ? 1 : 1 + (BIG - 1) * out3(seg(t, ...LEAP)));
  let PATH = null;
  const buildPath = (Ud) => {
    const V3 = () => new THREE.Vector3(), y0 = Ud.p0.y, kB = TOY_SCALE * BIG, J0 = V3().set(Ud.c0.x, 0, Ud.c0.z), d1 = TH_T - Ud.yaw0, L1 = UP_R * Math.abs(d1);
    const C1 = J0.clone().addScaledVector(nr(Ud.yaw0, V3()), UP_R), JT = C1.clone().addScaledVector(nr(TH_T, V3()), -UP_R), hd = dv(TH_T, V3()), sd = V3().set(-hd.z, 0, hd.x);
    const pitchD = (u, D) => 0.3 * Math.atan(((globe.minY - y0) + 4 * LEAP_H * (1 - 2 * u)) / D) * (0.6 + 0.4 * sm01(Math.min(1, u / 0.15)));   // 이륙 때는 이미 앞을 든 각(0.6배)에서
    // 뛰는 거리 D: 내려앉아 수평이 되는 동안 썰매 뒤끝이 받침(화환 반지름 1.14 높이 .62, 금테 1.36 높이 .36)에 닿지 않는 가장 짧은 거리
    const ok = (D) => {
      const eL = pitchD(1, D);
      for (let i = 0; i <= 15; i++) {
        const tau = 0.3 * i / 15, e = eL * (1 - sm01(tau / 0.3)), F = JT.clone().addScaledVector(hd, D + 2.1 * tau + (PF - PJ) * kB), h = -(PF + 0.822) * kB * Math.sin(e);
        for (const z of [-0.47, 0, 0.47]) { const T = F.clone().addScaledVector(hd, -(PF + 0.822) * kB * Math.cos(e)).addScaledVector(sd, z * kB), r = Math.hypot(T.x, T.z); if ((r < 1.14 && h < 0.62) || (r < 1.36 && h < 0.36)) return false; }
      }
      return true;
    };
    let D = 0.6; while (D < 3 && !ok(D)) D += 0.02;
    const JL = JT.clone().addScaledVector(hd, D), vL = D / (LEAP[1] - LEAP[0]), w = 2 * Math.PI / (LAPT[1] - LAPT[0]), vE = w * LAP[1], TP = LAPT[1] - LEAP[1];
    // 내려앉은 뒤: SW_R 원호(나아가는 쪽이 받침 둘레 방향이 될 때까지) + 넓은 둘레에서 LAP으로 좁혀 드는 나선(A_M에서 붙는다) + LAP 나머지(LAP_A0 + 2π까지)
    const O = V3().set(LAP[2], 0, 0), C2 = JL.clone().addScaledVector(nr(TH_T, V3()), SW_R), pts = [JL.x, JL.z], p = V3(), q = V3();
    for (let b = 0.004; b < 4.7; b += 0.004) { const th = TH_T - b; nr(th, p).multiplyScalar(-SW_R).add(C2); pts.push(p.x, p.z); q.subVectors(p, O); if (Math.cos(th) * q.x - Math.sin(th) * q.z <= 0) break; }
    const aS = (Math.atan2(q.z, q.x) + 2 * Math.PI) % (2 * Math.PI), rS = Math.hypot(q.x, q.z), aE = LAP_A0 + 2 * Math.PI;
    for (let a = aS + 0.004; a < aE + 0.002; a += 0.004) { const aa = Math.min(a, aE), g = (rS - LAP[1]) * (1 - sm01(seg(aa, aS, A_M))); lapAt(aa, p).addScaledVector(q.set(Math.cos(aa), 0, Math.sin(aa)), g); pts.push(p.x, p.z); }
    // 굽기(1/반지름)가 원호와 나선 이음새에서 계단처럼 바뀌어 말 방향 빠르기가 한 프레임에 꺾였다(썰매 각도 5도씩 튀었다).
    // 0.01 간격으로 다시 찍어 굽기를 가우스(σ 0.35, 내려앉기 전으로는 넘기지 않는다)로 고르게 하고 다시 잇는다. 끝 방향과 끝 자리 어긋남은 길 전체에 고르게 나눈다
    const raw = (() => { const n0 = pts.length / 2, c = new Float64Array(n0); for (let i = 1; i < n0; i++) c[i] = c[i - 1] + Math.hypot(pts[2 * i] - pts[2 * i - 2], pts[2 * i + 1] - pts[2 * i - 1]); return { n0, c }; })();
    const ds = 0.01, M = Math.floor(raw.c[raw.n0 - 1] / ds) + 1, X = new Float64Array(M), Z = new Float64Array(M), TH = new Float64Array(M), KS = new Float64Array(M);
    for (let i = 0, k = 0; i < M; i++) { const s = i * ds; while (k < raw.n0 - 2 && raw.c[k + 1] < s) k++; const r = (s - raw.c[k]) / Math.max(1e-9, raw.c[k + 1] - raw.c[k]); X[i] = pts[2 * k] + (pts[2 * k + 2] - pts[2 * k]) * r; Z[i] = pts[2 * k + 1] + (pts[2 * k + 3] - pts[2 * k + 1]) * r; }
    TH[0] = TH_T; for (let i = 1; i < M; i++) { const a = Math.atan2(-(Z[i] - Z[i - 1]), X[i] - X[i - 1]); TH[i] = TH[i - 1] + Math.atan2(Math.sin(a - TH[i - 1]), Math.cos(a - TH[i - 1])); }
    const KR = new Float64Array(M); for (let i = 1; i < M; i++) KR[i] = (TH[i] - TH[i - 1]) / ds;
    const sg = 0.35 / ds, hw = Math.ceil(3 * sg), kEnd = KR[M - 1];
    const GK = Float64Array.from({ length: 2 * hw + 1 }, (_, d) => Math.exp(-0.5 * ((d - hw) / sg) ** 2));   // r30 최종: 가우스 무게를 한 번만 셈(1.3초 출발 첫 프레임이 휴대폰 CPU(6배 느림)에서 87ms 멈췄다)
    for (let i = 0; i < M; i++) { let a = 0, wsum = 0; for (let j = Math.max(0, i - hw); j <= i + hw; j++) { const wgt = GK[j - i + hw]; a += wgt * (j < M ? KR[j] : kEnd); wsum += wgt; } KS[i] = a / wsum; }
    { let th = TH_T; for (let i = 1; i < M; i++) th += KS[i] * ds; const e = (TH[M - 1] - th) / ((M - 1) * ds); for (let i = 1; i < M; i++) KS[i] += e; }
    { let th = TH_T, x = JL.x, z = JL.z; const ex = [X[M - 1], Z[M - 1]]; X[0] = x; Z[0] = z;
      for (let i = 1; i < M; i++) { th += KS[i] * ds; x += Math.cos(th) * ds; z -= Math.sin(th) * ds; X[i] = x; Z[i] = z; }
      const dx = ex[0] - X[M - 1], dz = ex[1] - Z[M - 1]; for (let i = 1; i < M; i++) { const b = sm01(i / (M - 1)); X[i] += dx * b; Z[i] += dz * b; } }
    pts.length = 0; for (let i = 0; i < M; i++) pts.push(X[i], Z[i]);
    const N = pts.length / 2, cum = new Float64Array(N);
    for (let i = 1; i < N; i++) cum[i] = cum[i - 1] + Math.hypot(pts[2 * i] - pts[2 * i - 2], pts[2 * i + 1] - pts[2 * i - 1]);
    // 빠르기: 내려앉은 빠르기에서 0.7초에 붙어 달리다 마지막 1초에 ⑥ 빠르기로(이 구간 길이를 꼭 3초에)
    const S2 = cum[N - 1], a1 = 0.7, a2 = 1.0, vc = (S2 - vL * a1 / 2 - vE * a2 / 2) / (TP - a1 / 2 - a2 / 2);
    const Fi = (x, a) => (x <= 0 ? 0 : x < a ? a * ((x / a) ** 3 - (x / a) ** 4 / 2) : a / 2 + x - a);
    const sPost = (tau) => vc * tau + (vL - vc) * (tau - Fi(tau, a1)) + (vE - vc) * Fi(tau - (TP - a2), a2);
    const onPoly = (s, o) => {
      let lo = 0, hi = N - 1; s = clamp(s, 0, cum[N - 1]);
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] < s) lo = m; else hi = m; }
      const r = (s - cum[lo]) / Math.max(1e-9, cum[hi] - cum[lo]), dx = pts[2 * hi] - pts[2 * lo], dz = pts[2 * hi + 1] - pts[2 * lo + 1];
      o.set(pts[2 * lo] + dx * r, 0, pts[2 * lo + 1] + dz * r); return Math.atan2(-dz, dx);
    };
    const hv = V3();
    const Jat = (t, o) => {
      if (t < RUNUP0) { o.copy(J0); return Ud.yaw0; }
      if (t < LEAP[0]) { const u = seg(t, RUNUP0, LEAP[0]), s = L1 * (3 * u * u - 2 * u ** 3) + vL * (LEAP[0] - RUNUP0) * (u ** 3 - u * u), th = Ud.yaw0 + Math.sign(d1) * s / UP_R; nr(th, o).multiplyScalar(-UP_R).add(C1); return th; }
      if (t < LEAP[1]) { o.copy(JT).addScaledVector(hd, D * seg(t, ...LEAP)); return TH_T; }
      if (t < LAPT[1]) return onPoly(sPost(t - LEAP[1]), o);
      runAt(t, o, hv); return Math.atan2(-hv.z, hv.x);
    };
    const T0 = TURN[0], n = Math.ceil((SWAP + XF + 0.05 - T0) / PT) + 1, tab = new Float32Array(n * 5), A = V3(), J = V3();
    let prev = Jat(T0, J), dA = null;
    A.copy(J).addScaledVector(dv(prev, p), -(PJ - PA) * TOY_SCALE);
    for (let i = 0; i < n; i++) {
      const t = T0 + i * PT; let th = Jat(t, J); th = prev + Math.atan2(Math.sin(th - prev), Math.cos(th - prev)); prev = th;
      const L = (PJ - PA) * TOY_SCALE * scAt(t);
      if (t >= LEAP[0] && t < LEAP[1]) { dA ??= Math.atan2(-(J.z - A.z), J.x - A.x) - th; A.copy(J).addScaledVector(dv(th + dA, p), -L); }
      else { dA = null; p.subVectors(J, A).setY(0).normalize(); A.copy(J).addScaledVector(p, -L); }
      const ts_ = Math.atan2(-(J.z - A.z), J.x - A.x);
      tab[i * 5] = J.x; tab[i * 5 + 1] = J.z; tab[i * 5 + 2] = th; tab[i * 5 + 3] = Math.atan2(Math.sin(ts_ - th), Math.cos(ts_ - th));
    }
    // 굽은 길에서 안쪽으로 기울기 = 도는 빠르기 x 나아가는 빠르기(0.2초 평균)
    const rl = new Float32Array(n), K = 24;
    for (let i = 1; i < n - 1; i++) { const j = i * 5, sp = Math.hypot(tab[j + 5] - tab[j - 5], tab[j + 6] - tab[j - 4]) / (2 * PT); rl[i] = clamp(-0.012 * sp * (tab[j + 7] - tab[j - 3]) / (2 * PT), -0.12, 0.12); }
    for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let k = Math.max(0, i - K); k <= Math.min(n - 1, i + K); k++) { s += rl[k]; c++; } tab[i * 5 + 4] = s / c; }
    if (Q.has('probe')) window.__plan = { D, vL, vc, vE, S2, JT: JT.toArray(), JL: JL.toArray(), aS, rS, kMaxRaw: Math.max(...KR.map(Math.abs)), kMax: Math.max(...KS.map(Math.abs)) };
    return { tab, n, T0, y0, eL: pitchD(1, D), pitch: (u) => pitchD(u, D) };
  };
  const PA_ = { x: 0, z: 0, yaw: 0, d: 0, roll: 0, sc: 1, y: 0, pitch: 0, air: 0, u: -1, px: PF };   // px = 길 높이에 닿는 발굽(앞을 들면 뒷발굽 1.58, 숙이면 앞발굽)
  const pathAt = (t) => {
    const P = PATH, f = clamp((t - P.T0) / PT, 0, P.n - 1.001), i = Math.floor(f), r = f - i, a = P.tab, j = i * 5, L = (k) => a[j + k] + (a[j + 5 + k] - a[j + k]) * r;
    PA_.x = L(0); PA_.z = L(1); PA_.yaw = L(2); PA_.d = L(3); PA_.roll = reduce ? 0 : L(4); PA_.sc = scAt(t); PA_.air = 0; PA_.u = -1;
    if (t < LEAP[0]) { PA_.y = P.y0; PA_.pitch = reduce ? 0 : PRE * sm01(seg(t, LEAP[0] - PRE_T, LEAP[0])); }   // 뛰기 직전 뒷발로 디디며 앞을 든다(앞발이 화환 위로 나가기 전에)
    else if (t < LEAP[1]) { const u = seg(t, ...LEAP); PA_.u = u; PA_.y = P.y0 + (globe.minY - P.y0) * u + 4 * LEAP_H * u * (1 - u); PA_.pitch = P.pitch(u) + (reduce ? 0 : (PRE - P.pitch(0)) * (1 - sm01(Math.min(1, u / 0.3)))); PA_.air = Math.sin(Math.PI * u); }
    else { PA_.y = globe.minY; PA_.pitch = P.eL * (1 - sm01(seg(t, LEAP[1], LEAP[1] + 0.3))); }
    PA_.px = PA_.pitch >= 0 ? 1.58 : PF;
    return PA_;
  };
  // r29 ⑥: 가상 카메라가 AR 자리를 떠나는 순간. 그 자리(유리 좌표)와 카메라 영상 한 장을 멈춰 두고 추적을 멈춘다(엽서가 그 자리에 선다).
  // 썰매 뒤에 붙는 거리 = 썰매 등판 폭이 화면 폭의 CHASE.fill이 되는 거리(휴대폰 화각마다 다르다)
  const freeze = () => {
    const root = globe.root, cam = stage.camera;
    root.updateWorldMatrix(true, false); cam.updateWorldMatrix(true, false);
    const rootM = root.matrixWorld.clone(), rootQ = root.getWorldQuaternion(new THREE.Quaternion());
    const p = cam.getWorldPosition(new THREE.Vector3()).applyMatrix4(rootM.clone().invert());
    const q = rootQ.clone().invert().multiply(cam.getWorldQuaternion(new THREE.Quaternion()));
    const c = runAt(RUN[0], new THREE.Vector3()), F = new THREE.Vector3(0, 0, -1).applyQuaternion(q);
    const cr = stage.renderer.domElement.getBoundingClientRect(), tanH = (innerWidth / cr.width) / cam.projectionMatrix.elements[0], db = SLED_W / (2 * CHASE.fill * tanH);
    AR0 = { p, up: new THREE.Vector3(0, 1, 0).applyQuaternion(q), tgt: p.clone().addScaledVector(F, p.distanceTo(c)), rootM, rootQ, local: root.matrix.clone(),
      camL: new THREE.Vector3(-0.82 - db, CHASE.h, CHASE.side), tgtL: new THREE.Vector3(CHASE.look[0], CHASE.look[1], 0) };
    for (const k of [camV, skyCam]) { k.projectionMatrix.copy(cam.projectionMatrix); k.projectionMatrixInverse.copy(cam.projectionMatrixInverse); }
    { const U0 = globe.toySet.userData, l = AR0.camL; skyU.uO.value.set(U0.p0.x + l.x * TOY_SCALE, l.y * TOY_SCALE, U0.p0.z + l.z * TOY_SCALE); }   // r30: ⑥ 엽서 세상 하늘의 먼 실루엣도 들판으로 바뀌는 순간의 카메라 자리에서
    const g = stage.grab?.();
    if (g) { const tx = new THREE.CanvasTexture(g.img); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; projU.map.value = tx; projU.uvT.value.set(...g.uv); }
    projU.vp.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    projector.visible = !!g; camOn = true;
    try { stage.pause?.(); } catch { /* 이미 멈춤 */ }
    if (Q.has('probe')) window.__path = { db, camL: AR0.camL.toArray(), p: p.toArray(), c: c.toArray(), tgt: AR0.tgt.toArray() };
  };
  // AR 자리에서 썰매 뒤 붙는 자리로: 자리는 SWAP에, 보는 곳은 0.3초 먼저 다 옮긴다(유리 좌표에서 섞어 camV, skyCam에). 붙는 자리는 나아가는 쪽을 -z로 고정한
  // 묶음 자체 좌표라, 받침 앞을 지나는 동안 카메라는 옆으로 흐르는 썰매를 보고, 곧게 멀어지기 시작하면 바로 뒤에 선다
  const sm5 = (u) => u * u * u * (u * (6 * u - 15) + 10), cP = new THREE.Vector3(), cT = new THREE.Vector3(), cU = new THREE.Vector3(), cC = new THREE.Vector3(), cM = new THREE.Matrix4();
  const camAt = (t) => {
    const A = AR0, k = TOY_SCALE * BIG, c = runAt(t, cC);
    const toRoot = (l, o) => o.set(c.x + k * l.z, c.y + k * l.y, c.z + 0.9 * k - k * l.x);
    const wp = sm5(seg(t, RUN[0], SWAP)), wt = sm5(seg(t, RUN[0], SWAP - 0.3));
    toRoot(A.camL, cP).lerpVectors(A.p, cP, wp); toRoot(A.tgtL, cT).lerpVectors(A.tgt, cT, wt); cU.lerpVectors(A.up, Y, wp).normalize();
    qL.setFromRotationMatrix(cM.lookAt(cP, cT, cU));
    camV.position.copy(cP).applyMatrix4(A.rootM); camV.quaternion.copy(A.rootQ).multiply(qL); camV.updateMatrixWorld();
    skyCam.quaternion.copy(qL); skyCam.updateMatrixWorld();
    if (Q.has('probe')) (window.__cam ??= []).push([+t.toFixed(3), ...cP.toArray().map((x) => +x.toFixed(3))]);
  };

  S0.attach = (g) => {
    // 유리에는 머리 위 조명을 뺀 반사를 쓴다: 위에서 내려다보면 그 조명이 유리 한가운데(말 등 위)에 하얀 점으로 맺혀 깜빡인다
    if (!g.glass.envMap) { g.glass.envMap = envMap(stage.renderer, false, true); g.glass.needsUpdate = true; }
    g.root.rotation.x = Math.PI / 2;   // 스노볼의 위(+y)를 엽서 면의 법선(+z)으로
    spinner.add(g.root);
    spray = makeSnow(reduce ? 300 : 1600, 1, g.fieldY); g.root.add(spray.points);   // 유리 속에서 달릴 때 발굽에 튀는 눈과 스쳐 가는 눈
    gale = makeStreaks(reduce ? 60 : 1600, 0.022); g.root.add(gale.points);
    // 유리 속 장면(안개 있음)용 셰이더를 미리 만들어 둔다. 들어가는 순간 만들면 재질 전부를 다시 짜느라 0.4초씩 멈춘다(11/17 영상)
    inner.environment = stage.scene.environment;
    // r26: 들판은 rt(톤매핑 없는 선형)에, 포털 바깥과 유리는 화면에 그리므로 두 벌을 다 만든다. 합성판, 하늘도
    const R = stage.renderer, ca = (o, sc) => R.compileAsync?.(o, cam2, sc).catch(() => {});
    R.setRenderTarget(rt); ca(g.root, inner); ca(sky, inner); R.setRenderTarget(null);
    ca(g.root, inner); ca(sky, inner); ca(comp); ca(dim); ca(lumQ); ca(projector); ca(gale.points, inner);   // r29: 하늘은 화면용(톤매핑)도, 비춘 영상 판
    // r30 최종: 들판을 처음 그리는 순간(6.95초) 0.15~0.22초 멈췄다(r29c 0.05초). rt를 화면 크기로 처음 키우고 반정밀 rt에 처음 그릴 때 ANGLE이 셰이더를 그 판 형식으로 다시 짓고
    // 들판 텍스처를 올린다. 붙일 때 들판 판을 rt에 한 번 그려 두고(화면에는 안 나온다) 보이기, 빛 세기, 자리를 그대로 되돌린다
    { const keep = [], rim0 = RIG.rim.value, par = g.root.parent, tr = [g.root.position.clone(), g.root.quaternion.clone(), g.root.scale.clone()], cm = cam2.matrix.clone();
      for (const s of [g.root, inner]) s.traverse((o) => keep.push([o, o.visible, o.isLight ? o.intensity : null]));
      fitRT(); inner.add(g.root); g.root.position.set(0, 0, 0); g.root.quaternion.identity(); g.root.scale.setScalar(1);
      g.pass('field', 0); sky.visible = true; cam2.position.set(0, 1.2, 4.5); cam2.lookAt(0, -0.5, 0); cam2.updateMatrixWorld(true);
      R.setRenderTarget(rt); R.clear(); R.render(inner, cam2); if (R.capabilities.isWebGL2) { R.setRenderTarget(lumRT); R.render(lumQ, cam2); } R.setRenderTarget(null);
      for (const [o, vi, it] of keep) { o.visible = vi; if (it !== null) o.intensity = it; }
      RIG.rim.value = rim0; par.add(g.root); g.root.position.copy(tr[0]); g.root.quaternion.copy(tr[1]); g.root.scale.copy(tr[2]); g.root.updateMatrixWorld(true);
      cm.decompose(cam2.position, cam2.quaternion, cam2.scale); cam2.updateMatrixWorld(true); }
  };
  S0.poke = () => { pending = 1; };

  // 유리구가 화면 어디에 얼마나 크게 보이는지(px): 유리 속 문구와 단추를 거기에 맞춘다
  const toScreen = (p) => { const r = stage.renderer.domElement.getBoundingClientRect(); tmp.copy(p).project(stage.camera); return [r.left + (tmp.x + 1) / 2 * r.width, r.top + (1 - tmp.y) / 2 * r.height]; };
  const glassOnScreen = () => {
    globe.root.getWorldPosition(v);
    const rad = globe.root.getWorldScale(tmp2).x, [x, y] = toScreen(v);
    // 받침 아랫단이 화면에서 가장 낮게 내려오는 곳(px): 정면에 가깝게 보면 받침이 유리 아래로 길게 보여서 단추를 그 밑에 둔다
    let low = 0;
    for (let a = 0; a < 6.28; a += 0.785) { tmp2.set(Math.cos(a) * globe.baseR, globe.minY, Math.sin(a) * globe.baseR); low = Math.max(low, toScreen(globe.root.localToWorld(tmp2))[1]); }
    return { x, y, r: Math.abs(toScreen(tmp2.setFromMatrixColumn(stage.camera.matrixWorld, 0).multiplyScalar(rad).add(v))[0] - x), low };
  };

  // 주변 어둠: 유리와 받침만 밝게 남긴다. 반지름은 화면 속 유리 크기에 맞춘다. 돌려주는 값 = 어둠이 짙어지는 유리 위쪽 높이(px)
  let vigF = false;   // r29: ⑥부터 들판 가장자리 어둠
  const vigField = () => {   // 유리 속: 가장자리만 부드럽게 어둡게
    const vs = $('vig').style; vs.setProperty('--gx', '50%'); vs.setProperty('--gy', '46%');
    vs.setProperty('--r0', `${0.3 * innerWidth}px`); vs.setProperty('--r1', `${1.0 * innerWidth}px`); vs.setProperty('--r2', `${1.9 * innerWidth}px`);
  };
  const vigAt = (g) => {
    const st = $('vig').style, cy = g.y + 0.3 * g.r;
    st.setProperty('--gx', `${g.x}px`); st.setProperty('--gy', `${cy}px`);
    const w = 1;
    st.setProperty('--r0', `${1.42 * w * g.r}px`); st.setProperty('--r1', `${1.78 * w * g.r}px`); st.setProperty('--r2', `${3.2 * w * g.r}px`);
    return cy - 1.78 * g.r - 4;
  };

  // 한 번 흔들 때: 북, 유리 속 눈, 유리 밖으로 휘감기는 눈, 썰매 자국이 덮인다
  const kick = (k) => {
    S0.level = k; last = S0.t; shakes.push(S0.t); shakesC.push(clock);
    globe.shake(0.9 + 0.35 * k); globe.wind = k / 3;
    for (const [d, kung, g] of HITS[k]) { beats.push({ t: S0.t + d, c: clock + d / RATE(S0.t), kung, g, ring: rings[beats.length % rings.length] }); (window.__beats ??= []).push([S0.t + d, kung, g]); }
    if (k === 3) { T3 = S0.t; $('ask').hidden = true; }
    if (inside) return;
    globe.root.getWorldPosition(v); anchor.worldToLocal(v);
    if (k === 1) {   // r28 첫 궁(덮개가 열릴 때): 눈 몇 송이만 유리 위로 천천히 날린다(r27a의 방사형 분출은 뺐다)
      for (let n = reduce ? 6 : 18; n > 0; n--) {
        const a = rnd(6.28), r = Math.sqrt(rnd()) * 0.55 * S;
        snow.spawn(v.x + Math.cos(a) * r + up.x * 0.95 * S, v.y + Math.sin(a) * r + up.y * 0.95 * S, v.z + up.z * 0.95 * S, rnd(0.03, -0.03), rnd(0.03, -0.03), rnd(0.2, 0.08), rnd(2.4, 1.4), rnd(0.012, 0.006), 0);
      }
    }
    for (let n = reduce ? 20 : 40 + 25 * k; n > 0; n--) {
      const a = rnd(6.28), r = rnd(1.6, 1.05) * S, sp = rnd(0.5, 0.25) * (0.7 + 0.15 * k);
      snow.spawn(v.x + Math.cos(a) * r, v.y + Math.sin(a) * r, v.z + rnd(0.7, -0.6) * S, -Math.sin(a) * sp + up.x * 0.1, Math.cos(a) * sp + up.y * 0.1, up.z * 0.1, rnd(2.2, 1.2), rnd(0.012, 0.006), 0);
    }
  };

  S0.step = (dt) => {
    // 흔드는 동안은 엽서를 잠깐 놓쳐도 마지막 자리에 그대로 둔다. 오래 놓치면 멈추고 다시 비추라고 한다
    const late = inside || (T3 != null && S0.t >= T3 + E3.ask);
    if (S0.lost && !late) {
      S0.lostFor += dt;
      if (S0.lostFor > GRACE) { $('lost').hidden = false; if (S0.lostFor > GRACE + 4) leave(); return; }
      anchor.visible = true;
    } else { S0.lostFor = 0; $('lost').hidden = true; if (S0.lost) anchor.visible = true; }
    clock += dt;
    prev = S0.t;
    if (!globe && S0.t >= 0.05) { hold += dt; if (hold > 8) leave(); } else S0.t += dt * RATE(S0.t);   // r34: 장면 시계는 구간마다 늦춰 흐른다
    const t = S0.t, tk = RATE(t);

    // 보는 쪽으로 기울이기: 엽서를 비스듬히 내려다보면 그대로 세우고, 정면에 가깝게 들고 보면 뒤로 기울인다
    anchor.updateWorldMatrix(true, false);
    anchor.worldToLocal(cam.copy(stage.camera.position));
    const off = -radToDeg(Math.atan2(cam.y, cam.z));   // 엽서 법선에서 아래쪽(엽서 아래 가장자리 쪽)으로 기운 각도
    const aT = degToRad(clamp(LEAN.full - off, 0, LEAN.max));
    alpha = alpha == null ? aT : alpha + (aT - alpha) * (1 - Math.exp(-dt * 1.2));
    up.set(0, Math.sin(alpha), Math.cos(alpha)); grav.copy(up).negate();

    // 1. 엽서가 깨어난다: 처음 0.3초는 인쇄된 엽서 위로 3D가 서서히 나타나고(r25), 받침 자리에 빛 고리가 퍼지고, 종이 위 눈가루가 떠오른다
    if (t < 0.1) stage.renderer.domElement.style.opacity = 1;   // r26b: 페이드 없이 바로(사용자 11/18: 페이드인은 특색이 없다). 등장은 아래 POP 크기로   // r26: 0.3초에 켜져 첫 장면이 튀었다(프레임 차이 2.5배)
    const wake = out3(seg(t, 0, 0.4)) + 0.35 * Math.sin(clock * 5) * seg(hold, 0, 0.5), pk = reduce ? 1 : Math.max(1e-3, popK(t));
    ripples.forEach((r, k) => {
      const u = seg(t, 0.02, 0.5);
      ringAt(r, k ? 1.02 : 0.15, 1, u); r.material.opacity = u > 0 && u < 1 ? (1 - u) ** 2 * 0.4 : 0;   // r25: 세기 절반
    });
    if (plate) { const k = sm01(seg(t, ...PLATE_T)); plate.visible = k > 0; plate.material.opacity = k; }
    if (at(0.02)) puff(reduce ? 30 : 90, 1);   // r26b: 솟는 순간 받침 둘레에서 눈가루가 짧게 퍼진다(기존 눈 입자)
    if (at(POP) && globe) { globe.shake(1.0); globe.wind = 0.45; }   // r28 ② 숨: 유리 속 눈이 멎지 않고 천천히 돈다

    // 2. 흔들기 반응: 받침 자리에서 들썩이고 돈다. 기울일 때는 그만큼 들어 올려 받침이 엽서 밑으로 들어가지 않게
    const R = (globe?.baseR ?? 1.285) * S;
    const wob = (w, a, f = 17) => (w < 0 ? 0 : a * Math.exp(-w * 3.4) * Math.sin(w * f));
    let sx = 0, tilt = 0, spin = 0;
    if (!reduce) for (const [i, s] of shakes.entries()) if (s < RUN[0]) { const w = clock - shakesC[i];   // r29: 가상 카메라가 떠난 뒤의 흔들기는 스노볼(과 거기 달린 썰매)을 흔들지 않는다
       const a = s === shakes[0] ? SHK1 : 1;   // r31 SHK1: v9 엽서에서는 스노볼이 화면에서 10% 작아(s .1951→.1749) ③ 덮개 박(첫 궁)의 산이 약 박의 1.8배로 내려갔다. 첫 궁의 흔들림과 들썩임만 그만큼 세게
       sx += a * wob(w, 0.016, 21); tilt += a * wob(w, 0.05, 17); spin += a * wob(w, 0.13, 19); }
    // 북 한 번에 한 박: 받침에서 빛 고리가 퍼지고(궁은 크고 따뜻하게, 딱은 작고 빠르게), 유리가 번쩍이고, 스노볼이 톡 들린다
    let flash = 0, hop = 0;
    for (const r of rings) r.material.opacity = 0;
    for (const b of beats) {
      const w = t - b.t, dur = b.kung ? 0.45 : 0.25;
      if (w < 0 || w > dur) continue;
      const u = w / dur;
      if (!b.kung && prev < b.t) globe?.shake(0.35);   // 딱: 유리 속 눈이 한 번 더 튄다
      if (!camOn) {   // r29: 가상 카메라가 떠난 뒤에는 엽서 위 고리를 그리지 않는다(낮은 눈높이에서 흰 호가 바닥을 쓸었다)   // r23: 유리 속으로 들어가는 동안은 엽서 위 고리를 그리지 않는다(다이브 첫 궁의 고리가 흰 호로 유리를 꿰뚫어 보였다)
        ringAt(b.ring, 1.02, b.kung ? 1 : 0.6, u);   // 받침 바로 바깥에서 엽서 가장자리 쪽으로. 치는 순간 가장 밝고 바로 사라진다
        b.ring.material.opacity = 0.5 * (1 - u) ** 2;   // r25: 세기 절반
        b.ring.material.color.setRGB(...(b.kung ? [1, 0.93, 0.8] : [0.82, 0.92, 1]));   // 궁은 살짝 따뜻하게, 딱은 차갑게
      }
      flash += b.g * Math.exp(-w * (b.kung ? 6 : 14));
      { const wc = clock - b.c; if (!reduce && !camOn && wc >= 0 && wc < 0.2) hop += (b.kung ? 0.1 : 0.045) * (b.t < GUST[1] ? SHK1 : 1) * S * Math.sin(Math.PI * wc / 0.2); }   // r34: 톡 들리는 것은 실제 0.2초
    }
    if (!reduce && t < POP) hop += 0.05 * S * Math.max(0, Math.sin(Math.PI * Math.min(1, t / (0.75 * POP))));   // 솟으며 위로 튀었다가 내려앉는다
    if (!camOn) {
      pivot.position.set(ax + sx, ay + R, 0);
      pivot.rotation.x = -alpha;
      spinner.position.set(0, -R, R * Math.abs(Math.sin(tilt)) + 0.0005 + hop);
      spinner.rotation.set(tilt, 0, spin);
      const br = reduce ? 1 : 1 + 0.012 * Math.sin(Math.PI * seg(t, POP, LID.open[0]));
      if (globe) { globe.root.scale.setScalar(S * pk * br); globe.root.position.z = -globe.minY * S * pk * br; }
    }

    // 접지 그림자: 받침 발자국 자리에. 앞이 들리면(정면에서 볼 때) 옅게
    const foot = ay + R * (1 - Math.cos(alpha)), shown = seg(t, T.base[0], T.base[1]);
    for (const [m, k, o] of [[soft, 4.6, 0.7], [contact, 2.12, 0.75]]) {
      m.position.set(ax + sx, foot, 0.002); m.scale.set(k * R * pk, k * R * Math.max(0.55, Math.cos(alpha)) * pk, 1);
      m.material.opacity = o * shown * (m === contact ? 1 - 0.6 * alpha / degToRad(LEAN.max) : 1);
    }
    for (const r of [...ripples, ...rings]) r.position.set(ax + sx, foot, 0.003);
    const on = t - T.on;   // 유리가 닫히며 불이 켜진다
    pool.material.opacity = 0.75 * wake * (1 - 0.6 * seg(t, 0.8, 1.6)) + 0.4 * seg(on, 0, 1.2) + 0.2 * flash;
    if (globe) globe.beat = flash;
    pool.scale.setScalar(S * pk * (3.4 + 0.8 * seg(on, 0, 1.2)));

    // 3. 덮개가 닫히면 눈보라가 저절로 시작되고 거세진다. 사람이 흔들거나 누르면 바로 한 단계 앞당긴다
    if (clock >= 3 && clock - dt < 3 && phase === 'play') $('skip').hidden = false;   // r34: 실제 3초   // 처음 3초는 건너뛰기를 숨긴다
    if (globe?.toySet && !camOn && t >= RUN[0]) freeze();
    if (camOn && t < SWAP + XF + 0.05) camAt(t);
    if (camOn && !inside) { fogCol.copy(NIGHT).lerp(HAZE, clamp(0.28 + 0.1 * S0.level, 0, 1)).lerp(MIST, mistK(t)); projU.k.value = sm01(seg(t, RUN[0], RUN[0] + 0.6)); }   // ⑥ 엽서 둘레가 들판 밤 안개에 묻힌다
    if (globe && !inside && t >= SWAP) enter();
    if (globe && S0.level < 3 && t >= T.lid[1]) {
      const user = pending && t - last >= 0.3;
      if (user || (t >= GUST[S0.level] && t - last >= 0.5)) kick(S0.level + 1);
    }
    if (t >= T.lid[1]) pending = 0;   // 유리가 닫히기 전에 누른 것은 한 번만 쳐 둔다

    // 말이 길을 찾듯 이쪽저쪽으로 방향을 튼다(썰매째로 조금)
    const yawT = reduce ? 0 : [0, 0.13, -0.12, 0.07][S0.level];
    yaw += (yawT - yaw) * (1 - Math.exp(-dt * 2.6));

    // 걸음: 불이 켜지면 걷기 시작하고, 뛰쳐나오면서 끝까지 내달린다(gal = 0 걸음 .. 1 질주)
    const gal = reduce ? 0 : seg(t, ...RIDE.run);
    const goT = reduce ? 0 : seg(t, RUNUP0 - 0.1, RUNUP0 + 0.2);   // r30: 덮개가 반쯤 열리면 달려 나간다   // r28: 덮개가 열린 뒤 걷기 시작해 뛰어오른다(숨 동안은 서 있다)
    pace += (goT - pace) * (1 - Math.exp(-dt * 6));
    gait += dt * tk * 2 * Math.PI * (0.9 + 2.3 * gal) * pace * gaitK * (1 + 0.05 * Math.sin(clock * 1.3) + 0.03 * Math.sin(clock * 3.1 + 1));   // 보폭이 조금씩 고르지 않다
    if (globe?.toySet) globe.move(gait, pace, clock, gal);

    const live = !inside;   // 들판으로 바뀌기 전까지 엽서 쪽이 움직인다
    if (globe && !live) globe.update(dt, clock, on, cam2);   // 유리 속에서도 촛불, 전구, 별이 계속 깜빡이고 꺼진다
    if (globe && live) {
      globe.pose(t, yaw, inside ? 0 : 0.06 * S0.level);
      globe.update(dt, clock, on, camOn ? camV : stage.camera);
    }
    // 눈보라는 유리 밖에도: 엽서 위 공중에 눈이 날리고, 화면 전체에 작은 눈이 비스듬히 내리며 가장자리가 조금 어두워진다
    if (S0.level > 0 || t > POP) spawnRate((reduce ? 16 : 70) * Math.max(S0.level, t < LID.open[1] ? 1.3 : 0.4), dt, () => {   // r28 ② 숨: 첫 궁 전에도 엽서 위로 눈이 조금씩 내린다   // r25: 화면에 붙은 눈(veil) 대신 엽서 둘레 3D 공간에만
      const h = rnd(1.3, 0.3);
      snow.spawn(ax + rnd(0.7, -0.7) + up.x * h, ay + rnd(0.5, -0.45) + up.y * h, up.z * h, rnd(0.16, 0.02), 0, 0, rnd(5, 3), rnd(0.01, 0.005), 0);
    });
    storm += ((S0.level ? 0.3 + 0.2 * S0.level : 0) - storm) * (1 - Math.exp(-dt * 5));
    if (camOn && !inside) { if (!vigF) { vigF = true; vigField(); } veil(dt, 0, 0.42 * sm01(seg(t, RUN[0], RUN[0] + 0.6)), 0, S0.level / 3); }   // r29 ⑥: 들판의 가장자리 어둠을 크레인이 시작할 때(밝기가 크게 오르는 동안) 미리 깐다. 바뀐 뒤에 깔면 밝기가 106→98로 내려갔다
    else if (!inside) { if (storm > 0.01 && globe) { vigAt(glassOnScreen()); veil(dt, 0, 0.16 * S0.level * (1 - seg(t, LEAP[0], LEAP[0] + 0.6)), 0, S0.level / 3); } }   // r25: 카메라 화면 위에 고정된 눈은 필터처럼 보였다(가장자리 어둠만 남긴다)
    else if (inside) {
      // 유리 속(r16): 숲이 뒤로 흘러가고 말은 들판 가운데서 내달린다. 북 칠 때마다 조금 더 빨라진다
      fly(t, reduce ? 0 : 0.15 * hop / S, gal, dt);
      const kk = (a, b) => (reduce ? 1 : smooth(seg(t, a, b))), uc = seg(t, RIDE.storm[1], END_T);   // r34 uc: 눈보라 끝에서 남색으로 닫히는 동안 0..1
      xf = reduce ? 1 : smooth(seg(t, SWAP, SWAP + XF));   // r29: 썰매 등판이 가운데를 덮은 동안 둘레가 엽서에서 들판으로
      keyK = sm01(seg(t, SWAP, SWAP + 2));   // 주광은 엽서 자리에서 들판 자리(거의 바로 위)로 천천히
      comp.material.uniforms.ae.value = Q.has('noae') ? 0 : 1;   // r29: 노출 잠금은 겹침 처음부터(r28처럼 겹친 뒤 풀면 들판이 127까지 밝아졌다가 105로 가라앉아 밝기가 왕복했다)
      const spd = SPEED * tk * gal * rideCalm(t) * (1 + 0.35 * flash) * (1 + 1.0 * (reduce ? 0 : sm01(seg(t, RIDE.away, RIDE.away + 1.5))));   // r27a: 0.9초에 걸쳐(눈보라 처음에 한 번 솟았다 꺼지지 않게)   // r25: 인형이 엽서 구도 배율(1.34배)로 커져 더 빨리 멀어지게   // r24: 카메라가 멈추면 썰매가 빨리 멀어져, 막이 닫힐 때 작은 실루엣이 된다
      world += spd * dt;
      globe.scroll(world, cam2.position);
      globe.dark = seg(world, 1.5, 4);   // 큰 나무가 멀어지면 그 촛불 빛도 같이 멀어진다
      const aw = reduce ? 0 : sm01(seg(t, RIDE.away, RIDE.away + 1.5));   // 카메라가 멈추고 썰매만 밤 속으로 멀어진다
      // r23 끝: 썰매가 멀어지는 동안 눈보라가 짙어져 화면을 채운다. 썰매는 희뿌연 눈보라 속으로 사라진다
      const ws = reduce ? 0 : inOut(seg(t, ...RIDE.storm));   // r29b ⑨: 올려다보는 처음에 눈보라가 걷히며 밤하늘(r29는 1.5초 내내 걷혀 지평선이 안 보였다)
      fogCol.copy(NIGHT).lerp(HAZE, clamp(0.28 + 0.1 * S0.level + 0.25 * flash * seg(t, RIDE.away, RIDE.away + 0.5), 0, 1)).lerp(MIST, mistK(t)).lerp(WHITE, 0.55 * (reduce ? 0 : inOut(seg(t, ...RIDE.storm))));   // r29b ⑨: 눈보라가 걷혀도 안개 빛은 밝게 남는다(먼 눈밭 = 밝은 지평선 띠, 하늘은 어두워진다)   // r27a: 희뿌연 화면 대신 꼬리 눈으로 세진다
      camOff += 0.45 * spd * aw * (1 - 0.9 * Math.max(gust(t), ws)) * dt;   // r34: 눈보라가 짙어지는 동안 덜 멀어진다(작아져도 끝까지 보이게)   // r27a: 카메라는 멈추지 않고 늦춰지기만 한다(눈밭이 멈춰 보이면 눈보라가 오르다 한 번 꺼졌다)   // r27 ⑩: 멈췄던 카메라가 다시 썰매를 쫓아 눈보라 속으로 점점 빠르게 달려 들어간다(막이 닫힐 때 가장 빠르다)
      // 들판 안개(포털 안에서부터). 숲 끝은 밤에 묻히고, 멀어지는 썰매는 68%까지만 잠긴다(흐린 실루엣). 카메라가 멀리 있는 동안은 인형까지 또렷하게 가까운 안개를 민다
      const dT = cam2.position.distanceTo(TC), hold = 1 - seg(t, SWAP + 0.1, SWAP + 1.1);   // r28: 눈발이 걷히는 동안 안개가 다가와 밝기가 오르기만 한다(v7: 걷힌 뒤에 안개가 다가와 87에서 102로 다시 올랐다)
      let n = 3 - 2.9 * ws, f = 12 - 8.5 * ws;   // r30: 가까운 눈밭은 맑게(달밤 안개는 먼 데서부터)   // r29b: 고요한 들판은 12까지(8.5면 세로 화면 옆으로 좁게 보이는 먼 나무가 안개 밖으로 나오기 전에 화면을 벗어나 숲이 비었다). 눈보라 끝은 그대로 3.5
      if (ws > 0) f = Math.max(f, n + (dT - n) / 0.5);   // r34: 썰매는 닫힐 때까지 절반까지만 잠긴다(눈보라 속에서도 보인다)
      n = Math.max(n, (dT - 1.4) * hold); f = Math.max(f, (dT + 4.9) * hold);
      fogF[0] = n; fogF[1] = f;
      // r26b: 눈보라 속 나무도 썰매만큼 안개에 잠긴다(가까운 나무가 썰매보다 짙게 남았다). 눈보라가 짙어져도 화면은 달리는 장면보다 밝아지지 않고 조금씩 가라앉는다
      globe.fogMin(ws > 0 ? THREE.MathUtils.smoothstep(dT, n, f) * Math.min(1, ws / 0.3) : 0);
      comp.material.uniforms.ref.value = AEREF * (1 - 0.45 * seg(t, ...RIDE.storm));   // r34: 노출은 눈보라 끝까지 고르게 내려간다(inOut은 끝에서 멈춰, 늘어나는 눈발에 밝기가 94 -> 99로 되올랐다)   // r29b ⑨: 걷혀도 노출이 올라가지 않게(밝기는 내려가기만)   // 다이브 동안 10% 낮게 들어가 1초에 걸쳐 풀린다(밝기가 오르기만 한다), 눈보라는 조금씩 가라앉는다
      globe.trackA(1 - seg(ws, 0.05, 0.4)); sky.position.copy(cam2.position); skyU.ws.value = ws; skyU.uO.value.set(cam2.position.x + world, cam2.position.y - globe.fieldY, cam2.position.z);
      // 말은 달리며 몸을 앞뒤로 흔들고 바람 쪽으로 숙인다
      lean += ((reduce ? 0.02 : 0.02 + 0.015 * gal + 0.03 * flash) - lean) * (1 - Math.exp(-dt * 6));
      const rock = reduce ? 0 : 0.8 * globe.pitch + 0.012 * (1 - gal) * pace * Math.sin(gait - 0.6);   // r30: 구보 박자 앞뒤 ±4도(r29c ±2도)
      const hs = globe.horse?.userData;
      if (hs?.pv) { RIG.lean.value = lean + rock; globe.horse.quaternion.setFromAxisAngle(Z, -(lean + rock)).multiply(hs.q0); globe.horse.position.copy(hs.p0).sub(hs.pv).applyAxisAngle(Z, -(lean + rock)).add(hs.pv); }
      // 받침 눈밭이 뒤로 빠져나가는 동안 썰매가 들판에 내려앉고, 다가가는 동안 엽서 구도의 방향(-16도)에서 길 쪽으로 돈다
      const ts = globe.toySet;
      if (ts?.userData.cs?.length) { for (const [m, c] of ts.userData.cs) m.castShadow = c; ts.userData.cs.length = 0; }
      if (ts) { ts.position.copy(ts.userData.p0); ts.position.y += globe.fieldY - ts.userData.y0; }   // r28: 눈발이 걷히면 썰매는 이미 들판 위다(받침 눈밭에서 내려앉는 장면은 뺐다)
      globe.blobA(1);   // r34: 썰매는 남색으로 닫힐 때까지 눈보라 속을 달린다(사라지지 않는다)
      if (globe.hooves) globe.hooves(lean + rock);
      if (Q.has('probe') && ts) window.__pr = { t, cam: cam2.position.toArray(), tc: TC.toArray() };
      // 발굽과 썰매 날에 튀는 눈, 옆으로 스쳐 가는 눈(숲과 같은 빠르기로 뒤로 흘러간다)
      const run = 1;
      if (ts && !reduce && run > 0) {
        spawnRate(260 * gal * run * (1 - 0.55 * aw), dt, () => {   // r30: 멀어져도 고운 눈은 계속 차오른다(작고 짧게). r24~29는 멈췄다(멀리서 눈 입자 덩어리로 보였다)
          const fr = Math.random(), lx = fr < 0.75 ? (Math.random() < 0.5 ? 1.58 : 2.66) : -1.1, lz = fr < 0.75 ? rnd(0.18, -0.18) : rnd(0.35, -0.35);
          ts.localToWorld(v.set(lx, 0.05, lz));
          spray.spawn(v.x, v.y + 0.01, v.z, -spd * rnd(0.6, 0.2), rnd(1.1, 0.35), rnd(0.5, -0.5), rnd(1.3, 0.6) * (1 - 0.4 * aw), rnd(0.016, 0.007) * (1 - 0.35 * aw), 0);
        });
        spawnRate(420 * gal * run * rideCalm(t) ** 2 * (1 + 2 * ws), dt, () => spray.spawn(TC.x + rnd(5, -2) - camOff, globe.fieldY + rnd(1.8, 0.05), rnd(2.6, -2.6), -spd * (1 + 0.6 * ws), -0.25 - 0.6 * ws, (1.5 + 3 * gust(t)) * ws, rnd(3, 1.6), rnd(0.013, 0.006), 0));   // r25: 눈보라 때 2~3배 많고 빠르게
      }
      // ⑧ 크레셴도: 눈보라가 짙어질수록 꼬리 눈이 많고 빠르게 휴대폰 쪽으로 날아든다(막이 닫힐 때 가장 세다). 흰 안개 대신 움직임이 커진다
      if (gale && !reduce) {
        const gs = gust(t);
        spawnRate(3800 * gs ** 1.5 + 200 * ws, dt, () => {
          const c = cam2.position, wv = 1.4 + 2.2 * gs;   // r28 ⑧: 바람(화면 왼쪽 위에서 오른쪽 아래로)을 따라 비스듬히 흐른다. 휴대폰으로 날아드는 방사형 줄무늬는 뺐다
          gale.spawn(c.x + rnd(5, 0.8), globe.fieldY + rnd(2.6, 0.1), c.z + rnd(1.0, -4.5), -spd * 0.5 - rnd(0.8, 0), -rnd(1.0, 0.4) * wv, rnd(2.4, 1.6) * wv, rnd(1.6, 0.9), rnd(0.024, 0.01));
        });
        gale.step(dt); gale.points.material.uniforms.uA.value = 1;
      }
      grav.set(-spd / 0.11, -1 - 3 * ws, (14 + 20 * gust(t)) * ws); spray.step(dt, grav, clock); grav.copy(up).negate();
      // 화면 눈보라(2D)는 포털이 열리며 서서히. r26: 끝은 검정 없이 남색 막이 닫히면 바로 웹으로(허브가 같은 남색에서 시작해 0.3초에 검게 바뀐다)
      // r29: 화면 눈(veil)은 겹치는 동안 서서히, 가장자리 어둠은 물러난 뒤 2.5초에 걸쳐. ⑨에서 눈은 허브가 이어받을 고운 눈(END_SNOW, 바람 약하게)으로 줄고 검은 하늘 위에 남는다
      flakeDepth = reduce ? 0 : 1 - sm01(uc);   // r34: 닫히는 동안 허브와 같은 그리기로   // r30: 허브가 이어받기 전에 같은 그리기로 돌아온다
      const dn = 0.25 + 4.6 * ws ** 1.2 + 2.5 * ws ** 2;   // r34: 화면 눈은 노출이 내려가는 동안 같이 늘어난다(끝에서 늦게 늘면 닫히기 직전 밝기가 94 -> 99로 되올랐다)
      endDim = reduce ? 0 : smooth(uc);   // r34: 눈보라가 가장 셀 때 한 방향으로 남색이 된다   // r31: 지평선 띠가 빠진 뒤 하늘이 허브의 남색으로 고르게(어두워지지 않는다)
      veil(dt, dn * kk(SWAP, SWAP + 1) * (1 - 0.45 * sm01(uc)), 0.42 * (1 - 0.7 * ws) * (1 - endDim), reduce ? inOut(uc) : 0, (0.3 + 1.2 * ws + 1.4 * gust(t)) * (1 - 0.25 * sm01(uc)));   // r34: 화면 눈은 닫히는 동안에도 흩날리고(조금 잦아든다) 허브가 이어받는다   // r31: 가장자리 어둠도 남색과 함께 걷힌다(허브 첫 화면에는 없다)
      if (t >= RIDE.storm[1]) $('skip').hidden = true;   // 올려다보기 시작하면 건너뛰기를 거둔다
        // r29 ⑨: 1.5초에 걸쳐 허브의 검은 바탕으로(막, 남색 단계 없음)   // r27a: 0.1초 먼저(막과 장면의 대비를 조금 낮춰 막이 ④⑤보다 세지 않게)   // r26b 강약: 막과 함께(막이 장면 위로 또렷하게 닫힌다)   // r26: 막이 닫히기 전부터 눈보라가 막과 같은 남색으로 가라앉는다(흰 화면 위로 남색 막이 닫혀 0.2초에 화면이 확 바뀌었다)
      if (t >= END_T + 0.02) go();
    }
    // r28 ④ 출발: 덮개가 열리면 썰매가 유리 위로 완만한 포물선을 그리며 뛰어 도는 길의 시작(받침 앞 오른쪽)에 내려앉는다(날며 다리를 접었다 내려앉으며 편다).
    // r29 ④: 도는 것은 이륙 전부터(TURN) 한 줄로 이어진다. 정면을 지나는 순간은 유리 속 바닥이고, 공중에서는 왼쪽 앞 3/4(-120도 쪽)에서 길 방향으로만 돈다(yawAt).
    // ⑤ 한 바퀴: 받침 둘레를 일정한 빠르기로 돈다. ⑥(r29): 같은 빠르기로 받침 앞을 지나 왼쪽 끝에서 휴대폰에서 멀어지는 쪽(-z)으로 곧게 달린다(runAt).
    // 들판과 겹치는 동안(inside)은 엽서 위 자리를 cardTs에 두고 엽서 판(cardPass)에서만 쓴다
    const onCard = globe?.toySet && t >= TURN[0] && t < SWAP + XF;
    teamShadow.visible = !!onCard && t >= LEAP[0];
    if (onCard) {
      const ts = globe.toySet, root = globe.root, Ud = ts.userData, P = inside ? cardTs : ts;
      if (!inside && ts.parent !== root) seat(ts);
      if (!Ud.cs && t >= LEAP[0] + 0.15) { Ud.cs = []; ts.traverse((m) => { if (m.isMesh) { Ud.cs.push([m, m.castShadow]); m.castShadow = false; } }); }   // 유리 위로 뛰어오르면 그림자 지도 대신 엽서 위 그림자(teamShadow)를 쓴다(엽서 밖 바닥에 말 그림자가 떨어졌다). 들판에서 되돌린다
      if (!inside) root.updateMatrixWorld(true);
      const c = cv;   // c = 묶음 가운데 J(엽서 면 위)
      PATH ??= buildPath(Ud);
      const pa = pathAt(t), sc = pa.sc, air = pa.air, yawS = pa.yaw, k = TOY_SCALE * sc;
      P.rotation.set(pa.roll, pa.yaw, pa.pitch, 'YZX'); P.scale.setScalar(k);
      dv(pa.yaw, cv2); cv3.set(pa.x, pa.y, pa.z).addScaledVector(cv2, (pa.px - PJ) * k);   // 땅에 닿는 발굽 자리를 길 위에 두고 묶음 원점을 되짚는다(앞을 들면 뒷발, 내려앉을 때는 앞발부터)
      P.position.copy(cv3).sub(cv2.set(pa.px * k, 0, 0).applyQuaternion(P.quaternion));
      c.set(pa.x, globe.minY, pa.z);
      RIG.tuck.value = reduce ? 0 : 0.8 * Math.sin(Math.PI * seg(t, LEAP[0] - Math.max(0.12, PRE_T), LEAP[1]));
      if (!inside) {   // r30: 달리는 동안 말 몸이 구보 박자로 앞뒤로 흔들린다(들판과 같은 셈, 앞뒤 ±4도)
        const hs = globe.horse?.userData, rk = reduce ? 0 : 0.8 * globe.pitch;
        if (hs?.pv) { RIG.lean.value = rk; globe.horse.quaternion.setFromAxisAngle(Z, -rk).multiply(hs.q0); globe.horse.position.copy(hs.p0).sub(hs.pv).applyAxisAngle(Z, -rk).add(hs.pv); }
      }
      ts.visible = true;
      // 엽서 위 그림자: 묶음 가운데 밑, 나아가는 쪽으로 길게. 뛰어오를 때는 옅어진다. 가상 카메라가 떠난 뒤의 스노볼 뿌리는 멈춘 자리(AR0.rootM)
      v.copy(c).setY(globe.minY).applyMatrix4(AR0 ? AR0.rootM : root.matrixWorld); anchor.worldToLocal(v);
      const ks = TOY_SCALE * sc * S * (1 + air);
      teamShadow.position.set(v.x, v.y, 0.0025); teamShadow.rotation.z = yawS; teamShadow.scale.set(4.4 * ks, 1.6 * ks, 1);
      teamShadow.material.opacity = 0.85 * (t < LEAP[1] ? seg(seg(t, ...LEAP), 0.35, 1) : 1) * (1 - 0.5 * Math.min(1, air));
      if (!reduce && !inside && t >= LEAP[1]) spawnRate(60, dt, () => {   // 발굽과 썰매 날에서 눈가루가 흩날린다
        const hf = Math.random() < 0.6; (hf ? ts : ts.userData.sledIn).localToWorld(v.set(hf ? rnd(2.8, 1.4) : rnd(-0.4, -1.6), 0.05, rnd(0.25, -0.25))); anchor.worldToLocal(v);
        snow.spawn(v.x, v.y, Math.max(0.002, v.z), rnd(0.04, -0.04), rnd(0.04, -0.04), rnd(0.05, -0.02), rnd(1.0, 0.5), rnd(0.008, 0.004), 0);
      });
      if (!inside) gaitK += (1 - gaitK) * (1 - Math.exp(-dt * 8));
    } else if (!inside) { RIG.tuck.value = 0; }
    if (inside) { RIG.tuck.value = 0; gaitK += (rideCalm(t) - gaitK) * (1 - Math.exp(-dt * 4)); }
    if (PATH && globe?.toySet?.userData.sled) {   // r30: 썰매 각(말 기준, 들판에서는 곧게 펴진다) + 달리는 동안 썰매가 좌우로 조금 흔들린다(공중에서는 없음)
      const sg = globe.toySet.userData.sled, end = SWAP + XF, d0 = t < end ? pathAt(t).d : PATH.tab[(PATH.n - 1) * 5 + 3] * Math.exp(-4 * (t - end));
      const on = reduce || (t >= LEAP[0] && t < LEAP[1]) ? 0 : gal, sw = on * (0.035 * Math.sin(5.3 * clock) + 0.018 * Math.sin(12.1 * clock + 1));
      sg.rotation.set(on * 0.03 * Math.sin(7.7 * clock + 0.5), d0 + sw, 0); RIG.yaw.value = d0 + sw;
    }
    if (inside && (onCard || seamMatched) && t < SWAP + XF + 0.65) matchSeam(t);
    if (live || t < SWAP + XF) snow.step(dt, grav, clock);   // 엽서 위 눈은 겹치는 동안까지
  };
  return S0;
}

/* r27a 꼬리 달린 눈: 점 대신 머리(지금 자리)와 꼬리(tail초 전 자리)를 잇는 띠. 빠를수록 화면에서 길고 그만큼 옅다. 카메라 앞을 지나면 사라진다 */
function makeStreaks(N, tail = 0.035, o = {}) {   // o.c = 색(sRGB 그대로), o.rMax = 화면 반지름 상한(화면 높이 절반 기준)
  const P = new Float32Array(N * 3), V = new Float32Array(N * 3), A = new Float32Array(N), SZ = new Float32Array(N), OP = new Float32Array(N), age = new Float32Array(N), life = new Float32Array(N);
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([0, -1, 0, 0, 1, 0, 1, -1, 0, 1, 1, 0], 3)); g.setIndex([0, 2, 1, 1, 2, 3]);   // x: 꼬리 0 .. 머리 1, y: 옆
  for (const [n, a, k] of [['p', P, 3], ['v', V, 3], ['a', A, 1], ['sz', SZ, 1]]) g.setAttribute(n, new THREE.InstancedBufferAttribute(a, k));
  g.instanceCount = N;
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uTail: { value: tail }, uA: { value: 1 }, uR: { value: o.rMax ?? 0.045 }, uC: { value: new THREE.Vector3(...(o.c ?? [1, 1, 1])) }, uV: { value: new THREE.Vector2(...(o.vary ?? [1, 1])) } },
    vertexShader: `attribute vec3 p,v;attribute float a,sz;uniform float uTail,uR;varying float vA,vB,vLr,vW;varying vec2 vQ,vP;
      void main(){vec4 m1=modelViewMatrix*vec4(p,1.),m0=modelViewMatrix*vec4(p-v*uTail,1.);vQ=position.xy;
        if(a<=0.||m1.z>-.001||m0.z>-.001){gl_Position=vec4(2.,2.,2.,1.);vA=0.;return;}
        vec4 c1=projectionMatrix*m1,c0=projectionMatrix*m0;float asp=projectionMatrix[1][1]/projectionMatrix[0][0];
        vec2 s1=c1.xy/c1.w*vec2(asp,1.),s0=c0.xy/c0.w*vec2(asp,1.),d=s1-s0;float L=length(d);
        float r=min(.5*sz*length(modelViewMatrix[0].xyz)*projectionMatrix[1][1]/-m1.z,uR);vB=fract(sz*5173.);
        vec2 dir=L>1e-5?d/L:vec2(0.,1.),nr=vec2(-dir.y,dir.x),q=mix(s0,s1,position.x)+dir*r*(2.*position.x-1.)+nr*r*position.y;vP=vec2((position.x*(L+2.*r)-r)/r,position.y);vLr=L/max(r,1e-5);vW=smoothstep(.05,.012,r);
        gl_Position=vec4(q/vec2(asp,1.)*c1.w,c1.z,c1.w);vA=a*min(1.,2.*r/(L+2.*r)+.15);}`,
    fragmentShader: 'uniform float uA;uniform vec3 uC;uniform vec2 uV;varying float vA,vB,vLr,vW;varying vec2 vQ,vP;void main(){float ax=max(-vP.x,0.)+max(vP.x-vLr,0.),d=length(vec2(ax,vP.y)),tf=mix(1.,smoothstep(0.,.4,vQ.x),clamp(vLr*.5,0.,1.));gl_FragColor=vec4(mix(uC*mix(uV.x,uV.y,vB*vB*vB),vec3(.86,.9,.98),vW),uA*vA*smoothstep(1.,.25,d)*tf);}',
  }));
  mesh.frustumCulled = false; mesh.renderOrder = 5;
  let next = 0;
  const spawn = (x, y, z, vx, vy, vz, lf, sz) => { const i = next; next = (next + 1) % N; P.set([x, y, z], i * 3); V.set([vx, vy, vz], i * 3); age[i] = 0; life[i] = lf; SZ[i] = sz * (0.5 + 1.5 * Math.random() ** 2); OP[i] = 0.35 + 0.65 * Math.random(); };
  const step = (dt) => {
    for (let i = 0; i < N; i++) {
      if (age[i] >= life[i]) { A[i] = 0; continue; }
      age[i] += dt; const j = i * 3;
      P[j] += V[j] * dt; P[j + 1] += V[j + 1] * dt; P[j + 2] += V[j + 2] * dt;
      A[i] = OP[i] * Math.min(1, age[i] / 0.1) * clamp((life[i] - age[i]) / 0.3, 0, 1);
    }
    for (const n of ['p', 'v', 'a', 'sz']) g.attributes[n].needsUpdate = true;
  };
  return { points: mesh, spawn, step };
}

/* 엽서 바깥(엽서 좌표)의 눈과 금가루. 오래된 것부터 다시 쓴다 */
function makeSnow(N, ax = 2, lo = 0) {   // ax, lo: 이 축 값이 lo 밑으로 내려가면 사라진다(엽서 면 z = 0, 유리 속 들판 y)
  const P = new Float32Array(N * 3), V = new Float32Array(N * 3), A = new Float32Array(N), SZ = new Float32Array(N), K = new Float32Array(N), OP = new Float32Array(N);
  const age = new Float32Array(N), life = new Float32Array(N), ph = Float32Array.from({ length: N }, () => rnd(6.28));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('a', new THREE.BufferAttribute(A, 1));
  g.setAttribute('sz', new THREE.BufferAttribute(SZ, 1)); g.setAttribute('kind', new THREE.BufferAttribute(K, 1)); g.setAttribute('ph', new THREE.BufferAttribute(ph, 1));
  const points = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: U,
    vertexShader: `attribute float a,sz,kind,ph;uniform float uH,uT;varying float vA,vK,vTw;${POINT_SIZE}
      void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;
      gl_PointSize=a<=0.?0.:clamp(sz*pxPer(mv)*mix(1.,2.4,kind),1.5,22.);vA=a;vK=kind;vTw=pow(.5+.5*sin(uT*(3.+ph)+ph*9.),6.);}`,
    fragmentShader: `varying float vA,vK,vTw;void main(){vec2 c=gl_PointCoord-.5;float r=length(c);
      if(vK<.5){gl_FragColor=vec4(vec3(1.),smoothstep(.5,.3,r)*vA*.95);}
      else{float star=max(smoothstep(.05,0.,abs(c.x))*smoothstep(.5,0.,abs(c.y)),smoothstep(.05,0.,abs(c.y))*smoothstep(.5,0.,abs(c.x)));
        gl_FragColor=vec4(1.,.82,.5,(smoothstep(.18,0.,r)+star*.9)*vA*(.3+.7*vTw));}}`,
  }));
  points.frustumCulled = false; points.renderOrder = 5;
  let next = 0;
  const spawn = (x, y, z, vx, vy, vz, lf, sz, kind) => {
    const i = next; next = (next + 1) % N;
    // 같은 크기 점이 고르게 보이지 않게: 대부분은 작고 옅게, 가끔 큰 송이
    P.set([x, y, z], i * 3); V.set([vx, vy, vz], i * 3); age[i] = 0; life[i] = lf; SZ[i] = sz * (0.5 + 1.5 * Math.random() ** 2); K[i] = kind; OP[i] = 0.3 + 0.7 * Math.random();   // r26: 크기 0.5~2배, 밝기도 송이마다
  };
  const step = (dt, grav, t) => {
    const relax = 1 - Math.exp(-dt * 1.4);
    for (let i = 0; i < N; i++) {
      if (age[i] >= life[i]) { A[i] = 0; continue; }
      age[i] += dt;
      const j = i * 3, fall = K[i] ? 0.05 : 0.11, fx = Math.sin(t * 1.7 + ph[i]) * 0.04, fy = Math.cos(t * 1.3 + ph[i] * 1.7) * 0.04;
      V[j] += (grav.x * fall + fx - V[j]) * relax; V[j + 1] += (grav.y * fall + fy - V[j + 1]) * relax; V[j + 2] += (grav.z * fall - V[j + 2]) * relax;
      P[j] += V[j] * dt; P[j + 1] += V[j + 1] * dt; P[j + 2] += V[j + 2] * dt;
      if (P[j + ax] < lo) life[i] = age[i];   // 엽서(들판)에 닿으면 사라진다
      A[i] = OP[i] * Math.min(1, age[i] / 0.25) * clamp((life[i] - age[i]) / 0.6, 0, 1);
    }
    g.attributes.position.needsUpdate = true; g.attributes.a.needsUpdate = true; g.attributes.sz.needsUpdate = true; g.attributes.kind.needsUpdate = true;
  };
  return { points, spawn, step };
}

/* ---------- 스노볼: 허브(globe.html)와 같은 GLB, AR에 맞춘 유리와 조명 ---------- */
async function loadGlobe() {
  const draco = new DRACOLoader().setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/');
  const gl = new GLTFLoader().setDRACOLoader(draco);
  const set = await fetch(CARD_SET).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  const baseUrl = Q.get('base') ?? set.base, wreath = Q.has('wreath') ? Q.get('wreath') !== '0' : set.wreath !== false;
  const [gltf, ground, toys, layout, baseG] = await Promise.all([
    gl.loadAsync(GLOBE_DIR + 'scene.glb'),
    fetch(GLOBE_DIR + 'ground.json').then((r) => r.json()),
    gl.loadAsync(TOYS).then(pickToys, () => null),   // 새 인형 파일이 아직 없으면 옛 인형 그대로
    fetch(Q.get('layout') ?? set.layout ?? LAYOUT).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    baseUrl ? gl.loadAsync(baseUrl).catch((e) => (console.warn('base GLB', baseUrl, e), null)) : null,
  ]);
  draco.dispose();
  if (layout?.nodes) applyLayout(gltf.scene, layout.nodes, toys, layout._note?.hidden, layout._note?.needles_fir_cut_below_z);
  if (layout?.nodes && baseG) applyLayout(baseG.scene, layout.nodes, null);   // 받침 GLB 마디도 같은 이름이면 배치를 따른다
  return buildGlobe(gltf, ground, toys, { base: baseG?.scene ?? null, wreath, lidY: Q.has('lidy') ? +Q.get('lidy') : set.lidY });
}

/* 엽서 구도의 구 안 배치(엽서 트랙이 쓰는 layout_card.json). 없으면 snowglobe.blend 배치 그대로.
   nodes: { 블렌더 물체 이름: { loc: [x,y,z], rot: [x,y,z](도, XYZ 오일러), scale: [x,y,z] } } — 블렌더 월드 좌표(Z 위, m). scene.glb의 같은 이름 마디에 그대로 놓는다.
   인형 묶음은 'toys3'(card_render.py가 만드는 빈 물체): 있으면 옛 썰매 자리에 맞추는 대신 이 자리와 배율을 쓴다 */
function layoutMatrix({ loc = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1] }) {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(...loc), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot.map(THREE.MathUtils.degToRad), 'XYZ')), new THREE.Vector3(...scale));
  return BL2GL.clone().multiply(m).multiply(BL2GL.clone().invert());
}
function applyLayout(scene, nodes, toys, hidden = [], cutZ = null) {
  const get = (name) => scene.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(name));   // GLTFLoader가 이름의 '.'을 지운다(Cube.001 → Cube001)
  let k = 0;
  for (const [name, n] of Object.entries(nodes)) {
    if (name === 'toys3') { if (toys) toys.layout = layoutMatrix(n); continue; }
    const o = get(name);   // scene.glb 마디는 모두 뿌리(부모 없음)라 월드 = 로컬
    if (o) { layoutMatrix(n).decompose(o.position, o.quaternion, o.scale); k++; }
  }
  for (const name of hidden) { const o = get(name); if (o) o.removeFromParent(); }   // 엽서 구도에서 뺀 물체(옛 끌채, 말뚝, 쑥 등)
  scene.updateMatrixWorld(true);
  // v13: 트리 잎(needles_fir)에서 블렌더 z cutZ 아래 면을 지운다(엽서도 그렇게 그린다: 잎이 눈밭을 뚫고 나왔다)
  const nf = cutZ == null ? null : get('needles_fir');
  if (nf) nf.traverse((m) => {
    if (!m.isMesh) return;
    const g = m.geometry, P = g.attributes.position, idx = g.index ? g.index.array : Array.from({ length: P.count }, (_, i) => i), yw = new Float32Array(P.count), w = new THREE.Vector3(), keep = [];
    for (let i = 0; i < P.count; i++) yw[i] = w.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld).y;
    for (let i = 0; i < idx.length; i += 3) if (Math.max(yw[idx[i]], yw[idx[i + 1]], yw[idx[i + 2]]) >= cutZ) keep.push(idx[i], idx[i + 1], idx[i + 2]);
    g.setIndex(keep);
  });
  return k;
}

// 새 인형 GLB에서 말, 썰매, 두 사람만 꺼낸다. 말과 썰매가 없으면 쓰지 않는다
function pickToys(gltf) {
  const s = gltf.scene, get = (...n) => n.map((k) => s.getObjectByName(k)).find(Boolean);
  s.updateMatrixWorld(true);
  const o = { horse: get('horse'), sledge: get('sledge', 'sled'), master: get('master'), servant: get('servant') };
  if (!o.horse || !o.sledge) return null;
  return { ...o, scene: s };
}

// 새 인형(toys_v3)은 실제 크기(m)로, 네 마디가 한 원점(썰매 가운데 바닥)을 함께 쓰고 말은 +x를 본다. 바실리는 이미 뒤에 앉아 있다.
// 그래서 그대로 0.28배 해서 옛 썰매 자리 바닥 가운데에 놓기만 한다 (globe3d 장면 기준, 유리 반지름 1)
let TOY_SCALE = 0.28;   // r25: 엽서 구도 배치(layout_card.json toys3)가 있으면 그 배율
function placeToys(toys, sled) {
  const set = new THREE.Group();
  for (const k of ['horse', 'sledge', 'master', 'servant']) if (toys[k]) set.add(toys[k]);
  const c = sled.getCenter(new THREE.Vector3());
  if (toys.horse) {   // 말이 바람 쪽으로 몸을 숙일 때 도는 점: 네 발 가운데 바닥
    const hb = new THREE.Box3().setFromObject(toys.horse), h = toys.horse;
    h.userData.pv = new THREE.Vector3((hb.min.x + hb.max.x) / 2, hb.min.y, 0); h.userData.p0 = h.position.clone(); h.userData.q0 = h.quaternion.clone(); RIG.pv.value.copy(h.userData.pv);
  }
  for (const k of ['horse', 'sledge', 'master', 'servant']) if (toys[k]) rig(toys[k], k);
  // r30: 썰매와 두 사람은 끌채가 붙는 점 J(0.9, 0, 0) 둘레로 말과 따로 돈다(sled.rotation.y = 썰매 각). sledIn은 인형 좌표 그대로
  const sg = new THREE.Group(), si = new THREE.Group(); sg.position.set(0.9, 0, 0); si.position.set(-0.9, 0, 0); sg.add(si); set.add(sg);
  for (const k of ['sledge', 'master', 'servant']) if (toys[k]) si.add(toys[k]);
  set.userData.sled = sg; set.userData.sledIn = si;
  set.scale.setScalar(TOY_SCALE); set.position.set(c.x, sled.min.y, c.z);
  if (toys.layout) { toys.layout.decompose(set.position, set.quaternion, set.scale); TOY_SCALE = set.scale.x; }   // 엽서 구도 배치가 있으면 그 자리, 그 배율
  set.userData.x0 = c.x;
  set.traverse((o) => {
    if (!o.isMesh) return;
    // 칠한 색은 정점색에 구워져 있다. 이 파일은 첫 번째(COLOR_0)가 모두 흰색이고 두 번째(COLOR_1)에 칠이 있어서, 두 번째가 있으면 그것을 쓴다
    const c1 = o.geometry.getAttribute('color_1');
    if (c1) o.geometry.setAttribute('color', c1);
    o.material.vertexColors = !!o.geometry.getAttribute('color'); o.material.roughness = 0.8; o.material.needsUpdate = true;   // 무광 칠: 0.55면 말 등 안장 판에 위 조명이 하얗게 맺혀 깜빡이는 점처럼 보인다
    if ('envMapIntensity' in o.material) o.material.envMapIntensity = 0.45;
    o.castShadow = o.receiveShadow = true;
  });
  return set;
}

// 깎은 인형은 뼈대가 없어서 정점 셰이더에서 마디를 돌린다(toys_v3 좌표, 단위 m, 말은 +x를 본다).
// 말 다리: 뒷다리 x 1.36..1.79, 앞다리 x 2.47..2.86, 좌우는 z 0에서 갈린다(왼다리 -0.275..-0.025, 오른다리 0.025..0.25.
// r19까지 -0.05에서 갈라 왼발굽 안쪽 정점이 오른다리 박자로 움직여 발굽이 칼날처럼 찢어졌다). 몸통 밑(y 0.84)을 축으로 앞뒤로 흔들고, 앞으로 내딛을 때 발을 든다.
// 걸음은 네 박자(왼뒤, 왼앞, 오른뒤, 오른앞). 말 머리와 목(x > 2.45, y > 1.15)은 걸음마다 한 번 끄덕인다.
// 두 사람 머리: 목(y 1.12) 위를 머리 가운데 세로축으로 돌린다. 썰매와 두 사람은 걸음에 맞춰 살짝 튄다
const RIG = { yaw: { value: 0 }, rim: { value: 0 }, moonW: { value: MOON_L }, tuck: { value: 0 }, lean: { value: 0 }, pv: { value: new THREE.Vector3() }, gait: { value: 0 }, amp: { value: 0 }, nod: { value: 0 }, bob: { value: 0 }, ride: { value: 0 }, look0: { value: 0 }, look1: { value: 0 }, offR: { value: Math.PI }, offF: { value: Math.PI / 2 }, gal: { value: 0 } };
const RIG_GLSL = {
  // r19: 다리 한 번 = 땅을 딛고 몸 뒤로 고르게 미는 동안(st, 걸음 62% .. 질주 40%) + 들어서 빠르게 앞으로 내미는 동안.
  // 내미는 동안에는 무릎(앞다리 y .44, 뒷다리 .5) 아래를 뒤로 접는다. 엉덩이와 무릎을 함께 돌린 것을 한 번의 회전 R과 옮김 O로 넘긴다
  // r23: 디딘 다리는 발굽이 눈에 붙어 있게 늘인다(엉덩이가 돌아 생기는 들림, 들썩임, 몸 숙임을 지운다). 질주는 디딤 30%, 박자 2.8Hz로 발굽이 땅과 같은 빠르기로 뒤로 간다.
  // 엉덩이는 뒤로 .5rad, 무릎 아래는 세로에서 뒤로 뒷다리 .52(약 30°), 앞다리 .85까지만. 내밀 때는 처음에 빨리 앞으로 온다(뒤로 뻗은 채 접히지 않게).
  // 박자: 걸음은 왼뒤, 왼앞, 오른뒤, 오른앞(4박), 질주는 왼뒤, 오른뒤, 왼앞, 오른앞(가로 질주). 꼬리(tailM)는 다리 마디에서 빼고 아래로 갈수록 가늘게, 짙은 갈색.
  horse: `uniform float uGait,uAmp,uNod,uBob,uOffR,uOffF,uGal,uRide,uLean,uTuck,uYaw;uniform vec3 uPv;
    mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
    mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
    void toSled(vec3 p,float w,float wy,out mat3 R,out vec3 O){const vec3 J=vec3(.9,0.,0.);mat3 R2=rz(uLean*(1.-w)),R1=ry(uYaw*wy);R=R2*R1;O=R2*(J-R1*J-uPv)+uPv+vec3(0.,mix(uRide,uBob,w),0.);}
    float tailM(vec3 p){return step(1.18,p.x)*step(p.x,1.4)*step(abs(p.z),.12)*step(.64,p.y)*step(p.y,1.27);}
    vec2 leg(float ph){float st=mix(.62,.42,uGal),u=fract(ph/6.2832);
      if(u<st)return vec2(mix(1.,-1.,u/st),0.);
      float v=(u-st)/(1.-st);return vec2(mix(-1.,1.,1.-pow(1.-v,2.2)),sin(3.1416*v));}
    void rig(vec3 p,out mat3 R,out vec3 P,out vec3 O){R=mat3(1.);P=vec3(0.);O=vec3(0.,uBob,0.);
      if(tailM(p)>.5){float f=mix(.28,1.,smoothstep(.66,1.02,p.y));P=vec3(1.3,1.,0.);R=mat3(f,0.,0.,0.,1.,0.,0.,0.,f);}
      else if(p.x>1.3&&abs(p.z)<.36&&p.y<.86){bool fr=p.x>2.2,rt=p.z<0.;
        vec2 L=leg(uGait-(rt?uOffR:0.)-(fr?uOffF:0.));
        float ky=fr?.44:.5,aF=max(uAmp*L.x,-.5),a=aF*smoothstep(.86,.62,p.y);
        float kF=max(-uAmp*(fr?1.5:1.1)*L.y,(fr?-.85:-.52)-aF),k=kF*smoothstep(ky+.05,ky-.05,p.y);
        a=mix(a,(fr?.55:.3)*smoothstep(.86,.62,p.y),uTuck);k=mix(k,(fr?-1.3:-.7)*smoothstep(ky+.05,ky-.05,p.y),uTuck);
        vec3 H=vec3(fr?2.66:1.58,.86,0.),K=vec3(H.x,ky,0.);
        R=rz(a+k);O+=H+rz(a)*(K-H)-R*K;float dn=1.-p.y/.86;O.y+=uAmp*.05*L.y*dn;
        if(L.y<=0.)O.y+=((H.x-1.79)*sin(uLean)-uBob-.86*(1.-cos(aF)))*dn*(1.-uTuck);}
      else if(p.x>2.82&&p.y>1.15){P=vec3(2.85,1.5,0.);R=rz(-uNod*smoothstep(2.82,3.,p.x));}
      else if(abs(p.z)>.35&&p.y<1.1&&p.x<2.4){P=vec3(0.);toSled(p,smoothstep(.45,2.35,p.x),1.-smoothstep(.9,1.7,p.x),R,O);}
      else if(p.x<1.3){P=vec3(0.);toSled(p,smoothstep(.45,1.3,p.x),1.-smoothstep(.5,1.3,p.x),R,O);}}`,   // r30: 끌채 뒤 끝(x < .9)과 고삐 뒤 끝은 썰매와 함께 J(.9, 0, 0) 둘레로 돈다(uYaw = 썰매 각)   // r22: 끌채 뒤끝은 썰매와 함께(말이 숙이고 들썩여도 썰매에 붙어 있게), 앞끝은 말과 함께
  head: (hx, hz, u) => `uniform float ${u},uRide;
    void rig(vec3 p,out mat3 R,out vec3 P,out vec3 O){float a=${u}*smoothstep(1.08,1.18,p.y),c=cos(a),s=sin(a);
      P=vec3(${hx},1.12,${hz});R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);O=vec3(0.,uRide,0.);}`,
  sledge: `uniform float uRide;void rig(vec3 p,out mat3 R,out vec3 P,out vec3 O){R=mat3(1.);P=vec3(0.);O=vec3(0.,uRide,0.);}`,
};
// r20: 두 사람 뒤통수. 모델은 모자가 정수리만 덮어서 뒤에서 보면 살색 민머리였다(달아날 때 카메라가 뒤에서 본다).
// 머리 뒤쪽 절반, 목덜미(y 1.17)에서 모자 밑(HY)까지를 짙은 갈색 머리카락으로 칠한다. 옆으로 갈수록 머리선이 올라가 귀 앞은 그대로 둔다.
// [머리 가운데 x(앞이 +x), 모자 밑 y]
const HAIR = { master: ['-0.285', '1.335'], servant: ['0.22', '1.295'] };
const hairGLSL = ([hx, hy]) => `float hRel=vObj.x-(${hx}),hLine=1.17+.1*smoothstep(-.12,.01,hRel);
  float hB=smoothstep(hLine-.008,hLine+.008,vObj.y)*(1.-smoothstep(-.005,.02,hRel))*(1.-smoothstep(${hy}-.012,${hy},vObj.y));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.047,.024),hB);`;
function rig(mesh, k) {
  const glsl = k === 'horse' ? RIG_GLSL.horse : k === 'master' ? RIG_GLSL.head('-0.25', '0.06', 'uLook0') : k === 'servant' ? RIG_GLSL.head('0.23', '-0.06', 'uLook1') : RIG_GLSL.sledge;
  mesh.traverse((o) => {
    if (!o.isMesh) return;
    o.material = o.material.clone();
    o.material.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { uYaw: RIG.yaw, uRim: RIG.rim, uMoonW: RIG.moonW, uTuck: RIG.tuck, uLean: RIG.lean, uPv: RIG.pv, uGait: RIG.gait, uAmp: RIG.amp, uNod: RIG.nod, uBob: RIG.bob, uRide: RIG.ride, uLook0: RIG.look0, uLook1: RIG.look1, uOffR: RIG.offR, uOffF: RIG.offF, uGal: RIG.gal });
      // r30 들판 림라이트: 달 쪽을 향한 가장자리만 차갑게 빛난다(카메라는 썰매 뒤, 달은 앞). 엽서 위에서는 0
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uRim;uniform vec3 uMoonW;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        {vec3 Vv=normalize(vViewPosition),Lv=normalize((viewMatrix*vec4(uMoonW,0.)).xyz);totalEmissiveRadiance+=uRim*pow(1.-clamp(dot(normal,Vv),0.,1.),3.)*smoothstep(-.3,.5,dot(normal,Lv))*vec3(.55,.63,.9);}`);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${glsl}`)
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nmat3 rgR;vec3 rgP,rgO;rig(position,rgR,rgP,rgO);objectNormal=rgR*objectNormal;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed=rgP+rgR*(transformed-rgP)+rgO;');
      if (k === 'horse') {
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vTail;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTail=tailM(position);');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTail;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.024,.012),vTail);')
          .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.9,vTail);');
      }
      if (HAIR[k]) {
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj=position;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj;').replace('#include <map_fragment>', `#include <map_fragment>\n${hairGLSL(HAIR[k])}`);
      }
    };
    o.material.customProgramCacheKey = () => 'rig30a-' + k;
    // 그림자도 같은 마디로: 그대로 두면 다리는 걷는데 눈 위 그림자 다리는 서 있다
    o.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
    o.customDepthMaterial.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { uYaw: RIG.yaw, uTuck: RIG.tuck, uLean: RIG.lean, uPv: RIG.pv, uGait: RIG.gait, uAmp: RIG.amp, uNod: RIG.nod, uBob: RIG.bob, uRide: RIG.ride, uLook0: RIG.look0, uLook1: RIG.look1, uOffR: RIG.offR, uOffF: RIG.offF, uGal: RIG.gal });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${glsl}`)
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nmat3 rgR;vec3 rgP,rgO;rig(position,rgR,rgP,rgO);transformed=rgP+rgR*(transformed-rgP)+rgO;');
    };
    o.customDepthMaterial.customProgramCacheKey = () => 'rigdepth30-' + k;
  });
}

// 팝업북처럼 일어설 묶음: 썰매(말·사람·끌채·멍에), 왼쪽 작은 전나무 둘, 큰 나무(장식째), 나머지는 받침과 눈밭
const TREE_AT = [0.26, -0.34];
const FOG_MIN = '#ifdef USE_FOG\nfloat fogFactor = smoothstep(fogNear, fogFar, vFogDepth);\ngl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, max(fogFactor, uFogMin));\n#endif';   // r26b: 선형 안개 + 아래턱(uFogMin)
const OLD_BASE = new Set(['clay', 'goldleaf', 'redlacquer', 'gold']), WREATH = new Set(['pine', 'holly', 'berry', 'cone', 'pinecore', 'fairy', 'wire', 'velvet', 'bauble_red', 'bauble_gold', 'bauble_white']);
const PLINTH = new Set(['clay', 'goldleaf', 'redlacquer', 'pine', 'holly', 'berry', 'cone', 'pinecore', 'fairy', 'wire', 'velvet', 'gold', 'bauble_red', 'bauble_gold', 'bauble_white']);
const HINGE = { s1: [-0.6, -0.42], s2: [-0.22, -0.68], tree: TREE_AT, team: [0.04, 0.28] };   // 각 묶음이 눕고 서는 축(x, z)
function layerOf(o, k, c) {
  for (let p = o; p; p = p.parent) if (p.name === 'horseglb' || p.name === 'sledglb') return 'team';
  if (k === 'duga' || (k === 'wood' && c.z > 0.1)) return 'team';
  const m = /^fir_s(\d)/.exec(o.name); if (m) return 's' + m[1];
  const dTree = Math.hypot(c.x - TREE_AT[0], c.z - TREE_AT[1]);
  if (/^fir\d/.test(o.name) || (k === 'wood' && dTree < 0.05)) return 'tree';
  if (c.y > -0.45 && dTree < 0.6 && ['ribbon', 'wax', 'flame', 'stargold', 'gold', 'bauble_red', 'bauble_gold', 'bauble_white'].includes(k)) return 'tree';
  return 'base';
}

// 숲의 전나무 하나(높이 약 1, 바닥 가운데 원점): 층마다 가지 끝(짙은 초록)이 들쭉날쭉 처지고, 안쪽 위에는 눈(가장자리가 고르지 않게).
// 밑면은 어두운 초록, 맨 아래 짧은 줄기. 색은 선형값
// r26b: 숲 전나무. 구 안 촛불 전나무(build_globe.py)와 같은 짜임: 층마다 매끈한 치마(가지 끝 잎 덩이가 처진다), 두께(아랫면과 테), 짧은 줄기.
// 재질은 구 안 트리와 같은 fir_vc(위를 보는 면에만 눈). r25~26의 숲은 각진 저폴리 나무를 비틀어 구겨진 종이처럼 보였다
function smoothFir(seed) {
  const R = (k) => { const x = Math.sin(seed * 91.7 + k * 17.3) * 43758.5453; return x - Math.floor(x); };
  const pos = [], idx = [], tiers = 8, H = 0.86, SEG = 96, RINGS = 7, TH = 0.03;
  const v = (x, y, z) => { pos.push(x, y, z); return pos.length / 3 - 1; };
  for (let t = 0; t < tiers; t++) {
    const f = t / (tiers - 1), top_ = t === tiers - 1, rad = (0.38 * (1 - f) ** 1.05 + (top_ ? 0.075 : 0.04)) * (0.9 + 0.2 * R(t)), hgt = 0.27 * (1 - 0.45 * f), z = 0.1 + f * (H - 0.3);   // r30 최종: 맨 위 층은 넓고 둥근 머리(뾰족한 끝 대신)
    const lobes = 12 - Math.floor(t / 2), rot = 6.28 * R(t + 20), amp = Array.from({ length: lobes }, (_, k) => 0.7 + 0.6 * R(t * 13 + k + 50)), p1 = 6.28 * R(t + 70), p2 = 6.28 * R(t + 80);
    const top = [], bot = [];
    for (const [arr, dy] of [[top, 0], [bot, -TH]]) {
      arr.push([v(0, z + hgt * (top_ ? 0.7 : 1) + dy, 0)]);
      for (let k = 1; k <= RINGS; k++) {
        const u = k / RINGS, row = [];
        for (let s_ = 0; s_ < SEG; s_++) {
          const a = (s_ / SEG) * 2 * Math.PI, ph = a * lobes + rot, tip = (0.5 + 0.5 * Math.sin(ph)) * amp[Math.floor(((ph / (2 * Math.PI)) % lobes + lobes) % lobes)];   // r29b: 끝이 뾰족한 톱니(접은 종이처럼 보였다) 대신 낮고 둥근 물결
          const rr = rad * u * (1 + 0.07 * tip * u * u + 0.05 * (0.6 * Math.sin(3 * a + p1) + 0.4 * Math.sin(7 * a + p2)));
          row.push(v(rr * Math.cos(a), z + hgt * (top_ ? 0.7 * Math.sqrt(1 - u * u) : (1 - u) ** 1.3) - (0.06 + 0.025 * tip) * u ** 2.5 + dy * (1 - 0.3 * u), rr * Math.sin(a)));
        }
        arr.push(row);
      }
    }
    for (const [arr, up] of [[top, true], [bot, false]]) {
      for (let s_ = 0; s_ < SEG; s_++) { const n = (s_ + 1) % SEG, a = arr[0][0], b = arr[1][s_], c = arr[1][n]; idx.push(...(up ? [a, c, b] : [a, b, c])); }
      for (let k = 1; k < RINGS; k++) for (let s_ = 0; s_ < SEG; s_++) {
        const n = (s_ + 1) % SEG, a = arr[k][s_], b = arr[k][n], c = arr[k + 1][n], d = arr[k + 1][s_];
        idx.push(...(up ? [a, b, c, a, c, d] : [a, c, b, a, d, c]));
      }
    }
    for (let s_ = 0; s_ < SEG; s_++) { const n = (s_ + 1) % SEG, a = top[RINGS][s_], b = top[RINGS][n], c = bot[RINGS][n], d = bot[RINGS][s_]; idx.push(a, b, c, a, c, d); }   // 테
  }
  const fir = new THREE.BufferGeometry(); fir.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); fir.setIndex(idx); fir.computeVertexNormals();
  fir.computeBoundingBox();
  const trunk = new THREE.CylinderGeometry(0.026, 0.034, 0.18, 12, 1, true).translate(0, 0.07, 0);
  return { fir, trunk, h: fir.boundingBox.max.y };
}

function buildGlobe(gltf, ground, toys, opt = {}) {
  const root = new THREE.Group(), GY = -0.47, FOGMIN = { value: 0 };   // FOGMIN: 나무가 적어도 이만큼 안개에 잠긴다(r26b 눈보라)
  gltf.scene.updateMatrixWorld(true);
  // 225개 마디를 (묶음, 재질)마다 하나로: 그대로면 초·리본·고리마다 그리기 호출이 하나씩 든다
  const byKey = new Map(), flames = [], fairies = [], stars = [], items = [], teamBox = new THREE.Box3(), mats0 = {};
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const k = o.material.name, box = new THREE.Box3().setFromObject(o), c = box.getCenter(new THREE.Vector3()), L = layerOf(o, k, c);
    if (k === 'wood' && L === 'base') return;
    // r27: 받침 GLB가 오면 옛 받침 몸통(받침 윗면 아래)을, wreath=false면 테두리까지 닿는 화환(고리, 테두리의 잎·열매·전구)을 뺀다(재질은 남겨 둔다: 아래 질감 설정과 금테가 쓴다)
    if (L === 'base' && ((opt.base && OLD_BASE.has(k) && c.y < -0.5) || (opt.wreath === false && WREATH.has(k) && Math.max(-box.min.x, box.max.x, -box.min.z, box.max.z) > 0.7))) { mats0[k] ??= o.material; return; }   // r25: 눈밭의 작은 나무 말뚝 넷(다이브 때 트리 밑에 막대 둘로 보였다)
    items.push({ o, k, c, L }); if (L === 'team') teamBox.union(box);
  });
  teamBox.expandByScalar(0.02);
  for (const it of items) {
    if (it.L !== 'team' && teamBox.containsPoint(it.c)) it.L = 'team';   // 옛 멍에 위 작은 전구처럼 썰매 자리에 따로 놓인 것도 썰매 묶음으로
    // r23: 화환의 전구, 구슬, 리본 매듭은 다시 둔다(인쇄된 v10 스노우볼 화환에 있다). 받침 밖 탁자 위 장식(반지름 1.3 너머)만 뺀다
    if (it.L === 'base' && Math.hypot(it.c.x, it.c.z) > 1.3) continue;
    const list = { flame: flames, fairy: fairies, stargold: stars }[it.k], key = it.L + '|' + it.k;
    if (list && !(toys && it.L === 'team')) list.push(it.c);   // 옛 썰매에 달린 불빛은 새 인형과 함께 사라진다
    if (!byKey.has(key)) byKey.set(key, { L: it.L, m: it.o.material, gs: [] });
    byKey.get(key).gs.push(it.o.geometry.clone().applyMatrix4(it.o.matrixWorld));
  }
  const layer = { base: new THREE.Group() };
  root.add(layer.base);
  for (const [n, [x, z]] of Object.entries(HINGE)) {
    const hinge = new THREE.Group(), inner = new THREE.Group();
    hinge.position.set(x, GY, z); inner.position.set(-x, -GY, -z); hinge.rotation.order = 'YXZ';
    hinge.add(inner); layer.base.add(hinge); layer[n] = hinge; hinge.userData.inner = inner;
  }
  const mats = {}, box = new THREE.Box3(), sledBox = new THREE.Box3(), plinth = [], bands = [];
  for (const [, { L, m, gs }] of byKey) {
    const keep = Object.keys(gs[0].attributes).filter((a) => gs.every((g) => g.attributes[a]));
    for (const g of gs) { for (const a of Object.keys(g.attributes)) if (!keep.includes(a)) g.deleteAttribute(a); if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]); }
    const mesh = new THREE.Mesh(mergeGeometries(gs), m); mats[m.name] = m;
    // r24: 3D 받침이 인쇄된 받침보다 12%쯤 좁아 인쇄된 흰 테두리가 좌우와 아래로 삐져나왔다(접시 세 장처럼). 받침 몸통(점토, 금테, 붉은 띠, 아래 금장식)만 가로로 1.15배: 바닥 1.285가 1.48로. 화환과 유리는 그대로
    if (L === 'base' && ['clay', 'goldleaf', 'redlacquer', 'gold'].includes(m.name)) {
      const pa = mesh.geometry.attributes.position;
      for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i); if (m.name === 'gold' && pa.getY(i) > -0.72) continue; pa.setX(i, x * BASE_K); pa.setZ(i, z * BASE_K); }
      pa.needsUpdate = true; mesh.geometry.computeBoundingBox(); box.union(mesh.geometry.boundingBox);
    }
    mesh.geometry.computeBoundingBox(); box.union(mesh.geometry.boundingBox);
    if (toys && L === 'team') { if (m.name === 'sled') sledBox.copy(mesh.geometry.boundingBox); continue; }   // 옛 말·썰매·사람·멍에·끌채는 숨기고, 새 인형이 앉을 자리(옛 썰매)만 잰다
    mesh.castShadow = !['flame', 'fairy', 'snow'].includes(m.name); mesh.receiveShadow = true;
    (L === 'base' ? layer.base : layer[L].userData.inner).add(mesh);
    if (L === 'base' && PLINTH.has(m.name)) plinth.push(mesh);   // 유리 속에 들어가면 숨기는 받침과 화환(r23: 화환 장식도)
    // r20: 받침 붉은 띠는 안개를 받으면 일부가 보라색으로 남는다(안개를 100%로 해도, 셰이더 문제로 보임). 띠만 안개 대신 투명도로 옅어진다
    if (L === 'base' && m.name === 'redlacquer') { mesh.material = Object.assign(m.clone(), { fog: false, transparent: true }); bands.push(mesh.material); }
    // 바실리(주인, 여우털 외투)는 뒤에, 니키타(일꾼, 양가죽)는 앞에. 공유 GLB는 거꾸로 앉아 있어서 AR에서만 자리를 맞바꾼다(썰매 앞뒤로 0.23)
    if (m.name === 'master') mesh.position.x = -0.23; else if (m.name === 'servant') mesh.position.x = 0.23;
  }
  for (const [k, m] of Object.entries(mats0)) mats[k] ??= m;
  if (opt.base) {   // r27: 받침 GLB(소리북 등). 옛 받침처럼 받침 층에 두고, 유리 속에서는 숨기며 유리와 함께 커진다
    const bg = new THREE.Group(); bg.add(opt.base); layer.base.add(bg); plinth.push(bg);
    opt.base.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; box.union(new THREE.Box3().setFromObject(o)); } });
  }
  const toySet = toys ? placeToys(toys, sledBox) : null;
  if (toySet) layer.team.userData.inner.add(toySet);
  // glTF가 못 싣는 블렌더 쪽 질감 (허브와 같은 값)
  mats.snow.color.setRGB(0.93, 0.93, 1); mats.snow.emissive = new THREE.Color(0.03, 0.035, 0.05); mats.snow.envMapIntensity = 0.35;
  // r24: 유리 속 눈 원판이 흰 크림처럼 매끈했다. 인쇄본처럼 잔물결 굴곡(법선)과, 기울고 패인 곳의 푸른 그늘
  mats.snow.onBeforeCompile = (sh) => {
    const N2 = `float sh2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float sn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sh2(i),sh2(i+vec2(1,0)),f.x),mix(sh2(i+vec2(0,1)),sh2(i+1.),f.x),f.y);}
      float sb(vec2 p){return .6*sn2(p*9.)+.3*sn2(p*23.+4.)+.1*sn2(p*57.);}`;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vSP,vSN;\n${N2}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
      {vec2 q=position.xz;float b0=sb(q),bx=sb(q+vec2(.01,0.))-b0,bz=sb(q+vec2(0.,.01))-b0;objectNormal=normalize(objectNormal-vec3(bx,0.,bz)*3.2);}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvSP=position;vSN=objectNormal;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vSP,vSN;\n${N2}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float cav=clamp((1.-normalize(vSN).y)*3.+(.5-sb(vSP.xz))*.9,0.,1.);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.6,.7,.93),cav*.75);`);
  };
  mats.snow.customProgramCacheKey = () => 'snow24';
  // r23: 받침은 엽서 렌더(card_render.py finish)와 같은 크림색 유약 도자기(선형 0.80, 0.70, 0.54). 흰 케이크처럼 보였다
  mats.clay.envMapIntensity = 0.9; mats.clay.color.setRGB(...(Q.get("clay") ?? "0.52,0.4,0.25").split(",").map(Number)); mats.clay.roughness = 0.34;   // AgX 톤매핑이 채도를 빼서 같은 값이면 흰색에 가깝게 나온다: 화면에서 엽서 받침 색(sRGB 약 197,185,167)에 맞춘 값
  // r23: 큰 전나무와 작은 전나무 둘의 눈은 블렌더 'fir' 셰이더처럼 면의 기울기와 잡음으로 화소마다 정한다(정점색으로 구워 둔 눈은 위에서 보면 나무 전체가 하얬다).
  // 위를 거의 똑바로 보는 가지 끝에만 눈이 얹히고 나머지는 짙은 초록: 비스듬히 내려다보는 AR에서도 엽서처럼 초록 트리로 읽힌다
  mats.fir_vc.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vFP,vFN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFP=position;vFN=normal;');
    sh.uniforms.uFogMin = FOGMIN;
    sh.fragmentShader = sh.fragmentShader.replace('#include <fog_fragment>', FOG_MIN).replace('#include <common>', `#include <common>
      varying vec3 vFP,vFN;uniform float uFogMin;
      float fh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
      float fn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(mix(fh(i),fh(i+vec3(1,0,0)),f.x),mix(fh(i+vec3(0,1,0)),fh(i+vec3(1,1,0)),f.x),f.y),mix(mix(fh(i+vec3(0,0,1)),fh(i+vec3(1,0,1)),f.x),mix(fh(i+vec3(0,1,1)),fh(i+1.),f.x),f.y),f.z);}`)
      .replace('#include <color_fragment>', `float sn=normalize(vFN).y*.5+.5+(.6*fn3(vFP*28.)+.4*fn3(vFP*63.))*.15;
        diffuseColor.rgb=mix(vec3(${FIR_GREEN}),vec3(.86,.86,1.),smoothstep(${FIR_SNOW})*smoothstep(.36,.6,fn3(vFP*vec3(9.,5.,9.))));   // 눈은 군데군데 무더기로: 위를 보는 가지도 절반쯤은 초록이 드러난다`);
  };
  mats.fir_vc.customProgramCacheKey = () => 'fir26b';
  Object.assign(mats.goldleaf, { envMapIntensity: 1.6, metalness: 0.6, roughness: 0.32 }); mats.goldleaf.color.setRGB(0.8, 0.5, 0.14); mats.goldleaf.emissive.setRGB(0.42, 0.24, 0.05);
  mats.stargold.emissiveIntensity = 1.6;
  if (mats.velvet) { mats.velvet.sheen = 0.3; mats.velvet.sheenColor?.setRGB(0.5, 0.05, 0.06); mats.velvet.color.setRGB(0.26, 0.004, 0.01); }
  mats.fir_vc.envMapIntensity = 0.35;
  for (const k of ['horse', 'master', 'servant', 'sled']) mats[k].envMapIntensity = 0.25;   // 옛 인형은 부드럽게: 덩어리 대신 실루엣으로 읽히게

  // 조명은 허브(globe.html)의 배치 그대로 스노볼에 붙어 다닌다: 위 주광(그림자), 왼쪽 뒤 따뜻한 테두리, 오른쪽 앞 푸른 빛, 인물 앞 집중광, 안쪽 푸른 채움, 촛불.
  // AR 장면은 단위가 픽셀이라 거리 감쇠를 끄고, 허브에서 인물 자리에 닿는 밝기로 맞췄다(주광 260/9.6² ≈ 2.8, 인물광 6/0.87² ≈ 8을 좁은 원뿔로)
  const dir = (col, k, from, to = new THREE.Vector3()) => { const l = new THREE.DirectionalLight(col, k); l.position.copy(from); l.target.position.copy(to); root.add(l, l.target); return l; };
  const KEY_CARD = B(1.2, 2.6, 9.2), KEY_FIELD = MOON_L.clone().multiplyScalar(9.5), key = dir(0xfff8f2, 2.8, KEY_CARD);   // r30: 들판 주광 = 달(앞 왼쪽 위). r24~29는 거의 바로 위   // r24: 들판에서는 거의 바로 위(그림자가 옆으로 비켜나 말이 떠 보였다)
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 3; key.shadow.bias = -0.0004;
  const warm = dir(0xffc78c, 1.6, B(-3.5, 3.5, 2)), cool = dir(0xccd1ff, 0.55, B(3, -5, 1));
  const KEY_C = new THREE.Color(0xfff8f2), MOON_C = new THREE.Color(0.66, 0.76, 1.0), MOON_I = LK('mi', 4.2);   // r30 들판: 차갑고 부드러운 달빛
  const figKey = new THREE.SpotLight(0xffeed9, 6, 0, 0.42, 1, 0); figKey.position.copy(B(-0.15, -0.8, 0.35)); figKey.target.position.copy(B(0.05, -0.28, GY + 0.15)); root.add(figKey, figKey.target);
  const inner = new THREE.PointLight(0xd1d6ff, 0.9, 0, 0); inner.position.copy(B(-0.3, -0.5, 0.4)); root.add(inner);
  const candle = new THREE.PointLight(0xffa85c, 0, 0, 0); candle.position.copy(B(0.22, 0.2, -0.05)); root.add(candle);
  // r23: 엽서 위를 달리는 썰매의 접지 그림자. 주광 그림자만 받는 투명한 판을 받침 바닥 높이(엽서 면)에 깐다(카메라 영상 위에 그림자만 어둡게 얹힌다)
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(3 * CARD_ROOT.w, 3 * CARD_ROOT.d).rotateX(-Math.PI / 2).translate(CARD_ROOT.x, 0, CARD_ROOT.z), new THREE.ShadowMaterial({ opacity: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4 }));
  catcher.position.y = box.min.y + 0.002; catcher.receiveShadow = true; catcher.renderOrder = 1; root.add(catcher);
  let shadowScale = 0;   // 그림자 상자는 월드 단위라 스노볼이 화면에서 얼마나 큰지에 맞춰 둔다

  // 유리 덮개: 굴절 대신(카메라 영상이 굴절 패스에 안 들어간다) 반사광만 더하고, 테두리를 살짝 세운다. 위에서 내려와 닫힌다
  // r22: 덮개는 받침 윗면(y -0.58)에서 잘린 유리 돔과 금테. 받침 뒤쪽 가장자리를 경첩으로 뒤로 젖혀 열린다(r21은 공 하나가 통째로 떠올라 비눗방울 같았다)
  const JY = opt.lidY ?? -0.58, RJ = Math.sqrt(1 - JY * JY), hinge = new THREE.Group(), lid = new THREE.Group();   // r27: lidY = 받침 윗면(덮개가 앉는 높이)
  // r27 &lidcheck: 덮개가 앉는 원(빨강 12점)과 경첩(노랑)을 받침 위에 찍고, 받침 GLB가 있으면 그 원 자리 윗면 높이를 잰다(window.__lidcheck)
  if (Q.has('lidcheck')) {
    const dot = (c, r, x, y, z) => { const d = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ color: c, depthTest: false })); d.position.set(x, y, z); d.renderOrder = 9; root.add(d); };
    for (let i = 0; i < 12; i++) dot(0xff2040, 0.04, RJ * Math.cos(i * Math.PI / 6), JY, RJ * Math.sin(i * Math.PI / 6));
    dot(0xffd000, 0.07, 0, JY, -RJ);
    let top = -9; const w = new THREE.Vector3();
    opt.base?.updateMatrixWorld(true);
    opt.base?.traverse((o) => { if (!o.isMesh) return; const P = o.geometry.attributes.position; for (let i = 0; i < P.count; i++) { w.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); if (Math.abs(Math.hypot(w.x, w.z) - RJ) < 0.05) top = Math.max(top, w.y); } });
    window.__lidcheck = { lidY: JY, seatR: +RJ.toFixed(3), baseTopAtSeat: opt.base ? +top.toFixed(3) : null };
  }
  hinge.position.set(0, JY, -RJ); root.add(hinge); hinge.add(lid); lid.position.set(0, -JY, RJ);
  const dome = (r) => new THREE.SphereGeometry(r, 96, 64, 0, Math.PI * 2, 0, Math.acos(JY / r));
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0, metalness: 0, clearcoat: 1, clearcoatRoughness: 0, specularIntensity: 1, envMapIntensity: 1.5, transparent: true, depthWrite: false,   // 허브 유리의 반사값
    // r22: 반사광 색만 더하고 알파는 쓰지 않는다. 더하기 섞기(AdditiveBlending)는 알파도 쌓아서, 카메라 영상 위(투명 캔버스)에서는
    // 유리구가 검은 공으로 덮였다(가짜 카메라 인식 시험에서 발견. sim은 바탕이 불투명해서 보이지 않았다)
    blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
  // 같은 까닭으로 유리는 직접광의 반짝임을 받지 않는다(주광이 위에서 내리꽂혀 말 등 위에 하얀 점이 생긴다). 반사는 주변 조명(환경)으로만
  const envR = { value: new THREE.Matrix3() };   // r26b: 유리 속으로 들어가며 스노볼이 들판 세상(받침 기준 좌표)으로 옮겨져도 반사는 엽서 세상의 방향으로(3.3초에 유리 반짝임이 한 프레임에 바뀌었다)
  glassMat.onBeforeCompile = (sh) => {
    sh.uniforms.uEnvR = envR;
    sh.fragmentShader = 'uniform mat3 uEnvR;\n' + sh.fragmentShader.replace('#include <envmap_physical_pars_fragment>', THREE.ShaderChunk.envmap_physical_pars_fragment.replaceAll('reflectVec = inverseTransformDirection( reflectVec, viewMatrix );', 'reflectVec = uEnvR * inverseTransformDirection( reflectVec, viewMatrix );'));
    sh.fragmentShader = sh.fragmentShader.replace('#include <aomap_fragment>', `reflectedLight.directSpecular = vec3(0.); reflectedLight.directDiffuse = vec3(0.);
      #ifdef USE_CLEARCOAT
      clearcoatSpecularDirect = vec3(0.);
      #endif
      #include <aomap_fragment>`);
  };
  const glass = new THREE.Mesh(dome(1), glassMat);
  glass.renderOrder = 6; lid.add(glass);
  const rimU = { uO: { value: 1 } };
  const rim = new THREE.Mesh(dome(1.004), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: rimU,
    vertexShader: 'varying vec3 vN,vV;void main(){vec4 w=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-w.xyz);gl_Position=projectionMatrix*w;}',
    fragmentShader: 'uniform float uO;varying vec3 vN,vV;void main(){float d=abs(dot(vN,vV)),f=pow(1.-d,3.),e=smoothstep(.16,.02,d);gl_FragColor=vec4(mix(vec3(1.,.98,.95),vec3(.08,.09,.12),e),(f*.26+e*.3)*uO);}',
  }));
  rim.renderOrder = 7; lid.add(rim);
  // r26 포털: 유리 바깥면이 보이는 곳(받침, 화환, 엽서 판에 가리지 않은 곳)에 스텐실 1. 들판 합성이 그 자리에만 그려진다
  const stencil = new THREE.Mesh(dome(1), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, transparent: true, fog: false, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp }));
  stencil.renderOrder = 6; stencil.visible = false; lid.add(stencil);
  const collarMat = Object.assign(mats.goldleaf.clone(), { transparent: true });
  const collar = new THREE.Mesh(new THREE.TorusGeometry(RJ, 0.013, 8, 96), collarMat); collar.rotation.x = Math.PI / 2; collar.position.y = JY; lid.add(collar);

  // 불빛: 초, 전구, 꼭대기 별
  const sprite = (map, color, p, order = 3) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0, fog: false })); s.position.copy(p); s.scale.setScalar(0); s.renderOrder = order; layer.base.add(s); return s; };   // 받침 층에: 달릴 때 큰 나무와 함께 뒤로 빠져나간다
  const glowTex = radial([[0, 'rgba(255,236,200,.9)'], [0.1, 'rgba(255,190,110,.45)'], [0.35, 'rgba(255,140,60,.1)'], [1, 'rgba(255,110,40,0)']]);
  const fairyTex = radial([[0, 'rgba(255,230,180,1)'], [0.12, 'rgba(255,190,110,.55)'], [0.4, 'rgba(255,150,70,.08)'], [1, 'rgba(255,120,50,0)']], 64);
  // r23: 트리 촛불 빛은 가지 밖으로 조금 내어 단다(가지 속에 묻혀 거의 보이지 않았다. 엽서의 트리는 따뜻한 전구가 또렷하다)
  const outT = (p) => { const d = new THREE.Vector3(p.x - TREE_AT[0], 0, p.z - TREE_AT[1]); return d.lengthSq() < 0.6 * 0.6 && p.y > GY ? p.clone().addScaledVector(d.normalize(), 0.035) : p; };
  const glows = flames.map((p, i) => Object.assign(sprite(glowTex, new THREE.Color(1.5, 1.0, 0.55), outT(p)), { userData: { ph: i * 1.37, at: ((i * 0.618) % 1) * 0.4 } }));
  const ys = fairies.map((p) => p.y).sort((a, b) => a - b);
  const twinkles = fairies.map((p, i) => Object.assign(sprite(fairyTex, new THREE.Color(1.5, 1.1, 0.65), p.clone().setY(p.y + 0.012)), { userData: { ph: i * 2.17, sp: 1.5 + ((i * 7) % 5) * 0.4, at: ys.indexOf(p.y) / Math.max(1, ys.length - 1) } }));
  const starGlows = stars.map((p) => sprite(glowTex, new THREE.Color(1.4, 1.05, 0.6), p));
  // 눈보라가 유리 속을 뿌옇게 채운다: 유리구 가운데에서 보는 쪽으로 조금 나온 판. 반쯤 덮어 썰매와 나무가 흐릿하게 비친다
  const fog = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial([[0, 'rgba(255,255,255,1)'], [0.5, 'rgba(250,250,255,.95)'], [0.78, 'rgba(240,242,250,.6)'], [1, 'rgba(240,242,250,0)']]), transparent: true, depthWrite: false, opacity: 0, toneMapped: false }));
  fog.scale.setScalar(2.0); fog.renderOrder = 5.5; root.add(fog);

  // 유리 속 고운 눈과 반짝이: 처음엔 바닥에 가라앉아 있다가 흔들면 일어난다 (허브의 물리 그대로)
  const N = reduce ? 700 : 1600, NG = Math.round(N * 0.06), P = new Float32Array(N * 3), V = new Float32Array(N * 3), seed = new Float32Array(N), kind = new Float32Array(N);
  const RAD = 0.86, GN = ground.n, GR = ground.r, GH = ground.h;
  const groundAt = (x, z) => {
    const u = clamp(((x + GR) / (2 * GR)) * (GN - 1), 0, GN - 1.001), w = clamp(((z + GR) / (2 * GR)) * (GN - 1), 0, GN - 1.001), i = u | 0, j = w | 0, fu = u - i, fv = w - j;
    const h = (a, b) => GH[b * GN + a];
    return (h(i, j) * (1 - fu) + h(i + 1, j) * fu) * (1 - fv) + (h(i, j + 1) * (1 - fu) + h(i + 1, j + 1) * fu) * fv + 0.004;
  };

  // r23: 유리 속 눈밭의 회색 점선 소용돌이(썰매 자국 판)는 뺐다. 인쇄된 스노우볼 눈밭에는 자국이 없고, 달릴 때 받침 층과 함께 뒤로 밀려 들판 위 떨어진 띠로도 보였다

  for (let i = 0; i < N; i++) {
    seed[i] = Math.random(); kind[i] = i < NG ? 1 : 0;
    let x, y, z;
    do { x = rnd(1, -1) * RAD; z = rnd(1, -1) * RAD; y = i % 7 === 0 ? rnd(RAD, GY) : groundAt(x, z); } while (Math.hypot(x, y, z) > RAD);
    P.set([x, y, z], i * 3);
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(P, 3)); sg.setAttribute('seed', new THREE.BufferAttribute(seed, 1)); sg.setAttribute('kind', new THREE.BufferAttribute(kind, 1));
  const flakes = new THREE.Points(sg, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { ...U, uA: { value: 1 } },   // uA: 유리 속으로 들어가며 유리와 함께 옅어진다
    // r35: 덮개가 열리면 유리 속 눈이 반지름 RAD 공 모양 그대로 끝이 딱 잘려 원통처럼 보였다(외부 리뷰 3.9, 7.6초). 바닥 위로 뜬 눈만 공 가장자리에서 옅어진다
    vertexShader: `attribute float seed,kind;uniform float uH,uT;varying float vS,vK,vTw,vE;${POINT_SIZE}
      void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;vE=mix(1.,smoothstep(${RAD.toFixed(3)},${(RAD * 0.68).toFixed(3)},length(position)),smoothstep(${GY.toFixed(3)},${(GY + 0.2).toFixed(3)},position.y));
      float d=mix(.005+seed*seed*.011,.007+seed*.006,kind);gl_PointSize=min(26.,max(1.4,pxPer(mv)*d)*mix(1.,1.9,kind));vS=seed;vK=kind;vTw=pow(.5+.5*sin(uT*(2.+seed*7.)+seed*60.),8.);}`,
    fragmentShader: `uniform float uA;varying float vS,vK,vTw,vE;void main(){vec2 c=gl_PointCoord-.5;float r=length(c);
      if(vK<.5){gl_FragColor=vec4(vec3(1.),smoothstep(.5,.15,r)*(.7+vS*.3)*uA*vE);}
      else{float star=max(smoothstep(.05,0.,abs(c.x))*smoothstep(.5,0.,abs(c.y)),smoothstep(.05,0.,abs(c.y))*smoothstep(.5,0.,abs(c.x)));
        gl_FragColor=vec4(1.,.88,.7,(smoothstep(.16,0.,r)+star*.35)*(.1+.6*vTw)*uA*vE);}}`,   // r24: 십자 빛살이 별 스티커처럼 읽혀 줄였다
  }));
  flakes.frustumCulled = false; flakes.renderOrder = 4; root.add(flakes);
  let E = 0;
  // 유리 속에서 보는 들판: 눈밭 가장자리 너머로 이어지는 넓은 눈. 받침 대신 보인다
  let edgeY = 0; for (let a = 0; a < 6.28; a += 0.4) edgeY += groundAt(Math.cos(a) * 0.8, Math.sin(a) * 0.8) / 16;
  // 유리 속 눈밭과 같은 눈: 둥근 경계 없이 이어지고, 멀리는 밤 안개에 묻힌다
  // 썰매 둘레만 불빛에 밝고 멀어질수록 밤으로 가라앉는다(평평한 흰 들판이 화면 아래를 하얗게 채우지 않게)
  // r30: 썰매 둘레만 밝던 정점색 빛 웅덩이(무대 조명처럼 보였다)를 뺐다. 눈밭은 고르게 흰 눈이고 밝기는 달빛, 하늘빛, 안개로만. 기복을 정점으로 올리려고 촘촘하게
  const fg = new THREE.RingGeometry(0, 14, 160, 96).rotateX(-Math.PI / 2);
  const field = new THREE.Mesh(fg, Object.assign(mats.snow.clone(), { vertexColors: false, color: new THREE.Color(0.8, 0.84, 0.93), emissive: new THREE.Color(0), roughness: 1, metalness: 0, envMapIntensity: 0 }));
  field.position.y = edgeY - 0.004; field.receiveShadow = true; field.visible = false; root.add(field);
  // r26b: 유리 속 눈 원판이 하얗게 날아갔다(1~3초). 들판 눈처럼 무광(거칠기 1, 반사 .12, 자체광 없음)에 밝기를 낮춘다. 들판은 위에서 먼저 복제해 그대로다
  // r35: .7은 덮개가 열린 뒤 하얗게 뜬 평판(외부 리뷰). .55에서 눈 둔덕과 푸른 그늘이 살고 회색으로 가라앉지는 않는다 mats.snow.color.setRGB(0.93 * k, 0.93 * k, k); mats.snow.emissive.setRGB(0, 0, 0); mats.snow.roughness = 1; mats.snow.envMapIntensity = 0.12; }
  { const k = +(Q.get('snowk') ?? 0.55); mats.snow.color.setRGB(0.93 * k, 0.93 * k, k); mats.snow.emissive.setRGB(0, 0, 0); mats.snow.roughness = 1; mats.snow.envMapIntensity = 0.12; }
  // r22: 들판이 평평한 흰 판이었다. 길(썰매 줄) 밖으로 갈수록 낮은 눈 둔덕이 일고, 달린 만큼(uW) 함께 뒤로 흘러간다. 길 위는 평평하게 둔다
  const runU = { uW: { value: 0 }, uZ: { value: 0 }, uHoof: { value: [0, 1, 2, 3].map(() => new THREE.Vector3()) }, uMoon: { value: MOON_L }, uAmb: { value: new THREE.Vector3(...(Q.get('amb') ?? '.06,.075,.16').split(',').map(Number)) }, uGl: { value: LK('gl', 120) } };
  field.material.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, runU);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
      uniform float uW,uZ;varying vec2 vQ;varying float vH;
      float dh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float dn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(dh(i),dh(i+vec2(1,0)),f.x),mix(dh(i+vec2(0,1)),dh(i+1.),f.x),f.y);}
      // r30: 완만한 기복(파장 2.5~6)과 바람 방향으로 길쭉한 눈 더미. 썰매 길(z = uZ 둘레)은 평평하게 두고 밖으로 갈수록 오르내린다. 달린 만큼(uW) 뒤로 흐른다
      float mound(vec2 s){vec2 c=floor(s/1.7);float m=0.;
        for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 k=c+vec2(i,j),p=(k+.2+.6*vec2(dh(k),dh(k+3.7)))*1.7,d=s-p;float r=.3+.45*dh(k+7.1);m+=step(.4,dh(k+9.3))*(.05+.13*dh(k+1.9))*exp(-dot(d,d)/(r*r));}
        return m;}
      float terr(vec2 q){vec2 s=vec2(q.x+uW,q.y);float off=smoothstep(.45,1.5,abs(q.y-uZ)),rid=1.-abs(2.*dn(s*vec2(.13,.48)+11.7)-1.);
        return off*(.34*dn(s*.15)+.12*dn(s*.38+5.3)-.25+.24*rid*rid+mound(s));}`)   // 완만한 기복 + 바람 결 능선 + 흩어진 눈 더미
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
      vec2 dq=position.xz;vH=terr(dq);float dx=terr(dq+vec2(.06,0.))-vH,dz=terr(dq+vec2(0.,.06))-vH;
      objectNormal=normalize(vec3(-dx/.06,1.,-dz/.06));`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y+=vH;vQ=position.xz;');
    // r23: 무늬 없는 회색 그라데이션이던 눈밭에 바람이 깎은 결(길 방향으로 길쭉한 물결)과 밝기 얼룩
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      uniform float uW,uGl;uniform vec3 uHoof[4],uMoon,uAmb;varying vec2 vQ;varying float vH;
      float fh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float fn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fh(i),fh(i+vec2(1,0)),f.x),mix(fh(i+vec2(0,1)),fh(i+1.),f.x),f.y);}
      float sas(vec2 s){return .55*fn(s*vec2(1.1,4.6))+.3*fn(s*vec2(2.7,10.3)+3.1)+.15*fn(s*vec2(7.,19.));}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec2 sq=vec2(vQ.x+uW,vQ.y);float s0=sas(sq),sb=fn(sq*.35+7.3);
      float hc=0.;for(int i=0;i<4;i++)hc+=uHoof[i].z*smoothstep(.055,.012,length(vQ-uHoof[i].xy));
      diffuseColor.rgb*=1.-.55*min(hc,1.);
      diffuseColor.rgb*=(.8+.3*s0)*(.9+.14*sb);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.74,.8,1.12),(1.-s0)*.6);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.6,.6,1.),smoothstep(0.,-.14,vH)*.55);   // r30: 움푹한 곳은 청보라
      float fg=.6*fn(sq*vec2(13.,19.))+.4*fn(sq*vec2(41.,57.)+2.7);diffuseColor.rgb*=.95+.1*fg;
      float nf=1.-smoothstep(1.5,5.,length(vViewPosition));diffuseColor.rgb*=1.+.08*nf*(fn(sq*vec2(97.,113.))-.5);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      {float ex=sas(sq+vec2(.025,0.))-s0,ez=sas(sq+vec2(0.,.025))-s0;normal=normalize(normal-(viewMatrix*vec4(ex,0.,ez,0.)).xyz*3.6);}
      {vec2 fq=sq*vec2(31.,37.);float f0=fn(fq),fx=fn(fq+vec2(.31,0.))-f0,fz=fn(fq+vec2(0.,.37))-f0;normal=normalize(normal-(viewMatrix*vec4(fx,0.,fz,0.)).xyz*.45);}
      {vec2 hq=sq*vec2(89.,103.);float h0=fn(hq),hx=fn(hq+vec2(.29,0.))-h0,hz=fn(hq+vec2(0.,.31))-h0;normal=normalize(normal-(viewMatrix*vec4(hx,0.,hz,0.)).xyz*.35*nf);}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      totalEmissiveRadiance+=diffuseColor.rgb*uAmb;   // r30 하늘빛: 달이 닿지 않는 쪽과 그늘이 차가운 청보라로
      // r30 글린트: 눈 결정 한 알마다 면 방향이 달라, 달빛이 카메라 쪽으로 튀는 알만 반짝인다(카메라가 움직이고 눈밭이 흐르면 켜졌다 꺼진다). 가까운 곳만
      {vec2 gp=sq*vec2(62.,71.),gq=floor(gp);if(fh(gq)>.9){vec3 Lv=normalize((viewMatrix*vec4(uMoon,0.)).xyz),Vv=normalize(vViewPosition),Hv=normalize(Lv+Vv);
        vec3 nw=normalize(vec3(fh(gq+3.1)-.5,.9,fh(gq+7.7)-.5));float al=pow(max(dot(normalize((viewMatrix*vec4(nw,0.)).xyz),Hv),0.),500.);
        float pt=smoothstep(.42,.05,length(fract(gp)-.5-.3*(vec2(fh(gq+1.3),fh(gq+2.9))-.5)));
        totalEmissiveRadiance+=vec3(.9,.95,1.)*al*pt*(1.-smoothstep(2.5,6.,length(vViewPosition)))*uGl;}}`);
  };
  field.material.customProgramCacheKey = () => 'field30';
  // r16: 달릴 때 길 양옆을 스쳐 가는 숲. 왼쪽 작은 전나무 두 그루를 여러 벌 복제해 들판에 세운다(유리 속에서만 보인다)
  const FOREST = 7, forest = new THREE.Group(); forest.position.y = field.position.y; forest.visible = false; root.add(forest);
  // r22: 받침의 매끈한 원뿔 전나무 둘을 복제하던 숲(원뿔처럼 보였다) 대신, 층마다 가지 끝이 들쭉날쭉 처지고 위에 눈이 얹힌 전나무 여섯 가지
  const firMat = mats.fir_vc, barkMat = new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.9, metalness: 0 });
  barkMat.onBeforeCompile = (sh) => { sh.uniforms.uFogMin = FOGMIN; sh.fragmentShader = sh.fragmentShader.replace('#include <fog_fragment>', FOG_MIN).replace('#include <common>', '#include <common>\nuniform float uFogMin;'); };
  barkMat.customProgramCacheKey = () => 'bark26b';
  const firKinds = Array.from({ length: 5 }, (_, k) => { const f = smoothFir(k + 1); return { ms: [{ geometry: f.fir, material: firMat }, { geometry: f.trunk, material: barkMat }], c: new THREE.Vector3(), y0: 0, h: f.h }; });
  // 나무 밑 접지 그림자(밑동이 땅에 닿아 보이게)
  const treeShadow = new THREE.MeshBasicMaterial({ map: SHADOW, transparent: true, depthWrite: false, opacity: 0.55, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }), treeShadowGeo = new THREE.PlaneGeometry(1.1, 1.1).rotateX(-Math.PI / 2).translate(0, 0.004, 0);
  // r19: 같은 나무가 고르게 늘어서 보이지 않게, 길 양옆에 크고 작은 무더기를 띄엄띄엄 두고 사이는 비운다. 무더기마다 큰 나무 하나 곁에 작은 나무.
  // 나무마다 폭과 높이를 따로, 조금씩 기울이고, 잎 색을 네 가지 중 하나로(눈 덮인 부분은 그대로)
  const tint = new Map();
  const leaf = (m, j) => {
    if (m.name === 'snow' || !m.color) return m;
    if (!tint.has(m)) tint.set(m, [[0.78, 0.84, 0.86], [0.9, 0.95, 0.92], [1, 1, 1], [1.08, 1.04, 0.92]].map(([r, g, b]) => { const c = m.clone(); c.color.multiply(new THREE.Color(r, g, b)); return c; }));
    return tint.get(m)[j % 4];
  };
  let nt = 0;
  if (firKinds.length) for (const side of [1, -1]) for (let x = -FOREST + rnd(1.4); x < FOREST; x += side > 0 ? rnd(4.2, 2.4) : rnd(2.8, 1.2)) {   // 카메라 쪽(+z)은 드문드문
    if (side > 0 && Math.abs(x) < 2) continue;   // 들어온 자리 바로 옆은 비운다: 달리기 시작하면 숲이 흘러와 카메라 곁을 스친다
    const n = Math.random() < 0.3 ? 1 : 2 + Math.floor(rnd(3)), zc = side > 0 ? rnd(4.6, 3.6) : -rnd(3.3, 1.1);
    for (let j = 0; j < n; j++, nt++) {
      const k = firKinds[nt % firKinds.length], t = new THREE.Group(), tone = Math.floor(rnd(4));
      for (const m of k.ms) { const c = new THREE.Mesh(m.geometry, m.material === firMat ? firMat : leaf(m.material, tone)); c.position.set(-k.c.x, -k.y0, -k.c.z); c.receiveShadow = true; t.add(c); }
      const ht = j === 0 ? rnd(1.75, 0.8) : rnd(1.0, 0.32), sc = ht / k.h;
      t.scale.set(sc * rnd(1.25, 0.8), sc, sc * rnd(1.25, 0.8)); t.rotation.set(rnd(0.08, -0.08), rnd(6.28), rnd(0.08, -0.08)); Object.assign(t.userData, { r: 0.45 * ht + 0.25, ht, side });
      { const b = new THREE.Mesh(treeShadowGeo, treeShadow); b.renderOrder = 1; t.add(b); }
      const z = zc + (j ? rnd(0.5, -0.5) : 0);
      t.userData.x = x + (j ? rnd(0.6, -0.6) : 0); t.position.set(0, 0, side > 0 ? Math.max(4.3, z + 0.9) : Math.min(-0.85, z));   // r22: 새 전나무는 품이 넓어 3.3이면 들어온 직후 카메라 바로 앞을 큰 나무가 가렸다   // 카메라가 도는 쪽(+z)은 카메라 길보다 뒤에: 들어온 직후 큰 나무가 화면을 가리지 않게
      forest.add(t);
    }
  }
  // 달린 거리 w만큼 숲과 받침 층(눈밭, 큰 나무, 작은 전나무, 촛불)을 뒤로 민다. 숲은 앞에서 다시 나온다
  // r22: 썰매 뒤로 남는 두 줄 활주 자국과 그 사이 말발굽 자국(인형 묶음 좌표, m). 발굽 자국은 들판과 같은 빠르기로 흘러간다
  const trackU = { uW: { value: 0 }, uA: { value: 0 } };
  const track = new THREE.Mesh(new THREE.PlaneGeometry(40, 1.4).rotateX(-Math.PI / 2).translate(-20.57, 0.015, 0), new THREE.ShaderMaterial({
    uniforms: { ...trackU, ...THREE.UniformsLib.fog }, transparent: true, depthWrite: false, fog: true,
    vertexShader: 'varying vec3 vP;\n#include <fog_pars_vertex>\nvoid main(){vP=position;vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
    fragmentShader: `uniform float uW,uA;varying vec3 vP;
      #include <fog_pars_fragment>
      float th(float x){return fract(sin(x*91.7)*43758.5);}
      void main(){float z=abs(vP.z),x=vP.x-uW/${TOY_SCALE.toFixed(2)};
        float d=abs(z-.36),vr=.82+.18*sin(vP.x*3.1)*sin(vP.x*1.3);
        float g=smoothstep(.034,.016,d)*vr,lip=smoothstep(.07,.04,d)*(1.-smoothstep(.034,.016,d))*vr;
        float k=floor(x/.42),f=fract(x/.42),side=th(k)<.5?-1.:1.;
        float hl=length(vec2((f-.5)*.42/1.5,(vP.z-side*.09)*1.2)),hp=step(.35,th(k+7.)),hoof=smoothstep(.06,.02,hl)*hp,hrim=0.;   // r35: 둥근 접시에 밝은 테가 썰매 밑 맨홀 뚜껑처럼 보였다(10.2초 외부 리뷰). 길쭉하고 작은, 테 없는 무른 자국으로
        float L=uW/${TOY_SCALE.toFixed(2)},reach=smoothstep(-.57-L-.25,-.57-L,vP.x)*(1.-smoothstep(-26.,-38.,vP.x));
        float dk=max(g*.62,hoof*.26),lt=max(lip*.32,hrim*.08);   // r30: 발굽 자국은 테 대신 그늘진 움푹한 자리(고리처럼 보였다)
        vec3 dc=g*.62>hoof*.34?vec3(.27,.32,.45):vec3(.3,.35,.55);
        gl_FragColor=vec4(dk>lt?dc:vec3(.93,.95,1.),max(dk,lt)*uA*reach);
        #include <fog_fragment>
      }`,
  }));
  track.renderOrder = 1; track.visible = false; track.scale.setScalar(TOY_SCALE); root.add(track);   // 인형 묶음 밖에 둔다: 묶음 안에 넣으면 묶음 크기로 잡는 카메라 구도가 40 m 판까지 담으려 했다
  let trackOn = false;
  const scroll = (w, cp) => {   // cp = 카메라 자리: 카메라가 나무 속에 들어가면 그 나무는 잠깐 뺀다
    runU.uW.value = trackU.uW.value = w; if (toySet) { runU.uZ.value = toySet.position.z; track.position.copy(toySet.position); }
    trackOn = w > 0.02;
    for (const t of forest.children) {
      t.position.x = THREE.MathUtils.euclideanModulo(t.userData.x - w + FOREST, 2 * FOREST) - FOREST;
      t.visible = !t.userData.off && (!cp || Math.hypot(t.position.x - cp.x, t.position.z - cp.z) > t.userData.r);
    }
  };
  scroll(0);
  const G = { scroll, pitch: 0, fieldY: field.position.y, root, baseR: Math.max(box.max.x, -box.min.x, box.max.z, -box.min.z), minY: box.min.y, wind: 0, beat: 0, toys: !!toys, glass: glassMat, envR, dive: 0, dark: 0, toySet, horse: toys?.horse, tree: layer.tree, forest, forestSpan: FOREST };
  // r26b: 받침과 화환도 유리와 함께 뿌리 가운데를 축으로 부푼다(r26은 받침이 그대로 있다가 한 장에 사라졌다)
  G.glassScale = (k) => { lid.scale.setScalar(k); G.gs = k; for (const m of plinth) m.scale.setScalar(k); for (const s of twinkles) s.position.copy(s.userData.p0 ??= s.position.clone()).multiplyScalar(k); };
  G.fogMin = (v) => { FOGMIN.value = v; };
  G.gfade = 0; G.gs = 1; G.flakeA = 1; G.flakesOn = true;
  G.keyAt = (k) => { key.position.lerpVectors(KEY_CARD, KEY_FIELD, k); key.color.lerpColors(KEY_C, MOON_C, k); key.intensity = 2.8 + (MOON_I - 2.8) * k; };   // 주광: 엽서 위(비스듬히)에서 들판(거의 바로 위)으로 서서히
  // r26: 들판의 썰매와 말 밑 접지 그림자(주광 그림자만으로는 날 밑이 비어 떠 보였다)
  const blobMat = new THREE.MeshBasicMaterial({ map: CONTACT, transparent: true, depthWrite: false, opacity: 0, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
  if (toySet) for (const [x, l, w] of [[0.02, 2.0, 1.15], [2.15, 2.1, 0.75]]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(l, w).rotateX(-Math.PI / 2), blobMat); b.position.set(x, 0.012, 0); b.renderOrder = 1; (x < 1 ? toySet.userData.sledIn : toySet).add(b); }
  G.blobA = (a) => { blobMat.opacity = 0.62 * a; };
  // r26 그리는 판: 'ar' 엽서 위, 'out' 포털 바깥(받침, 화환, 유리 속), 'field' 들판(rt), 'glass' 유리 반사만. w = 달린 거리(들판만 받침 층을 뒤로 민다)
  G.pass = (mode, w = 0) => {
    const ar = mode === 'ar', out = mode === 'out', fld = mode === 'field', gl = mode === 'glass';
    layer.base.visible = !gl && !fld;   // r28: 들판에는 받침을 두지 않는다(걷힌 뒤 받침 눈밭 조각이 바닥에 흰 종이처럼 흘러갔다)
    for (const m of plinth) m.visible = ar || out; for (const s of twinkles) s.visible = ar || out;
    catcher.visible = fog.visible = ar || out; field.visible = fld; forest.visible = fld && !G.lost; track.visible = fld && trackOn;   // r29c: 썰매와 함께 숲도 눈보라 속에 남긴다(안개가 걷힐 때 가까운 나무가 화면 가장자리에 검게 드러났다). r30: 썰매 자국 켜기가 r29c에서 주석 속으로 들어가 꺼져 있었다
    flakes.visible = !gl && G.flakesOn; if (toySet) toySet.visible = !gl && !G.lost; figKey.intensity = G.lost ? 0 : fld ? LK('fk', 0) : 6;
    // r30 들판: 썰매 둘레 무대 조명(인물 집중광, 유리 속 채움광)을 끄고 달빛과 하늘빛으로. 빛 개수는 그대로(셰이더 다시 짜지 않게)
    inner.intensity = fld ? 0 : 0.9; warm.intensity = fld ? LK('wf', 0.35) : 1.6; cool.intensity = fld ? LK('cf', 0.5) : 0.55; RIG.rim.value = fld ? LK('rim', 0.45) : 0;   // r29b G.lost: ⑨ 눈보라 속으로 사라진 썰매. r29c: 썰매 빛 웅덩이도 같이 꺼진다(남으면 안개 속 원반으로 보였다). 빛 개수는 그대로(셰이더 다시 짜지 않게)
    glass.visible = rim.visible = collar.visible = ar || gl; stencil.visible = out;
  };
  G.trackA = (a) => { trackU.uA.value = a; };   // r24: 눈보라가 짙어지면 썰매 자국이 먼저 덮인다(회색 화면에 한 줄로 남았다)
   // r24: 받침과 화환이 들판 눈 속으로 가라앉는다. r25: 부푼 유리도 거둔다(끝에 카메라가 뒤로 물러나며 유리 밖으로 나가 분홍, 초록 띠가 비쳤다)
  // r24: 디딘 발굽 넷의 자리(뿌리 좌표 x, z)와 디딘 정도. 셰이더의 leg()와 같은 박자로 셈해 눈밭에 접지 그림자를 얹는다
  const LEGS = [[1.58, 0.17, 0, 0], [1.58, -0.17, 1, 0], [2.66, 0.17, 0, 1], [2.66, -0.17, 1, 1]], hv = new THREE.Vector3();
  G.hooves = (lr) => {
    const h = toys?.horse; if (!h) return;
    const st = 0.62 + (0.42 - 0.62) * RIG.gal.value;
    LEGS.forEach(([hx, hz, rt, fr], i) => {
      const u = THREE.MathUtils.euclideanModulo((RIG.gait.value - rt * RIG.offR.value - fr * RIG.offF.value) / (2 * Math.PI), 1);
      const on = u < st, aF = on ? Math.max(RIG.amp.value * (1 - (2 * u) / st), -0.5) : 0;
      h.localToWorld(hv.set(hx + 0.86 * Math.sin(aF), (hx - 1.79) * Math.sin(lr), hz)); root.worldToLocal(hv);
      runU.uHoof.value[i].set(hv.x, hv.z, on ? Math.min(1, u / 0.04, (st - u) / 0.04) : 0);
    });
  };   // r23 다이브: 유리가 부풀어 카메라를 지나간다
  G.enterWorld = () => { G.swap = true; };   // r26: 포털을 끈 뒤로는 들판 판만 그린다(createShow render)
  G.shake = (k) => {
    E = Math.min(1.6, E + k);
    for (let i = 0; i < N; i++) { const g = kind[i] ? 1.3 : 1; V[i * 3] += rnd(0.5, -0.5) * k * 1.4 * g; V[i * 3 + 1] += Math.random() * k * 2.2 * g; V[i * 3 + 2] += rnd(0.5, -0.5) * k * 1.4 * g; }
  };
  // 팝업: 받침이 엽서에서 솟고, 누워 있던 묶음이 차례로 일어서고, 유리 덮개가 내려와 닫힌다. 썰매는 yaw만큼 돈다. f = 유리 속 흰 정도
  G.pose = (t, yaw, f) => {
    const q = reduce ? 1 : 0;
    const kb = Math.max(0.02, q || back(seg(t, ...T.base)));
    layer.base.scale.y = kb; layer.base.position.y = G.minY * (1 - kb);
    for (const n of Object.keys(HINGE)) layer[n].rotation.x = -Math.PI / 2 * (1 - (q || back(seg(t, ...T[n]))));
    layer.team.rotation.y = yaw;
    const u = q || seg(t, ...T.lid);
    // r26: 덮개는 처음부터 닫힌 채 받침 윗면에 얹혀 함께 솟고, 썰매가 나가기 전에 한 번 열려 뒤로 젖혀지고, 썰매가 돌아온 뒤 한 번 떨어져 닫힌다
    // (r25는 0.5초에 내려와 닫혔다가 1초에 다시 열렸다: 같은 동작 두 번)
    // r26b: 0.5초에 걸쳐 감속하며 열리고(r26은 0.2초에 튀어 올라 2.2초 멈춰 있었다), 열린 동안 유리 높이의 2%로 느리게 오르내린다. 닫힐 때도 0.5초
    // r26b 강약(사용자 11/18): 0.25초에 튕기듯 열려 7% 넘쳤다 자리 잡고, 0.15초에 떨어져 탁 닫힌다. 열린 동안은 느리게 오르내린다
    const op = reduce ? 0 : lidE(seg(t, ...LID.open));   // 0 닫힘 .. 1 열림(r27a: 다시 닫히지 않는다)
    const sm = (x) => x * x * (3 - 2 * x), bob = reduce ? 0 : 0.016 * Math.sin(2 * Math.PI * (t - LID.open[1]) / 1.8) * sm(seg(t, LID.open[1] - 0.15, LID.open[1] + 0.35));
    hinge.position.y = JY + (G.minY - JY) * (1 - kb) + bob; hinge.rotation.x = -LID_OPEN * op;
    glassMat.opacity = out3(u) * (1 - G.gfade);
    flakes.scale.set(G.gs, G.gs * kb, G.gs); flakes.position.y = G.minY * (1 - kb);   // 받침과 함께 솟고, 다이브 때는 유리와 함께 부푼다
    collarMat.opacity = glassMat.opacity;   // r26b: 받침과 함께 부풀어 같이 나간다
    rimU.uO.value = glassMat.opacity * (1 + 2.2 * G.beat);   // 북 칠 때 유리 테두리가 번쩍인다. 유리 속으로 들어가며 사라진다
    fog.material.opacity = f;
  };
  // 인형 움직임: g = 걸음 위상(라디안), pace = 0(섬)..1(걸음), t = 시계, k = 셋째 궁 뒤 시간(전이면 -1)
  // gal = 0 걸음(네 박자) .. 1 질주(뒷다리 둘이 거의 함께, 앞다리 둘이 반 박자 뒤에 함께. 보폭과 들썩임이 커진다)
  // r19 질주: 앞발(앞 짝의 첫 발)이 닿는 순간(sF = 0) 몸이 가장 낮고 머리가 숙여지며, 공중(sF ≈ .65)에서 가장 높다. 앞뒤 기울기(G.pitch)는 그보다 조금 앞서 간다.
  // 썰매는 말보다 조금 늦게 튀고, 고르지 않은 눈길에서 가끔 더 크게 튄다
  G.move = (g, pace, t, gal = 0) => {
    RIG.gait.value = g; RIG.amp.value = (0.25 + 0.3 * gal) * pace; RIG.gal.value = gal;
    RIG.offR.value = Math.PI + (0.94 - Math.PI) * gal; RIG.offF.value = Math.PI / 2 + (2.83 - Math.PI / 2) * gal;   // r24 질주: 왼뒤 0, 오른뒤 .15, 왼앞 .45, 오른앞 .6 주기에 딛고 각각 .42 동안 디딘다: 빈틈 없이 한 발 이상 땅에
    const sF = THREE.MathUtils.euclideanModulo((g - RIG.offF.value) / (2 * Math.PI), 1), up = Math.sin(Math.PI * THREE.MathUtils.euclideanModulo(sF + 0.85, 1)) ** 2;
    G.pitch = pace * gal * 0.09 * Math.sin(2 * Math.PI * (sF + 0.1));
    RIG.nod.value = pace * (0.08 * (1 - gal) * Math.sin(2 * g) + 0.17 * gal * Math.sin(2 * Math.PI * (sF - 0.08))) + 0.05 * (1 - pace) * Math.sin(t * 1.7) * Math.sin(t * 0.6);
    RIG.bob.value = pace * (0.025 * (1 - gal) * Math.abs(Math.sin(g)) + 0.03 * gal * up);   // r30: .03(구보 출렁임)   // r20: .085면 네 발이 다 눈 위로 떠 보였다. r24: .02(몸이 덜 뜬다)
    RIG.ride.value = pace * ((0.012 + 0.03 * gal) * Math.abs(Math.sin(g + 0.2)) + 0.03 * gal * Math.max(0, Math.sin(t * 2.3) * Math.sin(t * 5.1 + 1)));
    const calm = 1 - 0.7 * gal;   // 달릴 때는 두 사람이 앞만 본다
    RIG.look0.value = calm * 0.25 * Math.sin(t * 0.55); RIG.look1.value = -calm * 0.2 * Math.sin(t * 0.47 + 1.3);
  };
  const camL = new THREE.Vector3();
  G.update = (dt, t, on, camera) => {
    U.uT.value = t;
    E = Math.max(E * Math.exp(-dt * 0.28), G.wind * 0.9);   // 흔들수록 유리 속 눈이 덜 가라앉는다
    G.flakesOn = G.flakeA > 0.01; flakes.material.uniforms.uA.value = G.flakeA;
    if (G.flakesOn) for (let i = 0; i < N; i++) {
      const j = i * 3, s = seed[i], sw = E * 1.3 * (0.6 + s), fall = kind[i] ? 0.05 : 0.07 * (0.45 + s);
      let x = P[j], y = P[j + 1], z = P[j + 2];
      V[j] += -z * sw * dt; V[j + 2] += x * sw * dt; V[j + 1] += (-fall + E * 0.16 * Math.sin(t * 2 + s * 20)) * dt;
      const dr = Math.exp(-dt * (2.1 - E * 0.7)); V[j] *= dr; V[j + 1] *= dr; V[j + 2] *= dr;
      x += V[j] * dt + Math.sin(t * 0.6 + s * 40) * 0.0004 * E; y += V[j + 1] * dt; z += V[j + 2] * dt + Math.cos(t * 0.5 + s * 30) * 0.0004 * E;
      const r = Math.hypot(x, y, z); if (r > RAD) { x *= RAD / r; y *= RAD / r; z *= RAD / r; V[j] *= -0.3; V[j + 1] *= -0.3; V[j + 2] *= -0.3; }
      const gy = groundAt(x, z); if (y < gy) { y = gy; V[j + 1] = 0; V[j] *= 0.3; V[j + 2] *= 0.3; }
      P[j] = x; P[j + 1] = y; P[j + 2] = z;
    }
    sg.attributes.position.needsUpdate = G.flakesOn;
    const gust = 0.15 + 0.4 * G.wind, lit = 1 - G.dark;   // 바람이 셀수록 촛불이 흔들린다. 길이 지워지면 꺼진다
    mats.flame.emissiveIntensity = 0.5 + 6.5 * seg(on, 0, 0.6) * lit;
    if (mats.fairy) mats.fairy.emissiveIntensity = 0.3 + 4.7 * seg(on, 0.1, 0.8) * lit;
    for (const g of glows) {
      const u = seg(on, g.userData.at, g.userData.at + 0.3), f = 1 - gust + gust * Math.sin(t * 7 + g.userData.ph) * Math.sin(t * 3.3 + g.userData.ph);
      g.material.opacity = f * u * lit; g.scale.setScalar(0.22 * (1 + 0.08 * f) * back(u));
    }
    for (const s of twinkles) {
      const u = seg(on, 0.1 + s.userData.at * 0.5, 0.3 + s.userData.at * 0.5);
      s.material.opacity = lit * u * (0.4 + 0.3 * Math.max(0, Math.sin(t * s.userData.sp + s.userData.ph))); s.scale.setScalar(0.12 * back(u) * G.gs);
    }
    const su = seg(on, 0.5, 1.0);
    for (const s of starGlows) { s.material.opacity = su; s.scale.setScalar(0.34 * back(su)); }
    candle.intensity = 0.6 * lit * seg(on, 0, 0.6) * (1 + gust * Math.sin(t * 6.1) * Math.sin(t * 2.3));
    root.updateWorldMatrix(true, false);
    root.worldToLocal(camL.copy(camera.position)).normalize();
    fog.position.copy(camL).multiplyScalar(0.55);
    const ws = root.getWorldScale(camL).x;   // 유리 반지름(월드 단위)
    if (Math.abs(ws - shadowScale) > 0.03 * ws) {
      shadowScale = ws; const sc = key.shadow.camera;
      sc.left = sc.bottom = -2.6 * ws; sc.right = sc.top = 2.6 * ws; sc.near = 7 * ws; sc.far = 12 * ws; sc.updateProjectionMatrix();   // r23: 엽서 위를 도는 썰매 그림자까지 담는다
      key.shadow.normalBias = 0.012 * ws;
    }
  };
  return G;
}

// 반사광이 맺힐 것들: 양옆 긴 조명, 위 조명, 왼쪽 뒤 따뜻한 빛, 멀리 뒤 전구 줄 (허브 globe.html과 같은 배치)
function envMap(renderer, top = true, glass = false) {
  const env = new THREE.Scene(), em = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide });
  // r35 유리: 좌우 두 줄 반사가 비눗방울처럼 읽혔다(외부 리뷰). 유리 덮개만 엽서처럼 왼쪽 창 하나(창살 2x3)로, 오른쪽은 아주 옅게
  for (const [sx, k] of [[-1, 10], [1, glass ? LK('rk', 0.5) : 3]]) {
    const s = new THREE.Group(); s.position.copy(B(sx * 4.6, 1.6, 0.3)); s.lookAt(0, 0.3, 0); s.rotateZ(sx * 0.35); env.add(s);
    if (glass && sx < 0) for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 1.58), em(0xfff7ee, k)); q.position.set((i - 0.5) * 0.82, (j - 1) * 1.68, 0); s.add(q); }
    else s.add(new THREE.Mesh(new THREE.PlaneGeometry(1.6, 5), em(0xfff7ee, k)));
  }
  if (top) { const t = new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), em(0xfff8f2, 24)); t.position.copy(B(0.6, 1.5, 9.5)).multiplyScalar(0.6); t.lookAt(0, 0, 0); env.add(t); }
  const warm = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2.5), em(0xffc78c, 1.4)); warm.position.copy(B(-3.5, 3.5, 2)); warm.lookAt(0, 0, 0); env.add(warm);
  for (let i = 0; i < 26; i++) {   // 멀리 뒤의 전구 줄: 유리에 작은 불빛으로 맺힌다
    const a = i / 26, b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), em(i % 5 === 0 ? 0xff3020 : 0xffb860, 7));
    b.position.copy(B((a - 0.5) * 24, 36, 1.5 + Math.sin(a * Math.PI) * 2.5)).multiplyScalar(0.3); env.add(b);
  }
  const pm = new THREE.PMREMGenerator(renderer), tex = pm.fromScene(env, 0.015).texture;
  pm.dispose();
  return tex;
}

/* ---------- 화면 위로 내리는 작은 눈: 또렷한 점. 바람(wind 0..1)이 셀수록 빠르고 비스듬한 짧은 줄이 된다 ---------- */
function makeFlurry(canvas) {
  const g = canvas.getContext('2d'), fl = [], dpr = Math.min(2, devicePixelRatio);
  const soft = document.createElement('canvas'); soft.width = soft.height = 32;
  { const s = soft.getContext('2d'), gr = s.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); s.fillStyle = gr; s.fillRect(0, 0, 32, 32); }
  let W = 0, H = 0, w = 0, T = 0;
  const fit = () => { W = canvas.width = Math.round(innerWidth * dpr); H = canvas.height = Math.round(innerHeight * dpr); };
  fit(); addEventListener('resize', fit);
  // 눈송이마다 거리(d: 0 멀리 .. 1 눈앞)가 있다. 대부분은 멀리서 작고 느리고 옅게, 몇 송이만 눈앞에서 크고 빠르고 초점이 나가 부드럽다.
  // 송이마다 흔들리는 빠르기도 다르다
  const draw = (dt, dens, wind = 0) => {
    w += (wind - w) * (1 - Math.exp(-dt * 3)); T += dt;
    const want = Math.round(dens * (reduce ? 50 : 140) * flakeCount);
    while (fl.length < want) { const d = Math.random() ** 2.2; fl.push({ x: rnd(W), y: rnd(H), d, r: (0.45 + 2.6 * d * d) * dpr * rnd(1.4, 0.7), vy: (28 + 130 * d) * dpr, ph: rnd(6.28), f: rnd(1.8, 0.5), o: rnd(1, 0.45) }); }
    fl.length = want;
    g.clearRect(0, 0, W, H); g.strokeStyle = g.fillStyle = '#fff'; g.lineCap = 'round';
    const k = reduce ? 0 : 0.012 * seg(w, 0.7, 1);   // 가장 센 바람에서만 아주 짧게 끌린다(줄 길이 = 속도 x 이 시간). 유리 속에서는 끌지 않는다
    for (const f of fl) {
      const near = f.d > 0.7, vx = (24 * Math.sin(f.ph + T * f.f) * (0.3 + f.d) + 26 + 120 * w) * (0.45 + 0.75 * f.d) * dpr, vy = f.vy * (1 + 0.8 * w);
      if (!reduce) { f.y += vy * dt; f.x += vx * dt; }
      if (f.y > H + 30) { f.y = -30; f.x = rnd(W) - 0.3 * W * w; }
      if (f.x > W + 30) { f.x = -30; f.y = rnd(H); }
      const big = flakeDepth * seg(f.d, 0.72, 0.9), far = flakeDepth * (1 - seg(f.d, 0.2, 0.45));
      g.globalAlpha = (near ? 0.4 : 0.3 + 0.6 * f.d / 0.7) * (flakeCount > 1 ? 0.6 : 1) * f.o * (1 - 0.55 * big) * (1 - 0.35 * far);
      const r = f.r * flakeScale * (1 + 1.5 * big) * (1 - 0.3 * far);
      if (near || flakeCount > 1) g.drawImage(soft, f.x - 2.2 * r, f.y - 2.2 * r, 4.4 * r, 4.4 * r);   // 눈앞의 송이와 유리 속 눈: 가장자리가 부드럽다
      else if (k > 0.002) { g.lineWidth = 2 * r; g.beginPath(); g.moveTo(f.x, f.y); g.lineTo(f.x - vx * k, f.y - vy * k); g.stroke(); }
      else { g.beginPath(); g.arc(f.x, f.y, r, 0, 6.2832); g.fill(); }
    }
    // 글자 위로는 눈이 지나가지 않게: 안내, 끝 물음, 단추 자리를 비운다
    for (const el of document.querySelectorAll('#ask:not([hidden]), #endq:not([hidden]) p, #next.in, #skip:not([hidden])')) {
      const b = el.getBoundingClientRect(); if (!b.width || (el.tagName === 'P' && +el.style.opacity < 0.01)) continue;
      g.clearRect((b.left - 10) * dpr, (b.top - 8) * dpr, (b.width + 20) * dpr, (b.height + 16) * dpr);
    }
  };
  // r26b: 막이 닫힌 뒤 허브가 같은 눈송이를 이어 내린다(자리는 화면 비율, 크기와 빠르기는 CSS px)
  draw.state = () => ({ w, T, fs: flakeScale, fc: flakeCount, fl: fl.map((f) => [+(f.x / W).toFixed(4), +(f.y / H).toFixed(4), +f.d.toFixed(4), +(f.r / dpr).toFixed(3), +(f.vy / dpr).toFixed(2), +f.ph.toFixed(3), +f.f.toFixed(3), +f.o.toFixed(3)]) });
  return draw;
}
