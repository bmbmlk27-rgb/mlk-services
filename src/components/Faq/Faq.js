// ===== QUESTIONS FRÉQUENTES =====
// Réponses courtes et claires. Les questions s'ouvrent au clic (balises <details>, sans JavaScript).
import { whatsappLink } from '../../config/contact.js';

const QUESTIONS = [
  {
    q: 'Combien coûte un site internet ?',
    a: 'Le prix dépend de vos besoins : nombre de pages, boutique en ligne, fonctions spéciales. Le devis est gratuit et sans engagement. Vous connaissez le prix exact avant de commencer.',
  },
  {
    q: 'En combien de temps mon site est-il prêt ?',
    a: 'Environ 2 semaines pour un site vitrine. Une page simple peut aller plus vite. Une application sur mesure demande plus de temps. Le délai est écrit dans le devis.',
  },
  {
    q: 'Comment je paie ?',
    a: 'Par Wave, Orange Money ou MTN MoMo. Les étapes de paiement sont indiquées dans le devis.',
  },
  {
    q: 'Je ne m’y connais pas en informatique. Est-ce un problème ?',
    a: 'Non. Je m’occupe de tout. Vous m’envoyez vos textes, vos photos et votre logo. Si vous n’en avez pas, je vous aide.',
  },
  {
    q: 'Mon site marchera-t-il sur téléphone ?',
    a: 'Oui. Tous mes sites s’affichent bien sur téléphone, tablette et ordinateur.',
  },
  {
    q: 'Pouvez-vous m’aider sur TikTok et les réseaux sociaux ?',
    a: 'Oui. Je crée vos comptes et je vous aide à gagner en visibilité et en abonnés.',
  },
  {
    q: 'Et si je veux modifier mon site plus tard ?',
    a: 'C’est possible. Dites-moi ce que vous voulez changer et on en parle ensemble.',
  },
];

export default function Faq() {
  const items = QUESTIONS.map(({ q, a }, i) => `
    <details class="faq-item"${i === 0 ? ' open' : ''}>
      <summary class="faq-item__q">
        <span>${q}</span>
        <span class="faq-item__icon" aria-hidden="true"><i class="fa-solid fa-plus"></i></span>
      </summary>
      <p class="faq-item__a">${a}</p>
    </details>`).join('');

  return `
    <section class="faq-page" id="faq">
      <div class="faq-container">
        <div class="faq-intro">
          <span class="faq-label">Questions fréquentes</span>
          <h2 class="faq-title">Vos questions, mes réponses</h2>
        </div>
        <div class="faq-list">${items}</div>
        <div class="faq-more">
          <p>Vous avez une autre question ?</p>
          <a href="${whatsappLink('Bonjour MLK Services, j’ai une question.')}" target="_blank" rel="noopener" class="btn btn-primary">
            <i class="fa-brands fa-whatsapp"></i> Posez-la sur WhatsApp
          </a>
        </div>
      </div>
    </section>
  `;
}
