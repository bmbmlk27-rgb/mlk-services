// ===== COMMENT ÇA MARCHE : 4 ÉTAPES =====
// Phrases courtes et mots simples : tout le monde doit comprendre en un coup d'œil.
import { whatsappLink } from '../../config/contact.js';

const STEPS = [
  {
    icon: 'fa-comments',
    title: 'On discute',
    text: 'Vous m’expliquez votre projet sur WhatsApp ou avec le formulaire. C’est gratuit.',
  },
  {
    icon: 'fa-file-invoice',
    title: 'Je vous fais un devis',
    text: 'Vous recevez un prix clair avant de commencer. Pas de surprise.',
  },
  {
    icon: 'fa-laptop-code',
    title: 'Je crée votre site',
    text: 'Je vous montre l’avancement et j’ajuste selon vos remarques. Environ 2 semaines pour un site vitrine.',
  },
  {
    icon: 'fa-rocket',
    title: 'Votre site est en ligne',
    text: 'Vos clients peuvent vous trouver. Je reste disponible pour vous aider.',
  },
];

export default function Process() {
  const steps = STEPS.map((s, i) => `
    <li class="process-step">
      <span class="process-step__num" aria-hidden="true">${i + 1}</span>
      <span class="process-step__icon" aria-hidden="true"><i class="fa-solid ${s.icon}"></i></span>
      <h3 class="process-step__title"><span class="visually-hidden">Étape ${i + 1} : </span>${s.title}</h3>
      <p class="process-step__text">${s.text}</p>
    </li>`).join('');

  return `
    <section class="process-page" id="etapes">
      <div class="process-container">
        <div class="process-intro">
          <span class="process-label">Comment ça marche</span>
          <h2 class="process-title">Votre site en 4 étapes simples</h2>
          <p class="process-description">Pas besoin de vous y connaître : je m’occupe de tout.</p>
        </div>
        <ol class="process-steps">${steps}</ol>
        <div class="process-cta">
          <a href="${whatsappLink('Bonjour MLK Services, je voudrais un devis pour mon projet.')}" target="_blank" rel="noopener" class="btn btn-primary">
            <i class="fa-brands fa-whatsapp"></i> Demander un devis gratuit
          </a>
        </div>
      </div>
    </section>
  `;
}
