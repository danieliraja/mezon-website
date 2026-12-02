import type { Lang } from '../index';

/*
  Conteúdo da página inicial nos dois idiomas.
  Ao editar um texto em português, atualize também a versão em inglês —
  as duas páginas são ligadas por hreflang e devem dizer a mesma coisa.
*/

export const home = {
  pt: {
    title: 'Mezon — Sistemas sob medida, sites e chatbots com IA | Fortaleza-CE',
    description:
      'Desenvolvimento de sistemas web sob medida, criação de sites, chatbots com inteligência artificial para WhatsApp e integração entre sistemas. Fortaleza-CE, atendimento remoto para todo o Brasil.',

    hero: {
      eyebrow: 'Desenvolvimento & automação',
      h1a: 'Sistemas sob medida, sites e',
      h1b: 'chatbots com IA',
      h1c: 'para empresas que cresceram além da planilha',
      lead:
        'Construímos o sistema que a sua operação precisa — integrado ao que você já usa, com atendimento automatizado por inteligência artificial e evolução contínua. Sem template pronto, sem promessa vaga.',
      ctaPrimary: 'Falar no WhatsApp',
      ctaSecondary: 'Solicitar orçamento',
      status: 'Disponível para novos projetos',
      response: 'RESPOSTA EM ATÉ 24H ÚTEIS',
      capTitle: 'Capacidades',
      capabilities: [
        { k: 'SISTEMAS',   v: 'ERP e portais sob medida' },
        { k: 'IA',         v: 'Chatbots e automação' },
        { k: 'SITES',      v: 'Institucionais com SEO' },
        { k: 'INTEGRAÇÃO', v: 'APIs e sistemas legados' },
      ],
      stackLabel: 'Stack de produção:',
    },

    servicesLabel: 'Serviços',
    servicesTitle: 'Quatro frentes para tirar sua operação do improviso',
    servicesLead:
      'Da construção do sistema ao site que traz cliente, passando pela automação do atendimento e pela integração com o que já existe na empresa.',
    featured: 'Destaque',
    requestQuote: 'Solicitar orçamento →',
    services: [
      {
        code: 'S-01',
        title: 'Sistemas web sob medida',
        description:
          'Aplicações construídas para a sua operação: organizam processos, eliminam planilha paralela e mostram o que está acontecendo em tempo real.',
        items: [
          'Fluxos desenhados sobre a sua rotina real',
          'Integração com ERPs, CRMs e financeiro',
          'Painéis de indicadores em tempo real',
          'Acesso multiusuário, seguro e escalável',
        ],
      },
      {
        code: 'S-02',
        title: 'Chatbot e atendimento com IA no WhatsApp',
        description:
          'Atendimento por WhatsApp com inteligência artificial, respondendo com base nos seus próprios documentos e executando tarefas dentro do seu sistema.',
        items: [
          'Respostas geradas a partir da sua base de conhecimento',
          'Agentes que consultam e executam no seu sistema',
          'Atendimento 24h, fora do horário comercial',
          'Repasse para humano quando o caso exige',
        ],
        featured: true,
      },
      {
        code: 'S-03',
        title: 'Criação de sites institucionais',
        description:
          'Site rápido, encontrável no Google e construído para gerar contato — não uma vitrine bonita que ninguém acha.',
        items: [
          'SEO local e nacional desde a estrutura',
          'Layout responsivo e otimizado para mobile',
          'WhatsApp e formulário integrados',
          'Domínio grátis no primeiro ano',
        ],
      },
      {
        code: 'S-04',
        title: 'Integrações e sistemas legados',
        description:
          'Conectamos o que hoje não conversa: plataformas de terceiros, APIs externas e aquele sistema antigo que ninguém quer substituir.',
        items: [
          'APIs REST e webhooks',
          'Integração com sistemas legados sem reescrita',
          'Sincronização entre plataformas',
          'Filas e processamento assíncrono',
        ],
      },
    ],

    whyLabel: 'Por que a Mezon',
    whyTitle: 'Tecnologia que continua funcionando depois da entrega',
    differentiators: [
      {
        title: 'Projeto sob medida, não pacote',
        description:
          'Entendemos a rotina da empresa antes de propor solução. Sem template engessado e sem escopo genérico.',
      },
      {
        title: 'Integra com o que você já usa',
        description:
          'Conectamos sistemas, planilhas e plataformas existentes para evitar retrabalho e manter os dados em um lugar só.',
      },
      {
        title: 'Suporte e evolução contínua',
        description:
          'Acompanhamos depois da entrega. Sistema em produção precisa de manutenção, não de abandono.',
      },
    ],

    processLabel: 'Processo',
    processTitle: 'Do primeiro contato ao sistema no ar',
    steps: [
      { n: '01', title: 'Diagnóstico',        d: 'Entendemos objetivos, processos e o que já está em uso.' },
      { n: '02', title: 'Proposta',           d: 'Escopo claro, investimento e prazo — sem letra miúda.' },
      { n: '03', title: 'Kickoff',            d: 'Cronograma, integrações necessárias e responsáveis dos dois lados.' },
      { n: '04', title: 'Design e protótipo', d: 'Validamos fluxo e experiência antes de escrever código.' },
      { n: '05', title: 'Desenvolvimento',    d: 'Implementação com entregas parciais para você acompanhar.' },
      { n: '06', title: 'Entrega e suporte',  d: 'Publicação, treinamento e monitoramento dos primeiros resultados.' },
    ],

    segmentsLabel: 'Onde atuamos',
    segmentsTitle: 'Segmentos que já operam com sistemas que construímos',
    /*
      Quando os nomes dos clientes reais forem definidos, trocar este bloco por
      cases nominais (cliente + problema + resultado) — converte muito mais.
    */
    segments: [
      { t: 'Condomínios e imobiliárias', d: 'Plataformas de relacionamento com moradores e gestão de rotinas.' },
      { t: 'Varejo e franquias',         d: 'Automação de vendas e atendimento conectado ao WhatsApp.' },
      { t: 'Clínicas e consultórios',    d: 'Agendamento online integrado aos sistemas existentes.' },
      { t: 'Educação e cursos',          d: 'Portais de conteúdo e suporte automatizado a alunos.' },
      { t: 'Serviços corporativos',      d: 'Sistemas de gestão de projetos, contratos e processos.' },
      { t: 'Eventos',                    d: 'Sites institucionais com venda e controle de ingressos.' },
    ],

    faqLabel: 'Perguntas frequentes',
    faqTitle: 'O que perguntam antes de fechar',
    faq: [
      {
        q: 'Quanto custa desenvolver um sistema sob medida?',
        a: 'O investimento depende do escopo: quantos processos o sistema cobre, quais integrações precisa e o prazo desejado. Fazemos um diagnóstico sem custo e devolvemos uma proposta com escopo fechado, valor e prazo — sem cobrança por hora aberta e sem surpresa no meio do projeto.',
      },
      {
        q: 'Quanto tempo leva para ficar pronto?',
        a: 'Um sistema focado em um processo específico costuma ir ao ar em poucas semanas. Plataformas com vários módulos e integrações levam mais. Trabalhamos com entregas parciais: você acompanha e valida durante o desenvolvimento, em vez de esperar meses para ver o resultado.',
      },
      {
        q: 'Vocês fazem sites institucionais?',
        a: 'Sim. Criamos sites rápidos, responsivos e estruturados para aparecer no Google, com WhatsApp e formulário integrados para gerar contato. Para novos projetos de site, o domínio do primeiro ano é por nossa conta.',
      },
      {
        q: 'Vocês integram com o sistema que eu já uso?',
        a: 'Sim — é uma das nossas frentes principais. Integramos com ERPs, CRMs, plataformas financeiras e sistemas legados, inclusive aqueles antigos que não podem ser substituídos. Quando existe API, usamos a API; quando não existe, avaliamos o caminho viável para os dados fluírem sem digitação dupla.',
      },
      {
        q: 'Como funciona o chatbot com inteligência artificial no WhatsApp?',
        a: 'Conectamos sua conta ao WhatsApp Business API oficial e configuramos um assistente que responde com base nos seus próprios documentos e regras — não em respostas genéricas de internet. Ele também executa tarefas dentro do seu sistema, como consultar um dado ou registrar uma solicitação, e passa para um atendente humano quando o caso exige.',
      },
      {
        q: 'Qual a diferença entre sistema sob medida e sistema pronto?',
        a: 'Sistema pronto obriga sua empresa a mudar o processo para caber na ferramenta, e cobra mensalidade por usuário para sempre. Sistema sob medida é construído sobre o processo que já funciona no seu negócio, integra com o que você usa e não tem funcionalidade sobrando que ninguém abre. Faz sentido quando a operação tem regra própria que o software de prateleira não cobre.',
      },
      {
        q: 'Vocês atendem empresas fora de Fortaleza?',
        a: 'Sim. Somos de Fortaleza-CE e atendemos clientes em todo o Brasil de forma remota, com reuniões online e acompanhamento contínuo do projeto. Para empresas da Grande Fortaleza, também fazemos encontros presenciais quando o projeto pede.',
      },
      {
        q: 'Quem fica dono do código do sistema?',
        a: 'O código do sistema desenvolvido é do cliente, conforme definido em contrato. Você não fica preso a nós para continuar evoluindo o que foi construído.',
      },
    ],

    ctaLabel: 'Próximo passo',
    ctaTitle: 'Descreva o problema. Devolvemos um plano de ação.',
    ctaLead:
      'Sem compromisso e sem catálogo genérico: analisamos seu cenário e apontamos o caminho mais curto entre o problema de hoje e o sistema que resolve.',
    ctaQuote: 'Solicitar orçamento',
    ctaWhatsapp: 'Falar no WhatsApp',
    facts: [
      { k: 'RESPOSTA',    v: 'Até 24h úteis' },
      { k: 'DIAGNÓSTICO', v: 'Sem custo' },
      { k: 'ATENDIMENTO', v: 'Todo o Brasil' },
      { k: 'BASE',        v: 'Fortaleza — CE' },
    ],
  },

  en: {
    title: 'Mezon — Custom software, websites & AI chatbots | Brazil',
    description:
      'Custom web software development, business websites, AI chatbots for WhatsApp and systems integration. Development team based in Fortaleza, Brazil, working remotely.',

    hero: {
      eyebrow: 'Development & automation',
      h1a: 'Custom software, websites and',
      h1b: 'AI chatbots',
      h1c: 'for companies that have outgrown spreadsheets',
      lead:
        'We build the software your operation actually needs — integrated with the tools you already use, with AI-powered customer service and continuous improvement. No off-the-shelf templates, no vague promises.',
      ctaPrimary: 'Chat on WhatsApp',
      ctaSecondary: 'Request a quote',
      status: 'Available for new projects',
      response: 'REPLY WITHIN 1 BUSINESS DAY',
      capTitle: 'Capabilities',
      capabilities: [
        { k: 'SOFTWARE',    v: 'Custom ERPs and portals' },
        { k: 'AI',          v: 'Chatbots and automation' },
        { k: 'WEBSITES',    v: 'Business sites with SEO' },
        { k: 'INTEGRATION', v: 'APIs and legacy systems' },
      ],
      stackLabel: 'Production stack:',
    },

    servicesLabel: 'Services',
    servicesTitle: 'Four ways we take your operation beyond improvisation',
    servicesLead:
      'From building your core system to a website that brings in customers — plus customer-service automation and integration with what your company already runs.',
    featured: 'Featured',
    requestQuote: 'Request a quote →',
    services: [
      {
        code: 'S-01',
        title: 'Custom web software',
        description:
          'Applications built around your operation: they organize processes, replace side spreadsheets and show what is happening in real time.',
        items: [
          'Workflows designed around how you really work',
          'Integration with ERPs, CRMs and finance tools',
          'Real-time KPI dashboards',
          'Secure, scalable multi-user access',
        ],
      },
      {
        code: 'S-02',
        title: 'AI chatbots and WhatsApp customer service',
        description:
          'AI-powered customer service on WhatsApp that answers from your own documents and carries out tasks inside your systems.',
        items: [
          'Answers grounded in your own knowledge base',
          'Agents that look up data and act in your system',
          '24/7 service, including after hours',
          'Hand-off to a human when the case requires it',
        ],
        featured: true,
      },
      {
        code: 'S-03',
        title: 'Business websites',
        description:
          'Fast websites that people can find on Google and that are built to generate leads — not a pretty showcase nobody visits.',
        items: [
          'SEO built into the structure',
          'Responsive, mobile-first layout',
          'WhatsApp and contact form built in',
          'Conversion tracking from day one',
        ],
      },
      {
        code: 'S-04',
        title: 'Integrations and legacy systems',
        description:
          "We connect what doesn't talk today: third-party platforms, external APIs and that old system nobody wants to replace.",
        items: [
          'REST APIs and webhooks',
          'Legacy system integration without a rewrite',
          'Data sync across platforms',
          'Queues and asynchronous processing',
        ],
      },
    ],

    whyLabel: 'Why Mezon',
    whyTitle: 'Technology that keeps working after delivery',
    differentiators: [
      {
        title: 'Tailored projects, not packages',
        description:
          'We learn how your company works before proposing a solution. No rigid templates, no generic scope.',
      },
      {
        title: 'Works with what you already use',
        description:
          'We connect existing systems, spreadsheets and platforms to avoid rework and keep your data in one place.',
      },
      {
        title: 'Ongoing support and evolution',
        description:
          'We stay with you after launch. Software in production needs maintenance, not abandonment.',
      },
    ],

    processLabel: 'Process',
    processTitle: 'From first contact to software in production',
    steps: [
      { n: '01', title: 'Discovery',           d: 'We understand your goals, processes and current tools.' },
      { n: '02', title: 'Proposal',            d: 'Clear scope, price and timeline — no fine print.' },
      { n: '03', title: 'Kickoff',             d: 'Schedule, required integrations and owners on both sides.' },
      { n: '04', title: 'Design and prototype', d: 'We validate flows and experience before writing code.' },
      { n: '05', title: 'Development',         d: 'Incremental deliveries so you can follow along.' },
      { n: '06', title: 'Launch and support',  d: 'Deployment, team training and monitoring of early results.' },
    ],

    segmentsLabel: 'Industries',
    segmentsTitle: 'Industries already running on software we built',
    segments: [
      { t: 'Property and condo management', d: 'Resident relationship platforms and day-to-day management.' },
      { t: 'Retail and franchises',         d: 'Sales and customer-service automation connected to WhatsApp.' },
      { t: 'Clinics and practices',         d: 'Online scheduling integrated with existing systems.' },
      { t: 'Education and courses',         d: 'Content portals and automated student support.' },
      { t: 'Corporate services',            d: 'Project, contract and process management systems.' },
      { t: 'Events',                        d: 'Event websites with ticket sales and access control.' },
    ],

    faqLabel: 'FAQ',
    faqTitle: 'What clients ask before signing',
    faq: [
      {
        q: 'How much does custom software cost?',
        a: 'It depends on scope: how many processes the system covers, which integrations it needs and the desired timeline. We run a free discovery and send back a proposal with fixed scope, price and timeline — no open-ended hourly billing and no surprises halfway through.',
      },
      {
        q: 'How long does it take?',
        a: 'A system focused on one specific process usually goes live within a few weeks. Platforms with several modules and integrations take longer. We ship incrementally: you review and validate during development instead of waiting months to see results.',
      },
      {
        q: 'Do you work with clients outside Brazil?',
        a: 'Yes. We are based in Fortaleza, Brazil, and work fully remotely, with online meetings and continuous project updates. Our team works in English and Portuguese.',
      },
      {
        q: 'Can you integrate with the system I already use?',
        a: 'Yes — it is one of our core services. We integrate with ERPs, CRMs, finance platforms and legacy systems, including old ones that cannot be replaced. If there is an API, we use it; if not, we find a viable way for data to flow without double entry.',
      },
      {
        q: 'How does the AI chatbot on WhatsApp work?',
        a: 'We connect your account to the official WhatsApp Business API and set up an assistant that answers from your own documents and rules — not generic internet answers. It can also carry out tasks in your system, such as looking up data or logging a request, and hands off to a human agent when needed.',
      },
      {
        q: 'Custom software vs. off-the-shelf: what is the difference?',
        a: 'Off-the-shelf software forces your company to change its process to fit the tool, and charges per-user fees forever. Custom software is built on the process that already works in your business, integrates with what you use and has no features nobody opens. It makes sense when your operation has rules that packaged software does not cover.',
      },
      {
        q: 'Is there support after launch?',
        a: 'Yes. Software in production needs maintenance — fixes, business-rule changes and evolution as your company changes. We stay with you after delivery, with team training and monitoring of early results.',
      },
      {
        q: 'Who owns the source code?',
        a: 'The client owns the code of the system we build, as set out in the contract. You are not locked in to us to keep evolving it.',
      },
    ],

    ctaLabel: 'Next step',
    ctaTitle: 'Describe the problem. We send back an action plan.',
    ctaLead:
      'No commitment and no generic catalog: we look at your situation and point out the shortest path from today’s problem to the software that solves it.',
    ctaQuote: 'Request a quote',
    ctaWhatsapp: 'Chat on WhatsApp',
    facts: [
      { k: 'REPLY',     v: 'Within 1 business day' },
      { k: 'DISCOVERY', v: 'Free' },
      { k: 'WORK',      v: 'Fully remote' },
      { k: 'BASE',      v: 'Fortaleza, Brazil' },
    ],
  },
} satisfies Record<Lang, unknown>;
