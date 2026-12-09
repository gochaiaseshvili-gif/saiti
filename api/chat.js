import { loadJsonFromGithub, saveJsonToGithub } from "./bog-pay.js";

const CHAT_FILE = "chat-messages.json";

async function loadChatStore() {
  const loaded = await loadJsonFromGithub(CHAT_FILE, { conversations: {} });
  const data = loaded && loaded.data && typeof loaded.data === "object" ? loaded.data : { conversations: {} };
  if (!data.conversations || typeof data.conversations !== "object") {
    data.conversations = {};
  }
  return { data, sha: loaded.sha || "" };
}

async function saveChatStore(data, sha) {
  // Keep at most 100 most recent conversations to keep file compact & fast
  const entries = Object.values(data.conversations || {}).sort(
    (a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime()
  );
  const trimmed = {};
  for (const conv of entries.slice(0, 100)) {
    if (conv && conv.sessionId) {
      if (Array.isArray(conv.messages) && conv.messages.length > 80) {
        conv.messages = conv.messages.slice(-80);
      }
      trimmed[conv.sessionId] = conv;
    }
  }
  return saveJsonToGithub(
    CHAT_FILE,
    { updatedAt: new Date().toISOString(), conversations: trimmed },
    "Update customer-seller chat messages",
    sha
  );
}

function sortedConversationsList(conversationsMap) {
  return Object.values(conversationsMap || {}).sort(
    (a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime()
  );
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    let body = req.body || {};
    if (typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch (e) {
        body = {};
      }
    }

    const action = String((req.query && req.query.action) || "").toLowerCase().trim();
    const role = String((req.query && req.query.role) || "").toLowerCase().trim();
    const qSessionId = String((req.query && req.query.sessionId) || "").trim();
    const qUserId = String((req.query && req.query.userId) || "").trim();

    // 1. GET /api/chat?role=seller  OR  GET /api/chat?sessionId=...
    if (req.method === "GET") {
      const { data } = await loadChatStore();
      if (role === "seller") {
        return res.status(200).json({
          ok: true,
          conversations: sortedConversationsList(data.conversations),
        });
      }
      let conv = qSessionId ? data.conversations[qSessionId] || null : null;
      if (!conv && qUserId) {
        conv =
          Object.values(data.conversations).find((c) => c && c.userId === qUserId) || null;
      }
      return res.status(200).json({
        ok: true,
        sessionId: (conv && conv.sessionId) || qSessionId || "",
        conversation: conv,
      });
    }

    // 2. DELETE /api/chat/:sessionId
    if (req.method === "DELETE") {
      const targetId = qSessionId || String(body.sessionId || "").trim();
      const { data, sha } = await loadChatStore();
      if (targetId && data.conversations[targetId]) {
        delete data.conversations[targetId];
        await saveChatStore(data, sha);
      }
      return res.status(200).json({
        ok: true,
        conversations: sortedConversationsList(data.conversations),
      });
    }

    // 3. POST /api/chat/read
    if (req.method === "POST" && action === "read") {
      const sessionId = String(body.sessionId || qSessionId || "").trim();
      const readerRole = String(body.readerRole || "seller").toLowerCase().trim();
      const { data, sha } = await loadChatStore();
      const conv = sessionId ? data.conversations[sessionId] : null;
      if (conv) {
        if (readerRole === "seller") {
          conv.unreadForSeller = 0;
        } else {
          conv.unreadForCustomer = 0;
        }
        await saveChatStore(data, sha);
      }
      return res.status(200).json({
        ok: true,
        conversation: conv || null,
        conversations: sortedConversationsList(data.conversations),
      });
    }

    // 4. POST /api/chat/message (or default POST /api/chat)
    if (req.method === "POST") {
      const sender = String(body.sender || "customer").toLowerCase().trim() === "seller" ? "seller" : "customer";
      const text = String(body.text || "").trim().slice(0, 2000);
      const mediaData = typeof body.mediaData === "string" && body.mediaData.length < 400000 ? body.mediaData : "";
      const mediaType = String(body.mediaType || "").trim();

      if (!text && !mediaData) {
        return res.status(400).json({ ok: false, error: "შეტყობინება ცარიელია." });
      }

      const sessionId =
        String(body.sessionId || qSessionId || "").trim() ||
        `chat_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

      const { data, sha } = await loadChatStore();
      const nowIso = new Date().toISOString();

      let conv = data.conversations[sessionId];
      if (!conv) {
        conv = {
          sessionId,
          userId: body.userId || "",
          customerName: String(body.customerName || "მომხმარებელი").trim(),
          customerPhone: String(body.customerPhone || "").trim(),
          customerEmail: String(body.customerEmail || "").trim(),
          customerAvatar: String(body.customerAvatar || "").trim(),
          productId: body.productId || "",
          productName: body.productName || "",
          unreadForSeller: 0,
          unreadForCustomer: 0,
          createdAt: nowIso,
          updatedAt: nowIso,
          messages: [],
        };
        data.conversations[sessionId] = conv;
      }

      if (sender === "customer") {
        if (body.customerName && String(body.customerName).trim()) conv.customerName = String(body.customerName).trim();
        if (body.customerPhone && String(body.customerPhone).trim()) conv.customerPhone = String(body.customerPhone).trim();
        if (body.productName) conv.productName = String(body.productName).trim();
        if (body.productId) conv.productId = String(body.productId).trim();
        conv.unreadForSeller = (Number(conv.unreadForSeller) || 0) + 1;
      } else {
        conv.unreadForSeller = 0;
        conv.unreadForCustomer = (Number(conv.unreadForCustomer) || 0) + 1;
      }

      const msg = {
        id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        sender,
        senderName: String(
          body.senderName || (sender === "seller" ? "გოჩა (გამყიდველი)" : conv.customerName || "მომხმარებელი")
        ).trim(),
        text,
        ...(mediaData ? { mediaUrl: mediaData, mediaType: mediaType || "image" } : {}),
        productId: body.productId || "",
        productName: body.productName || "",
        createdAt: nowIso,
      };

      if (!Array.isArray(conv.messages)) conv.messages = [];
      conv.messages.push(msg);
      conv.updatedAt = nowIso;

      await saveChatStore(data, sha);

      return res.status(200).json({
        ok: true,
        sessionId,
        message: msg,
        conversation: conv,
        conversations: sortedConversationsList(data.conversations),
      });
    }

    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err && err.message ? err.message : "Chat server error",
    });
  }
}
