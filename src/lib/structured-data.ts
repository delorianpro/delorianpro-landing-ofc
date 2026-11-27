import { SITE_URL } from "@/lib/site";

type HomeStructuredDataInput = {
  title: string;
  description: string;
  image: {
    url: string;
    width: number;
    height: number;
    type: string;
  };
};

export function createHomeStructuredData({
  title,
  description,
  image,
}: HomeStructuredDataInput) {
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const primaryImageId = `${SITE_URL}/#primaryimage`;
  const curitibaId = `${SITE_URL}/#area-curitiba`;
  const metropolitanAreaId = `${SITE_URL}/#area-regiao-metropolitana-curitiba`;
  const gavionsBrandId = "https://www.gavions.com/#brand";
  const areaServed = [{ "@id": curitibaId }, { "@id": metropolitanAreaId }];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Delorian",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/assets/logo-delorian-institucional.webp`,
        image: { "@id": primaryImageId },
        description: `${description} Atendimento exclusivamente no local do cliente.`,
        telephone: "+5541985011909",
        areaServed,
        sameAs: [
          "https://www.instagram.com/delorianpro/",
          "https://www.facebook.com/delorianpro",
          "https://www.youtube.com/@DelorianPro",
        ],
        brand: { "@id": gavionsBrandId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: "Delorian",
        url: `${SITE_URL}/`,
        inLanguage: "pt-BR",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: title,
        description,
        inLanguage: "pt-BR",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        primaryImageOfPage: { "@id": primaryImageId },
      },
      {
        "@type": "ImageObject",
        "@id": primaryImageId,
        url: image.url,
        contentUrl: image.url,
        width: image.width,
        height: image.height,
        encodingFormat: image.type,
      },
      {
        "@type": "City",
        "@id": curitibaId,
        name: "Curitiba",
      },
      {
        "@type": "Place",
        "@id": metropolitanAreaId,
        name: "Região Metropolitana de Curitiba",
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#service-automacao-portoes`,
        name: "Automação de portões eletrônicos",
        serviceType: "Automação de portões eletrônicos",
        description: "Instalação e automação de portões eletrônicos, manutenção preventiva e corretiva, conserto de motores, fotocélulas, controles remotos, TX-Car, módulos Wi-Fi e acessórios de automação.",
        provider: { "@id": organizationId },
        areaServed,
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#service-seguranca-inteligente`,
        name: "Segurança inteligente e proteção ativa",
        serviceType: "Segurança inteligente e proteção ativa",
        description: "Soluções de segurança inteligente e proteção ativa com câmeras com inteligência artificial, refletores, alarmes e sensores.",
        provider: { "@id": organizationId },
        areaServed,
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#service-controle-acesso`,
        name: "Controle de acesso",
        serviceType: "Controle de acesso",
        description: "Soluções de controle de acesso com reconhecimento facial, biometria e tags de proximidade, interfones, cancelas, portas sociais, fechaduras eletrônicas e travas antiarrombamento.",
        provider: { "@id": organizationId },
        areaServed,
      },
      {
        "@type": "Brand",
        "@id": gavionsBrandId,
        name: "Gavions",
        url: "https://www.gavions.com/",
      },
    ],
  };
}
