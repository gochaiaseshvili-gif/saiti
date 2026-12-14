import fs from "fs";
import path from "path";
import { loadJsonFromGithub } from "./bog-pay.js";

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function loadProductsForSitemap() {
  try {
    const loaded = await loadJsonFromGithub("store-data.json", null);
    if (loaded && loaded.data && Array.isArray(loaded.data.productsList)) {
      return loaded.data.productsList;
    }
  } catch (e) {}

  try {
    const localPath = path.join(process.cwd(), "store-data.json");
    if (fs.existsSync(localPath)) {
      const parsed = JSON.parse(fs.readFileSync(localPath, "utf8"));
      if (parsed && Array.isArray(parsed.productsList)) {
        return parsed.productsList;
      }
    }
  } catch (e) {}

  return [];
}

export default async function handler(req, res) {
  const origin = "https://www.iyidebaa.ge";
  const today = new Date().toISOString().slice(0, 10);
  const products = await loadProductsForSitemap();

  const urls = [
    {
      loc: `${origin}/`,
      lastmod: today,
      changefreq: "daily",
      priority: "1.0",
    },
  ];

  for (const prod of products) {
    if (!prod || !prod.id || prod.hidden) continue;
    const price = Number(prod.newPrice || prod.price || 0);
    if (!(price > 0)) continue;
    urls.push({
      loc: `${origin}/p/${encodeURIComponent(String(prod.id))}`,
      lastmod: today,
      changefreq: "weekly",
      priority: "0.8",
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${escapeXml(u.lastmod)}</lastmod>
    <changefreq>${escapeXml(u.changefreq)}</changefreq>
    <priority>${escapeXml(u.priority)}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
  return res.status(200).send(xml);
}
