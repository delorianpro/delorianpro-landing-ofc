import type { Metadata } from "next";
import Home from "@/components/home/Home";
import { SITE_URL } from "@/lib/site";
import { createHomeStructuredData } from "@/lib/structured-data";

const title = "Delorian | Automação de Portões e Segurança Inteligente";
const description = "Tecnologia, automação e segurança inteligente. Oferecemos soluções completas em portões eletrônicos, controle de acesso e proteção ativa, integrando câmeras com inteligência artificial, refletores e alarmes. Atendimento especializado em Curitiba e região metropolitana.";
const sharingImage = {
  url: `${SITE_URL}/imagem-compartilhamento.jpg`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Delorian — automação de portões e segurança inteligente, com o mascote institucional e soluções de segurança eletrônica.",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/`,
    siteName: "Delorian",
    type: "website",
    locale: "pt_BR",
    images: [sharingImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: sharingImage.url, alt: sharingImage.alt }],
  },
};

export default function HomePage() {
  const structuredData = createHomeStructuredData({ title, description, image: sharingImage });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Home />
    </>
  );
}
