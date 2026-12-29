import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Servicios de papelería creativa en Mar del Plata",
  description:
    "Papelería creativa, agendas personalizadas, gráfica digital y detalles para bodas, 15 años, cumpleaños y emprendimientos en Mar del Plata.",
  openGraph: {
    type: "website",
    url: "https://biticraft.com/servicios",
    siteName: "Biticraft",
    locale: "es_AR",
    title: "Servicios de papelería creativa en Mar del Plata | Biticraft",
    description:
      "Papelería creativa, agendas personalizadas, gráfica digital y detalles para bodas, 15 años, cumpleaños y emprendimientos en Mar del Plata.",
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
    title: "Servicios de papelería creativa en Mar del Plata | Biticraft",
    description:
      "Papelería creativa, agendas personalizadas, gráfica digital y detalles para bodas, 15 años, cumpleaños y emprendimientos en Mar del Plata.",
    images: ["/social-preview.webp"],
  },
  alternates: {
    canonical: "/servicios",
  },
};

export default function ServiciosLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
