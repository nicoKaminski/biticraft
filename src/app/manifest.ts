import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Biticraft",
    short_name: "Biticraft",
    description:
      "Papelería creativa, agendas y productos personalizados para eventos en Mar del Plata.",
    start_url: "/",
    display: "standalone",
    lang: "es-AR",
    background_color: "#ffffff",
    theme_color: "#FEF0D6",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "16x16 32x32 48x48",
        type: "image/x-icon",
      },
    ],
  };
}
