import type { Metadata } from "next";
import { SeccionHero } from "@/components/sections/SeccionHero";
import { SeccionServicios } from "@/components/sections/SeccionServicios";
import { SeccionSobreMi } from "@/components/sections/SeccionSobreMi";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://biticraft.com/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://biticraft.com/#organization",
      name: "Biticraft",
      url: "https://biticraft.com/",
      logo: "https://biticraft.com/logo.webp",
      image: "https://biticraft.com/social-preview.webp",
      description:
        "Biticraft crea papelería creativa, agendas personalizadas y productos a medida para bodas, 15 años, cumpleaños, eventos y emprendimientos en Mar del Plata, Argentina.",
      email: "biticraft.contacto@gmail.com",
      telephone: "+54-9-223-590-4320",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mar del Plata",
        addressRegion: "Buenos Aires",
        addressCountry: "AR",
      },
      areaServed: {
        "@type": "City",
        name: "Mar del Plata",
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Buenos Aires",
          containedInPlace: {
            "@type": "Country",
            name: "Argentina",
          },
        },
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "19:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "08:00",
          closes: "15:00",
        },
      ],
      hasMap: "https://maps.google.com/maps?cid=10371590234948142223",
      sameAs: [
        "https://www.instagram.com/biticraft/",
        "https://maps.google.com/maps?cid=10371590234948142223",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+54-9-223-590-4320",
        email: "biticraft.contacto@gmail.com",
        availableLanguage: ["es-AR"],
      },
      knowsAbout: [
        "Papelería creativa",
        "Papelería personalizada para eventos",
        "Agendas personalizadas",
        "Agendas docentes",
        "Invitaciones digitales",
        "Souvenirs personalizados",
        "Packaging y stickers para emprendimientos",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://biticraft.com/#website",
      url: "https://biticraft.com/",
      name: "Biticraft",
      alternateName: "biticraft.com",
      inLanguage: "es-AR",
      publisher: {
        "@id": "https://biticraft.com/#organization",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://biticraft.com/#webpage",
      url: "https://biticraft.com/",
      name: "Biticraft | Papelería creativa y personalizada en Mar del Plata",
      inLanguage: "es-AR",
      isPartOf: {
        "@id": "https://biticraft.com/#website",
      },
      about: {
        "@id": "https://biticraft.com/#organization",
      },
      primaryImageOfPage: "https://biticraft.com/social-preview.webp",
    },
  ],
};

export default function PaginaInicio() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SeccionHero />
      <SeccionSobreMi />
      <SeccionServicios />
    </>
  );
}
