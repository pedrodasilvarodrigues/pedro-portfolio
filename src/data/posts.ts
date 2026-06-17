export type Post = {
  slug: string;
  title: string;
  category: "Desenvolvimento" | "Carreira" | "Tutoriais" | "Projetos";
  excerpt: string;
  readingTime: string;
  date: string;
  image: string;
  content: string[];
};

export const posts: Post[] = [];
export const postCategories = ["Desenvolvimento", "Carreira", "Tutoriais", "Projetos"] as const;
