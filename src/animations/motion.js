// ===== MOTION DESIGN =====
// Touches animées communes à tout le site : défilement fluide, ruban de texte qui réagit à la vitesse,
// parallaxe, boutons au texte qui roule, numéros de section et sortie douce de l'accueil.
// Tout se coupe si l'utilisateur préfère réduire les animations.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

/* ---------- 1. Défilement fluide (ordinateur seulement : au doigt, le natif est le meilleur) ---------- */
function initSmoothScroll() {
  if (!finePointer || reduceMotion) return null;
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: { offset: 0 } });
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  window.lenis = lenis;
  // Pas de défilement pendant l'écran de chargement
  if (document.documentElement.classList.contains('intro-playing')) {
    lenis.stop();
    window.addEventListener('intro:done', () => lenis.start(), { once: true });
  }
  return lenis;
}

/* ---------- 2. Ruban de texte entre l'accueil et les services ---------- */
const BAND_WORDS = ['Création web', 'TikTok & réseaux', 'Sur mesure', 'Applications web', 'Landing pages', 'Identité digitale'];

function initMarquee() {
  const hero = document.getElementById('hero');
  if (!hero) return null;
  const words = BAND_WORDS.map((w, i) =>
    `<span class="mq__word${i % 2 ? ' mq__word--outline' : ''}">${w.replace('&', '&amp;')}</span><span class="mq__star"></span>`
  ).join('');
  hero.insertAdjacentHTML('afterend', `
    <div class="mq" aria-hidden="true">
      <div class="mq__row"><div class="mq__inner">${words}${words}${words}</div></div>
    </div>
  `);
  const inner = document.querySelector('.mq__inner');
  if (reduceMotion) return null;

  let x = 0;
  let dir = -1;
  let boost = 0;
  return {
    // Appelé à chaque image avec la vitesse de défilement de la page
    step(velocity, dt) {
      if (Math.abs(velocity) > 0.05) dir = velocity > 0 ? -1 : 1;
      boost += (clamp(Math.abs(velocity) * 0.6, 0, 18) - boost) * 0.1;
      x += dir * (0.6 + boost) * dt * 0.06;
      const w = inner.scrollWidth / 3;
      if (x <= -w) x += w;
      if (x > 0) x -= w;
      const skew = clamp(velocity * -0.35, -10, 10);
      inner.style.transform = `translate3d(${x.toFixed(2)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
    },
  };
}

/* ---------- 3. Boutons : le texte roule vers le haut au survol ---------- */
function initRollButtons() {
  document.querySelectorAll('.btn, .footer__btn, .service-link, .about-link, .submit-btn').forEach((el) => {
    if (el.querySelector('.roll')) return;
    const html = el.innerHTML.trim();
    el.innerHTML = `<span class="roll"><span class="roll__a">${html}</span><span class="roll__b" aria-hidden="true">${html}</span></span>`;
    el.classList.add('has-roll');
  });
}

/* ---------- 4. Numéros de section éditoriaux ---------- */
const KICKERS = [
  ['.services-label', '01'],
  ['.process-label', '02'],
  ['.about-label', '03'],
  ['.portfolio-label', '04'],
  ['.faq-label', '05'],
];

function initKickers() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.6 });
  KICKERS.forEach(([sel, num]) => {
    const el = document.querySelector(sel);
    if (!el || el.classList.contains('kicker')) return;
    el.classList.add('kicker');
    el.insertAdjacentHTML('afterbegin', `<span class="kicker__num">(${num})</span><span class="kicker__line" aria-hidden="true"></span>`);
    if (reduceMotion) el.classList.add('is-in'); else io.observe(el);
  });
}

/* ---------- 5. Parallaxe et effets liés au défilement ---------- */
const PARALLAX = [
  ['.service-number', -0.12],
  ['.contact-bg__word', 0.18],
  ['.about-visual img', -0.06],
];

function collectParallax() {
  const list = [];
  PARALLAX.forEach(([sel, speed]) => document.querySelectorAll(sel).forEach((el) => list.push({ el, speed })));
  return list;
}

/* ---------- Boucle unique : une seule lecture du défilement par image ---------- */
export function initMotion() {
  initRollButtons();
  initKickers();
  const band = initMarquee();
  const lenis = initSmoothScroll();
  document.documentElement.classList.add('motion-ready');
  if (reduceMotion) return;

  const parallax = collectParallax();
  const heroContent = document.querySelector('.hero__content');
  const wordmark = document.querySelector('.footer__wordmark');

  let lastY = window.scrollY;
  let lastT = performance.now();
  let velocity = 0;

  function tick(t) {
    const dt = Math.min(64, t - lastT);
    lastT = t;
    const y = lenis ? lenis.scroll : window.scrollY;
    const vh = window.innerHeight;
    // Vitesse lissée, en pixels par image de 16 ms
    const raw = ((y - lastY) / Math.max(1, dt)) * 16;
    velocity += (raw - velocity) * 0.2;
    lastY = y;

    band?.step(velocity, dt);

    // L'accueil s'éloigne doucement quand on descend
    if (heroContent && y < vh * 1.2) {
      const p = clamp(y / vh, 0, 1);
      heroContent.style.translate = `0 ${(p * vh * 0.18).toFixed(1)}px`;
      heroContent.style.opacity = (1 - p * 1.1).toFixed(3);
    }

    // Parallaxe : seulement pour les éléments visibles
    for (const { el, speed } of parallax) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) continue;
      const offset = (r.top + r.height / 2 - vh / 2) * speed;
      el.style.translate = `0 ${offset.toFixed(1)}px`;
    }

    // Grand nom du pied de page : les lettres se resserrent en arrivant
    if (wordmark) {
      // Il est tout en bas de la page : on mesure la distance qui reste avant la fin
      const left = document.documentElement.scrollHeight - vh - y;
      if (left < vh) wordmark.style.setProperty('--wm', clamp(1 - left / (vh * 0.6), 0, 1).toFixed(3));
    }

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
