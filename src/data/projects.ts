export type Project = {
  slug: string;
  title: string;
  category: "Frontend" | "Backend" | "Full Stack" | "Educacional" | "Empresarial";
  description: string;
  image: string;
  technologies: string[];
  status: string;
  date: string;
  liveUrl: string;
  objective: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
};

export const projects: Project[] = [
  {
    slug: "conecta-estudos",
    title: "Conecta Estudos",
    category: "Educacional",
    description: "Plataforma educacional para conectar estudantes a uma experiência digital de estudos mais organizada, moderna e acessível.",
    image: "/window.svg",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Publicado",
    date: "2026",
    liveUrl: "https://conectaestudos-versao-2-c215.vercel.app/",
    objective: "Criar uma plataforma educacional clara e responsiva, com foco em navegação simples e apresentação profissional do conteúdo.",
    problem: "Muitos projetos educacionais ficam com aparência genérica ou confusa, dificultando a confiança e a permanência do usuário.",
    solution: "O Conecta Estudos organiza a proposta em uma interface moderna, direta e pronta para evoluir com novas áreas, conteúdos e funcionalidades.",
    architecture: "Aplicação web hospedada na Vercel, construída com uma base frontend moderna e estrutura preparada para crescimento incremental.",
    features: ["Interface responsiva", "Experiência educacional", "Deploy em produção", "Base pronta para evolução"],
  },
  {
    slug: "agenda",
    title: "Agenda",
    category: "Empresarial",
    description: "Aplicação de agenda online para organizar compromissos, rotinas e tarefas em uma interface objetiva.",
    image: "/window.svg",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Publicado",
    date: "2026",
    liveUrl: "https://agenda-two-blue.vercel.app/",
    objective: "Entregar uma ferramenta simples para visualizar e organizar compromissos com rapidez.",
    problem: "Rotinas sem uma agenda clara tornam tarefas e horários mais difíceis de acompanhar.",
    solution: "A aplicação centraliza a organização em uma experiência web leve, direta e responsiva.",
    architecture: "Frontend estático hospedado na Vercel, com componentes reutilizáveis e foco em velocidade de carregamento.",
    features: ["Organização de compromissos", "Interface responsiva", "Experiência objetiva", "Deploy em produção"],
  },
  {
    slug: "restaurante",
    title: "Restaurante",
    category: "Empresarial",
    description: "Site para restaurante com apresentação visual, foco comercial e navegação clara para clientes.",
    image: "/window.svg",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Publicado",
    date: "2026",
    liveUrl: "https://restaurante-ashen-tau.vercel.app/",
    objective: "Criar uma presença digital elegante para apresentar o restaurante e facilitar o primeiro contato com clientes.",
    problem: "Negócios gastronômicos precisam comunicar ambiente, oferta e confiança logo nos primeiros segundos.",
    solution: "O site organiza a proposta do restaurante em uma interface visual, responsiva e orientada à conversão.",
    architecture: "Aplicação frontend publicada na Vercel, preparada para evoluir com cardápio, reservas e integrações futuras.",
    features: ["Layout comercial", "Navegação simples", "Visual responsivo", "Deploy em produção"],
  },
  {
    slug: "violao-mestre",
    title: "Violão Mestre",
    category: "Educacional",
    description: "Projeto educacional para aprendizado de violão, com proposta clara para quem quer começar a tocar.",
    image: "/window.svg",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Publicado",
    date: "2026",
    liveUrl: "https://viol-o-vgif.vercel.app/",
    objective: "Apresentar uma experiência de aprendizado musical simples, motivadora e acessível.",
    problem: "Iniciantes em violão podem se sentir perdidos quando o conteúdo não é organizado de forma clara.",
    solution: "O Violão Mestre apresenta a jornada de aprendizado em uma interface direta, visual e fácil de navegar.",
    architecture: "Site frontend hospedado na Vercel, com estrutura pronta para receber aulas, módulos e conteúdos extras.",
    features: ["Página educacional", "Foco em iniciantes", "Interface responsiva", "Deploy em produção"],
  },
];

export const projectCategories = ["Todos", "Frontend", "Backend", "Full Stack", "Educacional", "Empresarial"] as const;
