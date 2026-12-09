// ===== BOUTON WHATSAPP TOUJOURS VISIBLE =====
// En bas à droite, avec un texte clair. Il apparaît une fois l'intro terminée.
import { whatsappLink } from '../../config/contact.js';

export function initWhatsAppFloat() {
  const link = document.createElement('a');
  link.className = 'wa-float';
  link.href = whatsappLink();
  link.target = '_blank';
  link.rel = 'noopener';
  link.setAttribute('aria-label', 'Écrire à MLK Services sur WhatsApp');
  link.innerHTML = `
    <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
    <span class="wa-float__text">Écrivez-moi sur WhatsApp</span>
    <span class="wa-float__text wa-float__text--short">WhatsApp</span>
  `;
  document.body.appendChild(link);

  const show = () => setTimeout(() => link.classList.add('is-shown'), 600);
  if (document.documentElement.classList.contains('intro-playing')) {
    window.addEventListener('intro:done', show, { once: true });
  } else {
    show();
  }
}
