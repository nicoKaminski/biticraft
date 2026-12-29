import type { MetadataRoute } from "next";

const LAST_MODIFIED = "2026-12-28";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://biticraft.com/",
      lastModified: LAST_MODIFIED,
      images: [
        "https://biticraft.com/social-preview.webp",
        "https://biticraft.com/home/quienes-somos/quienes-somos.webp",
        "https://biticraft.com/home/servicios/papeleria-creativa.webp",
        "https://biticraft.com/home/servicios/grafica-digital.webp",
        "https://biticraft.com/home/servicios/papeleria-funcional.webp",
      ],
    },
    {
      url: "https://biticraft.com/servicios",
      lastModified: LAST_MODIFIED,
      images: [
        "https://biticraft.com/servicios/papeleria-creativa/creativa-kit-emergencia.webp",
        "https://biticraft.com/servicios/papeleria-creativa/creativa-souvenir.webp",
        "https://biticraft.com/servicios/papeleria-creativa/creativa-pinata.webp",
        "https://biticraft.com/servicios/grafica-digital/digital-servicios.webp",
        "https://biticraft.com/servicios/papeleria-funcional/funcional-servicios.webp",
        "https://biticraft.com/servicios/marcas-emprendimientos/marcas-stickers-etiquetas.webp",
        "https://biticraft.com/servicios/marcas-emprendimientos/marcas-packaging.webp",
        "https://biticraft.com/servicios/marcas-emprendimientos/marcas-tags.webp",
        "https://biticraft.com/servicios/marcas-emprendimientos/marcas-tarjetas-promocionales.webp",
        "https://biticraft.com/servicios/marcas-emprendimientos/marcas-carteleria.webp",
        "https://biticraft.com/servicios/marcas-emprendimientos/marcas-kits-coordinados.webp",
      ],
    },
    {
      url: "https://biticraft.com/contacto",
      lastModified: LAST_MODIFIED,
    },
  ];
}
