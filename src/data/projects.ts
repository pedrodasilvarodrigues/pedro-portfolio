export type Project = {
  slug: string;
  title: string;
  category: "Frontend" | "Full Stack" | "Educacional" | "Empresarial";
  description: string;
  technologies: string[];
  status: string;
  date: string;
  liveUrl: string;
  objective: string;
  solution: string;
  features: string[];
};

export const projects: Project[] = [
  {
    slug: "conecta-estudos",
    title: "Conecta Estudos",
    category: "Educacional",
    description: "Plataforma educacional para conectar estudantes a uma experiência digital de estudos mais organizada, moderna e acessível.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Publicado",
    date: "2026",
    liveUrl: "https://conectaestudos-versao-2-c215.vercel.app/",
    objective: "Apresentar uma plataforma educacional clara e responsiva.",
    solution: "O projeto organiza a proposta de estudos em uma interface moderna, direta e pronta para acesso online.",
    features: ["Interface responsiva", "Experiência educacional", "Deploy em produção"],
  },
  {
    slug: "agenda",
    title: "Agenda",
    category: "Empresarial",
    description: "Aplicação de agenda online para organizar compromissos, rotinas e tarefas em uma interface objetiva.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Publicado",
    date: "2026",
    liveUrl: "https://agenda-two-blue.vercel.app/",
    objective: "Entregar uma ferramenta simples para organizar compromissos e tarefas.",
    solution: "A aplicação centraliza a organização em uma experiência web leve, direta e responsiva.",
    features: ["Organização de compromissos", "Interface responsiva", "Deploy em produção"],
  },
  {
    slug: "restaurante",
    title: "Restaurante",
    category: "Empresarial",
    description: "Site para restaurante com apresentação visual, foco comercial e navegação clara para clientes.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Publicado",
    date: "2026",
    liveUrl: "https://restaurante-ashen-tau.vercel.app/",
    objective: "Criar uma presença digital para apresentar um restaurante de forma profissional.",
    solution: "O site organiza a proposta do restaurante em uma interface visual, responsiva e orientada ao primeiro contato.",
    features: ["Layout comercial", "Navegação simples", "Deploy em produção"],
  },
  {
    slug: "violao-mestre",
    title: "Violão Mestre",
    category: "Educacional",
    description: "Projeto educacional para aprendizado de violão, com proposta clara para quem quer começar a tocar.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Publicado",
    date: "2026",
    liveUrl: "https://viol-o-vgif.vercel.app/",
    objective: "Apresentar uma experiência de aprendizado musical simples e acessível.",
    solution: "O projeto apresenta a jornada de aprendizado de violão em uma interface direta e fácil de navegar.",
    features: ["Página educacional", "Foco em iniciantes", "Deploy em produção"],
  },
];

export const projectCategories = ["Todos", "Frontend", "Full Stack", "Educacional", "Empresarial"] as const;
