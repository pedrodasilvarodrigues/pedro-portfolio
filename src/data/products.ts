export type Product = {
  name: string;
  category: "Templates" | "Sistemas" | "Apostilas" | "Planilhas";
  description: string;
  price: string;
  image: string;
};

export const products: Product[] = [];
export const productCategories = ["Templates", "Sistemas", "Apostilas", "Planilhas"] as const;
