// ===== FICHE ENTREPRISE POUR GOOGLE =====
// Données structurées (schema.org) : Google comprend qui vous êtes, où et comment vous joindre.
// Les coordonnées viennent de src/config/contact.js, comme partout sur le site.
import { CONTACT } from './config/contact.js';

export function addStructuredData() {
  const site = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '');
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'MLK SERVICES',
    description: 'Création de sites web, visibilité TikTok et réseaux sociaux, outils sur mesure.',
    telephone: CONTACT.phone,
    email: CONTACT.email,
    areaServed: 'Côte d’Ivoire',
    address: { '@type': 'PostalAddress', addressLocality: 'Abidjan', addressCountry: 'CI' },
    paymentAccepted: 'Wave, Orange Money, MTN MoMo',
    // Comptes officiels : Google les relie à l'entreprise
    sameAs: [CONTACT.tiktok, CONTACT.instagram, CONTACT.telegram],
    ...(site && { url: `${site}/`, image: `${site}/og-image.png` }),
  };
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}
