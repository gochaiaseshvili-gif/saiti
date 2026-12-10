import { loadJsonFromGithub, saveJsonToGithub } from "./bog-pay.js";

const USERS_FILE = "users-data.json";
const CHAT_FILE = "chat-messages.json";

async function loadUsersStore() {
  const loaded = await loadJsonFromGithub(USERS_FILE, { users: {} });
  const data = loaded && loaded.data && typeof loaded.data === "object" ? loaded.data : { users: {} };
  if (!data.users || typeof data.users !== "object") {
    data.users = {};
  }
  return { data, sha: loaded.sha || "" };
}

async function saveUsersStore(data, sha) {
  try {
    return await saveJsonToGithub(
      USERS_FILE,
      { updatedAt: new Date().toISOString(), users: data.users || {} },
      "Update registered users",
      sha
    );
  } catch (err) {
    console.warn("saveUsersStore warning:", err && err.message ? err.message : err);
    return { ok: false };
  }
}

async function loadChatStore() {
  const loaded = await loadJsonFromGithub(CHAT_FILE, { conversations: {} });
  const data = loaded && loaded.data && typeof loaded.data === "object" ? loaded.data : { conversations: {} };
  if (!data.conversations || typeof data.conversations !== "object") {
    data.conversations = {};
  }
  return { data, sha: loaded.sha || "" };
}

async function saveChatStore(data, sha) {
  try {
    return await saveJsonToGithub(
      CHAT_FILE,
      { updatedAt: new Date().toISOString(), conversations: data.conversations || {} },
      "Update customer-seller chat messages",
      sha
    );
  } catch (err) {
    console.warn("saveChatStore warning:", err && err.message ? err.message : err);
    return { ok: false };
  }
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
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

    if (req.method === "GET" && action === "config") {
      return res.status(200).json({
        ok: true,
        googleClientId: String(process.env.GOOGLE_CLIENT_ID || "").trim(),
        facebookAppId: String(process.env.FACEBOOK_APP_ID || "").trim(),
        facebookLive: String(process.env.FACEBOOK_APP_LIVE || "").toLowerCase().trim() === "true",
      });
    }

    if (req.method === "POST" && action === "logout") {
      return res.status(200).json({ ok: true });
    }

    if (req.method === "POST" && action === "update-profile") {
      const { userId, name, phone, email } = body || {};
      if (!userId) {
        return res.status(400).json({ ok: false, error: "userId is required" });
      }
      const { data: usersData, sha: usersSha } = await loadUsersStore();
      const user = usersData.users[userId];
      if (!user) {
        return res.status(200).json({
          ok: true,
          user: {
            id: userId,
            name: String(name || "მომხმარებელი").trim(),
            phone: String(phone || "").trim(),
            email: String(email || "").trim().toLowerCase(),
          },
        });
      }
      if (name && String(name).trim()) user.name = String(name).trim();
      if (phone !== undefined) user.phone = String(phone).trim();
      if (email !== undefined) user.email = String(email).trim().toLowerCase();
      usersData.users[userId] = user;
      await saveUsersStore(usersData, usersSha);
      return res.status(200).json({ ok: true, user });
    }

    if (req.method === "POST" && (action === "social-login" || !action)) {
      const {
        provider = "google",
        socialId,
        name,
        email,
        phone,
        avatar,
        currentSessionId,
        localMessages,
      } = body || {};

      const extraMsgs = Array.isArray(localMessages) ? localMessages : [];

      const cleanProvider = ["google", "facebook", "apple", "whatsapp", "email", "phone", "social"].includes(provider)
        ? provider
        : "google";
      const cleanEmail = String(email || "").trim().toLowerCase();
      const cleanPhone = String(phone || "").trim();
      const cleanSocialId = String(socialId || "").trim();
      const cleanName =
        String(name || "").trim() || (cleanEmail ? cleanEmail.split("@")[0] : "მომხმარებელი");
      const cleanSessionId = String(currentSessionId || "").trim();

      const defaultAvatar =
        cleanProvider === "google"
          ? "https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png"
          : cleanProvider === "facebook"
            ? "https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg"
            : `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(cleanName)}&backgroundColor=7c3aed`;

      const cleanAvatar = String(avatar || "").trim() || defaultAvatar;

      const [{ data: usersData, sha: usersSha }, { data: chatData, sha: chatSha }] = await Promise.all([
        loadUsersStore(),
        loadChatStore(),
      ]);

      let user = Object.values(usersData.users).find((u) => {
        if (!u) return false;
        if (cleanEmail && u.email && u.email.toLowerCase() === cleanEmail) return true;
        if (cleanPhone && u.phone && u.phone === cleanPhone) return true;
        if (cleanSocialId && u.socialId && u.socialId === cleanSocialId && u.socialProvider === cleanProvider) return true;
        return false;
      });

      const nowIso = new Date().toISOString();

      if (user) {
        user.lastLoginAt = nowIso;
        if (cleanName && (!user.name || user.name === "მომხმარებელი")) user.name = cleanName;
        if (cleanPhone && !user.phone) user.phone = cleanPhone;
        if (cleanEmail && !user.email) user.email = cleanEmail;
        if (cleanAvatar && (!user.avatar || user.avatar.includes("dicebear"))) user.avatar = cleanAvatar;

        const masterSessionId = user.sessionId || cleanSessionId || `sess_${Date.now()}`;
        user.sessionId = masterSessionId;

        let masterConv = chatData.conversations[masterSessionId];
        if (!masterConv) {
          masterConv = {
            sessionId: masterSessionId,
            userId: user.id,
            customerName: user.name,
            customerPhone: user.phone,
            customerEmail: user.email,
            customerAvatar: user.avatar,
            socialProvider: user.socialProvider,
            updatedAt: nowIso,
            unreadForSeller: 0,
            unreadForCustomer: 0,
            messages: [],
          };
          chatData.conversations[masterSessionId] = masterConv;
        } else {
          masterConv.userId = user.id;
          masterConv.customerName = user.name;
          if (user.phone) masterConv.customerPhone = user.phone;
          if (user.email) masterConv.customerEmail = user.email;
          if (user.avatar) masterConv.customerAvatar = user.avatar;
          masterConv.socialProvider = user.socialProvider;
        }

        if (!Array.isArray(masterConv.messages)) masterConv.messages = [];
        const existingIds = new Set(masterConv.messages.map((m) => m.id));

        if (cleanSessionId && cleanSessionId !== masterSessionId && chatData.conversations[cleanSessionId]) {
          const anonConv = chatData.conversations[cleanSessionId];
          for (const msg of anonConv.messages || []) {
            if (msg && !existingIds.has(msg.id)) {
              masterConv.messages.push(msg);
              existingIds.add(msg.id);
            }
          }
          masterConv.unreadForSeller = Math.max(
            Number(masterConv.unreadForSeller) || 0,
            Number(anonConv.unreadForSeller) || 0
          );
          if (anonConv.productId && !masterConv.productId) masterConv.productId = anonConv.productId;
          if (anonConv.productName && !masterConv.productName) masterConv.productName = anonConv.productName;
          masterConv.updatedAt = nowIso;
          delete chatData.conversations[cleanSessionId];
        }

        for (const msg of extraMsgs) {
          if (msg && msg.id && !existingIds.has(msg.id)) {
            masterConv.messages.push(msg);
            existingIds.add(msg.id);
          }
        }
        masterConv.messages.sort(
          (a, b) => new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime()
        );

        usersData.users[user.id] = user;
        await saveUsersStore(usersData, usersSha);
        await saveChatStore(chatData, chatSha);

        return res.status(200).json({
          ok: true,
          user,
          conversation: masterConv,
          merged: Boolean(cleanSessionId && cleanSessionId !== masterSessionId),
        });
      }

      const newUserId = `usr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const targetSessionId = cleanSessionId || `sess_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

      user = {
        id: newUserId,
        name: cleanName,
        email: cleanEmail || undefined,
        phone: cleanPhone || undefined,
        avatar: cleanAvatar,
        socialProvider: cleanProvider,
        socialId: cleanSocialId || undefined,
        sessionId: targetSessionId,
        createdAt: nowIso,
        lastLoginAt: nowIso,
      };

      usersData.users[newUserId] = user;

      let conv = chatData.conversations[targetSessionId];
      if (!conv) {
        conv = {
          sessionId: targetSessionId,
          userId: newUserId,
          customerName: user.name,
          customerPhone: user.phone,
          customerEmail: user.email,
          customerAvatar: user.avatar,
          socialProvider: user.socialProvider,
          updatedAt: nowIso,
          unreadForSeller: 0,
          unreadForCustomer: 0,
          messages: [],
        };
        chatData.conversations[targetSessionId] = conv;
      } else {
        conv.userId = newUserId;
        conv.customerName = user.name;
        if (user.phone) conv.customerPhone = user.phone;
        if (user.email) conv.customerEmail = user.email;
        conv.customerAvatar = user.avatar;
        conv.socialProvider = user.socialProvider;
      }

      if (!Array.isArray(conv.messages)) conv.messages = [];
      const existingNewIds = new Set(conv.messages.map((m) => m.id));
      for (const msg of extraMsgs) {
        if (msg && msg.id && !existingNewIds.has(msg.id)) {
          conv.messages.push(msg);
          existingNewIds.add(msg.id);
        }
      }
      conv.messages.sort(
        (a, b) => new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime()
      );

      await saveUsersStore(usersData, usersSha);
      await saveChatStore(chatData, chatSha);

      return res.status(200).json({
        ok: true,
        user,
        conversation: conv,
        isNew: true,
      });
    }

    return res.status(405).json({ ok: false, error: "Method not allowed" });
  } catch (err) {
    console.error("Error in /api/auth:", err);
    return res.status(500).json({ ok: false, error: "Social authentication failed" });
  }
}
