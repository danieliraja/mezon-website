/*
  INTERNACIONALIZAÇÃO
  ------------------------------------------------------------------
  - Português é o idioma padrão e fica na raiz (/, /servicos ...).
  - Inglês fica em /en (/en, /en/services ...).
  - Cada página existe nos dois idiomas, ligada por hreflang.
  - O script de detecção (Layout.astro) redireciona o visitante para o
    idioma do navegador na primeira visita; a escolha manual no seletor
    fica salva e passa a valer sobre a detecção.
*/

export const LANGS = ['pt', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'pt';

/** código BCP 47 para <html lang>, hreflang e schema */
export const HTML_LANG: Record<Lang, string> = { pt: 'pt-BR', en: 'en' };
export const OG_LOCALE: Record<Lang, string> = { pt: 'pt_BR', en: 'en_US' };

/** rotas equivalentes entre idiomas — a chave identifica a página */
export const ROUTES = {
  home:     { pt: '/',            en: '/en' },
  services: { pt: '/servicos',    en: '/en/services' },
  contact:  { pt: '/contato',     en: '/en/contact' },
  privacy:  { pt: '/privacidade', en: '/en/privacy' },
  terms:    { pt: '/termos',      en: '/en/terms' },
} as const satisfies Record<string, Record<Lang, string>>;

export type PageKey = keyof typeof ROUTES;

export const route = (page: PageKey, lang: Lang) => ROUTES[page][lang];

export const SITE = 'https://mezon.com.br';
export const absolute = (path: string) => `${SITE}${path === '/' ? '' : path}`;

export const PHONE_DISPLAY = '(85) 99162-2619';
export const PHONE_INTL = '+55 85 99162-2619';
export const EMAIL = 'mezon.servicos@gmail.com';

const WA_TEXT: Record<Lang, string> = {
  pt: 'Olá Mezon, gostaria de um orçamento para desenvolvimento de sistemas.',
  en: "Hi Mezon, I'd like a quote for a software project.",
};

export const whatsappLink = (lang: Lang, text = WA_TEXT[lang]) =>
  'https://wa.me/558591622619?text=' + encodeURIComponent(text);

/** textos fixos do layout (cabeçalho, rodapé, botões globais) */
export const UI = {
  pt: {
    skip: 'Pular para o conteúdo',
    homeAria: 'Mezon — página inicial',
    menuAria: 'Menu principal',
    nav: { services: 'Serviços', process: 'Processo', clients: 'Clientes', contact: 'Contato' },
    talkNow: 'Falar agora',
    contact: 'Contato',
    descriptor: 'Sistemas sob medida',
    tagline: 'A gente constrói junto',
    footerAbout:
      'Desenvolvimento de sistemas sob medida, sites e automação com inteligência artificial para empresas que querem parar de operar no improviso.',
    footerNav: 'Navegação',
    footerContact: 'Contato',
    privacy: 'Privacidade',
    terms: 'Termos',
    phone: PHONE_DISPLAY,
    city: 'Fortaleza — CE',
    remote: 'Atendimento remoto para todo o Brasil',
    rights: 'TODOS OS DIREITOS RESERVADOS',
    country: 'FORTALEZA · CE · BRASIL',
    waFloat: 'Falar no WhatsApp',
    waFloatAria: 'Falar com a Mezon no WhatsApp',
    switchLabel: 'English',
    switchAria: 'View this page in English',
  },
  en: {
    skip: 'Skip to content',
    homeAria: 'Mezon — home',
    menuAria: 'Main menu',
    nav: { services: 'Services', process: 'Process', clients: 'Industries', contact: 'Contact' },
    talkNow: 'Talk to us',
    contact: 'Contact',
    descriptor: 'Custom software',
    tagline: 'We build it together',
    footerAbout:
      'Custom software, websites and AI automation for companies that want to stop running their operation on improvisation.',
    footerNav: 'Navigation',
    footerContact: 'Contact',
    privacy: 'Privacy',
    terms: 'Terms',
    phone: PHONE_INTL,
    city: 'Fortaleza, Brazil',
    remote: 'Remote engagements worldwide',
    rights: 'ALL RIGHTS RESERVED',
    country: 'FORTALEZA · CE · BRAZIL',
    waFloat: 'Chat on WhatsApp',
    waFloatAria: 'Chat with Mezon on WhatsApp',
    switchLabel: 'Português',
    switchAria: 'Ver esta página em português',
  },
} satisfies Record<Lang, unknown>;
