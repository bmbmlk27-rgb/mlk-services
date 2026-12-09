// ===== COORDONNÉES ET RÉGLAGES EMAILJS =====
// Tout est ici : changer un numéro ou une adresse se fait à un seul endroit.

export const CONTACT = {
  email: 'mlkservices225@gmail.com',
  phone: '+2250507646050', // format international, pour les liens tel:
  phoneDisplay: '+225 05 07 64 60 50', // format affiché
  whatsapp: 'https://wa.me/2250507646050',
  whatsappMessage: 'Bonjour MLK Services, je vous contacte depuis votre site.',
  tiktok: 'https://www.tiktok.com/@mlk.services7',
  tiktokHandle: '@mlk.services7',
  instagram: 'https://www.instagram.com/mlk_service/',
  instagramHandle: '@mlk_service',
  telegram: 'https://t.me/Mlk270',
  telegramHandle: '@Mlk270',
};

// Identifiants EmailJS (https://dashboard.emailjs.com/admin).
// Ils sont publics par nature : EmailJS les attend dans le navigateur.
// Le formulaire limite déjà les abus (piège à robots, navigateurs automatisés bloqués, 1 envoi / 10 s).
export const EMAILJS = {
  publicKey: 'rnvBd6MouvAzPES9q', // Account > General > Public Key
  serviceId: 'service_rx8f0fx', // Email Services (Gmail mlkservices225@gmail.com)
  templateId: 'template_ydh07d2', // Email Templates (modèle « Contact Us »)
};

export const whatsappLink = (text = CONTACT.whatsappMessage) =>
  `${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
