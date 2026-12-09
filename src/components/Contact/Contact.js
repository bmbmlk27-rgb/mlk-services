import emailjs from '@emailjs/browser';
import { CONTACT, EMAILJS, whatsappLink } from '../../config/contact.js';

export default function Contact() {
  const arrow = '<span class="contact-card__arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>';
  return `
    <section class="contact-page" id="contact">
      <!-- Décor : halo, grand titre en filigrane, lignes -->
      <div class="contact-bg" aria-hidden="true">
        <div class="contact-bg__glow"></div>
        <span class="contact-bg__word">CONTACT</span>
        <svg class="contact-bg__lines contact-bg__lines--left" viewBox="0 0 300 120" fill="none">
          <path d="M0 10 H80 L130 70 H260" />
          <circle cx="260" cy="70" r="4" />
        </svg>
        <svg class="contact-bg__lines contact-bg__lines--right" viewBox="0 0 300 160" fill="none">
          <path d="M300 30 H190 L150 0" />
          <path d="M300 70 H230 L170 10" />
          <path d="M40 40 H180 L300 150" />
          <circle cx="40" cy="40" r="4" />
        </svg>
      </div>

      <div class="contact-container">
        <!-- Colonne gauche : informations -->
        <div class="contact-info">
          <span class="contact-label"><i class="fa-regular fa-comment-dots"></i> Contact</span>
          <h2 class="contact-title">Parlons de votre projet</h2>
          <p class="contact-text">
            Une question, un devis, une collaboration ? Remplissez le formulaire ou contactez-moi directement.
          </p>

          <div class="contact-methods">
            <a href="mailto:${CONTACT.email}" class="contact-method">
              <span class="contact-method-icon"><i class="fa-regular fa-envelope"></i></span>
              <span class="contact-method-text">
                <strong>Écrivez-moi</strong>
                <span>${CONTACT.email}</span>
              </span>
              ${arrow}
            </a>
            <a href="tel:${CONTACT.phone}" class="contact-method">
              <span class="contact-method-icon"><i class="fa-solid fa-phone-volume"></i></span>
              <span class="contact-method-text">
                <strong>Appelez-moi</strong>
                <span>${CONTACT.phoneDisplay}</span>
              </span>
              ${arrow}
            </a>
            <a href="${whatsappLink()}" target="_blank" rel="noopener" class="contact-method">
              <span class="contact-method-icon"><i class="fa-brands fa-whatsapp"></i></span>
              <span class="contact-method-text">
                <strong>WhatsApp</strong>
                <span>Réponse rapide</span>
              </span>
              ${arrow}
            </a>
            <a href="https://www.google.com/maps/search/?api=1&query=Abidjan%2C%20C%C3%B4te%20d%27Ivoire" target="_blank" rel="noopener" class="contact-method">
              <span class="contact-method-icon"><i class="fa-solid fa-location-dot"></i></span>
              <span class="contact-method-text">
                <strong>Localisation</strong>
                <span>Abidjan, Côte d'Ivoire</span>
              </span>
              ${arrow}
            </a>
          </div>

          <div class="contact-social">
            <p class="contact-social__title">Suivez MLK Services</p>
            <div class="contact-social__links">
              <a href="${CONTACT.tiktok}" target="_blank" rel="noopener" class="contact-social__link">
                <i class="fa-brands fa-tiktok" aria-hidden="true"></i>
                <span><strong>TikTok</strong> ${CONTACT.tiktokHandle}</span>
              </a>
              <a href="${CONTACT.instagram}" target="_blank" rel="noopener" class="contact-social__link">
                <i class="fa-brands fa-instagram" aria-hidden="true"></i>
                <span><strong>Instagram</strong> ${CONTACT.instagramHandle}</span>
              </a>
              <a href="${CONTACT.telegram}" target="_blank" rel="noopener" class="contact-social__link">
                <i class="fa-brands fa-telegram" aria-hidden="true"></i>
                <span><strong>Telegram</strong> ${CONTACT.telegramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Colonne droite : formulaire -->
        <div class="contact-form">
          <form id="formContact" novalidate>
            <!-- Piège à robots : invisible pour les humains, un robot le remplit.
                 Nom volontairement sans signification : le remplissage automatique du navigateur l'ignore. -->
            <div class="form-hp" aria-hidden="true">
              <label for="mlk_hp_x7">Ne pas remplir</label>
              <input type="text" id="mlk_hp_x7" name="mlk_hp_x7" tabindex="-1" autocomplete="off" data-lpignore="true" data-1p-ignore />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="name" class="form-label">Nom complet</label>
                <input type="text" id="name" name="name" class="form-input" required maxlength="80" placeholder="Nom complet" autocomplete="name" />
              </div>
              <div class="form-group">
                <label for="email" class="form-label">Email</label>
                <input type="email" id="email" name="email" class="form-input" required maxlength="120" placeholder="Email" autocomplete="email" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="phone" class="form-label">Téléphone</label>
                <input type="tel" id="phone" name="phone" class="form-input" maxlength="30" placeholder="Téléphone (optionnel)" autocomplete="tel" />
              </div>
              <div class="form-group">
                <label for="project" class="form-label">Type de projet</label>
                <select id="project" name="project" class="form-input">
                  <option value="Web">Création de site web</option>
                  <option value="TikTok / Réseaux sociaux">TikTok / Réseaux sociaux</option>
                  <option value="Sur mesure">Sur mesure</option>
                  <option value="Autre">Autre demande</option>
                </select>
              </div>
            </div>
            <div class="form-group form-group--grow">
              <label for="message" class="form-label">Message</label>
              <textarea id="message" name="message" class="form-textarea" required maxlength="3000" placeholder="Message"></textarea>
            </div>
            <button type="submit" class="submit-btn" id="submitBtn">
              <span class="submit-btn__label">Envoyer le message</span>
              <i class="submit-btn__icon fa-solid fa-paper-plane"></i>
            </button>
            <p id="formStatus" class="form-status" role="status" aria-live="polite"></p>
            <p class="form-privacy">
              <i class="fa-solid fa-lock" aria-hidden="true"></i>
              Vos informations servent uniquement à vous répondre. Elles ne sont ni vendues ni partagées.
            </p>
          </form>
        </div>
      </div>
    </section>
  `;
}

// ----- ENVOI DU FORMULAIRE AVEC EMAILJS -----
const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ICONS = { idle: 'fa-paper-plane', sending: 'fa-spinner fa-spin', sent: 'fa-check' };

// Message clair selon la réponse d'EmailJS (les détails techniques restent dans la console)
function errorMessage(error) {
  const text = String(error?.text || error?.message || '');
  if (error?.status === 429 || /limit|rate/i.test(text)) return 'Trop de messages envoyés d\u2019un coup. Réessayez dans quelques secondes.';
  if (error?.status === 0 || /network|fetch/i.test(text)) return 'Connexion impossible. Vérifiez votre connexion Internet puis réessayez.';
  return 'Le message n\u2019a pas pu être envoyé.';
}

export function initContactForm() {
  const form = document.getElementById('formContact');
  const status = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  if (!form || !status || !submitBtn) return;

  emailjs.init({
    publicKey: EMAILJS.publicKey,
    // Les navigateurs automatisés (robots) ne peuvent pas envoyer
    blockHeadless: true,
    // Un envoi toutes les 10 secondes au plus depuis le même navigateur
    limitRate: { id: 'contact', throttle: 10000 },
  });

  // Le bouton est doublé par l'effet « texte qui roule » : on met à jour toutes ses copies
  const setButton = (label, icon) => {
    submitBtn.querySelectorAll('.submit-btn__label').forEach((el) => { el.textContent = label; });
    submitBtn.querySelectorAll('.submit-btn__icon').forEach((el) => {
      el.className = `submit-btn__icon fa-solid ${icon}`;
    });
  };

  const setStatus = (type, html) => {
    status.className = `form-status${type ? ` is-${type}` : ''}`;
    status.innerHTML = html;
  };

  const field = (id) => document.getElementById(id);
  const fallback = `<a href="${whatsappLink()}" target="_blank" rel="noopener">m&rsquo;écrire sur WhatsApp</a>`;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (submitBtn.disabled) return;

    // Piège à robots rempli : on fait comme si tout allait bien, sans rien envoyer
    if (field('mlk_hp_x7').value) {
      console.warn('Formulaire : champ anti-robot rempli, message non envoyé.');
      form.reset();
      setStatus('success', 'Message envoyé avec succès ! Je vous répondrai rapidement.');
      return;
    }

    const name = field('name').value.trim();
    const email = field('email').value.trim();
    const phone = field('phone').value.trim();
    const project = field('project').value;
    const message = field('message').value.trim();

    if (!name || !email || !message) {
      setStatus('error', 'Veuillez remplir votre nom, votre email et votre message.');
      field(!name ? 'name' : !email ? 'email' : 'message').focus();
      return;
    }
    if (!EMAIL_OK.test(email)) {
      setStatus('error', 'Cette adresse email ne semble pas valide.');
      field('email').focus();
      return;
    }

    submitBtn.disabled = true;
    setButton('Envoi en cours…', ICONS.sending);
    setStatus('', '');

    // Les variables à utiliser dans le modèle EmailJS : {{from_name}}, {{from_email}}, {{phone}}…
    const templateParams = {
      from_name: name,
      from_email: email,
      reply_to: email, // « Répondre » dans votre boîte mail répond directement au client
      phone: phone || 'Non renseigné',
      project,
      message,
      to_email: CONTACT.email,
      title: `Nouveau message – ${project}`,
      date: new Date().toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'short' }),
      // Alias, au cas où le modèle utilise d'autres noms
      name,
      email,
    };

    try {
      const res = await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, templateParams);
      console.info(`EmailJS : message accepté (${res.status} ${res.text}). Vérifiez Email History sur dashboard.emailjs.com.`);
      form.reset();
      setButton('Message envoyé', ICONS.sent);
      setStatus('success', 'Message envoyé avec succès ! Je vous répondrai rapidement.');
      setTimeout(() => setButton('Envoyer le message', ICONS.idle), 4000);
    } catch (error) {
      console.error('Erreur EmailJS :', error);
      setButton('Envoyer le message', ICONS.idle);
      setStatus('error', `${errorMessage(error)} Vous pouvez aussi ${fallback}.`);
    } finally {
      submitBtn.disabled = false;
    }
  });
}
