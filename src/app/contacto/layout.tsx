import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Contactá a Biticraft | Papelería personalizada en Mar del Plata",
  },
  description:
    "Consultá a Biticraft en Mar del Plata por papelería creativa, agendas y productos personalizados para tu evento. Contanos tu idea.",
  openGraph: {
    type: "website",
    url: "https://biticraft.com/contacto",
    siteName: "Biticraft",
    locale: "es_AR",
    title: "Contactá a Biticraft | Papelería personalizada en Mar del Plata",
    description:
      "Consultá a Biticraft en Mar del Plata por papelería creativa, agendas y productos personalizados para tu evento. Contanos tu idea.",
    images: [
      {
        url: "/social-preview.webp",
        width: 2172,
        height: 724,
        alt: "Identidad visual de Biticraft junto a una vista del sitio web y papelería para eventos.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contactá a Biticraft | Papelería personalizada en Mar del Plata",
    description:
      "Consultá a Biticraft en Mar del Plata por papelería creativa, agendas y productos personalizados para tu evento. Contanos tu idea.",
    images: ["/social-preview.webp"],
  },
  alternates: {
    canonical: "/contacto",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://biticraft.com/contacto#webpage",
      url: "https://biticraft.com/contacto",
      name: "Contactá a Biticraft | Papelería personalizada en Mar del Plata",
      inLanguage: "es-AR",
      isPartOf: {
        "@id": "https://biticraft.com/#website",
      },
      mainEntity: {
        "@id": "https://biticraft.com/#organization",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: "https://biticraft.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contacto",
          item: "https://biticraft.com/contacto",
        },
      ],
    },
  ],
};

export default function ContactoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
