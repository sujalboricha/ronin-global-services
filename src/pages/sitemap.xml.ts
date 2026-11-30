import type { APIRoute } from "astro";
import { services } from "../data/services";
import { site } from "../data/site";

// Hand-built sitemap: no extra dependency needed for a site this small.
export const GET: APIRoute = ({ site: astroSite }) => {
  const base = (astroSite ?? new URL(site.url)).origin;
  const paths = [
    "/",
    "/quote",
    ...services.map((s) => `/services/${s.slug}`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${base}${p}</loc></url>`).join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
