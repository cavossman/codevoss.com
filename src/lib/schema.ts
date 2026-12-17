import { Service } from "./services";

const SITE = "https://codevoss.com";
const ORGANIZATION = { "@id": `${SITE}/#organization` };

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      ...ORGANIZATION,
      name: "CodeVoss",
      legalName: "CodeVoss LLC",
      url: `${SITE}/`,
      logo: `${SITE}/images/logo-cv.png`,
      description:
        "A small software studio that designs, builds and hosts web applications, websites and APIs.",
      foundingDate: "2024",
      founder: [
        { "@type": "Person", name: "Collin Vossman" },
        { "@type": "Person", name: "Jenny Vossman" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "CodeVoss",
      url: `${SITE}/`,
      inLanguage: "en-US",
      publisher: ORGANIZATION,
    },
  ],
};

export const serviceSchema = ({ slug, name, description }: Service) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name,
      description,
      serviceType: name,
      url: `${SITE}/services/${slug}/`,
      provider: ORGANIZATION,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Services",
          item: `${SITE}/services/`,
        },
        { "@type": "ListItem", position: 2, name },
      ],
    },
  ],
});

export const atticfileSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Atticfile",
  url: "https://atticfile.com/",
  description:
    "A home record for homeowners and small landlords, with maintenance reminders, documents and service history.",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
  creator: ORGANIZATION,
};
