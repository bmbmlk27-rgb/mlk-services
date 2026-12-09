// ===== STYLES GLOBAUX =====
import './styles/variables.css';
import './styles/reset.css';
import './styles/themes.css';
import './styles/global.css';
import './styles/animations.css';
import { initInteractions } from './animations/interactions.js';
import { initMotion } from './animations/motion.js';

// ===== COMPOSANTS =====
import './components/Logo3D/Logo3D.css';
import { createNavbar } from './components/Navbar/Navbar.js';
import './components/Navbar/Navbar.css';

import { createHero } from './components/Hero/Hero.js';
import './components/Hero/Hero.css';

import Services, { initServicesAnimations } from './components/Services/Services.js';
import './components/Services/Services.css';

import Process from './components/Process/Process.js';
import './components/Process/Process.css';

import About, { initAboutAnimations } from './components/About/About.js';
import './components/About/About.css';

import Portfolio, { initPortfolioAnimations } from './components/Portfolio/Portfolio.js';
import './components/Portfolio/Portfolio.css';

import Faq from './components/Faq/Faq.js';
import './components/Faq/Faq.css';

import Contact, { initContactForm } from './components/Contact/Contact.js';
import './components/Contact/Contact.css';

import Footer from './components/Footer/Footer.js';
import './components/Footer/Footer.css';

// Loader / Intro (première visite)
import { initIntro } from './components/Loader/Loader.js';
import './components/Loader/Loader.css';

// Styles d'interaction en dernier : ils priment sur ceux des composants
import './styles/interactions.css';
import './styles/motion.css';
// Bouton WhatsApp en dernier : il replace le bouton « retour en haut » au-dessus de lui
import { initWhatsAppFloat } from './components/WhatsAppFloat/WhatsAppFloat.js';
import './components/WhatsAppFloat/WhatsAppFloat.css';
import { addStructuredData } from './seo.js';

// ----- GESTION DU THÈME -----
function initTheme() {
  const saved = localStorage.getItem('mlk-theme');
  document.documentElement.setAttribute('data-theme', saved === 'light' ? 'light' : 'dark');
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  // Le thème bascule d'un coup, sans que chaque élément ne fasse sa propre transition
  const root = document.documentElement;
  root.classList.add('theme-switching');
  root.setAttribute('data-theme', next);
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')));
  localStorage.setItem('mlk-theme', next);
}
window.toggleTheme = toggleTheme;

// ----- INITIALISATION -----
document.addEventListener('DOMContentLoaded', () => {
  initTheme();

  // Afficher le loader si première visite
  initIntro();
  createNavbar();
  createHero();

  const app = document.getElementById('app');
  if (app) {
    // Services
    app.insertAdjacentHTML('beforeend', Services());
    initServicesAnimations();

    // Comment ça marche
    app.insertAdjacentHTML('beforeend', Process());

    // À propos
    app.insertAdjacentHTML('beforeend', About());
    initAboutAnimations();

    // Portfolio
    app.insertAdjacentHTML('beforeend', Portfolio());
    initPortfolioAnimations();

    // Questions fréquentes
    app.insertAdjacentHTML('beforeend', Faq());

    // Contact
    app.insertAdjacentHTML('beforeend', Contact());
    initContactForm();

    // Footer
    app.insertAdjacentHTML('beforeend', Footer());
  }

  // Animations et interactions modernes
  initMotion();
  initInteractions();
  initWhatsAppFloat();
  addStructuredData();
});

// ----- HMR VITE -----
if (import.meta.hot) {
  import.meta.hot.accept();
}