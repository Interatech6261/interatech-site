export const SITE_CONFIG = {
  name: 'INTERATECH',
  fullTitle: 'INTERATECH Formação Profissional',
  segment: 'Cursos profissionalizantes em informática, tecnologia, inteligência artificial, programação e desenvolvimento profissional.',
  description:
    'Cursos profissionalizantes de informática e tecnologia em Volta Redonda - RJ.',
  url: 'https://interatech.com.br',
  locale: 'pt_BR',
  address: {
    city: 'Volta Redonda',
    state: 'RJ',
    country: 'BR',
    full: 'Volta Redonda - RJ',
    street: '',
    neighborhood: '',
    postalCode: '',
  },
  phone: {
    display: '(24) 3350-8627',
    href: 'tel:+552433508627',
  },
  whatsapp: {
    number: '552433508627',
    display: '(24) 3350-8627',
    defaultMessage:
      'Olá! Acessei o site da INTERATECH e gostaria de conhecer os cursos disponíveis.',
  },
  social: {
    instagram: '',
    facebook: '',
  },
  maps: {
    queryUrl:
      'https://www.google.com/maps/search/?api=1&query=Volta+Redonda+-+RJ',
    embedUrl:
      'https://maps.google.com/maps?q=Volta+Redonda,+RJ&t=&z=13&ie=UTF8&iwloc=&output=embed',
  },
  // URL opcional de endpoint de formulário (ex: Formspree/API própria).
  // Deixar vazio enquanto não houver serviço de recebimento conectado para evitar envios simulados.
  contactFormEndpoint: '',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || SITE_CONFIG.whatsapp.defaultMessage);
  return `https://wa.me/${SITE_CONFIG.whatsapp.number}?text=${text}`;
}

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Sobre nós', href: '/sobre-nos/' },
  { label: 'Cursos', href: '/cursos/' },
  { label: 'Diferenciais', href: '/#diferenciais' },
  { label: 'Contato', href: '/contato/' },
] as const;
