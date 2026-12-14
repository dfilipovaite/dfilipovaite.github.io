/* ===== BENDRAS KODAS VISIEMS PUSLAPIAMS ===== */
const lang = document.documentElement.lang === 'lt' ? 'lt' : 'en';
const page = document.body.dataset.page || 'home';

/* Puslapių failų pavadinimai (anglų / lietuvių) */
const FILES = {
  home:     { en: 'index.html',    lt: 'lt.html' },
  graphics: { en: 'graphics.html', lt: 'grafika.html' },
  about:    { en: 'about.html',    lt: 'apie.html' }
};

/* Meniu tekstai */
const TEXT = {
  en: { work: 'work', blog: 'online blog', graphics: 'graphics', video: 'video',
        elsewhere: 'elsewhere', info: 'info', about: 'about me', email: 'email', lang: 'lang' },
  lt: { work: 'darbai', blog: 'tinklaraštis', graphics: 'grafika', video: 'video',
        elsewhere: 'kitur', info: 'info', about: 'apie mane', email: 'el. paštas', lang: 'kalba' }
};

const t = TEXT[lang];
const home = FILES.home[lang];

/* Saulės spinduliai */
let rays = '';
for (let i = 0; i < 8; i++) {
  rays += '<g transform="rotate(' + (i * 45) + ' 20 20)"><line class="ray r' + (i + 1) + '" x1="20" y1="10" x2="20" y2="4"/></g>';
}

/* Viršutinė juosta (meniu) – keičiama tik čia, galioja visiems puslapiams */
const headerHTML =
  '<header class="topbar">' +
    '<a href="' + home + '#top" class="logo">Tamsos Saulė°</a>' +
    '<svg class="sun" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">' +
      '<circle cx="20" cy="20" r="6"/>' + rays +
    '</svg>' +
    '<nav>' +
      '<div><span>' + t.work + '</span>' +
        '<a href="' + home + '#blog">' + t.blog + '</a>' +
        '<a href="' + FILES.graphics[lang] + '">' + t.graphics + '</a>' +
        '<a href="' + home + '#video">' + t.video + '</a>' +
      '</div>' +
      '<div><span>' + t.elsewhere + '</span>' +
        '<a href="https://tamsossaule.wordpress.com/" target="_blank" rel="noopener">wordpress</a>' +
        '<a href="https://www.instagram.com/hepi.sun/" target="_blank" rel="noopener">instagram</a>' +
        '<a href="https://www.tiktok.com/@fulgur.submersi" target="_blank" rel="noopener">tiktok</a>' +
      '</div>' +
      '<div><span>' + t.info + '</span>' +
        '<a href="' + FILES.about[lang] + '">' + t.about + '</a>' +
        '<a href="mailto:f.lipovaite@gmail.com">' + t.email + '</a>' +
      '</div>' +
      '<div><span>' + t.lang + '</span>' +
        '<a href="' + FILES[page].en + '">EN</a>' +
        '<a href="' + FILES[page].lt + '">LT</a>' +
      '</div>' +
    '</nav>' +
  '</header>';

const footerHTML =
  '<footer>' +
    '<span>© 2026 Tamsos Saulė</span>' +
    '<a href="https://tamsossaule.wordpress.com/" target="_blank" rel="noopener">wordpress ↗</a>' +
  '</footer>';

/* Jei HTML faile liko sena viršutinė juosta ar apatinė juosta, ją pašaliname, kad nebūtų dubliavimo */
document.querySelectorAll('header.topbar, body > footer').forEach(el => el.remove());

document.body.insertAdjacentHTML('afterbegin', headerHTML);
document.body.insertAdjacentHTML('beforeend', footerHTML);

/* ===== SLINKIMO EFEKTAI ===== */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const sun = document.querySelector('.sun');
const work = document.getElementById('work');
const contact = document.getElementById('contact');
const bigText = document.getElementById('bigText');

/* Saulė: pagrindiniame puslapyje pakyla iš vidurio į viršų, kituose puslapiuose visada viršuje */
function updateSun() {
  if (page !== 'home') { sun.style.top = '16px'; return; }
  const H = window.innerHeight;
  const startTop = H / 2 - 19;
  const t2 = clamp(window.scrollY / (H * 0.8), 0, 1);
  sun.style.top = (startTop + (16 - startTop) * t2) + 'px';
}

/* Fonas pasikeičia į šviesų ties projektais (tik pagrindiniame puslapyje) */
function updateTheme() {
  if (!work) return;
  const r = work.getBoundingClientRect();
  const mid = window.innerHeight / 2;
  document.body.classList.toggle('light', r.top < mid && r.bottom > mid);
}

/* Didelis kontaktų tekstas ("Get in touch" / "Susisiekime") visada telpa į ekraną */
function fitContactText() {
  if (!bigText) return;
  bigText.style.fontSize = Math.max(60, Math.min(window.innerWidth * 0.18, 360)) + 'px';
  bigText.style.paddingLeft = '2.5%';
}

/* Kontaktų tekstas įslenka iš dešinės ir sustoja ekrane, kai slenkate žemyn (tik pagrindiniame puslapyje) */
function updateMarquee() {
  if (!contact || !bigText) return;
  const r = contact.getBoundingClientRect();
  const p = clamp((window.innerHeight - r.top) / (r.height * 0.7), 0, 1);
  bigText.style.transform = 'translate3d(' + ((1 - p) * window.innerWidth) + 'px,0,0)';
}

function update() {
  updateSun();
  updateTheme();
  updateMarquee();
}

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { update(); ticking = false; });
}, { passive: true });

window.addEventListener('resize', () => { fitContactText(); update(); });
fitContactText();
update();