// =============================================================
// CONTEÚDO DO PORTFÓLIO
// Campos com { pt, en } têm a versão em português e inglês.
// =============================================================

export const profile = {
  name: 'Jose Uliana',
  initials: 'JU',
  photo: '/profile.jpg',
  role: {
    pt: 'Desenvolvedor de Software em formação',
    en: 'Software Developer in training',
  },
  email: 'ulianajosee@gmail.com',
  // Número no formato internacional, somente dígitos (ex.: 5511999999999)
  whatsapp: '5531999646327',
  linkedin: 'https://www.linkedin.com/in/joseuliana',
  github: 'https://github.com/joseulianadev',
  location: { pt: 'Belo Horizonte, MG — Brasil', en: 'Belo Horizonte, MG — Brazil' },
}

export const about = {
  intro: {
    pt: [
      'Sou estudante de Engenharia de Software na PUC Minas, no 2º período, com conclusão prevista para 2029. Comecei a programar resolvendo problemas de pessoas perto de mim, e foi assim que o código deixou de ser exercício e virou trabalho.',
      'Mantenho a AlphaSync, minha marca de desenvolvimento freelancer, onde atendo clientes do começo ao fim: entendo o processo, levanto requisitos, desenho a solução, desenvolvo, testo, publico e cuido da manutenção. Já entreguei um PWA de gestão de operações usado por uma empresa de ambulâncias, um sistema de agenda para barbearia e um aplicativo de gestão esportiva.',
      'Trabalho com JavaScript e Python, no front-end, no back-end ou full-stack. Falo português nativo e inglês intermediário.',
    ],
    en: [
      "I'm a Software Engineering student at PUC Minas, in my 2nd semester, expected to graduate in 2029. I started programming by solving problems for people close to me, and that is how code stopped being an exercise and became work.",
      'I run AlphaSync, my freelance development brand, where I handle clients from start to finish: I learn their process, gather requirements, design the solution, build, test, deploy and maintain it. I have delivered an operations management PWA used by an ambulance company, a booking system for a barbershop and a sports management app.',
      'I work with JavaScript and Python, on the front end, the back end or full stack. I speak native Portuguese and intermediate English.',
    ],
  },
  interests: {
    pt: ['Aplicações web', 'PWA', 'Automação com Python', 'Front-end', 'Back-end'],
    en: ['Web applications', 'PWA', 'Python automation', 'Front end', 'Back end'],
  },
  goals: {
    pt: 'Conseguir um estágio em desenvolvimento, em Belo Horizonte ou remoto, onde eu possa somar entregando código de verdade e aprender perto de pessoas mais experientes.',
    en: 'Land a development internship, in Belo Horizonte or remote, where I can contribute by shipping real code and learn alongside more experienced people.',
  },
}

// Projetos: a ordem aqui não importa; a página ordena do mais antigo ao mais recente.
// Campos vazios (technologies, repo) não aparecem no site.
export const projects = [
  {
    id: 'sportslab',
    name: 'SportsLab',
    date: '2026-10-28',
    description: {
      pt: 'Sistema de gestão para personal trainers e clínicas: alunos, treinos, avaliações físicas, fisioterapia, agendamentos, check-in por QR Code e notificações push. Inclui hardware próprio (estação e firmware).',
      en: 'Management system for personal trainers and clinics: students, workouts, physical assessments, physiotherapy, bookings, QR Code check-in and push notifications. Includes its own hardware (station and firmware).',
    },
    technologies: ['React 19', 'Vite', 'Supabase', 'PWA'],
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
    technologies: ['JavaScript', 'HTML', 'CSS', 'Python', 'PWA'],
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
]

// Experiências: começo e fim em AAAA-MM ou AAAA. "end: null" significa atual.
// "period" substitui as datas quando o período não é exato (ex.: curso em andamento).
export const experiences = [
  {
    id: 'alphasync',
    company: 'AlphaSync',
    role: { pt: 'Desenvolvedor Web Freelancer', en: 'Freelance Web Developer' },
    start: '2026-02',
    end: null,
    description: {
      pt: 'Minha marca de desenvolvimento freelancer, com clientes reais nas áreas de saúde, esporte e serviços. Faço o levantamento de requisitos direto com o cliente, desenvolvo aplicações web e PWA, conduzo o projeto do primeiro contato ao deploy e mantenho o que está em produção.',
      en: 'My freelance development brand, serving real clients in healthcare, sports and services. I gather requirements directly with clients, build web apps and PWAs, run each project from first contact to deployment and maintain what is in production.',
    },
  },
  {
    id: 'puc-minas',
    company: 'PUC Minas',
    role: { pt: 'Bacharelado em Engenharia de Software', en: "Bachelor's in Software Engineering" },
    start: '2026',
    end: '2029',
    period: { pt: '2026 – 2029 (previsão)', en: '2026 – 2029 (expected)' },
    description: {
      pt: 'Em andamento, no 2º período. Disciplinas atuais: Programação Modular, Interação Humano-Computador e Desenvolvimento de Aplicações Web, além de um trabalho interdisciplinar com um app web feito do zero.',
      en: 'In progress, 2nd semester. Current courses: Modular Programming, Human-Computer Interaction and Web Application Development, plus an interdisciplinary project building a web app from scratch.',
    },
  },
  {
    id: 'curso-ingles',
    company: { pt: 'Curso de Inglês', en: 'English Course' },
    role: { pt: 'Nível Fluency 1', en: 'Fluency 1 level' },
    start: '',
    end: null,
    period: { pt: 'Em curso', en: 'Ongoing' },
    description: {
      pt: 'Inglês intermediário, em evolução.',
      en: 'Intermediate English, improving.',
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
    pt: 'Trabalho, formação e cursos.',
    en: 'Work, education and courses.',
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
