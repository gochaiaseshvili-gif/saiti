import fs from "fs";
import path from "path";
import { loadJsonFromGithub } from "./bog-pay.js";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let cachedLocalStore = null;

function loadLocalStoreData() {
  if (cachedLocalStore) return cachedLocalStore;
  try {
    const localPath = path.join(process.cwd(), "store-data.json");
    if (fs.existsSync(localPath)) {
      const parsed = JSON.parse(fs.readFileSync(localPath, "utf8"));
      if (parsed && Array.isArray(parsed.productsList)) {
        cachedLocalStore = parsed;
        return parsed;
      }
    }
  } catch (e) {}
  return null;
}

async function loadStoreDataForProduct(productId) {
  // 1. Fast local read (~10ms) so Facebook/social crawlers never time out
  const local = loadLocalStoreData();
  if (local && local.productsList.some((p) => p && String(p.id) === productId)) {
    return local;
  }

  // 2. Fallback to GitHub only for brand-new products not yet in the deployed bundle
  try {
    const loaded = await loadJsonFromGithub("store-data.json", null);
    if (loaded && loaded.data && Array.isArray(loaded.data.productsList)) {
      return loaded.data;
    }
  } catch (e) {}

  return local || { storeSettings: {}, productsList: [] };
}

function resolveProductImage(prod, origin) {
  const candidates = [];
  if (Array.isArray(prod.images)) {
    for (const img of prod.images) {
      if (img && typeof img === "string" && img.trim()) candidates.push(img.trim());
    }
  }
  if (prod.image && typeof prod.image === "string" && prod.image.trim()) {
    candidates.push(prod.image.trim());
  }

  const ghPrefix = "https://raw.githubusercontent.com/gochaiaseshvili-gif/saiti/main/uploads/";

  for (const raw of candidates) {
    if (raw.startsWith("data:")) continue;
    if (raw.startsWith(ghPrefix)) {
      const fname = raw.slice(ghPrefix.length).split("?")[0];
      if (fname && fs.existsSync(path.join(process.cwd(), "uploads", fname))) {
        return `${origin}/uploads/${encodeURIComponent(fname)}`;
      }
      return raw;
    }
    if (raw.startsWith("http://") || raw.startsWith("https://")) {
      return raw;
    }
    if (raw.startsWith("/")) {
      return `${origin}${raw}`;
    }
    return `${origin}/${raw}`;
  }

  return `${origin}/iyidebaa-logo-1000x1000.png`;
}

function parsePriceValue(raw) {
  if (typeof raw === "number") return Number.isFinite(raw) ? raw : 0;
  if (typeof raw === "string") {
    const cleaned = raw.replace(/[^\d.]/g, "");
    const parsed = Number(cleaned);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

export default async function handler(req, res) {
  const origin = "https://www.iyidebaa.ge";
  const productId = String((req.query && (req.query.product || req.query.id)) || "").trim();
  const ua = String((req.headers && req.headers["user-agent"]) || "");
  const isBot =
    /Googlebot|AdsBot-Google|Google-InspectionTool|Bingbot|YandexBot|DuckDuckBot|Applebot|Baiduspider|Slurp|facebookexternalhit|Facebot|WhatsApp|TelegramBot|Viber|Twitterbot|LinkedInBot|Slackbot|Discordbot/i.test(
      ua
    );

  if (!productId) {
    res.setHeader("Location", `${origin}/`);
    return res.status(302).end();
  }

  const targetUrl = `${origin}/?product=${encodeURIComponent(productId)}`;
  const store = await loadStoreDataForProduct(productId);
  const list = Array.isArray(store.productsList) ? store.productsList : [];
  const prod = list.find((p) => p && String(p.id) === productId);

  if (!prod && !isBot) {
    res.setHeader("Location", `${origin}/`);
    return res.status(302).end();
  }

  const shareUrl = `${origin}/p/${encodeURIComponent(productId)}`;

  const brandName =
    (store.storeSettings && store.storeSettings.brandName) ||
    "იყიდება საინტერესო ნივთები";
  const phone =
    (store.storeSettings && store.storeSettings.phoneDisplay) ||
    "+995 551 58 85 79";

  let title = `${brandName} | iyidebaa.ge`;
  let description = `12-თვიანი გარანტია, ონლაინ განვადება და სწრაფი მიწოდება მთელ საქართველოში • ტელ: ${phone}`;
  let imageUrl = `${origin}/iyidebaa-logo-1000x1000.png`;
  let prodName = brandName;
  let priceNum = 0;
  let fullDesc = description;

  if (prod) {
    const rawNew = parsePriceValue(prod.newPrice);
    const rawOld = parsePriceValue(prod.price);
    priceNum = rawNew > 0 ? rawNew : rawOld;
    const priceText = priceNum > 0 ? `${priceNum} ₾` : "";
    prodName = String(prod.name || "პროდუქტი").trim();
    title = priceText ? `${prodName} — ${priceText} | ${brandName}` : `${prodName} | ${brandName}`;

    const descParts = [];
    if (priceText) descParts.push(`ფასი: ${priceText}`);
    if (prod.shortMeta) descParts.push(String(prod.shortMeta).trim());
    if (prod.description) descParts.push(String(prod.description).replace(/\s+/g, " ").trim().slice(0, 160));
    descParts.push(`ონლაინ განვადება (BOG • TBC • კრედო) • ტელ: ${phone}`);
    description = descParts.filter(Boolean).join(" • ").slice(0, 280);
    fullDesc = String(prod.description || prod.shortMeta || description).replace(/\s+/g, " ").trim();

    imageUrl = resolveProductImage(prod, origin);
  }

  const isIndexableProduct = Boolean(prod && !prod.hidden && priceNum > 0);
  const robotsMeta = !prod
    ? "noindex, nofollow"
    : !isIndexableProduct
      ? "noindex, follow"
      : "index, follow";

  const productSchema = isIndexableProduct
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: prodName,
        image: [imageUrl],
        description: fullDesc.slice(0, 500),
        sku: String(prod.id || productId),
        brand: { "@type": "Brand", name: brandName },
        offers: {
          "@type": "Offer",
          url: shareUrl,
          priceCurrency: "GEL",
          price: String(priceNum),
          availability: prod.outOfStock
            ? "https://schema.org/OutOfStock"
            : "https://schema.org/InStock",
        },
      }
    : null;

  const html = `<!doctype html>
<html lang="ka">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="${robotsMeta}" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  ${prod ? `<link rel="canonical" href="${escapeHtml(shareUrl)}" />` : ""}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${escapeHtml(brandName)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(shareUrl)}" />
  <meta property="og:image" content="${escapeHtml(imageUrl)}" />
  <meta property="og:image:secure_url" content="${escapeHtml(imageUrl)}" />
  <meta property="og:image:width" content="1000" />
  <meta property="og:image:height" content="1000" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(imageUrl)}" />
  ${productSchema ? `<script type="application/ld+json">${JSON.stringify(productSchema)}</script>` : ""}
</head>
<body>
  <main style="font-family:sans-serif;max-width:720px;margin:2rem auto;padding:0 1rem;">
    <h1>${escapeHtml(prodName)}</h1>
    ${priceNum > 0 ? `<p><strong>ფასი: ${priceNum} ₾</strong></p>` : ""}
    <img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(prodName)}" style="max-width:100%;height:auto;" />
    <p>${escapeHtml(fullDesc)}</p>
    <p><a href="${escapeHtml(targetUrl)}">პროდუქტის ნახვა და შეძენა მაღაზიაში</a></p>
  </main>
  ${isBot ? "" : `<script>window.location.replace(${JSON.stringify(targetUrl)});</script>`}
</body>
</html>`;

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Vary", "User-Agent");
  res.setHeader("Cache-Control", "private, no-cache, no-store, must-revalidate");
  if (!isIndexableProduct) {
    res.setHeader("X-Robots-Tag", robotsMeta);
  }
  return res.status(prod ? 200 : 404).send(html);
}
