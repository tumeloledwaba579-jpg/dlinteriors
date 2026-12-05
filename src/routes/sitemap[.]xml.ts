import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { projects as bundledProjects } from "@/lib/projects";
import { STATIC_ENTRIES, buildSitemapXml, projectEntry, type SitemapEntry } from "@/lib/sitemap";

// Mirrors the portfolio page: published projects from the database; if there
// are none yet, the bundled sample projects (that is what visitors see).
async function projectEntries(): Promise<SitemapEntry[]> {
  const fallback = bundledProjects.map((p) => projectEntry(p.slug));
  try {
    const url = process.env.SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL;
    const key =
      process.env.SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return fallback;
    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const query = supabase
      .from("projects")
      .select("slug,updated_at")
      .eq("published", true)
      .order("sort_order");
    const timeout = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("sitemap query timed out")), 4000),
    );
    const { data, error } = await Promise.race([query, timeout]);
    if (error || !data || data.length === 0) return fallback;
    return data.map((d) => projectEntry(d.slug, d.updated_at));
  } catch {
    // Never let a database hiccup turn the sitemap into a 500.
    return fallback;
  }
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const xml = buildSitemapXml([...STATIC_ENTRIES, ...(await projectEntries())]);
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
