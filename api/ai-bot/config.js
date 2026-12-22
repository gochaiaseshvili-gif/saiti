// Serverless fallback for /api/ai-bot/config (prevents 404 on Vercel static/serverless deploys).
const DEFAULT_AI_BOT_CONFIG = {
  enabled: false,
  mode: "off",
  sellerAway: false,
  universalGeminiMode: false,
  botName: "💬 ონლაინ ჩატი",
  greetingMessage:
    "გამარჯობა! მე ვარ მაღაზია „იყიდება საინტერესო ნივთები“-ს ხელოვნური ინტელექტის ასისტენტი. გოჩა ამ წუთას საიტზე არ იმყოფება, თუმცა მე შემიძლია გაგცეთ ზუსტი პასუხი ნებისმიერ პროდუქტზე, ფასზე, მიწოდებასა და გარანტიაზე!",
  customInstructions:
    "მაღაზიის სახელია „იყიდება საინტერესო ნივთები“ (iyidebaa.ge). მფლობელი და საკონტაქტო პირია გოჩა, ტელეფონი / WhatsApp / Viber: +995 551 58 85 79.\n" +
    "ჩვენ ვყიდით პროფესიონალურ კარაოკე დინამიკებს, LiFePO4 სოლარ გენერატორებს, დასაკეც მზის პანელებს და სცენის აპარატურას.\n" +
    "მიწოდება თბილისში ხდება იმავე დღეს, ხოლო რეგიონებში — 24-48 საათში.\n" +
    "ყველა პროდუქტზე ვრცელდება 12-თვიანი ოფიციალური გარანტია და განვადება (BOG, TBC, Credo).",
  qaPairs: [],
};

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET") {
    return res.status(200).json({
      ok: true,
      config: DEFAULT_AI_BOT_CONFIG,
      sellerOnline: false,
    });
  }
  if (req.method === "POST") {
    let body = req.body || {};
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch (e) {
        body = {};
      }
    }
    const merged = {
      ...DEFAULT_AI_BOT_CONFIG,
      ...(typeof body.enabled === "boolean" ? { enabled: body.enabled } : {}),
      ...(body.mode === "always" || body.mode === "when_away" || body.mode === "off"
        ? { mode: body.mode }
        : {}),
      ...(typeof body.sellerAway === "boolean" ? { sellerAway: body.sellerAway } : {}),
      ...(typeof body.universalGeminiMode === "boolean"
        ? { universalGeminiMode: body.universalGeminiMode }
        : {}),
      ...(typeof body.botName === "string" ? { botName: body.botName } : {}),
      ...(typeof body.greetingMessage === "string" ? { greetingMessage: body.greetingMessage } : {}),
      ...(typeof body.customInstructions === "string"
        ? { customInstructions: body.customInstructions }
        : {}),
      ...(Array.isArray(body.qaPairs) ? { qaPairs: body.qaPairs } : {}),
    };
    return res.status(200).json({
      ok: true,
      config: merged,
      sellerOnline: !merged.sellerAway,
    });
  }
  return res.status(405).json({ ok: false, error: "Method not allowed" });
}
