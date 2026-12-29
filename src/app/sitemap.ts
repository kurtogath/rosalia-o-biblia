import type { MetadataRoute } from "next";

// /aviso-legal y /privacidad no van aquí: están fuera de los buscadores.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://rosalia.unkedition.com/" },
    { url: "https://rosalia.unkedition.com/cookies" },
  ];
}
