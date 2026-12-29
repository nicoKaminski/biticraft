import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import styles from "./layout.module.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://biticraft.com"),
  title: {
    default: "Biticraft | Papelería creativa y personalizada en Mar del Plata",
    template: "%s | Biticraft",
  },
  description:
    "Papelería creativa, agendas y productos personalizados para bodas, 15 años, cumpleaños y eventos en Mar del Plata. Conocé Biticraft.",
  creator: "Biticraft",
  publisher: "Biticraft",
  category: "Papelería creativa y personalizada",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "https://biticraft.com/",
    siteName: "Biticraft",
    locale: "es_AR",
    title: "Biticraft | Papelería creativa y personalizada en Mar del Plata",
    description:
      "Papelería creativa, agendas y productos personalizados para bodas, 15 años, cumpleaños y eventos en Mar del Plata. Conocé Biticraft.",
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
    title: "Biticraft | Papelería creativa y personalizada en Mar del Plata",
    description:
      "Papelería creativa, agendas y productos personalizados para bodas, 15 años, cumpleaños y eventos en Mar del Plata. Conocé Biticraft.",
    images: ["/social-preview.webp"],
  },
};

export default function PlantillaPrincipal({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={dmSans.variable}>
      <body>
        <Navbar />
        <main className={styles.main}>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
