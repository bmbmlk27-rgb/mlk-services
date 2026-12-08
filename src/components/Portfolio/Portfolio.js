// ===== PORTFOLIO =====
// Pour ajouter un site : ajoute un objet dans PROJECTS.
// - image : capture pleine page dans /public/portfolio/ (elle défile au survol)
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
  { icon: 'fa-brands fa-css3-alt', label: 'CSS moderne & animations' },
  { icon: 'fa-brands fa-js', label: 'JavaScript' },
  { icon: 'fa-solid fa-cube', label: '3D avec Three.js' },
  { icon: 'fa-solid fa-mobile-screen', label: 'Responsive mobile' },
  { icon: 'fa-solid fa-gauge-high', label: 'Performance & SEO' },
];

function hostOf(url) {
  if (!url || url === '/') return 'mlk-services';
  try { return new URL(url).host.replace(/^www\./, ''); } catch { return url; }
}

function projectCard(p, i) {
  const live = Boolean(p.url);
  const href = live ? p.url : '#contact';
  const external = live && p.url !== '/';
  const initials = p.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 3).toUpperCase();
  return `
    <article class="project-card" style="--d:${i}">
      <a class="project-frame" href="${href}" ${external ? 'target="_blank" rel="noopener"' : ''} aria-label="Voir ${p.name}">
        <div class="project-frame__bar" aria-hidden="true">
          <span></span><span></span><span></span>
          <em>${hostOf(p.url)}</em>
        </div>
        <div class="project-frame__screen">
          ${p.image
            ? `<img src="${p.image}" alt="Aperçu du site ${p.name}" loading="lazy" onerror="this.remove()" />`
            : ''}
          <div class="project-frame__fallback" aria-hidden="true">${initials}</div>
        </div>
      </a>
      <div class="project-body">
        <div class="project-meta">
          <span>${p.category}</span><span>${p.year}</span>
        </div>
        <h3 class="project-name">${p.name}</h3>
        <p class="project-desc">${p.description}</p>
        <ul class="project-tags">${p.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
        ${live
          ? `<a class="project-link" href="${href}" ${external ? 'target="_blank" rel="noopener"' : ''}>Voir le site <i class="fa-solid fa-arrow-right"></i></a>`
          : `<span class="project-link project-link--soon"><i class="fa-regular fa-clock"></i> Bientôt en ligne</span>`}
      </div>
    </article>
  `;
}

export default function Portfolio() {
  return `
    <section class="portfolio-section" id="portfolio">
      <div class="portfolio-container">
        <div class="portfolio-header">
          <span class="portfolio-label">Portfolio</span>
          <h2 class="portfolio-title">Mes réalisations</h2>
          <p class="portfolio-intro">
            Des sites que j'ai conçus et développés de A à Z. Survolez un aperçu pour le parcourir, cliquez pour le visiter.
          </p>
        </div>

        <div class="portfolio-grid">
          ${PROJECTS.map(projectCard).join('')}
          <a href="#contact" class="project-card project-card--next" style="--d:${PROJECTS.length}">
            <span class="project-next__icon"><i class="fa-solid fa-plus"></i></span>
            <h3>Votre site ici</h3>
            <p>Vous avez un projet ? Il pourrait être la prochaine réalisation de ce portfolio.</p>
            <span class="project-link">Démarrer un projet <i class="fa-solid fa-arrow-right"></i></span>
          </a>
        </div>

        <div class="portfolio-skills" aria-label="Compétences">
          ${SKILLS.map((s) => `<span class="skill-chip"><i class="${s.icon}"></i> ${s.label}</span>`).join('')}
        </div>
      </div>
    </section>
  `;
}

export function initPortfolioAnimations() {
  const section = document.querySelector('.portfolio-section');
  if (!section) return;

  const els = section.querySelectorAll('.portfolio-header, .project-card, .portfolio-skills');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -30px 0px' });
  els.forEach((el) => io.observe(el));

  // Défilement de la capture au survol : la durée dépend de la hauteur de l'image
  section.querySelectorAll('.project-frame__screen img').forEach((img) => {
    const setDistance = () => {
      const screen = img.parentElement;
      const dist = Math.max(0, img.offsetHeight - screen.offsetHeight);
      screen.style.setProperty('--scroll', `-${dist}px`);
      screen.style.setProperty('--scroll-time', `${Math.max(2, dist / 450)}s`);
    };
    if (img.complete) setDistance(); else img.addEventListener('load', setDistance);
    window.addEventListener('resize', setDistance);
  });
}
