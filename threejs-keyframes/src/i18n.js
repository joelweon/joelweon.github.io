/* ------------------------------------------------------------------ *
 *  갤러리·데모 문구 (한국어 · 영문 · 중국어 간체)
 *  - 언어: 주소의 ?lang=ko|en|zh → 블로그 메인 안이면 <html lang> → 브라우저 언어
 *  - HTML 문구: data-i18n="키" 를 달고 applyI18n() 을 부른다
 *  - 링크: withLang() 으로 언어를 다음 화면에 넘긴다
 * ------------------------------------------------------------------ */
const LANGS = ['ko', 'en', 'zh'];
const HTML_LANG = { ko: 'ko', en: 'en', zh: 'zh-Hans' };

function detect() {
  const asked = new URLSearchParams(window.location.search).get('lang');
  if (LANGS.includes(asked)) return asked;
  if (document.getElementById('threejs-gallery')) {
    const page = document.documentElement.lang.slice(0, 2);
    return LANGS.includes(page) ? page : 'ko';
  }
  const prefs = (navigator.languages || [navigator.language || 'ko']).map((l) => l.toLowerCase().split('-')[0]);
  if (prefs.includes('ko')) return 'ko';
  return prefs.find((l) => LANGS.includes(l)) || 'en';
}

export const lang = detect();

// 키: [한국어, 영문, 중국어 간체]. {n} 은 t() 의 두 번째 값으로 바뀐다
const TEXT = {
  back: ['← 목록', '← Gallery', '← 返回列表'],

  'gallery.title': ['THREE.JS 데모 갤러리', 'THREE.JS DEMO GALLERY', 'THREE.JS 演示画廊'],
  'gallery.sub': ['카드를 클릭하면 데모로 이동 · 드래그로 회전 · 휠로 확대', 'Click a card to open the demo · Drag to rotate · Scroll to zoom', '点击卡片进入演示 · 拖动旋转 · 滚轮缩放'],
  'demo.galaxy': ['나선 은하 파티클', 'Spiral galaxy particles', '螺旋星系粒子'],
  'demo.city': ['황혼 야경 도시', 'City at dusk', '暮色都市夜景'],
  'demo.future': ['네온 미래도시 투어', 'Neon future city tour', '霓虹未来城市之旅'],
  'demo.heli': ['헬기 비행 시뮬레이터', 'Helicopter flight sim', '直升机飞行模拟'],

  'galaxy.info': ['드래그로 회전, 휠로 확대 · 자동 회전 중', 'Drag to rotate, scroll to zoom · Auto-rotating', '拖动旋转，滚轮缩放 · 自动旋转中'],
  'city.info': ['황혼 야경 · 드래그로 회전, 휠로 확대 · 자동 비행 중', 'City at dusk · Drag to rotate, scroll to zoom · Auto-flying', '暮色夜景 · 拖动旋转，滚轮缩放 · 自动飞行中'],

  'future.hint': ['↑↓←→ 속도 · 스크롤 확대/축소 · 마우스 시선 · Space 정지', '↑↓←→ speed · Scroll to zoom · Mouse to look · Space to pause', '↑↓←→ 调速 · 滚轮缩放 · 鼠标转动视角 · 空格暂停'],
  'future.0.name': ['네온 게이트', 'Neon Gate', '霓虹之门'],
  'future.0.desc': ['도시로 들어서는 거대한 발광 관문. 매 순간 색이 흐른다.', 'A giant glowing gateway into the city, its colors always in motion.', '通往城市的巨型发光大门，色彩时刻流动。'],
  'future.1.name': ['미러 커널 타워', 'Mirror Kernel Towers', '镜面内核塔'],
  'future.1.desc': ['거울 유리로 덮인 초고층 데이터 타워 군집.', 'A cluster of supertall data towers clad in mirrored glass.', '覆满镜面玻璃的超高层数据塔群。'],
  'future.2.name': ['스카이 마켓', 'Sky Market', '天空集市'],
  'future.2.desc': ['공중에 떠 있는 상업 플랫폼. 광고 홀로그램이 쏟아진다.', 'A shopping platform floating in midair, awash in holographic ads.', '悬浮在空中的商业平台，全息广告倾泻而下。'],
  'future.3.name': ['플럭스 교차로', 'Flux Junction', '流光枢纽'],
  'future.3.desc': ['여섯 갈래 공중 도로가 교차하는 빛의 인터체인지.', 'An interchange of light where six skyways cross.', '六条空中道路交汇而成的光之立交。'],
  'future.4.name': ['바이오 가든 스파이어', 'Bio Garden Spire', '生态花园尖塔'],
  'future.4.desc': ['수직 정원으로 뒤덮인 친환경 거주 첨탑.', 'A green residential spire covered in vertical gardens.', '被垂直花园覆盖的环保住宅尖塔。'],
  'future.5.name': ['오로라 부두', 'Aurora Pier', '极光码头'],
  'future.5.desc': ['도시 외곽의 비행정 정박장. 멀리 오로라가 번진다.', 'An airship dock on the edge of the city, with an aurora spreading in the distance.', '城市边缘的飞艇停泊处，远方极光弥漫。'],

  'heli.start': ['승객을 태우러 가세요', 'Go pick up a passenger', '去接乘客吧'],
  'heli.collective': ['컬렉티브(상승/하강)', 'Collective (up/down)', '总距（上升/下降）'],
  'heli.yaw': ['요(좌/우 회전)', 'Yaw (turn left/right)', '偏航（左/右转）'],
  'heli.pitch': ['전진/후진 기울임', 'Tilt forward/back', '前/后倾斜'],
  'heli.roll': ['좌/우 이동(뱅크)', 'Bank left/right', '左/右侧倾移动'],
  'heli.camera': ['카메라 전환', 'Switch camera', '切换视角'],
  'heli.reset': ['리셋', 'Reset', '重置'],
  'heli.picked': ['＋50  승객 탑승!', '+50  Passenger aboard!', '+50  乘客已登机！'],
  'heli.delivered': ['＋100  배달 완료!', '+100  Delivered!', '+100  送达完成！'],
  'heli.toPassenger': ['🧍 승객 픽업까지 {n} m · 낮고 느리게 호버하세요', '🧍 {n} m to the passenger · Hover low and slow', '🧍 距离乘客 {n} m · 请低空缓慢悬停'],
  'heli.toTarget': ['🎯 목적지까지 {n} m · 파란 빛기둥에 착지하세요', '🎯 {n} m to the destination · Land in the blue beam', '🎯 距离目的地 {n} m · 请降落在蓝色光柱处'],
};

export function t(key, n) {
  const text = TEXT[key][LANGS.indexOf(lang)];
  return n === undefined ? text : text.replace('{n}', n);
}

export function withLang(href) {
  return `${href}?lang=${lang}`;
}

// 독립 페이지(갤러리·데모)에서만 부른다. 블로그 메인 안의 embed.js 는 부르지 않는다
export function applyI18n() {
  const root = document.documentElement;
  root.lang = HTML_LANG[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('a.back').forEach((a) => { a.href = withLang('./'); });
  document.querySelectorAll('[data-lang]').forEach((a) => {
    if (a.dataset.lang === lang) a.setAttribute('aria-current', 'true');
  });
  root.classList.add('i18n-ready');
}
