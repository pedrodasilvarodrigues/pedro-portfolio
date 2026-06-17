import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Pedro Silva | Desenvolvedor Full Stack",
    template: "%s | Pedro Silva",
  },
  description: "Portfólio profissional de Pedro Silva, desenvolvedor full stack focado em produtos digitais rápidos, acessíveis e bem acabados.",
  openGraph: {
    title: "Pedro Silva | Desenvolvedor Full Stack",
    description: "Projetos, habilidades, certificados, currículo e contato de Pedro Silva.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrains.variable} min-h-screen antialiased`}>
        <Providers>
          <SiteHeader />
          {children}
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
