// Builds sitemap.xml. Kept as a pure function (no I/O) so it can be tested.

/** The canonical public address. Change this ONE line if the domain changes. */
export const SITE_URL = "https://www.dlinteriorarch.co.za";

export type SitemapEntry = {
  path: string;
  changefreq: "weekly" | "monthly";
  priority: string;
  lastmod?: string | null;
};

const xmlEscape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const STATIC_ENTRIES: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/portfolio", changefreq: "weekly", priority: "0.9" },
  { path: "/about", changefreq: "monthly", priority: "0.7" },
  { path: "/services", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.7" },
];

export function projectEntry(slug: string, updatedAt?: string | null): SitemapEntry {
  return {
    path: `/portfolio/${encodeURIComponent(slug)}`,
    changefreq: "monthly",
    priority: "0.6",
    lastmod: updatedAt ?? null,
  };
}

export function buildSitemapXml(entries: SitemapEntry[], base: string = SITE_URL): string {
  const root = base.replace(/\/+$/, "");
  const urls = entries.map((e) => {
    const lastmod = e.lastmod
      ? `\n    <lastmod>${xmlEscape(e.lastmod.slice(0, 10))}</lastmod>`
      : "";
    return `  <url>\n    <loc>${xmlEscape(root + e.path)}</loc>${lastmod}\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
}
