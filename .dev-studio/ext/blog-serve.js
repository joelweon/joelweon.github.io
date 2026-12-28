// 터미널 위의 "서버 띄우기": 전용 터미널(s-blog)에서 .dev-studio/blog-serve.sh 로 블로그 전체를 띄운다.
// 터미널 제목줄 모양(.termbar .sp, .tname)과 코어 모듈에 기댄다. dev-studio 에서 바뀌면 여기도 고친다.
import { S, api, el, toast } from '/js/core.js';
import { refreshSessions } from '/js/sessions.js';
import { MAIN, workOf } from '/js/works.js';

const ID = 's-blog', URL_ = 'http://localhost:4000/', CMD = 'exec bash .dev-studio/blog-serve.sh\r';
let wait = false, last = null;
const inTerm = () => !!document.querySelector('.termbar');
const state = () => {   // off | starting | up | stopped (이름은 blog-serve.sh 가 바꾼다)
  const s = ((S.sessions || {}).custom || []).find(c => c.id === ID); if (!s) return 'off';
  return /꺼짐/.test(s.label) ? 'stopped' : !s.label || /뜨는 중/.test(s.label) ? 'starting' : 'up';
};
// 새 셸 터미널을 만들고 명령을 넣은 뒤 연결만 끊는다 (tmux 세션은 남는다)
async function run() {
  const { ticket } = await api('/api/ticket', { method: 'POST', body: JSON.stringify({ kind: 'term' }) });
  await new Promise((ok, no) => {
    const ws = new WebSocket(`ws://${location.host}/ws/term?session=${ID}&cols=120&rows=30&t=${ticket}`);
    const fail = setTimeout(() => { ws.close(); no(new Error('터미널이 응답하지 않습니다')); }, 8000);
    let sent = false;
    ws.onmessage = () => {
      if (sent) return; sent = true;
      setTimeout(() => ws.send(JSON.stringify({ t: 'in', d: CMD })), 600);
      setTimeout(() => { clearTimeout(fail); ws.close(); ok(); }, 1500);
    };
    ws.onerror = () => { clearTimeout(fail); no(new Error('터미널을 만들지 못했습니다')); };
  });
}
const kill = () => api('/api/sessions/' + ID, { method: 'DELETE' });
async function act(fn, text) {
  if (wait) return;
  wait = true; paint();
  try { await fn(); toast(text); } catch (e) { toast('블로그 서버: ' + e.message, 6000); }
  wait = false;
  await refreshSessions(); paint();
}
const start = () => act(async () => {
  await refreshSessions();
  const st = state();
  if (st === 'up' || st === 'starting') return;   // 다른 탭에서 이미 띄웠다
  if (st === 'stopped') await kill();
  await run();
}, '블로그 서버를 띄우는 중입니다');
const stop = () => act(kill, '블로그 서버를 껐습니다');

function buttons(st) {
  const btn = (text, tip, onclick) => el('button', { type: 'button', class: 'btn', text, 'data-tip': tip, disabled: wait ? true : null, onclick });
  const log = text => el('a', { class: 'btn', href: '#/term/' + ID, text, 'data-tip': '서버 터미널에서 로그 보기' });
  if (st === 'off') return [btn(wait ? '띄우는 중…' : '▶ 서버 띄우기', '블로그 전체를 Docker 로 띄웁니다 (' + URL_ + ')', start)];
  if (st === 'stopped') return [log('서버 꺼짐 · 로그'), btn('다시 띄우기', '명령이 끝났습니다. 새로 띄웁니다', start)];
  return [st === 'up' ? el('a', { class: 'btn blogserve-up', href: URL_, target: '_blank', rel: 'noopener noreferrer', text: '블로그 열기 ↗', 'data-tip': URL_ }) : log('서버 뜨는 중…'),
    btn(wait ? '끄는 중…' : '끄기', '블로그 서버를 끕니다. 저절로 꺼지지 않습니다', stop)];
}
// 코어가 터미널을 새로 그리면 버튼이 없어지므로 볼 때마다 확인한다
function paint() {
  const st = state(), sig = st + wait;
  document.querySelectorAll('.termbar').forEach(bar => {
    const t = bar.querySelector('.tname'), sp = bar.querySelector('.sp');
    if (!t || !sp || workOf(t.dataset.term) !== MAIN) return;
    let n = bar.querySelector('.blogserve'); if (!n) sp.after(n = el('span', { class: 'blogserve' }));
    if (n.dataset.sig === sig) return;
    n.dataset.sig = sig; n.replaceChildren(...buttons(st));
  });
  if (last === 'starting' && st === 'up') toast('블로그 서버가 떴습니다. "블로그 열기"로 보세요');
  if (last === 'starting' && st === 'stopped') toast('블로그 서버가 뜨지 않고 끝났습니다. "로그"에서 이유를 보세요', 6000);
  last = st;
}
// 확장을 다시 불러오면(파일이 바뀜) 앞의 것을 멈추고 새로 시작한다
if (window.__blogServe) window.__blogServe.forEach(clearInterval);
document.querySelectorAll('.blogserve').forEach(n => n.remove());
window.__blogServe = [setInterval(() => { if (inTerm()) paint(); }, 1000),
  setInterval(() => { if (inTerm() && !document.hidden) refreshSessions(); }, 3000)];
export default {};
