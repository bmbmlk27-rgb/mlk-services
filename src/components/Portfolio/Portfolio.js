// ===== PORTFOLIO =====
// Pour ajouter un site : ajoute un objet dans PROJECTS.
// - image : capture pleine page dans /public/portfolio/ (elle défile seule quand le projet est affiché)
// - url   : lien du site en ligne (laisser vide si pas encore en ligne)
export const PROJECTS = [
  {
    name: 'MLK PRONO',
    category: 'Application web',
    year: '2026',
    url: 'https://mlk-prono.pages.dev/',
    image: '/portfolio/mlk-prono.jpg',
    description:
      "Plateforme de prédictions sportives : football, basket, tennis, hockey et baseball. Modèle statistique maison, tickets du jour, comptes membres, espace VIP, discussion et notifications.",
    tags: ['Node.js', 'Statistiques', 'Cloudflare', 'PWA', 'Android'],
  },
  {
    name: 'Loto Ivoire 2 Carrés',
    category: 'Application web',
    year: '2026',
    url: 'https://www.loto-ivoire-2-carres.com/',
    image: '/portfolio/loto-ivoire-2-carres.jpg',
    description:
      "Résultats du loto de Côte d'Ivoire, du Ghana et du Bénin, repris automatiquement des sources officielles. Grille 2 carrés du jour, historique, comptes à rebours et espace administrateur.",
    tags: ['React', 'TypeScript', 'Tailwind', 'Supabase', 'PWA'],
  },
  {
    name: 'Action ou Vérité 18+',
    category: 'Jeu web & mobile',
    year: '2026',
    url: 'https://action-ou-verite.web.app/',
    image: '/portfolio/action-ou-verite.jpg',
    description:
      "Jeu de soirée pour adultes, jouable hors ligne : plus de 300 Actions et Vérités, modes Classique et Roulette, mini-jeux, classement et bibliothèque de cartes. Jeu en ligne par salons avec discussion, comptes et panel admin.",
    tags: ['React', 'TypeScript', 'Firebase', 'PWA', 'Android'],
  },
  {
    name: 'MLK Services',
    category: 'Site vitrine',
    year: '2026',
    url: '/',
    image: '/portfolio/mlk-services.jpg',
    description:
      "Mon propre site : logo 3D, animations au défilement, thème clair/sombre, navigation à icônes et formulaire de contact connecté.",
    tags: ['Vite', 'JavaScript', 'Three.js', 'GSAP', 'EmailJS'],
  },
];

const SKILLS = [
  { icon: 'fa-brands fa-html5', label: 'HTML5 sémantique' },
  { icon: 'fa-brands fa-css3-alt', label: 'CSS & animations' },
  { icon: 'fa-brands fa-js', label: 'JavaScript' },
  { icon: 'fa-brands fa-react', label: 'React & TypeScript' },
  { icon: 'fa-brands fa-node-js', label: 'Node.js' },
  { icon: 'fa-solid fa-database', label: 'Supabase' },
  { icon: 'fa-solid fa-cube', label: '3D avec Three.js' },
  { icon: 'fa-solid fa-mobile-screen', label: 'Responsive & PWA' },
  { icon: 'fa-solid fa-gauge-high', label: 'Performance & SEO' },
];

const pad = (n) => String(n).padStart(2, '0');

function hostOf(url) {
  if (!url || url === '/') return 'mlk-services';
  try { return new URL(url).host.replace(/^www\./, ''); } catch { return url; }
}

function projectSlide(p, i) {
  const live = Boolean(p.url);
  const href = live ? p.url : '#contact';
  const external = live && p.url !== '/';
  const target = external ? 'target="_blank" rel="noopener"' : '';
  const initials = p.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 3).toUpperCase();
  return `
    <li class="pf-slide" data-index="${i}">
      <article class="project-card">
        <a class="project-frame" href="${href}" ${target} aria-label="Voir ${p.name}" draggable="false">
          <div class="project-frame__bar" aria-hidden="true">
            <span></span><span></span><span></span>
            <em><i class="fa-solid fa-lock"></i> ${hostOf(p.url)}</em>
          </div>
          <div class="project-frame__screen">
            <div class="project-frame__fallback" aria-hidden="true">${initials}</div>
            ${p.image ? `<div class="project-frame__shot"><img src="${p.image}" alt="Aperçu du site ${p.name}" loading="lazy" draggable="false" onerror="this.remove()" /></div>` : ''}
          </div>
        </a>
        <div class="project-body">
          <div class="project-meta">
            <span class="project-index">${pad(i + 1)}</span>
            <span>${p.category}</span>
            <span>${p.year}</span>
          </div>
          <h3 class="project-name">${p.name}</h3>
          <p class="project-desc">${p.description}</p>
          <ul class="project-tags">${p.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
          ${live
            ? `<a class="project-link" href="${href}" ${target} draggable="false"><span>Voir le site</span><i class="fa-solid fa-arrow-right"></i></a>`
            : `<span class="project-link project-link--soon"><i class="fa-regular fa-clock"></i> Bientôt en ligne</span>`}
        </div>
      </article>
    </li>
  `;
}

export default function Portfolio() {
  const total = PROJECTS.length + 1;
  const skills = SKILLS.map((s) => `<span class="skill-chip"><i class="${s.icon}"></i> ${s.label}</span>`).join('');
  return `
    <section class="portfolio-section" id="portfolio">
      <div class="portfolio-container">
        <div class="portfolio-head">
          <div class="portfolio-header">
            <span class="portfolio-label">Portfolio</span>
            <h2 class="portfolio-title">Mes réalisations</h2>
            <p class="portfolio-intro">
              Des sites que j'ai conçus et développés de A à Z. Faites glisser pour passer d'un projet à l'autre.
            </p>
          </div>
          <div class="pf-controls">
            <div class="pf-count" aria-live="polite">
              <span class="pf-count__current"><span>01</span></span>
              <span class="pf-count__sep"></span>
              <span class="pf-count__total">${pad(total)}</span>
            </div>
            <button type="button" class="pf-nav pf-nav--prev" aria-label="Projet précédent"><i class="fa-solid fa-arrow-left"></i></button>
            <button type="button" class="pf-nav pf-nav--next" aria-label="Projet suivant"><i class="fa-solid fa-arrow-right"></i></button>
          </div>
        </div>
      </div>

      <div class="pf-viewport">
        <ul class="pf-track" aria-label="Projets réalisés">
          ${PROJECTS.map(projectSlide).join('')}
          <li class="pf-slide" data-index="${PROJECTS.length}">
            <a href="#contact" class="project-card project-card--next" draggable="false">
              <span class="project-index">${pad(total)}</span>
              <span class="project-next__icon"><i class="fa-solid fa-plus"></i></span>
              <h3>Votre site ici</h3>
              <p>Vous avez un projet ? Il pourrait être la prochaine réalisation de ce portfolio.</p>
              <span class="project-link"><span>Démarrer un projet</span><i class="fa-solid fa-arrow-right"></i></span>
            </a>
          </li>
        </ul>
      </div>

      <div class="portfolio-container">
        <div class="pf-progress" aria-hidden="true"><span></span></div>
      </div>

      <div class="portfolio-skills" aria-label="Compétences">
        <div class="skills-track">${skills}${skills.replace(/class="skill-chip"/g, 'class="skill-chip" aria-hidden="true"')}</div>
      </div>
    </section>
  `;
}

export function initPortfolioAnimations() {
  const section = document.querySelector('.portfolio-section');
  if (!section) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const track = section.querySelector('.pf-track');
  const slides = [...track.querySelectorAll('.pf-slide')];
  const bar = section.querySelector('.pf-progress span');
  const counter = section.querySelector('.pf-count__current');
  const prev = section.querySelector('.pf-nav--prev');
  const next = section.querySelector('.pf-nav--next');

  // Apparition de la section
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  section.querySelectorAll('.portfolio-head, .pf-viewport, .portfolio-skills').forEach((el) => io.observe(el));

  // ----- Mouvement des cartes selon leur distance au centre -----
  let current = -1;
  let frame = 0;
  function render() {
    frame = 0;
    const view = track.getBoundingClientRect();
    const center = view.left + view.width / 2;
    let nearest = 0;
    let best = Infinity;
    slides.forEach((slide, i) => {
      const r = slide.getBoundingClientRect();
      const offset = (r.left + r.width / 2 - center) / r.width; // -1 … 1 autour du centre
      const p = Math.max(-1.4, Math.min(1.4, offset));
      const a = Math.min(1, Math.abs(p));
      if (Math.abs(offset) < best) { best = Math.abs(offset); nearest = i; }
      if (reduce) return;
      slide.style.setProperty('--p', p.toFixed(4));
      slide.style.setProperty('--a', a.toFixed(4));
    });
    const max = track.scrollWidth - track.clientWidth;
    bar.style.transform = `scaleX(${max > 0 ? Math.max(0.04, track.scrollLeft / max) : 1})`;
    if (nearest !== current) setActive(nearest);
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(render); };

  function setActive(i) {
    const dir = i > current ? 1 : -1;
    current = i;
    slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
    // Compteur : le chiffre sort et le nouveau entre dans le sens du défilement
    const old = counter.querySelector('span:last-child');
    const fresh = document.createElement('span');
    fresh.textContent = pad(i + 1);
    fresh.style.setProperty('--dir', dir);
    fresh.className = 'is-in';
    if (old) { old.style.setProperty('--dir', dir); old.className = 'is-out'; setTimeout(() => old.remove(), 500); }
    counter.appendChild(fresh);
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
  }

  function goTo(i) {
    const slide = slides[Math.max(0, Math.min(slides.length - 1, i))];
    const left = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
    track.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' });
  }
  prev.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current - 1); }
  });
  track.tabIndex = 0;

  // Clic sur une carte voisine : on la ramène au centre au lieu d'ouvrir le lien
  slides.forEach((slide, i) => {
    slide.addEventListener('click', (e) => {
      if (i !== current) { e.preventDefault(); goTo(i); }
    });
  });

  // ----- À la souris : on attrape la piste et on la fait glisser (au doigt, c'est le défilement natif) -----
  let drag = null;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: false, v: 0, t: performance.now(), lx: e.clientX };
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 4) { drag.moved = true; track.classList.add('is-dragging'); }
    if (!drag.moved) return;
    const now = performance.now();
    drag.v = (e.clientX - drag.lx) / Math.max(1, now - drag.t);
    drag.lx = e.clientX; drag.t = now;
    track.scrollLeft = drag.left - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!drag) return;
    const { moved, v } = drag;
    drag = null;
    if (!moved) return;
    // Un geste rapide passe au projet suivant, sinon on revient au plus proche
    const flick = Math.abs(v) > 0.35 ? (v < 0 ? 1 : -1) : 0;
    render();
    goTo(current + flick);
    // L'aimantation revient une fois l'animation finie, pour ne pas couper le mouvement
    setTimeout(() => track.classList.remove('is-dragging'), 650);
    // Empêche le clic qui suit le relâchement d'ouvrir un lien
    track.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true });
  });

  track.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', () => { schedule(); setScreens(); });

  // ----- Capture du site : elle défile toute seule sur le projet actif -----
  function setScreens() {
    section.querySelectorAll('.project-frame__shot img').forEach((img) => {
      const screen = img.closest('.project-frame__screen');
      const apply = () => {
        const dist = Math.max(0, img.offsetHeight - screen.offsetHeight);
        screen.style.setProperty('--scroll', `-${dist}px`);
        screen.style.setProperty('--scroll-time', `${Math.max(4, dist / 120)}s`);
      };
      if (img.complete) apply(); else img.addEventListener('load', apply, { once: true });
    });
  }
  setScreens();
  render();
}
