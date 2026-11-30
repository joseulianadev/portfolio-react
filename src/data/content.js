// =============================================================
// CONTEÚDO DO PORTFÓLIO
// Troque os textos de exemplo pelos seus dados reais.
// Campos com { pt, en } têm a versão em português e inglês.
// =============================================================

export const profile = {
  name: 'Jose Uliana',
  initials: 'JU',
  role: {
    pt: 'Desenvolvedor(a) Front-end em formação',
    en: 'Front-end Developer in training',
  },
  email: 'ulianajose@gmail.com',
  // Número no formato internacional, somente dígitos (ex.: 5511999999999)
  whatsapp: '5531999646327',
  linkedin: 'https://www.linkedin.com/in/joseuliana',
  github: 'https://github.com/joseulianadev',
  location: { pt: 'Brasil', en: 'Brazil' },
}

export const about = {
  intro: {
    pt: [
      'Sou estudante de Desenvolvimento e Integração de Aplicações Web, com foco em criar interfaces modernas, acessíveis e bem organizadas.',
      'Gosto de transformar ideias em produtos funcionais, desde o planejamento e os wireframes até o deploy em nuvem.',
    ],
    en: [
      'I am a student of Web Application Development and Integration, focused on building modern, accessible and well-organized interfaces.',
      'I enjoy turning ideas into working products, from planning and wireframes to cloud deployment.',
    ],
  },
  interests: {
    pt: ['Front-end', 'React', 'UX/UI', 'Acessibilidade', 'Open source'],
    en: ['Front-end', 'React', 'UX/UI', 'Accessibility', 'Open source'],
  },
  goals: {
    pt: 'Atuar como desenvolvedor(a) front-end, criando produtos digitais com qualidade, e seguir contribuindo com projetos open source.',
    en: 'Work as a front-end developer, building high-quality digital products, and keep contributing to open source projects.',
  },
}

// Projetos: a ordem aqui não importa; a página ordena do mais antigo ao mais recente.
// Importados da "Central do José" (projetos do hub).
// date = data do último commit (não é a data de início): troque pela data real se quiser.
// technologies e repo não existem na Central: preencha à mão. Campos vazios não aparecem no site.
export const projects = [
  {
    id: 'site-alpha-vida',
    name: 'Site Alpha Vida',
    date: '2025-01-01', // TODO: data não registrada na Central
    description: {
      pt: 'Site institucional da marca fictícia de ambulâncias Alpha Vida, feito como projeto da faculdade.',
      en: 'Corporate website for the fictional ambulance brand Alpha Vida, built as a university project.',
    },
    technologies: [],
    repo: '',
    media: '/projects/placeholder.svg',
    mediaAlt: { pt: 'Tela do site Alpha Vida', en: 'Alpha Vida website screen' },
  },
  {
    id: 'alicerce',
    name: 'Alicerce (Beta Site)',
    date: '2025-01-01', // TODO: data não registrada na Central
    description: {
      pt: 'Protótipo de site para loja de materiais de construção, com entrega em 24h.',
      en: 'Prototype website for a building materials store, with 24-hour delivery.',
    },
    technologies: [],
    repo: '',
    media: '/projects/placeholder.svg',
    mediaAlt: { pt: 'Tela do protótipo Alicerce', en: 'Alicerce prototype screen' },
  },
  {
    id: 'portfolio-anterior',
    name: 'Portfólio',
    date: '2026-08-07',
    description: {
      pt: 'Portfólio pessoal de uma página, com elementos 3D.',
      en: 'Personal one-page portfolio with 3D elements.',
    },
    technologies: [],
    repo: '',
    media: '/projects/placeholder.svg',
    mediaAlt: { pt: 'Tela do portfólio anterior', en: 'Previous portfolio screen' },
  },
  {
    id: 'prancheta-de-boxes',
    name: 'Prancheta de Boxes',
    date: '2026-08-21',
    description: {
      pt: 'Planejamento e acompanhamento de paradas de box para kart endurance, com replanejamento ao vivo e sala compartilhada.',
      en: 'Pit-stop planning and tracking for endurance karting, with live replanning and a shared room.',
    },
    technologies: [],
    repo: '',
    media: '/projects/placeholder.svg',
    mediaAlt: { pt: 'Tela da Prancheta de Boxes', en: 'Prancheta de Boxes screen' },
  },
  {
    id: 'nem',
    name: 'NEM — Nota Eletrônica de Montaria',
    date: '2026-10-26',
    description: {
      pt: 'SaaS para juízes de rodeio: sorteio, notas, rounds, classificação, corte e premiação, substituindo a planilha Excel.',
      en: 'SaaS for rodeo judges: draw, scoring, rounds, ranking, cuts and awards, replacing the Excel spreadsheet.',
    },
    technologies: [],
    repo: '',
    media: '/projects/placeholder.svg',
    mediaAlt: { pt: 'Tela do NEM', en: 'NEM screen' },
  },
  {
    id: 'sportslab',
    name: 'SportsLab',
    date: '2026-10-28',
    description: {
      pt: 'Sistema de gestão para personal trainers e clínicas: alunos, treinos, avaliações físicas, fisioterapia, agendamentos, check-in por QR Code e notificações push. Inclui hardware próprio (estação e firmware).',
      en: 'Management system for personal trainers and clinics: students, workouts, physical assessments, physiotherapy, bookings, QR Code check-in and push notifications. Includes its own hardware (station and firmware).',
    },
    technologies: [],
    repo: '',
    media: '/projects/sportslab.png',
    mediaAlt: { pt: 'Tela de login do SportsLab', en: 'SportsLab login screen' },
  },
  {
    id: 'pedro-ivo-barber',
    name: 'Pedro Ivo Barber',
    date: '2026-10-31',
    description: {
      pt: 'App de barbearia: o cliente agenda e o barbeiro ou administrador gerencia. PWA mobile-first.',
      en: 'Barbershop app: clients book appointments and the barber or admin manages them. Mobile-first PWA.',
    },
    technologies: [],
    repo: '',
    media: '/projects/pedro-ivo-barber.png',
    mediaAlt: { pt: 'Tela de login do app de barbearia', en: 'Barbershop app login screen' },
  },
  {
    id: 'site-eduardo-escobar',
    name: 'Site Eduardo Escobar',
    date: '2026-11-01',
    description: {
      pt: 'Portfólio autoral para um filmmaker e fotógrafo, feito como presente. Tem câmera 3D guiada pelo scroll e fotos em WebGL. Publicado e funcionando no desktop e no celular.',
      en: 'Author portfolio for a filmmaker and photographer, made as a gift. Features a 3D camera driven by scroll and WebGL photo effects. Published and working on desktop and mobile.',
    },
    technologies: [],
    repo: '',
    media: '/projects/site-eduardo-escobar.png',
    mediaAlt: { pt: 'Página inicial do site Eduardo Escobar', en: 'Eduardo Escobar website home page' },
  },
  {
    id: 'alphasync',
    name: 'AlphaSync',
    date: '2026-11-01',
    description: {
      pt: 'Sistema de gestão de atendimento pré-hospitalar (APH): atendimentos, viaturas, eventos e fichas clínicas, funcionando offline.',
      en: 'Pre-hospital care management system: calls, ambulances, events and clinical records, working offline.',
    },
    technologies: [],
    repo: '',
    media: '/projects/placeholder.svg',
    mediaAlt: { pt: 'Tela do AlphaSync', en: 'AlphaSync screen' },
  },
  {
    id: 'logsync',
    name: 'LogSync',
    date: '2026-11-04',
    description: {
      pt: 'App desktop para Windows, 100% offline: lê PDFs de registros de jornada, analisa a jornada de motoristas e gera folhas de ponto corrigidas em Excel ou PDF.',
      en: 'Offline Windows desktop app: reads driver logbook PDFs, analyzes working hours and generates corrected timesheets in Excel or PDF.',
    },
    technologies: [],
    repo: '',
    media: '/projects/placeholder.svg',
    mediaAlt: { pt: 'Tela do LogSync', en: 'LogSync screen' },
  },
  {
    id: 'central-do-jose',
    name: 'Central do José',
    date: '2026-11-04',
    description: {
      pt: 'Painel web com a visão geral de todos os projetos: o que precisa de atenção, um cartão por projeto, prospecção, próximos posts e pendências. Funciona no PC e no celular.',
      en: 'Web dashboard with an overview of all projects: what needs attention, a card per project, prospecting, upcoming posts and pending tasks. Works on desktop and mobile.',
    },
    technologies: [],
    repo: '',
    media: '/projects/placeholder.svg',
    mediaAlt: { pt: 'Tela da Central do José', en: 'Central do José screen' },
  },
]

// Experiências: começo e fim em AAAA-MM. "end: null" significa atual.
export const experiences = [
  {
    id: 'exp-1',
    company: 'Nome da Empresa / Instituição',
    role: { pt: 'Estagiário(a) de Desenvolvimento', en: 'Development Intern' },
    start: '2025-02',
    end: '2025-12',
    description: {
      pt: 'Manutenção de telas em React, correção de bugs e participação em revisões de código.',
      en: 'Maintained React screens, fixed bugs and took part in code reviews.',
    },
  },
  {
    id: 'exp-2',
    company: 'Projeto Open Source (exemplo)',
    role: { pt: 'Contribuidor(a)', en: 'Contributor' },
    start: '2025-08',
    end: null,
    description: {
      pt: 'Envio de correções de documentação e pequenas melhorias de acessibilidade.',
      en: 'Submitted documentation fixes and small accessibility improvements.',
    },
  },
]

// Textos da interface (menu, títulos, formulário)
export const ui = {
  nav: {
    about: { pt: 'Sobre Mim', en: 'About Me' },
    projects: { pt: 'Projetos', en: 'Projects' },
    experiences: { pt: 'Experiências', en: 'Experience' },
    contact: { pt: 'Contato', en: 'Contact' },
  },
  aboutTitle: { pt: 'Sobre Mim', en: 'About Me' },
  interestsTitle: { pt: 'Interesses', en: 'Interests' },
  goalsTitle: { pt: 'Objetivos profissionais', en: 'Professional goals' },
  projectsTitle: { pt: 'Projetos', en: 'Projects' },
  projectsSubtitle: {
    pt: 'Linha do tempo, do mais antigo ao mais recente.',
    en: 'Timeline, from oldest to most recent.',
  },
  techLabel: { pt: 'Tecnologias', en: 'Technologies' },
  repoLabel: { pt: 'Ver repositório', en: 'View repository' },
  experiencesTitle: { pt: 'Experiências', en: 'Experience' },
  experiencesSubtitle: {
    pt: 'Estágios, freelas, projetos open source e eventos.',
    en: 'Internships, freelance work, open source projects and events.',
  },
  present: { pt: 'Atual', en: 'Present' },
  contactTitle: { pt: 'Contato', en: 'Contact' },
  contactSubtitle: {
    pt: 'Fale comigo pelos canais abaixo ou use o formulário.',
    en: 'Reach me through the channels below or use the form.',
  },
  form: {
    name: { pt: 'Nome', en: 'Name' },
    email: { pt: 'E-mail', en: 'Email' },
    message: { pt: 'Mensagem', en: 'Message' },
    send: { pt: 'Enviar mensagem', en: 'Send message' },
    sending: { pt: 'Enviando...', en: 'Sending...' },
    success: { pt: 'Mensagem enviada com sucesso! Obrigado.', en: 'Message sent successfully! Thank you.' },
    error: {
      pt: 'Não foi possível enviar agora. Tente novamente ou use o e-mail direto.',
      en: 'Could not send right now. Please try again or use the direct email.',
    },
    notConfigured: {
      pt: 'Envio por formulário não configurado. Abrindo seu aplicativo de e-mail.',
      en: 'Form sending is not configured. Opening your email app.',
    },
    required: { pt: 'Campo obrigatório', en: 'This field is required' },
    invalidEmail: { pt: 'Informe um e-mail válido', en: 'Enter a valid email' },
    minLength: { pt: 'Escreva pelo menos 10 caracteres', en: 'Write at least 10 characters' },
  },
  footer: {
    rights: { pt: 'Todos os direitos reservados.', en: 'All rights reserved.' },
    builtWith: { pt: 'Feito com React + Vite', en: 'Built with React + Vite' },
  },
  langToggle: { pt: 'EN', en: 'PT' },
  langToggleLabel: { pt: 'Mudar para inglês', en: 'Switch to Portuguese' },
  menuLabel: { pt: 'Abrir menu', en: 'Open menu' },
}
