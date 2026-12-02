import type { Lang } from '../index';

export const services = {
  pt: {
    title: 'Serviços — Sistemas, sites, chatbots e integrações | Mezon',
    description:
      'Desenvolvimento de sistemas web sob medida, chatbot e atendimento com IA no WhatsApp, criação de sites institucionais e integrações entre sistemas. Fortaleza-CE e atendimento remoto.',
    crumbHome: 'Início',
    crumb: 'Serviços',
    label: 'Serviços',
    h1: 'O que a Mezon constrói',
    lead:
      'Quatro frentes de trabalho. Todas com escopo fechado, entregas parciais para acompanhamento e suporte depois que o sistema entra no ar.',
    quote: 'Solicitar orçamento',
    included: 'O que está incluso',
    listName: 'Serviços da Mezon',
    catalogPrefix: 'Escopo',
    ctaTitle: 'Não sabe qual frente resolve seu caso?',
    ctaLead: 'Descreva a situação. O diagnóstico é sem custo.',
    items: [
      {
        code: 'S-01',
        slug: 'sistemas',
        title: 'Sistemas web sob medida',
        lead:
          'Quando a operação cresce, planilha vira gargalo. Construímos o sistema que centraliza processo, dado e acompanhamento — desenhado sobre a sua rotina, não sobre um template.',
        entrega: [
          'Levantamento de processos e regras de negócio',
          'Modelagem de dados e arquitetura da aplicação',
          'Múltiplos perfis de acesso e permissões',
          'Painéis de indicadores em tempo real',
          'Integração com ERPs, CRMs e sistemas financeiros',
          'Publicação, treinamento e suporte pós-entrega',
        ],
        stack: 'Angular · NestJS · Node.js · PostgreSQL · Docker',
      },
      {
        code: 'S-02',
        slug: 'ia',
        title: 'Chatbot e atendimento com IA no WhatsApp',
        lead:
          'Atendimento por WhatsApp com inteligência artificial que responde a partir dos seus próprios documentos e executa tarefas dentro do sistema — não é robô de menu numerado.',
        entrega: [
          'Assistente que responde com base na sua base de conhecimento',
          'Agentes que consultam e executam ações no seu sistema',
          'Integração oficial com WhatsApp Business API',
          'Repasse para atendente humano quando o caso exige',
          'Registro de conversas e acompanhamento de atendimentos',
          'Ajuste contínuo das respostas conforme o uso real',
        ],
        stack: 'LLMs · RAG · embeddings · WhatsApp Business API · RabbitMQ',
      },
      {
        code: 'S-03',
        slug: 'sites',
        title: 'Criação de sites institucionais',
        lead:
          'Site rápido, encontrável no Google e construído para gerar contato — não uma vitrine bonita que ninguém acha.',
        entrega: [
          'Estrutura planejada para SEO local e nacional',
          'Layout responsivo e otimizado para mobile',
          'Formulário e WhatsApp integrados para captação',
          'Dados estruturados para busca e assistentes de IA',
          'Medição de conversões desde o primeiro dia',
          'Domínio grátis no primeiro ano para novos projetos',
        ],
        stack: 'Astro · Tailwind · SEO técnico · dados estruturados',
      },
      {
        code: 'S-04',
        slug: 'integracoes',
        title: 'Integrações e sistemas legados',
        lead:
          'O dado existe, mas está preso em sistemas que não conversam. Conectamos plataformas, APIs de terceiros e aquele sistema antigo que ninguém quer — nem pode — substituir.',
        entrega: [
          'APIs REST e webhooks entre plataformas',
          'Integração com sistemas legados sem reescrita',
          'Sincronização e consistência de dados',
          'Filas e processamento assíncrono para alto volume',
          'Tratamento de erro e reprocessamento automático',
          'Monitoramento das integrações em produção',
        ],
        stack: 'REST · webhooks · RabbitMQ · SQL Server · PostgreSQL',
      },
    ],
  },

  en: {
    title: 'Services — Custom software, websites, AI chatbots & integrations | Mezon',
    description:
      'Custom web software development, AI chatbots and WhatsApp customer service, business websites and systems integration. Based in Fortaleza, Brazil, working remotely.',
    crumbHome: 'Home',
    crumb: 'Services',
    label: 'Services',
    h1: 'What Mezon builds',
    lead:
      'Four lines of work. All with fixed scope, incremental deliveries you can follow, and support after the software goes live.',
    quote: 'Request a quote',
    included: "What's included",
    listName: 'Mezon services',
    catalogPrefix: 'Scope',
    ctaTitle: 'Not sure which service fits your case?',
    ctaLead: 'Describe your situation. Discovery is free.',
    items: [
      {
        code: 'S-01',
        slug: 'software',
        title: 'Custom web software',
        lead:
          'As operations grow, spreadsheets become a bottleneck. We build the system that centralizes process, data and tracking — designed around how you work, not around a template.',
        entrega: [
          'Process and business-rule discovery',
          'Data modeling and application architecture',
          'Multiple access roles and permissions',
          'Real-time KPI dashboards',
          'Integration with ERPs, CRMs and finance systems',
          'Deployment, training and post-launch support',
        ],
        stack: 'Angular · NestJS · Node.js · PostgreSQL · Docker',
      },
      {
        code: 'S-02',
        slug: 'ai',
        title: 'AI chatbots and WhatsApp customer service',
        lead:
          'AI-powered WhatsApp customer service that answers from your own documents and carries out tasks inside your system — not a numbered-menu bot.',
        entrega: [
          'Assistant grounded in your knowledge base',
          'Agents that look up data and take actions in your system',
          'Official WhatsApp Business API integration',
          'Hand-off to a human agent when needed',
          'Conversation logs and service tracking',
          'Continuous tuning based on real usage',
        ],
        stack: 'LLMs · RAG · embeddings · WhatsApp Business API · RabbitMQ',
      },
      {
        code: 'S-03',
        slug: 'websites',
        title: 'Business websites',
        lead:
          'Fast websites that people can find on Google and that are built to generate leads — not a pretty showcase nobody visits.',
        entrega: [
          'Structure planned for local and national SEO',
          'Responsive, mobile-first layout',
          'Contact form and WhatsApp built in for lead capture',
          'Structured data for search engines and AI assistants',
          'Conversion tracking from day one',
          'Multilingual sites when your audience needs it',
        ],
        stack: 'Astro · Tailwind · technical SEO · structured data',
      },
      {
        code: 'S-04',
        slug: 'integrations',
        title: 'Integrations and legacy systems',
        lead:
          "The data exists, but it's stuck in systems that don't talk to each other. We connect platforms, third-party APIs and that old system nobody wants — or is able — to replace.",
        entrega: [
          'REST APIs and webhooks between platforms',
          'Legacy system integration without a rewrite',
          'Data synchronization and consistency',
          'Queues and asynchronous processing at high volume',
          'Error handling and automatic retries',
          'Monitoring of integrations in production',
        ],
        stack: 'REST · webhooks · RabbitMQ · SQL Server · PostgreSQL',
      },
    ],
  },
} satisfies Record<Lang, unknown>;
