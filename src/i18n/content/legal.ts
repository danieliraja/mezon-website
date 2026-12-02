import type { Lang } from '../index';

/*
  Textos legais. As seções usam HTML simples (links), renderizado com set:html.
  A versão em inglês é tradução de cortesia; a versão em português prevalece.
*/

const mail = '<a href="mailto:mezon.servicos@gmail.com">mezon.servicos@gmail.com</a>';
const wa = '<a href="https://wa.me/558591622619" target="_blank" rel="noopener noreferrer">';

type Legal = {
  title: string; description: string; crumbHome: string; crumb: string;
  eyebrow: string; heading: string; intro: string; updated: string; updatedLabel: string;
  sections: { h: string; p: string }[];
};

export const privacy: Record<Lang, Legal> = {
  pt: {
    title: 'Política de Privacidade | Mezon',
    description:
      'Como a Mezon coleta, usa e protege os dados pessoais informados no site e nos canais de atendimento, conforme a LGPD.',
    crumbHome: 'Início', crumb: 'Privacidade',
    eyebrow: 'Política de Privacidade',
    heading: 'Como tratamos seus dados',
    intro:
      'Valorizamos a transparência na relação com nossos clientes e visitantes. Este documento explica como tratamos os dados coletados em nosso site e nos canais de atendimento.',
    updated: 'JANEIRO DE 2026', updatedLabel: 'ATUALIZADO EM',
    sections: [
      { h: '1. Informações coletadas', p: 'Coletamos dados informados voluntariamente pelos visitantes, como nome, e-mail, WhatsApp, cidade/estado e serviço de interesse, para elaborar propostas e comunicar atualizações.' },
      { h: '2. Uso dos dados', p: 'Utilizamos os dados para responder contatos, preparar orçamentos, enviar materiais informativos relacionados aos nossos serviços e cumprir obrigações legais.' },
      { h: '3. Compartilhamento', p: 'Não compartilhamos dados pessoais com terceiros, exceto quando necessário para execução de contratos, cumprimento de obrigações legais ou mediante autorização expressa do titular.' },
      { h: '4. Armazenamento e segurança', p: 'Adotamos medidas técnicas e administrativas para proteger as informações contra acessos não autorizados, perda ou alteração. Os dados são armazenados em provedores de confiança.' },
      { h: '5. Direitos do titular', p: `Você pode solicitar acesso, correção, anonimização ou exclusão dos seus dados a qualquer momento pelo e-mail ${mail}.` },
      { h: '6. Contato do encarregado', p: `Dúvidas sobre esta política podem ser enviadas para ${mail} ou pelo WhatsApp ${wa}(85) 99162-2619</a>.` },
    ],
  },
  en: {
    title: 'Privacy Policy | Mezon',
    description:
      'How Mezon collects, uses and protects personal data provided on this website and through our contact channels, under Brazil’s data protection law (LGPD).',
    crumbHome: 'Home', crumb: 'Privacy',
    eyebrow: 'Privacy Policy',
    heading: 'How we handle your data',
    intro:
      'We value transparency with our clients and visitors. This document explains how we handle data collected on our website and contact channels. In case of conflict, the Portuguese version prevails.',
    updated: 'JANUARY 2026', updatedLabel: 'UPDATED',
    sections: [
      { h: '1. Information we collect', p: 'We collect data voluntarily provided by visitors, such as name, email, WhatsApp number, city/state and service of interest, to prepare proposals and share updates.' },
      { h: '2. How we use it', p: 'We use the data to reply to inquiries, prepare quotes, send information about our services and comply with legal obligations.' },
      { h: '3. Sharing', p: 'We do not share personal data with third parties, except when required to perform a contract, comply with legal obligations or with the express consent of the data subject.' },
      { h: '4. Storage and security', p: 'We apply technical and administrative measures to protect information against unauthorized access, loss or alteration. Data is stored with trusted providers.' },
      { h: '5. Your rights', p: `You may request access, correction, anonymization or deletion of your data at any time by emailing ${mail}.` },
      { h: '6. Data protection contact', p: `Questions about this policy can be sent to ${mail} or via WhatsApp at ${wa}+55 85 99162-2619</a>.` },
    ],
  },
};

export const terms: Record<Lang, Legal> = {
  pt: {
    title: 'Termos de Uso | Mezon',
    description:
      'Termos de uso do site e dos serviços de desenvolvimento de sistemas, sites, automação com IA e integrações prestados pela Mezon.',
    crumbHome: 'Início', crumb: 'Termos',
    eyebrow: 'Termos de Uso',
    heading: 'Regras de uso do site e dos serviços',
    intro:
      'Ao utilizar nosso site e canais de atendimento, você concorda com os termos descritos abaixo. Recomendamos a leitura completa para compreender direitos e responsabilidades.',
    updated: 'JANEIRO DE 2026', updatedLabel: 'ATUALIZADO EM',
    sections: [
      { h: '1. Aceitação dos termos', p: 'O uso dos serviços oferecidos pela Mezon pressupõe a aceitação integral destes termos. Caso não concorde com algum ponto, recomendamos que não utilize o site ou entre em contato para esclarecimentos.' },
      { h: '2. Serviços oferecidos', p: 'Desenvolvemos sistemas web sob medida, automações com inteligência artificial, integrações entre sistemas e sites institucionais. Escopo, prazos e investimento são definidos em propostas comerciais específicas.' },
      { h: '3. Obrigações do usuário', p: 'É responsabilidade do usuário fornecer informações verídicas, respeitar as normas aplicáveis e utilizar os canais de contato apenas para fins legítimos relacionados aos serviços da Mezon.' },
      { h: '4. Propriedade intelectual', p: 'Todo o conteúdo, design e código deste site pertencem à Mezon ou a seus licenciadores e não podem ser reproduzidos sem autorização expressa.' },
      { h: '5. Limitação de responsabilidade', p: 'Empregamos boas práticas para manter o site disponível e seguro, mas não garantimos funcionamento ininterrupto. Não nos responsabilizamos por danos diretos ou indiretos decorrentes de uso indevido dos conteúdos.' },
      { h: '6. Alterações nos termos', p: 'Podemos atualizar estes termos a qualquer momento, mediante publicação da nova versão neste endereço. O uso contínuo do site após alterações indica concordância com os novos termos.' },
      { h: '7. Contato', p: `Para dúvidas sobre estes termos, fale conosco pelo WhatsApp ${wa}(85) 99162-2619</a> ou pelo e-mail ${mail}.` },
    ],
  },
  en: {
    title: 'Terms of Use | Mezon',
    description:
      'Terms of use for the website and for the software development, website, AI automation and integration services provided by Mezon.',
    crumbHome: 'Home', crumb: 'Terms',
    eyebrow: 'Terms of Use',
    heading: 'Rules for using the website and services',
    intro:
      'By using our website and contact channels, you agree to the terms below. In case of conflict, the Portuguese version prevails.',
    updated: 'JANUARY 2026', updatedLabel: 'UPDATED',
    sections: [
      { h: '1. Acceptance', p: 'Using the services offered by Mezon implies full acceptance of these terms. If you disagree with any point, please do not use the website, or contact us for clarification.' },
      { h: '2. Services', p: 'We build custom web software, AI automation, systems integrations and business websites. Scope, timelines and pricing are defined in specific commercial proposals.' },
      { h: '3. User obligations', p: 'Users are responsible for providing truthful information, complying with applicable rules and using our contact channels only for legitimate purposes related to Mezon’s services.' },
      { h: '4. Intellectual property', p: 'All content, design and code on this website belong to Mezon or its licensors and may not be reproduced without express permission.' },
      { h: '5. Limitation of liability', p: 'We follow good practices to keep the website available and secure, but we do not guarantee uninterrupted operation. We are not liable for direct or indirect damages arising from misuse of the content.' },
      { h: '6. Changes', p: 'We may update these terms at any time by publishing the new version at this address. Continued use of the website after changes indicates acceptance of the new terms.' },
      { h: '7. Contact', p: `For questions about these terms, contact us on WhatsApp at ${wa}+55 85 99162-2619</a> or by email at ${mail}.` },
    ],
  },
};
