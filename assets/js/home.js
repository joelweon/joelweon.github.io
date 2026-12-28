// 상단 메뉴: 내리면 배경을 넣고, 지금 보이는 구역을 표시한다.
(function () {
  var nav = document.getElementById('home-nav');
  var links = [].slice.call(nav.querySelectorAll('a[href^="#"]'));
  function update() {
    nav.classList.toggle('is-scrolled', window.scrollY > 50);
    var now = links[0];
    var atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    links.forEach(function (a) {
      if (atEnd || document.querySelector(a.getAttribute('href')).getBoundingClientRect().top <= 80) now = a;
    });
    links.forEach(function (a) {
      if (a === now) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  var button = nav.querySelector('.home-nav-button');
  function open(on) {
    nav.classList.toggle('is-open', on);
    button.setAttribute('aria-expanded', String(on));
  }
  button.addEventListener('click', function () { open(!nav.classList.contains('is-open')); });
  links.forEach(function (a) { a.addEventListener('click', function () { open(false); }); });
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// 다른 언어 메인 안내: 브라우저 언어에 한국어가 없을 때만 보인다. 중국어를 먼저 쓰면 중국어, 아니면 영문. 닫으면 다시 띄우지 않는다.
(function () {
  var note = document.getElementById('home-lang');
  if (!note) return;
  var KEY = 'lang-note-closed';
  var languages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'ko'];
  var korean = [].some.call(languages, function (l) { return /^ko\b/i.test(l); });
  var closed = false;
  try { closed = localStorage.getItem(KEY) === '1'; } catch (e) {}
  if (korean || closed) return;
  var first = [].filter.call(languages, function (l) { return /^(zh|en)\b/i.test(l); })[0] || 'en';
  var links = note.querySelectorAll('a');
  links[0].hidden = /^zh/i.test(first);
  links[1].hidden = !links[0].hidden;
  note.hidden = false;
  note.querySelector('button').addEventListener('click', function () {
    note.hidden = true;
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
  });
})();

// 톱니바퀴: 첫 화면 배경색 바꾸기. 저장하지 않으므로 새로고침하면 원래 색이다.
(function () {
  var gear = document.querySelector('.home-gear');
  var swatches = document.getElementById('home-swatches');
  gear.addEventListener('click', function () {
    swatches.hidden = !swatches.hidden;
    gear.setAttribute('aria-expanded', String(!swatches.hidden));
  });
  swatches.addEventListener('click', function (e) {
    if (e.target.tagName === 'BUTTON') document.getElementById('main').style.backgroundColor = e.target.style.backgroundColor;
  });
})();

// 메인 첫 화면의 파티클. 움직임 줄이기를 켠 사람에게는 그리지 않는다.
(function () {
  if (!window.particlesJS || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.particlesJS('particles-js', {
    particles: {
      number: { value: 30, density: { enable: true, value_area: 800 } },
      color: { value: '#ffffff' },
      opacity: { value: 0.5 },
      shape: { type: 'polygon', polygon: { nb_sides: 5 } },
      size: { value: 3, random: true },
      line_linked: { enable: true, distance: 150, color: '#ffffff', opacity: 0.4, width: 1 },
      move: { enable: true, speed: 4, random: true, out_mode: 'out' }
    },
    interactivity: { // 화면을 클릭하면 파티클이 늘어난다
      detect_on: 'window',
      events: { onhover: { enable: false }, onclick: { enable: true, mode: 'push' }, resize: true },
      modes: { push: { particles_nb: 4 } }
    },
    retina_detect: true
  });
})();
