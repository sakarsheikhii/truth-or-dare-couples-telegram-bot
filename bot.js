import { normalTruthCouples } from './couples_normal_truth.js';
import { normalDareCouples } from './couples_normal_dare.js';
import { spicyTruthCouples } from './couples_spicy_truth.js';
import { spicyDareCouples } from './couples_spicy_dare.js';
import { friendsTruth } from './friends_truth.js';
import { friendsDare } from './friends_dare.js';

// --- Esm Famil Constants ---
const ESM_CATEGORIES = ["Name (اسم)", "City (شهر)", "Fruit (میوه)", "Animal (حیوان)", "Object (اشیا)"];
const ESM_LETTERS_FA = ["الف", "ب", "پ", "ت", "ج", "چ", "ح", "خ", "د", "ر", "ز", "س", "ش", "ص", "ط", "ع", "ف", "ق", "ک", "گ", "ل", "م", "ن", "و", "ه", "ی"];
const ESM_LETTERS_EN = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "R", "S", "T", "V", "W"];

// 💎 Premium Animated Emojis Dictionary (Your Full Custom Collection)
const PREMIUM_EMOJIS = {
  // --- Core Game Emojis ---
  ticket: '<tg-emoji emoji-id="5926993081080487226">🎫</tg-emoji>',
  star: '<tg-emoji emoji-id="5924724831542059053">⭐️</tg-emoji>',
  truth_n: '<tg-emoji emoji-id="5395689060876426750">😇</tg-emoji>', 
  truth_s: '<tg-emoji emoji-id="5373098778439982772">😈</tg-emoji>',
  dare_n: '<tg-emoji emoji-id="6287439449664000621">🎯</tg-emoji>',
  dare_s: '<tg-emoji emoji-id="5402406965252989103">🔥</tg-emoji>',
  spin: '<tg-emoji emoji-id="5384466886857614542">🔄</tg-emoji>',
  masks: '<tg-emoji emoji-id="5238117005822811752">🎭</tg-emoji>',
  joystick: '<tg-emoji emoji-id="5213430392798851273">🎮</tg-emoji>',
  
  // --- UI & Navigation ---
  profile: '<tg-emoji emoji-id="5258011929993026890">👤</tg-emoji>',
  link: '<tg-emoji emoji-id="5926760255198338499">🔗</tg-emoji>',
  gift_box: '<tg-emoji emoji-id="5269539162654010758">🎁</tg-emoji>',
  phone_btn: '<tg-emoji emoji-id="5472201536727686043">📞</tg-emoji>',
  writing: '<tg-emoji emoji-id="5258500400918587241">✍️</tg-emoji>',
  check: '<tg-emoji emoji-id="5298780919207844086">✅</tg-emoji>',
  cross: '<tg-emoji emoji-id="5472267631979405211">🚫</tg-emoji>',
  alert: '<tg-emoji emoji-id="5285139029333919650">❗️</tg-emoji>',
  thumbs_up: '<tg-emoji emoji-id="5413482938585063042">👍</tg-emoji>',
  thumbs_down: '<tg-emoji emoji-id="5409023834818878389">👎</tg-emoji>',
  signal: '<tg-emoji emoji-id="5936283554903233031">📶</tg-emoji>',
  green_circle: '<tg-emoji emoji-id="5848290240627740402">🟢</tg-emoji>',
  globe: '<tg-emoji emoji-id="5388658581664993142">🌐</tg-emoji>',
  top: '<tg-emoji emoji-id="5388824676640264285">🔝</tg-emoji>',
  
  // --- Rewards & Leaderboards ---
  trophy: '<tg-emoji emoji-id="5424767999515040992">🏆</tg-emoji>',
  crown: '<tg-emoji emoji-id="5231256405452793159">👸</tg-emoji>',
  medal: '<tg-emoji emoji-id="5409079342976223333">🎖️</tg-emoji>',
  gem: '<tg-emoji emoji-id="5911011430462660769">💎</tg-emoji>',
  money: '<tg-emoji emoji-id="5415594207068822547">🤑</tg-emoji>',
  party: '<tg-emoji emoji-id="5472126915965885784">🥳</tg-emoji>',
  
  // --- Time & Status ---
  hourglass: '<tg-emoji emoji-id="5399850755337240950">⏳</tg-emoji>',
  stopwatch: '<tg-emoji emoji-id="5262540380301191210">⏱️</tg-emoji>',
  calendar: '<tg-emoji emoji-id="5472100751025118421">📆</tg-emoji>',
  ballot: '<tg-emoji emoji-id="5837134496868077492">🗳️</tg-emoji>',
  
  // --- Social & Fun ---
  heart_red: '<tg-emoji emoji-id="5791862758429429329">❤️</tg-emoji>',
  heart_orange: '<tg-emoji emoji-id="5469965211681185942">🧡</tg-emoji>',
  thought: '<tg-emoji emoji-id="5368414803071081408">🤔</tg-emoji>',
  dove: '<tg-emoji emoji-id="6039806517438319739">🕊</tg-emoji>',
  smile: '<tg-emoji emoji-id="5384068292417690842">😁</tg-emoji>',
  bear: '<tg-emoji emoji-id="5289761157173775507">🧸</tg-emoji>',
  kiss: '<tg-emoji emoji-id="5384369627323177947">😘</tg-emoji>',
  love: '<tg-emoji emoji-id="5364143080138086138">😍</tg-emoji>',
  cool: '<tg-emoji emoji-id="5386399931378440814">😎</tg-emoji>',
  heart_box: '<tg-emoji emoji-id="5192879906295397710">💝</tg-emoji>',
  sus: '<tg-emoji emoji-id="5256161284419761757">🤨</tg-emoji>',
  // --- Fallbacks ---
  silver: '<tg-emoji emoji-id="5926748242174812702">🥈</tg-emoji>',
  bronze: '<tg-emoji emoji-id="5924582483440966662">🥉</tg-emoji>',
  siren: '<tg-emoji emoji-id="5222453530677225961">🚨</tg-emoji>',
  robot: '🤖',
  coffee: '<tg-emoji emoji-id="5163522967308599875">☕️</tg-emoji>',
  glow_star: '🌟',
  gift: '<tg-emoji emoji-id="5269539162654010758">🎁</tg-emoji>',
  gold: '🥇'
};
const SPAM_THRESHOLD = 1500; 

// Helper to extract raw emoji ID from your HTML dictionary
function getEmojiId(emojiStr) {
  if (!emojiStr) return undefined;
  const match = emojiStr.match(/emoji-id="(\d+)"/);
  return match ? match[1] : undefined;
}

// Localization Helper function
function t(lang, en, fa) {
  return lang === "fa" ? fa : en;
}

// 🛡️ Safe Name Formatter: Prevents English names from breaking Farsi RTL layout
function sn(name) {
  if (!name) return "";
  return '\u2068' + name + '\u2069'; 
}

// 🌟 NEW: Premium Emoji & HTML Formatting Parser
function entitiesToHtml(text, entities) {
    if (!text) return "";
    if (!entities || !entities.length) return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    let result = "";
    let lastIndex = 0;
    // Sort entities so we process the string left to right
    const sorted = [...entities].sort((a, b) => a.offset - b.offset);
    
    for (const ent of sorted) {
        if (ent.offset < lastIndex) continue; // Skip overlaps
        result += text.substring(lastIndex, ent.offset).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        let entText = text.substring(ent.offset, ent.offset + ent.length).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        
        switch (ent.type) {
            case "bold": result += `<b>${entText}</b>`; break;
            case "italic": result += `<i>${entText}</i>`; break;
            case "underline": result += `<u>${entText}</u>`; break;
            case "strikethrough": result += `<s>${entText}</s>`; break;
            case "code": result += `<code>${entText}</code>`; break;
            case "pre": result += `<pre>${entText}</pre>`; break;
            case "text_link": result += `<a href="${ent.url}">${entText}</a>`; break;
            case "custom_emoji": result += `<tg-emoji emoji-id="${ent.custom_emoji_id}">${entText}</tg-emoji>`; break;
            default: result += entText; break;
        }
        lastIndex = ent.offset + ent.length;
    }
    result += text.substring(lastIndex).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return result;
}

function getGaKeyboard(userId, sponsors, gaText, env, requiredChannels = [], userLang = "all") {
  const botUser = env.BOT_USERNAME || "TruthDareCouplesbot";
  const inviteLink = `https://t.me/${botUser}?start=ref_${userId}`;
  
  // Dynamically grab the very first line of your giveaway text (the title)
  const dynamicTitle = gaText ? gaText.split('\n')[0].replace(/\\_/g, "_") : "🎉 Massive Giveaway!";
  const shareText = `${dynamicTitle}\n\nJoin through my link below to enter the giveaway and get free tickets! 👇`;
  
  const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(inviteLink)}&text=${encodeURIComponent(shareText)}`;
  
  let kb = [
    [{ text: "Invite 1 Friend = 1 Ticket", url: shareUrl, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.ticket) }]
  ];

  const addedLinks = new Set();
  const addBtn = (text, link) => {
    let cleanLink = link.startsWith("http") ? link : `https://t.me/${link.replace("@", "")}`;
    if (!addedLinks.has(cleanLink)) {
      addedLinks.add(cleanLink);
      kb.push([{ text: text, url: cleanLink, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.link) }]);
    }
  };

  if (sponsors && typeof sponsors === "string") {
    addBtn("Join Sponsor / عضویت در کانال", sponsors);
  } else if (Array.isArray(sponsors)) {
    sponsors.forEach((link, index) => {
      addBtn(`Join Sponsor ${index + 1} / اسپانسر ${index + 1}`, link);
    });
  }
  
  // Automatically pull all global required channels into the giveaway buttons!
  if (requiredChannels && Array.isArray(requiredChannels)) {
    requiredChannels.forEach((ch) => {
      if (!ch) return;
      let cId = typeof ch === 'string' ? ch : ch.id;
      let cLang = typeof ch === 'string' ? "all" : (ch.lang || "all");
      
      if (cLang === "all" || cLang === userLang) {
        let displayName = cId.startsWith("@") ? cId : "Sponsor";
        addBtn(`✨ Join ${displayName}`, cId);
      }
    });
  }

  return { inline_keyboard: kb };
}
function getMenu(lang) {
  return {
    keyboard: [
      [
        { text: t(lang, "Random Match", "چت ناشناس"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.masks) }, 
        { text: t(lang, "Play Turn", "بازی نوبتی"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.spin) }
      ],
      [
        { text: t(lang, "Play in Group", "بازی در گروه"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.party) }, 
        { text: t(lang, "Play in Private (DM)", "بازی در پی‌وی"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.heart_box) }
      ],
      [
        { text: t(lang, "My Anonymous Link", "لینک پیام ناشناس من"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.link) }
      ], 
      [
        { text: t(lang, "Giveaway Tickets", "تیکت‌های قرعه‌کشی"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.ticket) }, 
        { text: t(lang, "My Profile", "پروفایل من"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) }
      ],
      [
        { text: t(lang, "Support & Ads", "پشتیبانی و تبلیغات"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.gem) }, 
        { text: t(lang, "Change Language", "تغییر زبان"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.globe) } 
      ]
    ],
    resize_keyboard: true,
    is_persistent: true
  };
}

function getMatchMenu(lang) {
  return {
    keyboard: [
      [
        { text: t(lang, "End Chat", "پایان چت"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }
      ],
      [
        { text: t(lang, "Partner Profile", "پروفایل هم‌صحبت"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) }, 
        { text: t(lang, "Add Friend", "افزودن دوست"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.thumbs_up) }
      ],
      [
        { text: t(lang, "🎲 Truth or Dare", "🎲 جرعت یا حقیقت"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.masks) },
        { text: t(lang, "❌⭕️ Tic-Tac-Toe", "❌⭕️ بازی دوز"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.joystick) }
      ],
      [
        { text: t(lang, "📝 Esm Famil", "📝 اسم فامیل"), icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.writing) }
      ]
    ],
    resize_keyboard: true
  };
}

// 🌟 SMART DATABASE WRAPPER: Routes User Data to D1 (SQLite) and Games to KV 🌟
function wrapDB(env) {
  const originalKV = env.COUPLES_KV;
  return {
    async get(key) {
      if (key.startsWith("user:")) {
        const id = key.replace("user:", "");
        try {
          const stmt = await env.DB.prepare("SELECT data FROM users WHERE id = ?").bind(id).first();
          if (stmt && stmt.data) return stmt.data;
          
          const kvData = await originalKV.get(key);
          if (kvData) {
            await env.DB.prepare("INSERT OR REPLACE INTO users (id, data) VALUES (?, ?)").bind(id, kvData).run();
            return kvData;
          }
        } catch (err) { return await originalKV.get(key); }
        return null;
      }
      return originalKV.get(key);
    },
    async put(key, value, options) {
      if (key.startsWith("user:")) {
        const id = key.replace("user:", "");
        try {
          // 1. Write to D1 (Primary Save - No Limits)
          await env.DB.prepare("INSERT OR REPLACE INTO users (id, data) VALUES (?, ?)").bind(id, value).run();
        } catch (err) { console.error("D1 Write Error:", err); }
        
        // 2. Write to KV Safely (Ignores 429 Limit Errors to prevent crashes)
        try { return await originalKV.put(key, value, options); } catch (e) { return; }
      }
      try { return await originalKV.put(key, value, options); } catch (e) { return; }
    },
    async delete(key) {
      if (key.startsWith("user:")) {
        const id = key.replace("user:", "");
        try {
          await env.DB.prepare("DELETE FROM users WHERE id = ?").bind(id).run();
        } catch (err) { console.error("D1 Delete Error:", err); }
        try { return await originalKV.delete(key); } catch (e) { return; }
      }
      try { return await originalKV.delete(key); } catch (e) { return; }
    },
    async list(options) {
      return originalKV.list(options);
    }
  };
}
export default {
 async fetch(request, rawEnv, ctx) { 
    // 💉 Create a safe clone of the environment so we don't have to rename 100 variables
    const env = Object.create(rawEnv);
    env.COUPLES_KV = rawEnv.DB ? wrapDB(rawEnv) : rawEnv.COUPLES_KV;

    if (request.method !== "POST") return new Response("OK", { status: 200 });
    const reqSecret = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
    if (env.SECRET_TOKEN && reqSecret !== env.SECRET_TOKEN) return new Response("Unauthorized", { status: 403 });

    try {
      const update = await request.json();
      
      // 0. Track Users Blocking the Bot & Alert Admin
      if (update.my_chat_member) {
        if (update.my_chat_member.new_chat_member.status === "kicked") {
          ctx.waitUntil(incrementStat("blocks", env));
          const uid = update.my_chat_member.from.id;
          let uStr = await env.COUPLES_KV.get(`user:${uid}`);
          
          if (uStr) {
             let u = JSON.parse(uStr);
             u.botBlocked = true;
             await env.COUPLES_KV.put(`user:${uid}`, JSON.stringify(u));

             // 🚨 Send instant notification to Admin to message them personally
            /* if (env.ADMIN_ID) {
               const adminId = env.ADMIN_ID.split(",")[0].trim();
               const usernameStr = u.username ? `@${u.username}` : "No username";
               const profileLink = u.username ? `https://t.me/${u.username}` : `tg://user?id=${u.id}`;
               
               ctx.waitUntil(sendTelegram("sendMessage", {
                 chat_id: adminId,
                 text: `<blockquote>${PREMIUM_EMOJIS.siren} <b>User Just Blocked the Bot!</b>\n\n` +
                       `• Name: <b>${sn(u.name || "Unknown")}</b>\n` +
                       `• ID: <code>${u.id}</code>\n` +
                       `• Username: ${usernameStr}\n\n` +
                       `👉 <a href="${profileLink}">Click here to message them personally</a></blockquote>`,
                 parse_mode: "HTML",
                 disable_web_page_preview: true
               }, env));
             } */
          }
        }
        return new Response("OK", { status: 200 });
      }
      // 1. Handle Telegram Stars Pre-Checkout
      if (update.pre_checkout_query) {
        await fetch(`https://api.telegram.org/bot${env.TOKEN}/answerPreCheckoutQuery`, {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pre_checkout_query_id: update.pre_checkout_query.id, ok: true })
        });
        return new Response("OK", { status: 200 });
      }
      
      let userId = null;
      let chatId = null;
      let username = null;

      // 🌟 MAGIC TRICK: If someone messages your PV, map it so the bot can read it
      if (update.business_message) update.message = update.business_message;

      if (update.message) {
        userId = update.message.from.id;
        chatId = update.message.chat.id;
        username = update.message.from.username;
      } else if (update.callback_query) {
        userId = update.callback_query.from.id;
        username = update.callback_query.from.username;
        if (update.callback_query.message) chatId = update.callback_query.message.chat.id;
      } else if (update.inline_query) {
        userId = update.inline_query.from.id;
        username = update.inline_query.from.username;
      }

      if (!userId) return new Response("OK", { status: 200 });

      if (await checkSpam(userId, env)) return new Response("OK", { status: 200 }); 

      // Initialize Profile
      let user = null;
      const userStr = await env.COUPLES_KV.get(`user:${userId}`);
      if (userStr) {
        user = JSON.parse(userStr);
        if (!user.language) user.language = "en"; 
        if (!user.pendingRequests) user.pendingRequests = []; 
        
        let needsUpdate = false;
        // Track Daily Active Users (Counts them only once per day)
        const todayStr = new Date().toISOString().split('T')[0];
        if (user.lastActiveDay !== todayStr) {
            user.lastActiveDay = todayStr;
            needsUpdate = true;
            ctx.waitUntil(incrementStat("active_users", env));
        }
        if (username && user.username !== username) {
            user.username = username;
            needsUpdate = true;
        }

        // 🔓 Reset block status if they are interacting with the bot again
        if (user.botBlocked) {
            user.botBlocked = false;
            needsUpdate = true;
        }
        
        // 🔄 AUTO-CONVERT POINTS TO TICKETS
        if (user.points >= 100) {
            let convertedTickets = Math.floor(user.points / 100);
            user.giveawayTickets = (user.giveawayTickets || 0) + convertedTickets;
            user.points = user.points % 100;
            needsUpdate = true;
        }
        
        if (needsUpdate) {
            await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
        }
      } else {
        user = { 
          id: userId, username: username || null, language: null, name: "", age: "", gender: "", 
          state: "REG_LANG", adminState: null, matchId: null, referredBy: null, pendingAnon: null,
          strikes: 0, bannedUntil: 0, reputation: 0, friends: [], blocked: [], pendingRequests: [], 
          invites: 0, purchasedTickets: 0, rulesAccepted: false,
          points: 0, giveawayTickets: 0, hasChatted: false, lastMatchReward: 0
        };
        if (update.message && update.message.text && update.message.text.startsWith("/start")) {
          const startArg = update.message.text.split(" ")[1];
          if (startArg && startArg.startsWith("ref_")) {
            const refId = startArg.split("_")[1];
            if (refId && refId !== userId.toString()) user.referredBy = refId;
          } else if (startArg && startArg.startsWith("anon_")) {
            const targetId = startArg.split("_")[1];
            if (targetId && targetId !== userId.toString()) user.pendingAnon = targetId;
          }
        }
        
        await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));

       // 🚨 Notify Admin about the new user!
        if (env.ADMIN_ID) {
          const admins = env.ADMIN_ID.split(",").map(id => id.trim());
          const fromData = update.message ? update.message.from : (update.callback_query ? update.callback_query.from : {});
          const firstName = fromData.first_name ? entitiesToHtml(fromData.first_name, []) : "Unknown";
          const safeUsername = username ? `@${username}` : "<i>No username</i>";
          
          for (const adminId of admins) {
            ctx.waitUntil(sendTelegram("sendMessage", {
              chat_id: adminId, 
              text: `<blockquote>🆕 <b>New User Started the Bot!</b>\n\n<b>Name:</b> ${firstName}\n<b>ID:</b> <code>${userId}</code>\n<b>Username:</b> ${safeUsername}\n👉 <a href="tg://user?id=${userId}">View Profile</a></blockquote>`,
              parse_mode: "HTML"
            }, env));
          }
        }
      }

      // 2. Handle Successful Stars Payment
      if (update.message && update.message.successful_payment) {
        // Read the exact payload you sent during the invoice creation!
        const payload = update.message.successful_payment.invoice_payload;
        let pointsToGive = 500; // Default fallback
        
        // If you add more packages later, you can read them here:
        // if (payload.startsWith("points_1000_")) pointsToGive = 1000;
        
        user.points = (user.points || 0) + pointsToGive;
        
        // 🔄 Auto-convert purchased points to tickets instantly
        if (user.points >= 100) {
            let convertedTickets = Math.floor(user.points / 100);
            user.giveawayTickets = (user.giveawayTickets || 0) + convertedTickets;
            user.points = user.points % 100;
        }
        
        await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
        await sendTelegram("sendMessage", { 
          chat_id: chatId, 
          text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.party} <b>Payment received!</b>\n500 Points have been added to your account.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.party} <b>پرداخت با موفقیت انجام شد!</b>\n۵۰۰ امتیاز به حساب شما اضافه شد.</blockquote>`), 
          parse_mode: "HTML" 
        }, env);
        return new Response("OK", { status: 200 });
      }

      if (user.bannedUntil && user.bannedUntil > Date.now()) {
        const hoursLeft = Math.ceil((user.bannedUntil - Date.now()) / (1000 * 60 * 60));
        if (update.message) await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language || "en", `<blockquote>${PREMIUM_EMOJIS.siren} <b>You are banned</b> for violating platform rules. Your ban expires in ${hoursLeft} hours.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.siren} <b>شما مسدود شده‌اید</b>. زمان باقی‌مانده: ${hoursLeft} ساعت.</blockquote>`), parse_mode: "HTML" }, env);
        return new Response("OK", { status: 200 });
      }

      const isAdmin = env.ADMIN_ID && env.ADMIN_ID.split(",").includes(userId.toString());

      const isMaintenance = await env.COUPLES_KV.get("maintenance_mode") === "true";
      if (isMaintenance && !isAdmin) {
        if (update.message) {
          await sendTelegram("sendMessage", { 
            chat_id: chatId, 
            text: t(user.language || "en", `<blockquote>${PREMIUM_EMOJIS.robot} <b>Bot Under Maintenance</b>\n\nWe are upgrading our servers to make the experience better. Please check back shortly!</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.robot} <b>ربات در دست تعمیر است</b>\n\nدر حال به‌روزرسانی سرورها برای بهبود کیفیت بازی هستیم. لطفاً به‌زودی دوباره تلاش کنید!</blockquote>`), 
            parse_mode: "HTML" 
          }, env);
        }
        return new Response("OK", { status: 200 });
      }

     // Enforce channel check instantly for all non-admins on messages or callbacks
      if (!isAdmin && chatId) {
        const cbData = update.callback_query ? update.callback_query.data : "";
        const isIgnoredCallback = cbData === "check_sub" || cbData.startsWith("setlang_");
        const isBusinessMsg = update.message && update.message.business_connection_id;

        if (!isIgnoredCallback && !isBusinessMsg) {
          const missingChannels = await getMissingChannels(userId, user.language || "en", env);
          if (missingChannels.length > 0) {
            if (update.callback_query) {
              await sendTelegram("answerCallbackQuery", { callback_query_id: update.callback_query.id, text: "❌ Please join the sponsor channels first!", show_alert: true }, env);
            }
            await handleForceSubscribe(update, missingChannels, user.language || "en", env);
            return new Response("OK", { status: 200 });
          }
        }
      }

      if (update.callback_query && update.callback_query.data === "check_sub" && !update.callback_query.inline_message_id) {
        const missingChannels = await getMissingChannels(userId, user.language || "en", env);
        if (missingChannels.length > 0) {
          await sendTelegram("answerCallbackQuery", { callback_query_id: update.callback_query.id, text: t(user.language || "en", "❌ Please join the channels first!", "❌ لطفاً ابتدا در کانال‌ها عضو شوید!"), show_alert: true }, env);
          return new Response("OK", { status: 200 });
        }
        await sendTelegram("deleteMessage", { chat_id: chatId, message_id: update.callback_query.message.message_id }, env);
        
        if (user.state.startsWith("REG_")) {
          await sendTelegram("sendMessage", {
            chat_id: chatId,
            text: `<blockquote>${PREMIUM_EMOJIS.globe} Please choose your language\n🇮🇷 لطفاً زبان خود را انتخاب کنید:</blockquote>`,
            parse_mode: "HTML",
            reply_markup: { inline_keyboard: [[{ text: "🇺🇸 English", callback_data: "setlang_en", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.globe) }, { text: "🇮🇷 فارسی", callback_data: "setlang_fa", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.globe) }]] }
          }, env);
        } else {
          await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language || "en", `<blockquote>${PREMIUM_EMOJIS.party} <b>Thank you! Welcome to the bot.</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.party} <b>ممنون! به ربات خوش آمدید.</b></blockquote>`), parse_mode: "HTML", reply_markup: getMenu(user.language || "en") }, env);
        }
        return new Response("OK", { status: 200 });
      }

      if (update.message) {
        await handleMessage(update.message, user, isAdmin, env, ctx);
      } else if (update.callback_query) {
        if (update.callback_query.inline_message_id) {
          await handleInlineCallback(update.callback_query, isAdmin, env, ctx);
        } else {
          await handleCallback(update.callback_query, isAdmin, env, ctx);
        }
      } else if (update.inline_query) {
        await handleInlineQuery(update.inline_query, env);
      }
    } catch (err) {
      console.error(err);
    }
    return new Response("OK", { status: 200 });
  },
  
 // SCHEDULED CRON TRIGGER FOR GIVEAWAYS (Runs periodically in Cloudflare)
  async scheduled(event, rawEnv, ctx) { 
    const env = Object.create(rawEnv);
    env.COUPLES_KV = rawEnv.DB ? wrapDB(rawEnv) : rawEnv.COUPLES_KV;
    
    const gaStr = await env.COUPLES_KV.get("active_giveaway");
    if (gaStr) {
        const ga = JSON.parse(gaStr);
        if (ga.type === "days" && Date.now() >= ga.endTime) {
            ctx.waitUntil(endGiveaway(env, ga));
        }
    }
  }
};

async function sendTelegram(method, payload, env) {
  return fetch(`https://api.telegram.org/bot${env.TOKEN}/${method}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

// 🧠 IN-MEMORY SPAM TRACKER (0 KV Writes)
const spamCache = new Map();

async function checkSpam(userId, env) {
  const now = Date.now();
  const lastSeen = spamCache.get(userId);
  spamCache.set(userId, now);
  
  // Auto-cleanup memory to keep the worker running fast and light
  if (Math.random() < 0.05) {
      for (const [id, time] of spamCache.entries()) {
          if (now - time > SPAM_THRESHOLD * 2) spamCache.delete(id);
      }
  }
  
  if (lastSeen && (now - lastSeen) < SPAM_THRESHOLD) return true;
  return false;
}

function containsBlockedInfo(text) {
  const phoneRegex = /\+?\d{8,15}/;
  const urlRegex = /(https?:\/\/|t\.me|www\.)/i;
  const usernameRegex = /@\w{5,}/;
  return phoneRegex.test(text) || urlRegex.test(text) || usernameRegex.test(text);
}

async function getMissingChannels(userId, userLang, env) {
  let channels = JSON.parse(await env.COUPLES_KV.get("required_channels") || "[]");
  let missing = [];
  
  for (const ch of channels) {
    let cId = typeof ch === 'string' ? ch : ch.id;
    
    // Normalization safety: Converts link variations like https://t.me/username to @username
    if (typeof cId === "string" && cId.includes("t.me/")) {
      cId = "@" + cId.split("t.me/")[1].replace("/", "").trim();
    }
    
    const cLang = typeof ch === 'string' ? "all" : ch.lang;

    if (cLang !== "all" && cLang !== userLang) continue;

    try {
      const res = await fetch(`https://api.telegram.org/bot${env.TOKEN}/getChatMember?chat_id=${cId}&user_id=${userId}`);
      const data = await res.json();
      if (data.ok && (data.result.status === "left" || data.result.status === "kicked")) {
          missing.push(cId);
      }
    } catch (e) {}
  }
  return missing;
}

async function handleForceSubscribe(update, missingChannels, lang, env) {
  const buttons = missingChannels.map(ch => [{ text: `✨ Join ${ch}`, url: ch.startsWith("@") ? `https://t.me/${ch.substring(1)}` : ch, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.link) }]);
  buttons.push([{ text: t(lang,"I've joined! Let's play.", "عضو شدم! بزن بریم."), callback_data: "check_sub", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.check) }]);
  await sendTelegram("sendMessage", { chat_id: update.message.chat.id, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.smile} <b>Hello!</b>\n\nPlease join our sponsor channels to use the bot!</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.smile} <b>سلام!</b>\n\nلطفاً برای استفاده از ربات در کانال‌های اسپانسر ما عضو شوید!</blockquote>`), parse_mode: "HTML", reply_markup: { inline_keyboard: buttons } }, env);
}

async function handleMessage(msg, user, isAdmin, env, ctx) {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const text = msg.text || "";

  // ==========================================
  // 🛡️ SECRETARY MODE INTERCEPTOR (PV BUSINESS MESSAGES)
  // ==========================================
  // msg.business_connection_id ensures this ONLY runs on messages sent to your PV!
  if (!isAdmin && msg.business_connection_id) {
      const secMode = await env.COUPLES_KV.get("secretary_mode");
      if (secMode === "on") {
          // 1. Check if they started the bot (user exists and passed language setup)
          const hasStartedBot = user && user.state !== "REG_LANG";

          // 2. Check if they joined all required channels dynamically
          const missingChannels = await getMissingChannels(userId, user.language || "en", env);
          const hasJoinedChannels = missingChannels.length === 0;

         if (!hasStartedBot || !hasJoinedChannels) {
              // Grab your dynamic channel list
              const chData = JSON.parse(await env.COUPLES_KV.get("required_channels") || "[]");
              const channelText = chData.length > 0 ? chData.map(c => typeof c === 'string' ? c : c.id).join(" و ") : "کانال‌های اسپانسر";
              const botUsername = env.BOT_USERNAME || "TruthDareCouplesbot";

              // Send the warning message (without replying, since we are about to delete their message)
              await sendTelegram("sendMessage", {
                  business_connection_id: msg.business_connection_id,
                  chat_id: chatId,
                  text: `سلام دوست عزیز،\nبرای ارتباط با من عضو کانال زیر شوید و ربات @${botUsername} را استارت بزنید:\n${channelText}`
              }, env);

              // 🗑️ Attempt to delete the user's message
              const delRes = await sendTelegram("deleteBusinessMessages", {
                  business_connection_id: msg.business_connection_id,
                  chat_id: chatId,
                  message_ids: [msg.message_id]
              }, env);

              const delData = await delRes.json();

              // If the business endpoint fails, try the standard deleteMessage as a fallback
              if (!delData.ok) {
                  const fallbackRes = await sendTelegram("deleteMessage", {
                      chat_id: chatId,
                      message_id: msg.message_id
                  }, env);
                  const fallbackData = await fallbackRes.json();

                  // 🚨 If BOTH fail, send the exact error code to you (the Admin) so we know why Telegram is blocking it
                  if (!fallbackData.ok && env.ADMIN_ID) {
                      await sendTelegram("sendMessage", {
                          chat_id: env.ADMIN_ID.split(",")[0],
                          text: `⚠️ <b>Auto-Delete Failed!</b>\n\nTelegram refused to delete the message. Here is the reason:\n<code>${delData.description}</code>\nFallback error: <code>${fallbackData.description}</code>\n\n<i>(Check if your bot has the 'Delete Messages' permission enabled in your Telegram Business settings)</i>`,
                          parse_mode: "HTML"
                      }, env);
                  }
              }

              return; // Block further processing
          } else {
              // Success: They followed the rules! Record them and alert you.
              let wStr = await env.COUPLES_KV.get("secretary_winners");
              let winners = wStr ? JSON.parse(wStr) : [];
              
              if (!winners.find(w => w.id === userId)) {
                  winners.push({ id: userId, name: user.name || msg.from.first_name, username: msg.from.username });
                  await env.COUPLES_KV.put("secretary_winners", JSON.stringify(winners));
                  
                  const adminIds = env.ADMIN_ID ? env.ADMIN_ID.split(",") : [];
                  if (adminIds.length > 0) {
                      await sendTelegram("sendMessage", {
                          chat_id: adminIds[0], // Send alert directly to you
                          text: `<blockquote>🎉 <b>Task Completed!</b>\nUser <a href="tg://user?id=${userId}">${user.name || msg.from.first_name}</a> did the task and messaged you.\n\n🏆 <b>Rank: #${winners.length}</b></blockquote>`,
                          parse_mode: "HTML"
                      }, env);
                  }
              }
              return; // Block the bot from trying to trigger its normal games in your PV
          }
      }
      
      return; // Stop normal bot commands from running in your PV when secretary mode is OFF
  }

  // 🎁 Trigger Daily Bonus Check (Skips if user is currently registering)
  if (!user.state.startsWith("REG_")) {
    const bonusMsg = await handleDailyBonus(user, env, chatId);
    if (bonusMsg) {
      ctx.waitUntil(sendTelegram("sendMessage", { chat_id: chatId, text: bonusMsg, parse_mode: "HTML" }, env));
    }
  }

 // ==========================================
  // ADMIN COMMANDS & GIVEAWAY SYSTEM
  // ==========================================
  if (isAdmin) {
    // 🛡️ SECRETARY COMMANDS
    if (text === "/on") {
        await env.COUPLES_KV.put("secretary_mode", "on");
        await env.COUPLES_KV.put("secretary_winners", JSON.stringify([])); // Resets the leaderboard when turned on
        await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>✅ <b>Secretary Mode ON</b>\nListening for task completions. The winners list has been reset!</blockquote>`, parse_mode: "HTML" }, env);
        return;
    }
    if (text === "/off") {
        await env.COUPLES_KV.put("secretary_mode", "off");
        await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>🚫 <b>Secretary Mode OFF</b>\nBot returning to normal behavior.</blockquote>`, parse_mode: "HTML" }, env);
        return;
    }
    if (text === "/results") {
        const wStr = await env.COUPLES_KV.get("secretary_winners");
        const winners = wStr ? JSON.parse(wStr) : [];
        if (winners.length === 0) {
            await sendTelegram("sendMessage", { chat_id: chatId, text: "No one has completed the task yet.", parse_mode: "HTML" }, env);
            return;
        }
        let resList = winners.map((w, i) => `${i + 1}. <a href="tg://user?id=${w.id}">${w.name}</a> (@${w.username || "None"})`).join("\n");
        await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>🏆 <b>Task Winners List:</b>\n\n${resList}</blockquote>`, parse_mode: "HTML" }, env);
        return;
    }

    if (text === "/giftall") {
      await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.spin} <b>Gifting 1 Ticket to all active users...</b>\nThis runs silently in the background so it doesn't freeze the bot.</blockquote>`, parse_mode: "HTML" }, env);
      
      ctx.waitUntil((async () => {
        try {
          const { results } = await env.DB.prepare("SELECT id, data FROM users").all();
          let count = 0;
          
          for (let i = 0; i < results.length; i++) {
            const row = results[i];
            if (!row.id || !row.data) continue;
            
            let uData = JSON.parse(row.data);
            
            // Skip users who blocked the bot
            if (uData.botBlocked) continue;

            // Add 1 giveaway ticket
            uData.giveawayTickets = (uData.giveawayTickets || 0) + 1;
            await env.COUPLES_KV.put(`user:${row.id}`, JSON.stringify(uData));
            count++;
            
            // Small pause every 10 users to prevent Cloudflare rate-limits
            if (i % 10 === 0) await sleep(50);
          }
          
          await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.check} <b>Gift All Complete!</b>\nSuccessfully added 1 Ticket to <b>${count}</b> active users.</blockquote>`, parse_mode: "HTML" }, env);
        } catch (err) {
          await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>Gift All Failed:</b>\n<code>${err.message}</code></blockquote>`, parse_mode: "HTML" }, env);
        }
      })());
      return;
    }

    if (text === "/giveaway") {
        user.adminState = "GA_SPONSOR_COUNT";
        await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
        // Reset the draft state
        await env.COUPLES_KV.put("ga_draft", JSON.stringify({ sponsors: [], sponsorCount: 0 }));
        await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.party} <b>Giveaway Setup (Step 1/6)</b>\n\nHow many sponsor channels or links do you want to attach as buttons? (e.g., send <code>2</code>):</blockquote>`, parse_mode: "HTML" }, env);
        return;
    }
    
    // Admin command to instantly delete an active giveaway
    if (text === "/delgiveaway") {
        await env.COUPLES_KV.delete("active_giveaway");
        await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.check} <b>Active giveaway has been removed successfully!</b></blockquote>`, parse_mode: "HTML" }, env);
        return;
    }
    
   // 🚨 Emergency Points Fix Command
    if (text.startsWith("/setpoints ")) {
      const parts = text.split(" ");
      if (parts.length !== 3) return sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>Format:</b> <code>/setpoints &lt;USER_ID&gt; &lt;POINTS&gt;</code></blockquote>`, parse_mode: "HTML" }, env);
      
      const targetId = parts[1];
      const newPoints = parseInt(parts[2]);
      
      let targetUserStr = await env.COUPLES_KV.get(`user:${targetId}`);
      if (!targetUserStr) return sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>User not found in database.</b></blockquote>`, parse_mode: "HTML" }, env);
      
      let targetUser = JSON.parse(targetUserStr);
      
      targetUser.points = newPoints;
      await env.COUPLES_KV.put(`user:${targetId}`, JSON.stringify(targetUser));
      
      await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.check} <b>Fixed!</b>\n\n${targetUser.name || targetId} now has <b>${newPoints}</b> Points.</blockquote>`, parse_mode: "HTML" }, env);
      return;
    }

   // ✏️ Edit Giveaway Command
    if (text === "/editgiveaway") {
        const gaStr = await env.COUPLES_KV.get("active_giveaway");
        if (!gaStr) return sendTelegram("sendMessage", { chat_id: chatId, text: "❌ No active giveaway to edit.", parse_mode: "HTML" }, env);
        user.adminState = "EDIT_GA_MSG";
        await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
        await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>📝 <b>Edit Giveaway Message</b>\n\nSend the new text or photo (Premium Emojis are fully supported!). I will replace the current one.</blockquote>`, parse_mode: "HTML" }, env);
        return;
    }

    // Handle Interactive Broadcast Submission (Now captures Premium Emojis!)
    if (user.adminState === "WAITING_FOR_BROADCAST") {
      const rawText = msg.caption || text;
      const entities = msg.caption_entities || msg.entities || [];
      const htmlText = entitiesToHtml(rawText, entities);
      const photoId = msg.photo ? msg.photo[msg.photo.length - 1].file_id : null;

      if (!rawText && !photoId) {
        await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>Message cannot be empty.</b> Please send text or a photo.</blockquote>`, parse_mode: "HTML" }, env);
        return;
      }

      user.adminState = null;
      await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));

      await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.globe} <b>Broadcast queued.</b>\nDispatching transmission cleanly in background tasks...</blockquote>`, parse_mode: "HTML" }, env);
      ctx.waitUntil(runBroadcast(htmlText, photoId, env, chatId));
      return;
    }

    // Handle Editing an Existing Giveaway Message
    if (user.adminState === "EDIT_GA_MSG") {
        let gaStr = await env.COUPLES_KV.get("active_giveaway");
        if (gaStr) {
            let ga = JSON.parse(gaStr);
            const rawText = msg.caption || text;
            const entities = msg.caption_entities || msg.entities || [];
            ga.text = rawText; // Fallback
            ga.htmlText = entitiesToHtml(rawText, entities); // Captures Premium Emojis
            ga.photoId = msg.photo ? msg.photo[msg.photo.length - 1].file_id : null;
            await env.COUPLES_KV.put("active_giveaway", JSON.stringify(ga));
        }
        user.adminState = null;
        await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
        await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.check} <b>Giveaway updated successfully!</b>\nNew users will see the updated message immediately.</blockquote>`, parse_mode: "HTML" }, env);
        return;
    }

    if (user.adminState && user.adminState.startsWith("GA_")) {
        let draft = JSON.parse(await env.COUPLES_KV.get("ga_draft") || "{}");
        
        if (user.adminState === "GA_SPONSOR_COUNT") {
            const count = parseInt(text);
            if (isNaN(count) || count <= 0 || count > 10) return sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>Please send a valid number (1-10).</b></blockquote>`, parse_mode: "HTML" }, env);
            draft.sponsorCount = count;
            draft.sponsors = [];
            user.adminState = "GA_SPONSOR_LINK";
            await env.COUPLES_KV.put("ga_draft", JSON.stringify(draft));
            await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
            await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.link} <b>(Step 2/6)</b>\nPlease send the URL link for Sponsor 1:\n\n(e.g., <code>@chaietalk</code> or <code>https://t.me/...</code>)</blockquote>`, parse_mode: "HTML" }, env);
            return;
        }

        if (user.adminState === "GA_SPONSOR_LINK") {
            draft.sponsors.push(text.trim());
            
            if (draft.sponsors.length < draft.sponsorCount) {
                await env.COUPLES_KV.put("ga_draft", JSON.stringify(draft));
                await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.check} <b>Great!</b>\nNow send the URL link for Sponsor${draft.sponsors.length + 1}:</blockquote>`, parse_mode: "HTML" }, env);                return;
            } else {
                user.adminState = "GA_TYPE";
                await env.COUPLES_KV.put("ga_draft", JSON.stringify(draft));
                await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
                await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.hourglass} <b>(Step 3/6)</b>\nHow do you want this giveaway to end?</blockquote>`, parse_mode: "HTML",reply_markup: { inline_keyboard: [[{ text: "⏳ Days", callback_data: "gatype_days", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.hourglass) }, { text: "👥 Total Users", callback_data: "gatype_users", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) }]] } }, env);                return;
            }
        }
        
        if (user.adminState === "GA_VAL") {
            const val = parseInt(text);
            if (isNaN(val) || val <= 0) return sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>Please send a valid number.</b></blockquote>`, parse_mode: "HTML" }, env);
            draft.targetVal = val;
            user.adminState = "GA_WINNERS";
            await env.COUPLES_KV.put("ga_draft", JSON.stringify(draft));
            await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
            await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.trophy} <b>(Step 5/6)</b>\nHow many winners do you want to select? (e.g. 3)</blockquote>`, parse_mode: "HTML" }, env);
            return;
        }

        if (user.adminState === "GA_WINNERS") {
            const winnersCount = parseInt(text);
            if (isNaN(winnersCount) || winnersCount <= 0) return sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>Please send a valid number of winners.</b></blockquote>`, parse_mode: "HTML" }, env);
            draft.winners = winnersCount;
            user.adminState = "GA_MSG";
            await env.COUPLES_KV.put("ga_draft", JSON.stringify(draft));
            await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
            await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.writing} <b>(Step 6/6)</b>\nSend the final promotional message.\n\n<i>(Note: I will draw${winnersCount} unique winners!)</i></blockquote>`, parse_mode: "HTML" }, env);
            return;
        }

        if (user.adminState === "GA_MSG") {
            const rawText = msg.caption || text;
            const entities = msg.caption_entities || msg.entities || [];
            draft.text = rawText; // Used as fallback title
            draft.htmlText = entitiesToHtml(rawText, entities); // Captures Premium Emojis
            draft.photoId = msg.photo ? msg.photo[msg.photo.length - 1].file_id : null;
            
            if (draft.type === "days") draft.endTime = Date.now() + (draft.targetVal * 86400000); // Days to MS
            if (draft.type === "users") {
                let list; let cursor = ""; let currentUsers = 0;
                do {
                    list = await env.COUPLES_KV.list({ prefix: "user:", cursor: cursor });
                    currentUsers += list.keys.length;
                    cursor = list.cursor;
                } while (cursor && !list.list_complete);
                draft.targetUsers = currentUsers + draft.targetVal; 
            }

            await env.COUPLES_KV.put("active_giveaway", JSON.stringify(draft));
            user.adminState = null;
            await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
            
            await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.check} <b>Giveaway Created and Saved!</b>\nBroadcasting to all users now...</blockquote>`, parse_mode: "HTML" }, env);
            ctx.waitUntil(broadcastGiveaway(draft, env, chatId));
            return;
        }
    }

    if (text.startsWith("/maintenance ")) {
      const type = text.split(" ")[1];
      if (type === "on") {
        await env.COUPLES_KV.put("maintenance_mode", "true");
        await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.robot} <b>Maintenance mode activated.</b>\nRegular users are now blocked.</blockquote>`, parse_mode: "HTML" }, env);
      } else if (type === "off") {
        await env.COUPLES_KV.put("maintenance_mode", "false");
        await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.check} <b>Maintenance mode deactivated.</b>\nThe bot is open to the public.</blockquote>`, parse_mode: "HTML" }, env);
      }
      return;
    }

    const commandText = msg.text || msg.caption || "";
    if (commandText.startsWith("/broadcast")) {
      const broadcastText = commandText.substring(10).trim();
      const photoId = msg.photo ? msg.photo[msg.photo.length - 1].file_id : null;
      
      // If they typed just "/broadcast" without text or photo, put them in broadcast mode
      if (!broadcastText && !photoId) {
        user.adminState = "WAITING_FOR_BROADCAST";
        await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
        await sendTelegram("sendMessage", { 
          chat_id: chatId, 
          text: `<blockquote>${PREMIUM_EMOJIS.signal} <b>Broadcast Mode Active</b>\n\nSend your message now (you can include text, photos, or captions). It will be broadcasted to all users immediately.</blockquote>`, 
          parse_mode: "HTML" 
        }, env);
        return;
      }

      await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.globe} <b>Broadcast queued.</b>\nDispatching transmission cleanly in background tasks...</blockquote>`, parse_mode: "HTML" }, env);
      ctx.waitUntil(runBroadcast(broadcastText, photoId, env, chatId));
      return;
    }

    if (text === "/stats") {
      ctx.waitUntil(calculateStats(chatId, env));
      return;
    }

    if (text === "/scanstats") {
      await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.spin} <b>Scanning the entire database.</b>\nThis may take a moment...</blockquote>`, parse_mode: "HTML" }, env);
      ctx.waitUntil(scanAndCountTotalUsers(chatId, env));
      return;
    }

    // 🛟 RESCUE COMMAND: Syncs missing D1 users back into KV
    if (text === "/synckv") {
      await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.spin} <b>Starting D1 to KV Sync...</b>\nRescuing missing users! This might take a minute.</blockquote>`, parse_mode: "HTML" }, env);
      
      ctx.waitUntil((async () => {
        try {
          // 1. Pull EVERY user out of D1
          const { results } = await env.DB.prepare("SELECT id, data FROM users").all();
          let count = 0;
          
          for (let i = 0; i < results.length; i += 10) {
            const batch = results.slice(i, i + 10);
            await Promise.all(batch.map(row => env.COUPLES_KV.put(`user:${row.id}`, row.data)));
            count += batch.length;
            await sleep(50); 
          }
          
          await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.check} <b>Sync Complete!</b>\nSuccessfully restored <b>${count}</b> users to the KV index. Check /giveawayinfo now!</blockquote>`, parse_mode: "HTML" }, env);
        } catch (err) {
          await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>Sync Failed:</b>\n<code>${err.message}</code></blockquote>`, parse_mode: "HTML" }, env);
        }
      })());
      return;
    }

   // 📋 ADMIN COMMAND: Fetch full list of users who blocked the bot
    if (text === "/blockedlist") {
      await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.spin} <b>Scanning database for all blocked users...</b></blockquote>`, parse_mode: "HTML" }, env);

      ctx.waitUntil((async () => {
        try {
          const { results } = await env.DB.prepare("SELECT id, data FROM users").all();
          let blockedUsers = [];

          for (const row of results) {
            if (row.data) {
              const u = JSON.parse(row.data);
              if (u.botBlocked) blockedUsers.push(u);
            }
          }

          if (blockedUsers.length === 0) {
            await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.check} <b>No blocked users found!</b></blockquote>`, parse_mode: "HTML" }, env);
            return;
          }

          // Telegram has a 4096 character limit per message.
          // We will send the list in batches of 30 users per message to prevent errors.
          const batchSize = 30;
          for (let i = 0; i < blockedUsers.length; i += batchSize) {
            const batch = blockedUsers.slice(i, i + batchSize);
            let listText = `<blockquote>🚫 <b>Users Who Blocked the Bot (${i + 1} to ${i + batch.length} of ${blockedUsers.length}):</b>\n\n`;
            
            batch.forEach((u, index) => {
              const overallIndex = i + index + 1;
              const usernameStr = u.username ? `@${u.username}` : "No Username";
              const profileLink = u.username ? `https://t.me/${u.username}` : `tg://user?id=${u.id}`;
              
              listText += `${overallIndex}. <b>${sn(u.name || "Unknown")}</b> (${usernameStr})\n` +
                          `👉 <a href="${profileLink}">Chat Privately</a>\n\n`;
            });
            listText += `</blockquote>`;

            await sendTelegram("sendMessage", { chat_id: chatId, text: listText, parse_mode: "HTML", disable_web_page_preview: true }, env);
            
            // Tiny pause between messages to prevent Telegram rate limits
            await sleep(500); 
          }
        } catch (err) {
          await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>Error:</b> <code>${err.message}</code></blockquote>`, parse_mode: "HTML" }, env);
        }
      })());
      return;
    }

    //ADMIN COMMAND: View 24-Hour Daily Stats
    if (text === "/daily") {
      await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.spin} <b>Compiling daily metrics...</b></blockquote>`, parse_mode: "HTML" }, env);

      ctx.waitUntil((async () => {
        const today = new Date().toISOString().split('T')[0];
        
        const matchesToday = await env.COUPLES_KV.get(`stat_matches_${today}`) || "0";
        const couplesToday = await env.COUPLES_KV.get(`stat_game_couples_${today}`) || "0";
        const friendsToday = await env.COUPLES_KV.get(`stat_game_friends_${today}`) || "0";
        const activeUsersToday = await env.COUPLES_KV.get(`stat_active_users_${today}`) || "0";

        const dailyMsg = `<blockquote>📊 <b>Daily Report (${today})</b>\n\n` +
                         `💬 Anonymous Matches: <b>${matchesToday}</b>\n` +
                         `👩‍❤️‍👨 Private Games (Couples): <b>${couplesToday}</b>\n` +
                         `🍻 Group Games (Friends): <b>${friendsToday}</b>\n\n` +
                         `👥 <b>Daily Active Users:</b> ${activeUsersToday}\n\n` +
                         `<i>⚠️ Note: For accurate total Bot Requests, please check your Cloudflare Dashboard "Usage" tab.</i></blockquote>`;
        await sendTelegram("sendMessage", { chat_id: chatId, text: dailyMsg, parse_mode: "HTML" }, env);
      })());
      return;
    }

    if (text === "/giveawayinfo") {
      await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.spin} <b>Pulling active giveaway statistics.</b>\nThis might take a few seconds...</blockquote>`, parse_mode: "HTML" }, env);
      ctx.waitUntil(getGiveawayInfo(chatId, env));
      return;
    }

    if (text.startsWith("/addchannel ")) {
      const newChannel = text.split(" ")[1];
      if (!newChannel) return sendTelegram("sendMessage", { chat_id: chatId, text: "❌ Format: `/addchannel @username`" }, env);
      
      await sendTelegram("sendMessage", { 
        chat_id: chatId, 
        text: `<blockquote>${PREMIUM_EMOJIS.dare_n} <b>Target Audience</b>\n\nWhich users should be forced to join <b>${newChannel}</b>?</blockquote>`, 
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [{ text: "🇮🇷 Persian Users Only", callback_data: `addch_fa_${newChannel}` }],
            [{ text: "🇺🇸 English Users Only", callback_data: `addch_en_${newChannel}` }],
            [{ text: "🌍 All Users", callback_data: `addch_all_${newChannel}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.globe) }]
          ]
        }
      }, env);
      return;
    }

    if (text.startsWith("/delchannel ")) {
      const channelToRemove = text.split(" ")[1];
      let channels = JSON.parse(await env.COUPLES_KV.get("required_channels") || "[]");
      channels = channels.filter(c => (typeof c === 'string' ? c : c.id) !== channelToRemove);
      await env.COUPLES_KV.put("required_channels", JSON.stringify(channels));
      await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.check} <b>Removed${channelToRemove}.</b></blockquote>`, parse_mode: "HTML" }, env);
      return;
    }

    if (text === "/listchannels") {
      const channels = JSON.parse(await env.COUPLES_KV.get("required_channels") || "[]");
      let listStr = channels.map(c => typeof c === 'string' ? `• ${c} (🌍 All)` : `• ${c.id} (${c.lang === "fa" ? "🇮🇷 Persian" : c.lang === "en" ? "🇺🇸 English" : "🌍 All"})`).join("\n");
      await sendTelegram("sendMessage", { chat_id: chatId, text: `<blockquote>${PREMIUM_EMOJIS.writing} <b>Active Channels:</b>\n\n${listStr || "None"}</blockquote>`, parse_mode: "HTML" }, env);
      return;
    }
  }

  // ==========================================
  // 🛡️ STRICT REGISTRATION LOCK & ANTI-FRAUD
  // ==========================================
  if (user.state.startsWith("REG_")) {
    
    if (text.startsWith("/start") || user.state === "REG_LANG") {
      await sendTelegram("sendMessage", {
      chat_id: chatId,
      text: `<blockquote>${PREMIUM_EMOJIS.globe} Please choose your language / لطفاً زبان خود را انتخاب کنید:</blockquote>`,
      parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: "🇺🇸 English", callback_data: "setlang_en", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.globe) }, { text: "🇮🇷 فارسی", callback_data: "setlang_fa", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.globe) }]] }
      }, env);
      user.state = "REG_LANG";
      await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
      return;
    }

const blockedInputs = ["Random Match", "چت ناشناس", "Play Turn", "بازی نوبتی", "Play in Group", "بازی در گروه", "Play in Private (DM)", "بازی در پی‌وی", "My Anonymous Link", "لینک پیام ناشناس من", "Giveaway Tickets", "تیکت‌های قرعه‌کشی", "Support & Ads", "پشتیبانی و تبلیغات", "My Profile", "پروفایل من", "Change Language", "تغییر زبان"];
    if (text.startsWith("/") || blockedInputs.includes(text)) {
      await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language || "en", `<blockquote>${PREMIUM_EMOJIS.alert} <b>Please complete your profile first by typing the answer.</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.alert} <b>لطفاً ابتدا با تایپ کردن پاسخ، پروفایل خود را تکمیل کنید.</b></blockquote>`), parse_mode: "HTML" }, env);
      return;
    }

    if (user.state === "REG_NAME") {
      user.name = text.substring(0, 20); user.state = "REG_AGE";
      await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
      await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.thought} <b>Great! How old are you?</b>\n(Type a number)</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.thought} <b>عالی! چند سالتونه؟</b>\n(یک عدد وارد کنید)</blockquote>`), parse_mode: "HTML" }, env);
      return;
    }
    
    if (user.state === "REG_AGE") {
      if (isNaN(parseInt(text))) {
        await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.cross} Please type a valid number for your age.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} لطفاً یک عدد معتبر برای سن وارد کنید.</blockquote>`), parse_mode: "HTML" }, env);
        return;
      }
      user.age = text.substring(0, 3); user.state = "REG_GENDER";
      await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
      await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.thought} <b>Got it. What is your gender?</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.thought} <b>جنسیت شما چیست؟</b>\n(آقا، خانم، ...)</blockquote>`), parse_mode: "HTML" }, env);
      return;
    }
    
    if (user.state === "REG_GENDER") {
      const isNewUser = !user.gender; // If gender was empty, they are registering for the first time
      user.gender = text.substring(0, 15); user.state = "IDLE";
     // Update global user count only if it's a brand new registration
      if (isNewUser) {
        let currentTotal = parseInt(await env.COUPLES_KV.get("total_user_count") || "0");
        await env.COUPLES_KV.put("total_user_count", (currentTotal + 1).toString());
        
        // 🎁 INSTANT REWARD: Give the inviter 100 points (1 Ticket) right away!
        if (user.referredBy) {
          user.rewardClaimed = true; // TAG THEM SO THEY DON'T GET DOUBLE REWARDED LATER
          let refUserStr = await env.COUPLES_KV.get(`user:${user.referredBy}`);
          if (refUserStr) {
            let refUser = JSON.parse(refUserStr);
            refUser.points = (refUser.points || 0) + 100;
            
            // 🔄 Auto-convert referral points to tickets instantly
            if (refUser.points >= 100) {
                let convertedTickets = Math.floor(refUser.points / 100);
                refUser.giveawayTickets = (refUser.giveawayTickets || 0) + convertedTickets;
                refUser.points = refUser.points % 100;
            }
            
            await env.COUPLES_KV.put(`user:${user.referredBy}`, JSON.stringify(refUser));

            const refEn = `<blockquote>${PREMIUM_EMOJIS.party} <b>Referral Joined!</b>\n\nYour friend just registered using your link!\n${PREMIUM_EMOJIS.ticket} You instantly earned +100 Points (1 Ticket)!</blockquote>`;
            const refFa = `<blockquote>${PREMIUM_EMOJIS.party} <b>دوست شما عضو شد!</b>\n\nدوست شما با لینک ثبت‌نام کرد!\n${PREMIUM_EMOJIS.ticket} شما بلافاصله ۱۰۰ امتیاز (۱ تیکت) گرفتید!</blockquote>`;
            ctx.waitUntil(sendTelegram("sendMessage", { chat_id: user.referredBy, text: t(refUser.language || "en", refEn, refFa), parse_mode: "HTML" }, env));
          }
        }
      }

      await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));

      // 🔄 Sync updated profile details with all friends and pending requests
      if (user.friends && user.friends.length > 0) {
        for (const f of user.friends) {
          let fStr = await env.COUPLES_KV.get(`user:${f.id}`);
          if (fStr) {
            let friendObj = JSON.parse(fStr);
            if (friendObj.friends) {
              friendObj.friends = friendObj.friends.map(item => item.id === userId ? { id: userId, name: user.name } : item);
              await env.COUPLES_KV.put(`user:${f.id}`, JSON.stringify(friendObj));
            }
          }
        }
      }
      if (user.pendingRequests && user.pendingRequests.length > 0) {
        for (const req of user.pendingRequests) {
          let reqStr = await env.COUPLES_KV.get(`user:${req.id}`);
          if (reqStr) {
            let reqObj = JSON.parse(reqStr);
            if (reqObj.pendingRequests) {
              reqObj.pendingRequests = reqObj.pendingRequests.map(item => item.id === userId ? { id: userId, name: user.name } : item);
              await env.COUPLES_KV.put(`user:${req.id}`, JSON.stringify(reqObj));
            }
          }
        }
      }

      // 1. Send the Welcome Messages FIRST
      const welcomeEn = `<blockquote>${PREMIUM_EMOJIS.party} <b>Registration complete!</b>\n\n<i>Hi, I'm Sakar, the developer behind this bot. I build this in my free time, so if you enjoy it, the best way to support the servers is to tap 'Play in Group' and try it with your friends!</i></blockquote>`;
      const welcomeFa = `<blockquote>${PREMIUM_EMOJIS.party} <b>ثبت‌نام کامل شد!</b>\n\n<i>سلام، من ساکار هستم، سازنده این ربات. این پروژه رو تو وقت آزادم می‌نویسم، پس اگه خوشتون اومد، بهترین حمایت اینه که دکمه 'بازی در گروه' رو بزنید و با دوستاتون امتحانش کنید!</i></blockquote>`;

      if (user.pendingAnon) {
        user.state = `ANON_MSG_${user.pendingAnon}`;
        user.pendingAnon = null;
        await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
        
        await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, welcomeEn, welcomeFa), parse_mode: "HTML", reply_markup: getMenu(user.language) }, env);
        await sendTelegram("sendMessage", { 
          chat_id: chatId, 
          text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.writing} <b>Now, write your anonymous message below:</b>\n\n(It will be sent directly to the user without revealing your identity. Text only!)</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.writing} <b>حالا پیام ناشناس خود را بنویسید:</b>\n\n(پیام شما کاملاً ناشناس به دست شخص می‌رسد. لطفاً فقط متن بفرستید!)</blockquote>`),
          parse_mode: "HTML",
          reply_markup: { inline_keyboard: [[{ text: t(user.language, "Cancel", "لغو"), callback_data: "cancel_anon", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]] }
        }, env);
      } else {
        await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, welcomeEn, welcomeFa), parse_mode: "HTML", reply_markup: getMenu(user.language) }, env);
      }
      
      // Check if we hit the User Threshold for Giveaway
      ctx.waitUntil(checkGiveawayUserThreshold(env));

     // 2. 🌟 Send the active Giveaway AFTER the welcome messages
      const gaStr = await env.COUPLES_KV.get("active_giveaway");
      if (gaStr) {
        const ga = JSON.parse(gaStr);
        let timeLeftText = "";
        if (ga.type === "days") {
            const daysLeft = Math.max(0, Math.ceil((ga.endTime - Date.now()) / (1000 * 60 * 60 * 24)));
            timeLeftText = `\n\n⏳ <b>Time Remaining:</b> ${daysLeft} Days! / <b>زمان باقی‌مانده:</b> ${daysLeft} روز!`;
        }
        
        const gaMessage = (ga.htmlText || ga.text) + timeLeftText;
        
        const payload = { 
            chat_id: chatId, 
            parse_mode: "HTML", // Changed to HTML to support Premium Emojis
            reply_markup: getGaKeyboard(userId, ga.sponsors || ga.link, ga.text, env, JSON.parse(await env.COUPLES_KV.get("required_channels") || "[]"), user.language || "en")
        };
        
        if (ga.photoId) {
            payload.photo = ga.photoId; payload.caption = gaMessage;
            await sendTelegram("sendPhoto", payload, env);
        } else {
            payload.text = gaMessage;
            await sendTelegram("sendMessage", payload, env);
        }
      }

      return;
    }
  }

  if (text === "Change Language" || text === "تغییر زبان") {
    await sendTelegram("sendMessage", {
      chat_id: chatId,
      text: `<blockquote>${PREMIUM_EMOJIS.globe} Please choose your language / لطفاً زبان خود را انتخاب کنید:</blockquote>`,
      parse_mode: "HTML",
      reply_markup: { inline_keyboard: [[{ text: "🇺🇸 English", callback_data: "setlang_en", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.globe) }, { text: "🇮🇷 فارسی", callback_data: "setlang_fa", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.globe) }]] }
    }, env);
    return;
  }

 // ==========================================
  // 🆘 HELP & RULES COMMAND
  // ==========================================
  if (text === "/help") {
    
   const botUser = env.BOT_USERNAME || "TruthDareCouplesbot";
    const helpEn = `<blockquote>${PREMIUM_EMOJIS.robot} <b>Bot Help & Rules</b>\n\n💬 <b>Random Match:</b> Talk to strangers anonymously. <i>(Rule: No real names, IDs, links, or media allowed. Violators will be banned).</i>\n\n🎲 <b>Play Turn:</b> Send Truth or Dare prompts to your match.\n\n👥 <b>Group/Private Play:</b> Type <code>@${botUser}</code> in any chat to start a multiplayer game.\n\n🔗 <b>Anon Link:</b> Put your link in your bio to receive secret messages.\n\n🎟 <b>Giveaways:</b> Invite friends or play daily to earn tickets and win prizes!\n\n📢 <b>Updates:</b> Join <b>@TruthDareCouples</b></blockquote>`;
    
    const helpFa = `<blockquote>${PREMIUM_EMOJIS.robot} <b>راهنما و قوانین ربات</b>\n\n💬 <b>چت ناشناس:</b> گفتگو با افراد جدید. <i>(قانون: ارسال اسم واقعی، آیدی، لینک و هرگونه مدیا ممنوع است و باعث مسدودیت می‌شود).</i>\n\n🎲 <b>بازی نوبتی:</b> ارسال سوال جرعت یا حقیقت برای هم‌صحبت.\n\n👥 <b>بازی گروهی/پی‌وی:</b> آیدی ربات <code>@${botUser}</code> را در هر چتی تایپ کنید تا بازی شروع شود.\n\n🔗 <b>لینک ناشناس:</b> لینک خود در بیو بگذارید تا پیام‌های مخفی بگیرید.\n\n🎟 <b>قرعه‌کشی:</b> با دعوت دوستان و ورود روزانه تیکت بگیرید و برنده شوید!\n\n📢 <b>اخبار و آپدیت‌ها:</b> عضویت در <b>@TruthDareCouples</b></blockquote>`;
    
    await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, helpEn, helpFa), parse_mode: "HTML" }, env);
    return;
  }
  // ==========================================
  // 🛡️ PRIVACY & SAFETY DISCLAIMER
  // ==========================================
  if (text === "/privacy" || text === "Privacy Policy" || text === "حریم خصوصی") {
    const privacyEn = `<blockquote>${PREMIUM_EMOJIS.alert} <b>Privacy Policy & Safety Disclaimer</b>\n\n` +
      `<b>1. Your Messages Are 100% Private</b>\n` +
      `I have absolutely zero access to the private messages, photos, or voice notes you share. The bot acts as an invisible bridge—it forwards your message to your partner and immediately forgets it. I do not log, read, or store your conversations.\n\n` +
      `<b>2. Take Care of Yourself</b>\n` +
      `Because I have no idea who you are talking to or what you are doing, <b>you must protect yourself</b>. Please be careful, trust your instincts, and never share passwords, personal info, or financial details with strangers.\n\n` +
      `<b>3. What We Actually Store</b>\n` +
      `We only store your bot profile (Name, Age, Gender, Points, and Friends list) to keep the matchmaking and games working.\n\n` +
      `<i>${PREMIUM_EMOJIS.cross} Use the "End Chat" or "Block" buttons the second anyone makes you feel uncomfortable. Stay safe!</i></blockquote>`;
    
    const privacyFa = `<blockquote>${PREMIUM_EMOJIS.alert} <b>حریم خصوصی و هشدار ایمنی</b>\n\n` +
      `<b>۱. پیام‌های شما ۱۰۰٪ خصوصی هستند</b>\n` +
      `من مطلقاً هیچ دسترسی به پیام‌ها، عکس‌ها یا ویس‌هایی که می‌فرستید ندارم. ربات مثل یک پل نامرئی عمل می‌کند—پیام شما را می‌رساند و فوراً آن را فراموش می‌کند. چت‌های شما به هیچ وجه ذخیره یا خوانده نمی‌شوند.\n\n` +
      `<b>۲. مراقب خودتان باشید</b>\n` +
      `چون من اصلاً نمی‌دانم با چه کسی صحبت می‌کنید یا چه کار می‌کنید، <b>مسئولیت مراقبت از خودتان با شماست</b>. لطفاً مراقب باشید و هرگز اطلاعات حساس شخصی، رمز عبور یا اطلاعات مالی خود را با غریبه‌ها به اشتراک نگذارید.\n\n` +
      `<b>۳. چه چیزی در سرور ذخیره می‌شود؟</b>\n` +
      `ما فقط پروفایل شما (نام، سن، جنسیت، امتیازها و لیست دوستان) را برای اجرای درست بازی‌ها ذخیره می‌کنیم.\n\n` +
      `<i>${PREMIUM_EMOJIS.cross} اگر کسی مزاحمتی ایجاد کرد، بلافاصله از دکمه‌های "پایان چت" یا "مسدود کردن" استفاده کنید. مراقب خودتون باشید!</i></blockquote>`;
    
    await sendTelegram("sendMessage", { 
      chat_id: chatId, 
      text: t(user.language, privacyEn, privacyFa), 
      parse_mode: "HTML" 
    }, env);
    return;
  }
  // ==========================================
  // GIVEAWAY TICKETS UI & RULES (LOCKED IF NO GIVEAWAY)
  // ==========================================
  if (text === "Giveaway Tickets" || text === "تیکت‌های قرعه‌کشی" || text === "/giveaways") {
    const gaStr = await env.COUPLES_KV.get("active_giveaway");
    if (!gaStr) {
        await sendTelegram("sendMessage", { 
            chat_id: chatId, 
            text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.cross} <b>There are no active giveaways at the moment.</b> Please check back later!</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} <b>در حال حاضر هیچ قرعه‌کشی فعالی وجود ندارد.</b> لطفاً بعداً سر بزنید!</blockquote>`),
            parse_mode: "HTML"
        }, env);
        return;
    }

    const points = user.points || 0;
    const tickets = user.giveawayTickets || 0;
    
    const botUser = env.BOT_USERNAME || "TruthDareCouplesbot"; 
    const shortInviteLink = `t.me/${botUser}?start=ref_${userId}`;

    const msg = t(user.language,
        `<blockquote>${PREMIUM_EMOJIS.gift_box} <b>Giveaway Rules & Hub</b>\n\n<b>How it works:</b>\n1. Earn points by inviting friends (+100), checking in daily (+15), and playing matches (+5).\n2. Every 100 Points automatically converts into 1 <b>Ticket</b>.\n3. Each Ticket is one entry into the active draw. More tickets = higher chance to win!\n\n${PREMIUM_EMOJIS.money} <b>Your Points:</b> ${points}\n${PREMIUM_EMOJIS.ticket} <b>Your Tickets:</b> ${tickets}\n\n👉 <b>Invite Link:</b> <code>${shortInviteLink}</code></blockquote>`,
        `<blockquote>${PREMIUM_EMOJIS.gift_box} <b>قوانین و مرکز قرعه‌کشی</b>\n\n<b>نحوه کار:</b>\n۱. با دعوت دوستان (+۱۰۰)، ورود روزانه (+۱۵) و بازی (+۵) امتیاز بگیرید.\n۲. هر ۱۰۰ امتیاز به‌طور خودکار به ۱ <b>تیکت</b> تبدیل می‌شود.\n۳. هر تیکت یک شانس در قرعه‌کشی است. تیکت بیشتر = شانس بیشتر!\n\n${PREMIUM_EMOJIS.money} <b>امتیاز شما:</b> ${points}\n${PREMIUM_EMOJIS.ticket} <b>تیکت‌های شما:</b> ${tickets}\n\n👉 <b>لینک دعوت:</b> <code>${shortInviteLink}</code></blockquote>`
    );

    await sendTelegram("sendMessage", {
        chat_id: chatId, text: msg, parse_mode: "HTML",
        reply_markup: { 
          inline_keyboard: [
            [{ text: t(user.language,"Buy 5 Tickets (1 Star)", "خرید ۵ تیکت (۱ استارز)"), callback_data: "buy_points_stars", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.star) }]
          ] 
        }
    }, env);
    return;
  }

 // ==========================================
  // ✏️ EDIT PROFILE LOGIC
  // ==========================================
  if (user.state.startsWith("EDIT_")) {
const blockedInputs = ["Random Match", "چت ناشناس", "Play Turn", "بازی نوبتی", "Play in Group", "بازی در گروه", "Play in Private (DM)", "بازی در پی‌وی", "My Anonymous Link", "لینک پیام ناشناس من", "Giveaway Tickets", "تیکت‌های قرعه‌کشی", "Support & Ads", "پشتیبانی و تبلیغات", "My Profile", "پروفایل من", "Change Language", "تغییر زبان"];
        if (text.startsWith("/") || blockedInputs.includes(text)) {
      // Cancel edit silently if they click a menu button, let the rest of the code handle the button
      user.state = "IDLE";
      await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
    } else {
      if (user.state === "EDIT_NAME") {
        user.name = text.substring(0, 20);
      } else if (user.state === "EDIT_AGE") {
        if (isNaN(parseInt(text))) {
          await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.cross} Please type a valid number for your age.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} لطفاً یک عدد معتبر برای سن وارد کنید.</blockquote>`), parse_mode: "HTML" }, env);
          return;
        }
        user.age = text.substring(0, 3);
      } else if (user.state === "EDIT_GENDER") {
        user.gender = text.substring(0, 15);
      }
      
      user.state = "IDLE";
      await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
      await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.check} <b>Profile updated successfully!</b>\nTap <b>👤 My Profile</b> to see it.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.check} <b>پروفایل با موفقیت بروزرسانی شد!</b>\nبرای مشاهده <b>👤 پروفایل من</b> را بزنید.</blockquote>`), parse_mode: "HTML" }, env);
      return;
    }
  }

  // ==========================================
  // 💬 FRIEND DIRECT MESSAGE LOGIC
  // ==========================================
  if (user.state.startsWith("FRIEND_MSG_")) {
    const targetId = user.state.split("_")[2];
const menuTexts = ["Random Match", "چت ناشناس", "Play Turn", "بازی نوبتی", "Play in Group", "بازی در گروه", "Play in Private (DM)", "بازی در پی‌وی", "My Anonymous Link", "لینک پیام ناشناس من", "Giveaway Tickets", "تیکت‌های قرعه‌کشی", "Support & Ads", "پشتیبانی و تبلیغات", "My Profile", "پروفایل من", "Change Language", "تغییر زبان"];
    if (menuTexts.includes(text) || text.startsWith("/")) {
      user.state = "IDLE";
      await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
    } else {
      let targetUserStr = await env.COUPLES_KV.get(`user:${targetId}`);
      if (targetUserStr) {
        let targetUser = JSON.parse(targetUserStr);
        let tLang = targetUser.language || "en";
        
        if (targetUser.blocked && (targetUser.blocked.includes(user.id.toString()) || targetUser.blocked.includes(user.id))) {
          await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.cross} You cannot send messages to this user.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} امکان ارسال پیام به این کاربر وجود ندارد.</blockquote>`), parse_mode: "HTML" }, env);
        } else {
          await sendTelegram("sendMessage", {
            chat_id: targetId,
            text: t(tLang, `<blockquote>${PREMIUM_EMOJIS.writing} <b>Message from friend (${sn(user.name)}):</b>\n\n"${text}"</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.writing} <b>پیام از طرف دوست شما (${sn(user.name)}):</b>\n\n"${text}"</blockquote>`),
            parse_mode: "HTML",
            reply_markup: {
              inline_keyboard: [[{ text: t(tLang, " Reply", " پاسخ دادن"), callback_data: `msgf_${user.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.writing) }]]
            }
          }, env);

          await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.check} <b>Message sent to your friend!</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.check} <b>پیام شما با موفقیت برای دوستتان ارسال شد!</b></blockquote>`), parse_mode: "HTML", reply_markup: getMenu(user.language) }, env);
        }
      }
      user.state = "IDLE";
      await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
      return;
    }
  }

  // ==========================================
  // 🌟 ANONYMOUS MESSAGE & REPLY LOGIC
  // ==========================================
  if (user.state.startsWith("ANON_MSG_")) {
    const targetId = user.state.split("_")[2];
    
const menuTexts = ["Random Match", "چت ناشناس", "Play Turn", "بازی نوبتی", "Play in Group", "بازی در گروه", "Play in Private (DM)", "بازی در پی‌وی", "My Anonymous Link", "لینک پیام ناشناس من", "Giveaway Tickets", "تیکت‌های قرعه‌کشی", "Support & Ads", "پشتیبانی و تبلیغات", "My Profile", "پروفایل من", "Change Language", "تغییر زبان"];
    if (menuTexts.includes(text) || text.startsWith("/")) {
      await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.alert} <b>You are writing an anonymous message.</b>\nSend your text or tap Cancel below.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.alert} <b>شما در حال نوشتن پیام ناشناس هستید.</b>\nمتن خود را بفرستید یا از دکمه زیر لغو کنید.</blockquote>`), parse_mode: "HTML" }, env);
      return;
    }

    if (!msg.text) {
       await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.cross} <b>For safety, please send TEXT only.</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} <b>جهت امنیت، لطفاً فقط متن ارسال کنید.</b></blockquote>`), parse_mode: "HTML" }, env);
       return;
    }

    let targetUserStr = await env.COUPLES_KV.get(`user:${targetId}`);
    if (targetUserStr) {
       let targetUser = JSON.parse(targetUserStr);
       let tLang = targetUser.language || "en";
       
       if (!targetUser.blocked) targetUser.blocked = [];
       if (targetUser.blocked.includes(user.id.toString()) || targetUser.blocked.includes(user.id)) {
           await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.cross} <b>Message could not be sent.</b> You have been blocked by this user.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} <b>پیام ارسال نشد.</b> شما توسط این کاربر مسدود شده‌اید.</blockquote>`), parse_mode: "HTML" }, env);
       } else {
           await sendTelegram("sendMessage", {
             chat_id: targetId,
             text: t(tLang, `<blockquote>${PREMIUM_EMOJIS.heart_box} <b>New Anonymous Message / Reply:</b>\n\n"${msg.text}"</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.heart_box} <b>پیام یا پاسخ ناشناس جدید:</b>\n\n"${msg.text}"</blockquote>`),
             parse_mode: "HTML",
             reply_markup: {
                 inline_keyboard: [
                     [{ text: t(tLang, "Reply", "پاسخ دادن"), callback_data: `anonreply_${user.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.writing) }],
                     [{ text: t(tLang, "Add Friend", "درخواست دوستی"), callback_data: `anonreqfriend_${user.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.thumbs_up) }],
                     [{ text: t(tLang, "Block User", "مسدود کردن کاربر"), callback_data: `anonblock_${user.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]
                 ]
             }
           }, env);
           
           await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.check} <b>Your anonymous message was sent successfully!</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.check} <b>پیام ناشناس شما با موفقیت ارسال شد!</b></blockquote>`), parse_mode: "HTML", reply_markup: getMenu(user.language) }, env);
       }
    } else {
       await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.cross} <b>User not found.</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} <b>کاربر پیدا نشد.</b></blockquote>`), parse_mode: "HTML" }, env);
    }
    
    user.state = "IDLE";
    await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
    return;
  }

  if (text.startsWith("/start")) {
    // 🚀 BUG FIX: Prevent soft-locks by allowing /start to act as a universal reset
    if (user.state !== "IDLE" && !user.state.startsWith("REG_")) {
        if (user.state === "IN_MATCH") {
            await breakMatch(user, env, ctx);
        } else if (user.state === "IN_QUEUE") {
            const queueKey = "match_queue_all"; 
            let queue = JSON.parse(await env.COUPLES_KV.get(queueKey) || "[]");
            queue = queue.filter(item => {
                let itemId = typeof item === 'object' ? item.id : item;
                return itemId.toString() !== userId.toString();
            });
            await env.COUPLES_KV.put(queueKey, JSON.stringify(queue)); // Removes them from matchmaking
        }
        user.state = "IDLE";
        await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
    }
    
    const startArg = text.split(" ")[1];
    if (startArg) {
      if (startArg.startsWith("ref_")) {
          // Tell the person clicking the link they are already registered
          await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.alert} <b>You are already registered!</b>\nShare your own link to get Reputation points.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.alert} <b>شما قبلا ثبت نام کرده‌اید!</b>\nلینک خودتان را برای دوستان بفرستید تا اعتبار بگیرید.</blockquote>`), parse_mode: "HTML" }, env);
          
          // 🚨 NEW: Notify the referrer that their friend was already an old user
          const refId = startArg.split("_")[1];
          if (refId && refId !== userId.toString()) {
              let refUserStr = await env.COUPLES_KV.get(`user:${refId}`);
              if (refUserStr) {
                  let refUser = JSON.parse(refUserStr);
                  let inviterLang = refUser.language || "en";
                  
                  ctx.waitUntil(sendTelegram("sendMessage", { 
                      chat_id: refId, 
                      text: t(inviterLang, 
                          `<blockquote>${PREMIUM_EMOJIS.alert} A friend just clicked your link, but they are <b>already a registered user</b>! (Invites only count for new users).</blockquote>`, 
                          `<blockquote>${PREMIUM_EMOJIS.alert} یک دوست روی لینک شما کلیک کرد، اما او <b>از قبل در ربات ثبت‌نام کرده بود</b>! (دعوت‌ها فقط برای کاربران جدید محاسبه می‌شوند).</blockquote>`
                      ), 
                      parse_mode: "HTML" 
                  }, env));
              }
          }
      }

        else if (startArg.startsWith("esm_")) {
          const gameId = startArg.split("_")[1];
          let gStr = await env.COUPLES_KV.get(`game:${gameId}`);
          if (gStr) {
              let game = JSON.parse(gStr);
              if (game.state === "PLAYING") {
                  user.state = `ESM_TYPING_${gameId}`;
                  await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
                  await sendTelegram("sendMessage", {
                      chat_id: chatId, 
                      text: t(user.language, `<blockquote>📝 <b>Esm Famil!</b>\n\nLetter: <b>${game.letter}</b>\n\nSend your answers in ONE message, separated by dashes ( - ).\n\nExample:\nName - City - Fruit - Animal - Object</blockquote>`, `<blockquote>📝 <b>اسم فامیل!</b>\n\nحرف انتخاب شده: 【 <b>${game.letter}</b> 】\n\nپنج کلمه خود را در یک پیام، و با خط فاصله (-) جدا کنید و بفرستید.\n\nمثال:\nاسم - شهر - میوه - حیوان - اشیا</blockquote>`), 
                      parse_mode: "HTML"
                  }, env);
                  return;
              } else {
                  await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, "Game is not active right now.", "بازی در حال حاضر فعال نیست.") }, env);
              }
          }
      }

      else if (startArg.startsWith("anon_")) {
          const targetId = startArg.split("_")[1];
          if (targetId === userId.toString()) {
            await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.cross} You cannot send an anonymous message to yourself!</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} شما نمی‌توانید به خودتان پیام ناشناس بفرستید!</blockquote>`), parse_mode: "HTML" }, env);
            return;
          }
          user.state = `ANON_MSG_${targetId}`;
          await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
          
          await sendTelegram("sendMessage", { 
            chat_id: chatId, 
            text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.writing} <b>Now, write your anonymous message below:</b>\n\n(It will be sent directly to the user without revealing your identity. Text only!)</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.writing} <b>حالا پیام ناشناس خود را بنویسید:</b>\n\n(پیام شما کاملاً ناشناس به دست شخص می‌رسد. لطفاً فقط متن بفرستید!)</blockquote>`),
            parse_mode: "HTML",
            reply_markup: { inline_keyboard: [[{ text: t(user.language, "❌ Cancel", "❌ لغو"), callback_data: "cancel_anon" }]] }
          }, env);
          return;
      }
    }

    await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.party} <b>Welcome!</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.party} <b>خوش آمدید!</b></blockquote>`), parse_mode: "HTML", reply_markup: getMenu(user.language) }, env);
    
   // 🌟 SHOW GIVEAWAY TO EXISTING USERS ON START
    const gaStr = await env.COUPLES_KV.get("active_giveaway");
    if (gaStr) {
        const ga = JSON.parse(gaStr);
        let timeLeftText = "";
        if (ga.type === "days") {
            const daysLeft = Math.max(0, Math.ceil((ga.endTime - Date.now()) / (1000 * 60 * 60 * 24)));
            timeLeftText = `\n\n⏳ <b>Time Remaining:</b> ${daysLeft} Days! / <b>زمان باقی‌مانده:</b> ${daysLeft} روز!`;
        }
        
        const gaMessage = (ga.htmlText || ga.text) + timeLeftText;
        
        // Fetch the latest required channels dynamically
        const reqChannels = JSON.parse(await env.COUPLES_KV.get("required_channels") || "[]");
        
        const payload = { 
            chat_id: chatId, 
            parse_mode: "HTML", 
            reply_markup: getGaKeyboard(userId, ga.sponsors || ga.link, ga.text, env, reqChannels, user.language || "en")
        };
        
        if (ga.photoId) {
            payload.photo = ga.photoId; payload.caption = gaMessage;
            await sendTelegram("sendPhoto", payload, env);
        } else {
            payload.text = gaMessage;
            await sendTelegram("sendMessage", payload, env);
        }
    }
    return;
  }

  // ==========================================
  // 🔓 UNIVERSAL MENU INTERCEPTOR (FIXED)
  // ==========================================
  const universalMenuTexts = ["Random Match", "چت ناشناس", "Play Turn", "بازی نوبتی", "Play in Group", "بازی در گروه", "Play in Private (DM)", "بازی در پی‌وی", "My Anonymous Link", "لینک پیام ناشناس من", "Giveaway Tickets", "تیکت‌های قرعه‌کشی", "Support & Ads", "پشتیبانی و تبلیغات", "My Profile", "پروفایل من", "Change Language", "تغییر زبان"];
  if (universalMenuTexts.includes(text) && (user.state === "IN_QUEUE" || user.state === "IN_MATCH")) {
      if (user.state === "IN_MATCH") {
          await breakMatch(user, env, ctx);
      } else if (user.state === "IN_QUEUE") {
          const queueKey = "match_queue_all"; 
          let queue = JSON.parse(await env.COUPLES_KV.get(queueKey) || "[]");
          queue = queue.filter(item => (typeof item === 'object' ? item.id : item).toString() !== userId.toString());
          await env.COUPLES_KV.put(queueKey, JSON.stringify(queue));
      }
      user.state = "IDLE";
      await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
  }


    // ==========================================
  // ESM FAMIL TYPING STATE
  // ==========================================
  if (user.state.startsWith("ESM_TYPING_")) {
      const gameId = user.state.split("_")[2];
      let gStr = await env.COUPLES_KV.get(`game:${gameId}`);
      if (gStr) {
          let game = JSON.parse(gStr);
          if (game.state === "PLAYING") {
              let answers = text.split("-").map(a => a.trim());
              if (answers.length < ESM_CATEGORIES.length) {
                   await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `❌ You missed some categories! You need ${ESM_CATEGORIES.length} words separated by dashes (-). Try again:`, `❌ بعضی دسته‌ها خالی موند! شما باید ${ESM_CATEGORIES.length} کلمه با خط فاصله بفرستید. دوباره بفرستید:`) }, env);
                   return;
              }
              if (!game.answers) game.answers = {};
              if (!game.submitTimes) game.submitTimes = {};
              
              game.answers[userId] = answers.slice(0, ESM_CATEGORIES.length);
              game.submitTimes[userId] = Date.now();
              
              await env.COUPLES_KV.put(`game:${gameId}`, JSON.stringify(game), { expirationTtl: 3600 });
              user.state = "IDLE";
              await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
              
              await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>✅ <b>Answers saved!</b>\nGo back to the group to see the results when the host ends the round.</blockquote>`, `<blockquote>✅ <b>جواب‌های شما ثبت شد!</b>\nبه گروه برگردید تا به محض پایان راند نتایج رو ببینید.</blockquote>`), parse_mode: "HTML" }, env);
              return;
          }
      }
      user.state = "IDLE";
      await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
      await sendTelegram("sendMessage", { chat_id: chatId, text: "⏳ Game expired.", parse_mode: "HTML" }, env);
      return;
  }

  // ==========================================
  // IN MATCH STATE 
  // ==========================================
  if (user.state === "IN_MATCH") {
    if (text === "End Chat" || text === "پایان چت" || text === "/leave") {
     await breakMatch(user, env, ctx); return;
    }

if (text === "Partner Profile" || text === "پروفایل هم‌صحبت") {
          const matchStr = await env.COUPLES_KV.get(`chat:${user.matchId}`);
      if (matchStr) {
        const match = JSON.parse(matchStr);
        const partnerId = match.u1 == user.id ? match.u2 : match.u1;
        let pUserStr = await env.COUPLES_KV.get(`user:${partnerId}`);
        if (pUserStr) {
          let pUser = JSON.parse(pUserStr);
          let profText = t(user.language,
            `<blockquote>👤 <b>Partner Profile</b>\n\n<b>Name:</b> ${sn(pUser.name) || "Anonymous"}\n<b>Age:</b> ${pUser.age || "Unknown"}\n<b>Gender:</b> ${sn(pUser.gender) || "Unknown"}\n${PREMIUM_EMOJIS.star} <b>Reputation:</b> ${pUser.reputation || 0}</blockquote>`,
            `<blockquote>👤 <b>پروفایل هم‌صحبت</b>\n\n<b>نام:</b> ${sn(pUser.name) || "ناشناس"}\n<b>سن:</b> ${pUser.age || "نامشخص"}\n<b>جنسیت:</b> ${sn(pUser.gender) || "نامشخص"}\n${PREMIUM_EMOJIS.star} <b>اعتبار:</b> ${pUser.reputation || 0}</blockquote>`
          );
          await sendTelegram("sendMessage", { chat_id: chatId, text: profText, parse_mode: "HTML" }, env);

          // 🔔 Notify the partner that their profile was visited!
          const visitNotice = t(pUser.language || "en",
            `<blockquote>${PREMIUM_EMOJIS.profile} <b>Your chat partner visited your profile!</b></blockquote>`,
            `<blockquote>${PREMIUM_EMOJIS.profile} <b>هم‌صحبت شما از پروفایل شما بازدید کرد!</b></blockquote>`
          );
          ctx.waitUntil(sendTelegram("sendMessage", { chat_id: partnerId, text: visitNotice, parse_mode: "HTML" }, env));
        }
      }
      return;
    }

   if (text === "❌⭕️ Tic-Tac-Toe" || text === "❌⭕️ بازی دوز") {
      const matchStr = await env.COUPLES_KV.get(`chat:${user.matchId}`);
      if (matchStr) {
        const match = JSON.parse(matchStr);
        const partnerId = match.u1 == user.id ? match.u2 : match.u1;

        let ttt = {
          board: [0, 0, 0, 0, 0, 0, 0, 0, 0],
          pX: user.id.toString(),
          pO: partnerId.toString(),
          turn: user.id.toString(),
          msgX: null,
          msgO: null
        };

        const txtX = t(user.language, `<blockquote>🎮 <b>Tic-Tac-Toe</b>\n\nYou are ❌. It's your turn!</blockquote>`, `<blockquote>🎮 <b>بازی دوز</b>\n\nشما ❌ هستید. نوبت شماست!</blockquote>`);
        const resX = await sendTelegram("sendMessage", { chat_id: user.id, text: txtX, parse_mode: "HTML", reply_markup: getTttKeyboard(ttt.board, user.matchId) }, env);
        try { const d = await resX.json(); if (d.ok) ttt.msgX = d.result.message_id; } catch(e){}

        let pUserStr = await env.COUPLES_KV.get(`user:${partnerId}`);
        let pLang = pUserStr ? JSON.parse(pUserStr).language || "en" : "en";
        
        const txtO = t(pLang, `<blockquote>🎮 <b>Tic-Tac-Toe</b>\n\nPartner challenged you! You are ⭕️. Waiting for ❌ to play...</blockquote>`, `<blockquote>🎮 <b>بازی دوز</b>\n\nهم‌صحبت شما رو به چالش کشید! شما ⭕️ هستید. منتظر حرکت ❌...</blockquote>`);
        const resO = await sendTelegram("sendMessage", { chat_id: partnerId, text: txtO, parse_mode: "HTML", reply_markup: getTttKeyboard(ttt.board, user.matchId) }, env);
        try { const d = await resO.json(); if (d.ok) ttt.msgO = d.result.message_id; } catch(e){}

        await env.COUPLES_KV.put(`ttt:${user.matchId}`, JSON.stringify(ttt), { expirationTtl: 3600 });
      }
      return;
    }

    if (text === "📝 Esm Famil" || text === "📝 اسم فامیل") {
      const matchStr = await env.COUPLES_KV.get(`chat:${user.matchId}`);
      if (matchStr) {
        const match = JSON.parse(matchStr);
        const partnerId = match.u1 == user.id ? match.u2 : match.u1;
        let pUserStr = await env.COUPLES_KV.get(`user:${partnerId}`);
        let pUser = pUserStr ? JSON.parse(pUserStr) : { name: "Partner", language: "en" };

        const eId = user.matchId; // Use the matchId as the game session ID
        const pool = user.language === "fa" ? ESM_LETTERS_FA : ESM_LETTERS_EN;
        const letter = pool[Math.floor(Math.random() * pool.length)];

        const esmGame = { 
            id: eId, type: "esm", lang: user.language, hostId: user.id, 
            players: [{id: user.id, name: user.name}, {id: partnerId, name: pUser.name}], 
            state: "PLAYING", letter: letter, answers: {}, submitTimes: {}, scores: {}, manageMode: false, isAnon: true
        };
        await env.COUPLES_KV.put(`game:${eId}`, JSON.stringify(esmGame), { expirationTtl: 3600 });

        let botUsername = env.BOT_USERNAME || "TruthDareCouplesbot";
        const btn = { inline_keyboard: [
            [{ text: t(user.language, "📝 Write Answers", "📝 نوشتن جواب‌ها"), url: `https://t.me/${botUsername}?start=esm_${eId}` }],
            [{ text: t(user.language, "🛑 End Round & Score", "🛑 پایان و محاسبه امتیاز"), callback_data: `efinish_${eId}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]
        ]};

        const txtEn = `<blockquote>📝 <b>Esm Famil!</b>\n\n🎯 <b>Letter:</b> 【 <b>${letter}</b> 】\n\n<b>Categories:</b>\n${ESM_CATEGORIES.join(" | ")}</blockquote>`;
        const txtFa = `<blockquote>📝 <b>اسم فامیل!</b>\n\n🎯 <b>حرف انتخابی:</b> 【 <b>${letter}</b> 】\n\n<b>دسته‌بندی‌ها:</b>\n${ESM_CATEGORIES.join(" | ")}</blockquote>`;

        await sendTelegram("sendMessage", { chat_id: user.id, text: txtEn, parse_mode: "HTML", reply_markup: btn }, env);
        await sendTelegram("sendMessage", { chat_id: partnerId, text: txtFa, parse_mode: "HTML", reply_markup: btn }, env);
      }
      return;
    }

    if (text === "🎲 Truth or Dare" || text === "🎲 جرعت یا حقیقت") {
         await sendTelegram("sendMessage", {
           chat_id: chatId, 
           text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.spin} <b>Choose a challenge to send:</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.spin} <b>یک چالش برای هم‌صحبت خود انتخاب کنید:</b></blockquote>`), 
           parse_mode: "HTML",
           reply_markup: { inline_keyboard: [
               [
                 { text: t(user.language, "Normal Truth", "حقیقت عادی"), callback_data: `atruth_n`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.truth_n) }, 
                 { text: t(user.language, "Spicy Truth", "حقیقت اروتیک"), callback_data: `atruth_s`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.truth_s) }
               ],
               [
                 { text: t(user.language, "Normal Dare", "جرعت عادی"), callback_data: `adare_n`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.dare_n) }, 
                 { text: t(user.language, "Spicy Dare", "جرعت اروتیک"), callback_data: `adare_s`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.dare_s) }
               ]
           ]}
         }, env);
         return;
    }

if (text === "Spicy or Chill" || text === "چالش و جوکر") {
          // Pick randomly between normal couples truth or dare to make it fun and unpredictable
      const type = Math.random() > 0.5 ? "truth" : "dare";
      const item = await getRandomItem(type, "normal", env, user.language);
      
      const typeLabelEn = type === "truth" ? "💬 Vibe Question" : "🔥 Playful Challenge";
      const typeLabelFa = type === "truth" ? "💬 سوال صمیمانه" : "🔥 چالش بازی";

      const promptMsg = t(user.language, 
        `<blockquote>🎯 <b>${typeLabelEn}:</b>\n\n${item}</blockquote>`, 
        `<blockquote>🎯 <b>${typeLabelFa}:</b>\n\n${item}</blockquote>`
      );

      // Forward it directly to the partner (Fixing the HTML formatting bug)
      const matchStr = await env.COUPLES_KV.get(`chat:${user.matchId}`);
      if (matchStr) {
        const match = JSON.parse(matchStr);
        const partnerId = match.u1 == user.id ? match.u2 : match.u1;
        await sendTelegram("sendMessage", { chat_id: partnerId, text: promptMsg, parse_mode: "HTML" }, env);
      }
      
      await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.check} <i>You sent a challenge:</i>\n\n${item}</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.check} <i>این چالش را فرستادید:</i>\n\n${item}</blockquote>`), parse_mode: "HTML" }, env);
      return;
    }
if (text === "Add Friend" || text === "افزودن دوست") {
          await forwardFriendRequest(user, env);
      await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.check} <b>Friend request sent!</b>\nThey must accept it before you become friends.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.check} <b>درخواست دوستی ارسال شد!</b>\nطرف مقابل باید تایید کند تا دوست شوید.</blockquote>`), parse_mode: "HTML" }, env);
      return;
    }

    if (containsBlockedInfo(text)) {
      user.strikes += 1;
      let warningMsg = t(user.language, `<blockquote>${PREMIUM_EMOJIS.siren} <b>WARNING:</b> Sharing links, usernames, or numbers is strictly forbidden.\n\n<i>Strike ${user.strikes}/3</i></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.siren} <b>هشدار:</b> ارسال لینک، آیدی یا شماره تلفن ممنوع است.\n\n<i>اخطار ${user.strikes}/3</i></blockquote>`);
      if (user.strikes % 3 === 0) {
        const banDays = user.strikes / 3;
        user.bannedUntil = Date.now() + (banDays * 24 * 60 * 60 * 1000);
        await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
        await sendTelegram("sendMessage", { chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.cross} <b>You have been banned for ${banDays * 24} hours</b> due to repeated rules violations.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} <b>شما به مدت ${banDays * 24} ساعت مسدود شدید</b> (نقض قوانین).</blockquote>`), parse_mode: "HTML", reply_markup: { remove_keyboard: true } }, env);
        await breakMatch(user, env, ctx); 
        return;
      }
      await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));
      await sendTelegram("sendMessage", { chat_id: chatId, text: warningMsg, parse_mode: "HTML" }, env);
      return; 
    }
    
    // 🚨 REPORT FEATURE
    const lowerText = text.toLowerCase().trim();
    if (lowerText === "report" || lowerText === "گزارش" || lowerText === "گذارش") {
      const matchStr = await env.COUPLES_KV.get(`chat:${user.matchId}`);
      if (matchStr) {
        const match = JSON.parse(matchStr);
        const reportedId = match.u1 == user.id ? match.u2 : match.u1;
        
        // 1. Send the Alert with IDs
        await sendTelegram("sendMessage", { 
          chat_id: "7408700535", 
          text: `🚨 <b>New Report in Anonymous Chat</b>\n\n<b>Reporter ID:</b> <code>${user.id}</code>\n<b>Reported User ID:</b> <code>${reportedId}</code>\n\n<i>Below is the exact message they reported (if they replied to it):</i>`, 
          parse_mode: "HTML" 
        }, env);

        // 2. Forward the exact message they replied to directly to you (the evidence!)
        if (msg.reply_to_message) {
            await sendTelegram("forwardMessage", {
                chat_id: "7408700535",
                from_chat_id: chatId,
                message_id: msg.reply_to_message.message_id
            }, env);
        }

        // 3. Notify the user
        await sendTelegram("sendMessage", { 
          chat_id: chatId, 
          text: t(user.language, `<blockquote>✅ <b>Report submitted!</b>\nAdmin will review this user.</blockquote>`, `<blockquote>✅ <b>گزارش ثبت شد!</b>\nادمین پیام تخلف و آیدی شخص را بررسی خواهد کرد.</blockquote>`), 
          parse_mode: "HTML" 
        }, env);
      }
      return; // Do not forward the report word to the partner
    }

    await forwardToMatch(user, msg, env);
    return;
  }

 if (user.state === "IN_QUEUE") {
    const lang = user.language || "en";
    
    const enMsg = `<blockquote>${PREMIUM_EMOJIS.hourglass} <b>Still in the queue!</b>\n\n${PREMIUM_EMOJIS.coffee} Since our community is currently small, it might take a little while. Leave me be and minimize the app—I will instantly message you right here the moment I find a match for you!</blockquote>`;
    const faMsg = `<blockquote>${PREMIUM_EMOJIS.hourglass} <b>هنوز در صف انتظار هستی!</b>\n\n${PREMIUM_EMOJIS.coffee} از اونجایی که ربات تازه کاره، ممکنه پیدا شدن هم‌صحبت یه مقدار طول بکشه. می‌تونی از ربات بری بیرون و به کارات برسی—به محض اینکه یک نفر پیدا شد، خودم همینجا بهت پیام میدم!</blockquote>`;

    await sendTelegram("sendMessage", { 
      chat_id: chatId, text: t(lang, enMsg, faMsg), parse_mode: "HTML",
      reply_markup: { inline_keyboard: [[{ text: t(lang, "❌ Cancel Search", "❌ لغو جستجو"), callback_data: "cancel_queue" }]] }
    }, env);
    return;
  }

 if (text === "Random Match" || text === "چت ناشناس") {
    const lang = user.language || "en";

    if (!user.rulesAccepted) {
      const rulesText = t(lang,
        `<blockquote>${PREMIUM_EMOJIS.alert} <b>Anonymous Chat Rules</b>\n\nBefore you start searching, please agree to our community rules:\n1. No sharing personal info, IDs, links, or phone numbers.\n2. All Media (photos, videos, voice notes) is blocked for your safety.\n\n🔥 <b>NEW: Burn After Reading!</b>\nWhen you tap "End Chat", the bot instantly wipes the entire conversation from both screens. You are 100% safe!\n\n<i>Violating rules will result in an automatic ban.</i></blockquote>`,
        `<blockquote>${PREMIUM_EMOJIS.alert} <b>قوانین چت ناشناس</b>\n\nلطفاً پیش از شروع جستجو، قوانین زیر را بپذیرید:\n۱. ارسال هرگونه اطلاعات شخصی، آیدی، لینک و شماره تلفن اکیداً ممنوع است.\n۲. جهت حفظ امنیت، ارسال عکس، ویدیو، استیکر و ویس کاملاً مسدود است.\n\n🔥 <b>جدید: حذف خودکار پیام‌ها!</b>\nبا زدن دکمه "پایان چت"، ربات بلافاصله تمام تاریخچه گفتگو را از صفحه هر دو نفر پاک می‌کند. امنیت شما ۱۰۰٪ تضمین شده است!\n\n<i>تخلف از این موارد باعث مسدود شدن فوری شما می‌شود.</i></blockquote>`
      );
      await sendTelegram("sendMessage", {
        chat_id: chatId, text: rulesText, parse_mode: "HTML",
        reply_markup: { inline_keyboard: [[{ text: t(lang, "✅ I Agree to the Rules", "✅ قوانین را می‌پذیرم"), callback_data: "accept_rules", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.check) }]] }
      }, env);
      return;
    }

    user.state = "QUEUE_PREF";
    await env.COUPLES_KV.put(`user:${userId}`, JSON.stringify(user));

    await sendTelegram("sendMessage", {
      chat_id: chatId,
      text: t(lang, `<blockquote>${PREMIUM_EMOJIS.thought} <b>Who do you want to talk to?</b>\n\nPick your preference below:</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.thought} <b>دوست داری با کی صحبت کنی؟</b>\n\nیک گزینه رو انتخاب کن:</blockquote>`),
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [{ text: t(lang, "Boy", "آقا / پسر"), callback_data: "qpref_boy", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) }, { text: t(lang, "Girl", "خانم / دختر"), callback_data: "qpref_girl", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) }],
          [{ text: t(lang, "Anyone", "فرقی نمیکنه (هرکسی)"), callback_data: "qpref_all", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.masks) }]
        ]
      }
    }, env);
    return;
  }

if (text === "My Anonymous Link" || text === "لینک پیام ناشناس من"){
      const botUser = env.BOT_USERNAME || "TruthDareCouplesbot"; 
    const link = `https://t.me/${botUser}?start=anon_${userId}`;
    
    const msgEn = `<blockquote>${PREMIUM_EMOJIS.link} <b>Your Anonymous Link:</b>\n\nShare this specific link on your Instagram story or bio to receive secret, anonymous messages from others!\n\n${PREMIUM_EMOJIS.gift_box} <code>${link}</code></blockquote>`;
    const msgFa = `<blockquote>${PREMIUM_EMOJIS.link} <b>لینک ناشناس اختصاصی شما:</b>\n\nاین لینک رو کپی کن و بذار تو استوری یا بیو اینستاگرامت تا بقیه بتونن به صورت کاملاً ناشناس بهت پیام بدن!\n\n${PREMIUM_EMOJIS.gift_box} <code>${link}</code></blockquote>`;
    
    await sendTelegram("sendMessage", {
      chat_id: chatId, 
      text: t(user.language, msgEn, msgFa), 
      parse_mode: "HTML", 
      disable_web_page_preview: true,
      reply_markup: {
        inline_keyboard: [
          [{ 
            text: t(user.language, "📞 Forward to a Friend", "📞 ارسال به یک دوست"), 
            url: `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${t(user.language, encodeURIComponent("Send me an anonymous secret! 🤫"), encodeURIComponent("به من یه پیام ناشناس بفرست! 🤫"))}`,
            icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.phone_btn)
          }]
        ]
      }
    }, env);
    return;
  }

 // ==========================================
  // 📢 SUPPORT & ADVERTISING (MONETIZATION)
  // ==========================================
  if (text === "Support & Ads" || text === "پشتیبانی و تبلیغات" || text === "/support") {
    const supportEn = `<blockquote>${PREMIUM_EMOJIS.gem} <b>Support, News & Ads</b>\n\nJoin our official channel <b>@TruthDareCouples</b> for the latest bot updates, news, and new features!\n\nIf you have any questions, bug reports, or want to <b>advertise your channel</b> to our community, contact me below.</blockquote>`;

    const supportFa = `<blockquote>${PREMIUM_EMOJIS.gem} <b>پشتیبانی، اخبار و تبلیغات</b>\n\nبرای اطلاع از آخرین آپدیت‌ها، اخبار و امکانات جدید ربات، در کانال رسمی ما <b>@TruthDareCouples</b> عضو شوید!\n\nاگه سوالی دارید، مشکلی دیدید، یا قصد <b>تبلیغات</b> دارید، به من پیام بدید.</blockquote>`;
    
    await sendTelegram("sendMessage", {
      chat_id: chatId,
      text: t(user.language, supportEn, supportFa),
      parse_mode: "HTML",
      disable_web_page_preview: true,
      reply_markup: {
        inline_keyboard: [
          [{ text: t(user.language, "📢 Join Official Channel", "📢 عضویت در کانال رسمی"), url: "https://t.me/TruthDareCouples", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.link) }],
          [{ text: t(user.language, "💬 Contact Support / پشتیبانی", "💬 ارتباط با پشتیبانی"), url: "https://t.me/SakarSheikhi", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.writing) }]
        ]
      }
      
    }, env);
    return;
  }

  if (text === "My Profile" || text === "پروفایل من") {
    const botUser = env.BOT_USERNAME || "TruthDareCouplesbot"; 
    const fullInviteLink = `https://t.me/${botUser}?start=ref_${userId}`;
    
    let friendsSlice = user.friends ? user.friends.slice(0, 6) : [];
    let friendsList = friendsSlice.length > 0 ? friendsSlice.map(f => `• ${sn(f.name)}`).join("\n") : t(user.language, "_No friends yet_", "_هنوز دوستی ندارید_");

   let profileBtns = [];
    
    profileBtns.push([
      { text: t(user.language, "Share Invite Link", "ارسال لینک دعوت"), url: `https://t.me/share/url?url=${encodeURIComponent(fullInviteLink)}&text=${t(user.language, encodeURIComponent("Let's play together!"), encodeURIComponent("بیا با هم بازی کنیم!"))}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.link) }
    ]);

    if (user.pendingRequests && user.pendingRequests.length > 0) {
      profileBtns.push([{ 
          text: t(user.language,`Friend Requests (${user.pendingRequests.length})`, `درخواست‌ها (${user.pendingRequests.length})`), 
          callback_data: `view_reqs`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.alert) 
      }]);
    }

    if (user.friends && user.friends.length > 0) {
      friendsSlice.forEach(f => {
        profileBtns.push([
          { text: `${sn(f.name)}`, callback_data: `vprof_${f.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) },
          { text: t(user.language, " Chat", " پیام"), callback_data: `msgf_${f.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.writing) }
        ]);
      });

      // If user has more than 6 friends, show a pagination button for page 2 (friends 7 to 12)
      if (user.friends.length > 6) {
        profileBtns.push([
          { text: t(user.language, "➡️ More Friends (7-12)", "➡️ دوستان بیشتر (۷ تا ۱۲)"), callback_data: "friends_page_2" }
        ]);
      }
    }

    profileBtns.push([
      { text: t(user.language, " Edit Profile", " ویرایش پروفایل"), callback_data: "edit_profile", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.writing) }
    ]);

    await sendTelegram("sendMessage", {
      chat_id: chatId,
      text: t(user.language, 
        `<blockquote>👤 <b>Profile</b>\nName: ${sn(user.name)} | Age: ${user.age} | Gender: ${sn(user.gender) || "-"}\n${PREMIUM_EMOJIS.star} Rep: ${user.reputation || 0}\n${PREMIUM_EMOJIS.link} <code>t.me/${botUser}?start=ref_${userId}</code></blockquote>`,
        `<blockquote>👤 <b>پروفایل</b>\nنام: ${sn(user.name)} | سن: ${user.age} | جنسیت: ${sn(user.gender) || "-"}\n${PREMIUM_EMOJIS.star} اعتبار: ${user.reputation || 0}\n${PREMIUM_EMOJIS.link} <code>t.me/${botUser}?start=ref_${userId}</code></blockquote>`
      ),
      parse_mode: "HTML",
      reply_markup: { inline_keyboard: profileBtns }
    }, env);
    return;
  }

  if (text === "Play Turn" || text === "بازی نوبتی" || text === "/play") {
    await sendTelegram("sendMessage", {
      chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.spin} <b>Turn started by ${sn(msg.from.first_name)}</b>\nPick your category:</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.spin} <b>نوبت ${sn(msg.from.first_name)} شروع شد</b>\nدسته‌بندی را انتخاب کنید:</blockquote>`), parse_mode: "HTML",
      reply_markup: { inline_keyboard: [
          [
            { text: t(user.language, "Normal Truth", "حقیقت عادی"), callback_data: `truth_n_${userId}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.truth_n) }, 
            { text: t(user.language, "Spicy Truth", "حقیقت اروتیک"), callback_data: `truth_s_${userId}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.truth_s) }
          ],
          [
            { text: t(user.language, "Normal Dare", "جرعت عادی"), callback_data: `dare_n_${userId}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.dare_n) }, 
            { text: t(user.language, "Spicy Dare", "جرعت اروتیک"), callback_data: `dare_s_${userId}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.dare_s) }
          ]
      ]}
    }, env);
    return;
  }

  if (text === "Play in Group" || text === "بازی در گروه") {
    await sendTelegram("sendMessage", {
      chat_id: chatId, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.masks} <b>Group Match</b>\n\nClick below to select a group chat and send a multiplayer lobby!</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.masks} <b>بازی گروهی</b>\n\nبرای ارسال بازی، دکمه زیر را لمس کرده و یک گروه را انتخاب کنید!</blockquote>`), parse_mode: "HTML",
      reply_markup: { inline_keyboard: [[{ text: t(user.language, "Choose Group", "انتخاب گروه"), switch_inline_query: "", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.masks) }]] }
    }, env);
    return;
  }

  if (text === "Play in Private (DM)" || text === "بازی در پی‌وی") {
    await sendTelegram("sendMessage", {
      chat_id: chatId, 
      text: t(user.language, 
        `<blockquote>${PREMIUM_EMOJIS.heart_box} <b>Private Match</b>\n\nClick below to challenge your partner to a Couples Game, or invite a friend in their private chat!</blockquote>`, 
        `<blockquote>${PREMIUM_EMOJIS.heart_box} <b>بازی خصوصی</b>\n\nبرای به چالش کشیدن عشقت در یک بازی دونفره، یا دعوت یک دوست، دکمه زیر را لمس کرده و چت شخصی آن‌ها را انتخاب کن!</blockquote>`), parse_mode: "HTML",
reply_markup: { inline_keyboard: [[{ text: t(user.language, "Choose a chat", "انتخاب چت"), switch_inline_query: "", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.heart_box) }]] }
    }, env);
    return;
  }
}

// ==========================================
// CALLBACK QUERY HANDLER
// ==========================================
async function handleCallback(cb, isAdmin, env, ctx) {
  const chatId = cb.message.chat.id;
  const fromId = cb.from.id.toString();
  const data = cb.data;
  
  let user = JSON.parse(await env.COUPLES_KV.get(`user:${fromId}`));
  
  if (!user && !data.startsWith("setlang_")) {
      await sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: "⚠️ Session expired. Please send /start", show_alert: true }, env);
      return;
  }
  
  let lang = user ? (user.language || "en") : "en";
    
    // 🎮 TIC-TAC-TOE LOGIC
  if (data.startsWith("ttt_")) {
    const parts = data.split("_");
    const pos = parseInt(parts[1]);
    const matchId = parts.slice(2).join("_");

    let tttStr = await env.COUPLES_KV.get(`ttt:${matchId}`);
    if (!tttStr) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "Game expired or ended!", "بازی منقضی شده یا پایان یافته!"), show_alert: true }, env);
    
    let ttt = JSON.parse(tttStr);

    if (fromId !== ttt.pX && fromId !== ttt.pO) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: "Not your game!", show_alert: true }, env);
    if (fromId !== ttt.turn) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "Not your turn!", "نوبت شما نیست!"), show_alert: true }, env);
    if (ttt.board[pos] !== 0) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "Spot taken!", "این خانه پر است!"), show_alert: true }, env);

    ttt.board[pos] = fromId === ttt.pX ? 1 : 2;
    ttt.turn = fromId === ttt.pX ? ttt.pO : ttt.pX;

    let status = checkTttWin(ttt.board);
    
    let langX = lang; 
    let langO = lang;
    if (fromId === ttt.pX) {
       let pUserStr = await env.COUPLES_KV.get(`user:${ttt.pO}`);
       if (pUserStr) langO = JSON.parse(pUserStr).language || "en";
    } else {
       let pUserStr = await env.COUPLES_KV.get(`user:${ttt.pX}`);
       if (pUserStr) langX = JSON.parse(pUserStr).language || "en";
    }

    let txtX = ""; let txtO = "";
    let kb = getTttKeyboard(ttt.board, matchId);

    if (status) {
       kb = { inline_keyboard: [] }; 
       if (status === "draw") {
          txtX = t(langX, `<blockquote>🤝 <b>It's a Draw!</b></blockquote>`, `<blockquote>🤝 <b>بازی مساوی شد!</b></blockquote>`);
          txtO = t(langO, `<blockquote>🤝 <b>It's a Draw!</b></blockquote>`, `<blockquote>🤝 <b>بازی مساوی شد!</b></blockquote>`);
       } else {
          let winnerId = status === 1 ? ttt.pX : ttt.pO;
          if (winnerId === ttt.pX) {
             txtX = t(langX, `<blockquote>🏆 <b>You Won!</b></blockquote>`, `<blockquote>🏆 <b>شما برنده شدید!</b></blockquote>`);
             txtO = t(langO, `<blockquote>💀 <b>You Lost!</b></blockquote>`, `<blockquote>💀 <b>شما باختید!</b></blockquote>`);
          } else {
             txtX = t(langX, `<blockquote>💀 <b>You Lost!</b></blockquote>`, `<blockquote>💀 <b>شما باختید!</b></blockquote>`);
             txtO = t(langO, `<blockquote>🏆 <b>You Won!</b></blockquote>`, `<blockquote>🏆 <b>شما برنده شدید!</b></blockquote>`);
          }
       }
       await env.COUPLES_KV.delete(`ttt:${matchId}`);
    } else {
       let isXTurn = ttt.turn === ttt.pX;
       txtX = t(langX, `<blockquote>🎮 <b>Tic-Tac-Toe</b>\n\n${isXTurn ? "Your turn! (❌)" : "Waiting for partner... (⭕️)"}</blockquote>`, `<blockquote>🎮 <b>بازی دوز</b>\n\n${isXTurn ? "نوبت شماست! (❌)" : "منتظر حرکت حریف... (⭕️)"}</blockquote>`);
       txtO = t(langO, `<blockquote>🎮 <b>Tic-Tac-Toe</b>\n\n${!isXTurn ? "Your turn! (⭕️)" : "Waiting for partner... (❌)"}</blockquote>`, `<blockquote>🎮 <b>بازی دوز</b>\n\n${!isXTurn ? "نوبت شماست! (⭕️)" : "منتظر حرکت حریف... (❌)"}</blockquote>`);
       await env.COUPLES_KV.put(`ttt:${matchId}`, JSON.stringify(ttt), { expirationTtl: 3600 });
    }

    if (ttt.msgX) await sendTelegram("editMessageText", { chat_id: ttt.pX, message_id: ttt.msgX, text: txtX, parse_mode: "HTML", reply_markup: kb }, env);
    if (ttt.msgO) await sendTelegram("editMessageText", { chat_id: ttt.pO, message_id: ttt.msgO, text: txtO, parse_mode: "HTML", reply_markup: kb }, env);

    return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }
     // 🎲 ANONYMOUS TRUTH OR DARE LOGIC
  if (data.startsWith("atruth_") || data.startsWith("adare_")) {
      if (user.state !== "IN_MATCH" || !user.matchId) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: "Not in a match!", show_alert: true }, env);

      const matchStr = await env.COUPLES_KV.get(`chat:${user.matchId}`);
      if (!matchStr) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: "Game expired!", show_alert: true }, env);
      
      const match = JSON.parse(matchStr);
      const partnerId = match.u1 == user.id ? match.u2 : match.u1;

      const isTruth = data.startsWith("atruth_");
      const mode = data.endsWith("_n") ? "normal" : "spicy";
      const item = await getRandomItem(isTruth ? "truth" : "dare", mode, env, lang);

      const typeLabelEn = isTruth ? "💬 Truth" : "🔥 Dare";
      const typeLabelFa = isTruth ? "💬 حقیقت" : "🔥 جرعت";

      let pUserStr = await env.COUPLES_KV.get(`user:${partnerId}`);
      let pLang = pUserStr ? JSON.parse(pUserStr).language || "en" : "en";

      const promptMsg = t(pLang, 
        `<blockquote>🎯 <b>Partner chose ${typeLabelEn}:</b>\n\n${item}</blockquote>`, 
        `<blockquote>🎯 <b>هم‌صحبت ${typeLabelFa} رو انتخاب کرد:</b>\n\n${item}</blockquote>`
      );

      await sendTelegram("sendMessage", { chat_id: partnerId, text: promptMsg, parse_mode: "HTML" }, env);
      
      await sendTelegram("editMessageText", { 
          chat_id: chatId, message_id: cb.message.message_id, 
          text: t(lang, `<blockquote>${PREMIUM_EMOJIS.check} <i>Challenge sent:</i>\n\n${item}</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.check} <i>چالش ارسال شد:</i>\n\n${item}</blockquote>`), 
          parse_mode: "HTML" 
      }, env);

      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }
  // 🌟 GENDER PREFERENCE & QUEUE LOGIC
  if (data.startsWith("qpref_")) {
      const pref = data.split("_")[1];
      if (user.state !== "QUEUE_PREF") {
           await sendTelegram("deleteMessage", { chat_id: chatId, message_id: cb.message.message_id }, env);
           return;
      }

      const queueKey = "match_queue_all"; 
      const lockKey = "queue_lock_all"; 

      const lock = await env.COUPLES_KV.get(lockKey);
      if (lock) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "Queue is busy, please try again.", "سیستم شلوغ است، لطفاً دوباره کلیک کنید."), show_alert: true }, env);

      await env.COUPLES_KV.put(lockKey, "1", { expirationTtl: 60 });

      user.state = "IN_QUEUE";
      await env.COUPLES_KV.put(`user:${fromId}`, JSON.stringify(user));

      try {
        let queue = JSON.parse(await env.COUPLES_KV.get(queueKey) || "[]");
      
      // Clean old string formats if they exist, push new object
      queue = queue.filter(item => typeof item === 'object' && item.id !== fromId);
      queue.push({ id: fromId, gender: user.gender || "", pref: pref, joinedAt: Date.now() });

      // Matcher helper: works natively with typed Persian and English genders
      const isGenderMatch = (gStr, p) => {
          if (!gStr) return false;
          let g = gStr.toLowerCase();
          if (p === "boy") return g.includes("آقا") || g.includes("پسر") || g.includes("مرد") || g.includes("boy") || g.includes("male");
          if (p === "girl") return g.includes("خانم") || g.includes("زن") || g.includes("دختر") || g.includes("girl") || g.includes("female");
          return true;
      };

      // Scan the queue for a mutual match
      let matchIndex = -1;
      let myIndex = queue.findIndex(q => q.id === fromId);

      for(let i=0; i < queue.length; i++) {
          if(i === myIndex) continue;
          let partner = queue[i];

          let partnerMatchesMe = pref === "all" || isGenderMatch(partner.gender, pref);
          let iMatchPartner = partner.pref === "all" || isGenderMatch(user.gender, partner.pref);

          if (partnerMatchesMe && iMatchPartner) {
              matchIndex = i;
              break;
          }
      }

      if (matchIndex !== -1) {
          let partner = queue.splice(matchIndex, 1)[0];
          myIndex = queue.findIndex(q => q.id === fromId);
          if (myIndex !== -1) queue.splice(myIndex, 1);

          await env.COUPLES_KV.put(queueKey, JSON.stringify(queue));

          let matchId = `match_${Date.now()}`;
          await env.COUPLES_KV.put(`chat:${matchId}`, JSON.stringify({ u1: fromId, u2: partner.id }), { expirationTtl: 3600 });
          ctx.waitUntil(incrementStat("matches", env));

          await startMatchForUser(fromId, matchId, env, ctx);
          await startMatchForUser(partner.id, matchId, env, ctx);
      } else {
          await env.COUPLES_KV.put(queueKey, JSON.stringify(queue));

          const enMsg = `<blockquote>${PREMIUM_EMOJIS.hourglass} <b>Added to the queue!</b>\n\n${PREMIUM_EMOJIS.coffee} Since our community is currently small, it might take a little while. Leave me be and minimize the app—I will instantly message you right here the moment I find a match for you!</blockquote>`;
          const faMsg = `<blockquote>${PREMIUM_EMOJIS.hourglass} <b>به صف انتظار اضافه شدی!</b>\n\n${PREMIUM_EMOJIS.coffee} از اونجایی که ربات تازه کاره، ممکنه پیدا شدن هم‌صحبت یه مقدار طول بکشه. می‌تونی از ربات بری بیرون و به کارات برسی—به محض اینکه یک نفر پیدا شد، خودم همینجا بهت پیام میدم!</blockquote>`;

         await sendTelegram("editMessageText", {
            chat_id: chatId, message_id: cb.message.message_id,
            text: t(lang, enMsg, faMsg), parse_mode: "HTML",
            reply_markup: { inline_keyboard: [[{ text: t(lang, "Cancel Search", "لغو جستجو"), callback_data: "cancel_queue", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]] }
          }, env);
        }
      } finally {
        await env.COUPLES_KV.delete(lockKey);
        return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
      }
    }
      

  // ADMIN GIVEAWAY TYPE SELECTOR
  if (data.startsWith("gatype_") && isAdmin) {
      let draft = JSON.parse(await env.COUPLES_KV.get("ga_draft") || "{}");
      draft.type = data.split("_")[1];
      user.adminState = "GA_VAL";
      await env.COUPLES_KV.put("ga_draft", JSON.stringify(draft));
      await env.COUPLES_KV.put(`user:${fromId}`, JSON.stringify(user));
      
      const prompt = draft.type === "days" ? "*(Step 4/6)* How many DAYS should the giveaway run? (e.g. 7)" : "*(Step 4/6)* How many additional USERS need to join to trigger the end? (e.g. 1000)";
      await sendTelegram("editMessageText", { chat_id: chatId, message_id: cb.message.message_id, text: prompt, parse_mode: "Markdown" }, env);
      return;
  }

 // POINT-TO-TICKET EXCHANGE
  if (data === "exchange_ticket") {
      const gaStr = await env.COUPLES_KV.get("active_giveaway");
      if (!gaStr) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "No active giveaways!", "قرعه‌کشی فعالی وجود ندارد!"), show_alert: true }, env);

      if ((user.points || 0) >= 100) {
          user.points -= 100;
          user.giveawayTickets = (user.giveawayTickets || 0) + 1;
          await env.COUPLES_KV.put(`user:${fromId}`, JSON.stringify(user));
          
          await sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "✅ Success! You bought 1 Ticket.", "✅ موفقیت‌آمیز! شما ۱ تیکت خریدید."), show_alert: true }, env);
          
          const newPoints = user.points;
          const newTickets = user.giveawayTickets;
          const menuText = t(lang,
              `<blockquote>${PREMIUM_EMOJIS.gift_box} <b>Giveaway Hub</b>\n\n${PREMIUM_EMOJIS.money} <b>Your Points:</b> ${newPoints}\n${PREMIUM_EMOJIS.ticket} <b>Your Tickets:</b> ${newTickets}\n\n<i>Earn points by inviting friends, checking in daily, or playing matches! (1 Ticket = 100 Points)</i></blockquote>`,
              `<blockquote>${PREMIUM_EMOJIS.gift_box} <b>مرکز قرعه‌کشی</b>\n\n${PREMIUM_EMOJIS.money} <b>امتیاز شما:</b> ${newPoints}\n${PREMIUM_EMOJIS.ticket} <b>تیکت‌های شما:</b> ${newTickets}\n\n<i>با دعوت دوستان، ورود روزانه و بازی کردن امتیاز بگیرید! (هر تیکت = ۱۰۰ امتیاز)</i></blockquote>`
          );
          await sendTelegram("editMessageText", { chat_id: chatId, message_id: cb.message.message_id, text: menuText, parse_mode: "HTML", reply_markup: cb.message.reply_markup }, env);
      } else {
          await sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "❌ Not enough points. You need 100.", "❌ امتیاز کافی نیست. ۱۰۰ امتیاز نیاز دارید."), show_alert: true }, env);
      }
      return;
  }

  // STARS-TO-POINTS PURCHASE
  if (data === "buy_points_stars") {
      const gaStr = await env.COUPLES_KV.get("active_giveaway");
      if (!gaStr) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "No active giveaways!", "قرعه‌کشی فعالی وجود ندارد!"), show_alert: true }, env);

      const payload = {
          chat_id: chatId,
          title: t(lang, "500 Points", "۵۰۰ امتیاز"),
          description: t(lang, "Instantly get 500 Points to buy Giveaway Tickets!", "دریافت فوری ۵۰۰ امتیاز برای خرید تیکت!"),
          payload: `points_${fromId}_${Date.now()}`,
          provider_token: "", // Empty for Telegram Stars
          currency: "XTR",
          prices: [{ label: "Price", amount: 1 }] // 1 Star
      };
      await sendTelegram("sendInvoice", payload, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }

  if (data.startsWith("addch_")) {
    if (!isAdmin) return;
    const parts = data.split("_");
    const targetLang = parts[1]; 
    const newChannel = parts.slice(2).join("_");

    let channels = JSON.parse(await env.COUPLES_KV.get("required_channels") || "[]");
    channels = channels.map(c => typeof c === 'string' ? { id: c, lang: "all" } : c);

    if (!channels.find(c => c.id === newChannel)) {
      channels.push({ id: newChannel, lang: targetLang });
      await env.COUPLES_KV.put("required_channels", JSON.stringify(channels));
    }
    await sendTelegram("editMessageText", { chat_id: chatId, message_id: cb.message.message_id, text: `<blockquote>${PREMIUM_EMOJIS.check} <b>Added ${newChannel}.</b>\n🎯 Target Audience: <b>${targetLang.toUpperCase()}</b></blockquote>`, parse_mode: "HTML" }, env);
    return;
  }

  if (data.startsWith("setlang_")) {
    const lang = data.split("_")[1];
    let userStr = await env.COUPLES_KV.get(`user:${fromId}`);
    if (userStr) {
      let u = JSON.parse(userStr);
      u.language = lang;
      if (u.state === "REG_LANG") {
        u.state = "REG_NAME";
        await env.COUPLES_KV.put(`user:${fromId}`, JSON.stringify(u));
        await sendTelegram("editMessageText", { chat_id: chatId, message_id: cb.message.message_id, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.writing} <b>Great! What is your name?</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.writing} <b>عالی! اسم شما چیست؟</b></blockquote>`), parse_mode: "HTML" }, env);
      } else {
        await env.COUPLES_KV.put(`user:${fromId}`, JSON.stringify(u));
        await sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "Language updated!", "زبان تغییر کرد!") }, env);
        await sendTelegram("sendMessage", { chat_id: chatId, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.check} <b>Language changed successfully.</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.check} <b>زبان با موفقیت تغییر کرد.</b></blockquote>`), parse_mode: "HTML", reply_markup: getMenu(lang) }, env);
      }
    }
    return;
  }

 if (data === "edit_profile") {
    user.state = "EDIT_NAME"; // Fix: Safely allows editing without trapping the user
    await env.COUPLES_KV.put(`user:${fromId}`, JSON.stringify(user));
    
    await sendTelegram("sendMessage", { 
      chat_id: chatId, 
      text: t(lang, `<blockquote>${PREMIUM_EMOJIS.writing} <b>Let's update your profile.</b>\n\nWhat is your name?</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.writing} <b>بیایید پروفایل شما را بروز کنیم.</b>\n\nنام جدید شما چیست؟</blockquote>`),
      parse_mode: "HTML"
    }, env);
    return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }

  // Friends Pagination Handlers (Page 1 vs Page 2 for users with 7-12+ friends)
  if (data === "friends_page_1" || data === "friends_page_2") {
    if (!user) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: "⚠️ Session expired.", show_alert: true }, env);
    
    let pageNum = data === "friends_page_2" ? 2 : 1;
    let profileBtns = [];
    let startIdx = pageNum === 2 ? 6 : 0;
    let endIdx = pageNum === 2 ? 12 : 6;
    let sliceFriends = user.friends ? user.friends.slice(startIdx, endIdx) : [];

   sliceFriends.forEach(f => {
      profileBtns.push([
        { text: `👤 ${sn(f.name)}`, callback_data: `vprof_${f.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) },
        { text: t(lang, "💬 Chat", "💬 پیام"), callback_data: `msgf_${f.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.writing) }
      ]);
    });

    let navRow = [];
    if (pageNum === 2) {
      navRow.push({ text: t(lang, "⬅️ Page 1 (1-6)", "⬅️ صفحه ۱ (۱ تا ۶)"), callback_data: "friends_page_1" });
    } else if (user.friends && user.friends.length > 6) {
      navRow.push({ text: t(lang, "➡️ Page 2 (7-12)", "➡️ صفحه ۲ (۷ تا ۱۲)"), callback_data: "friends_page_2" });
    }
    if (navRow.length > 0) profileBtns.push(navRow);

    profileBtns.push([
      { text: t(lang, "✏️ Edit Profile", "✏️ ویرایش پروفایل"), callback_data: "edit_profile", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.writing) }
    ]);

    await sendTelegram("editMessageReplyMarkup", {
      chat_id: chatId,
      message_id: cb.message.message_id,
      reply_markup: { inline_keyboard: profileBtns }
    }, env);
    return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }

 // View Friend Profile & Notify Target
  if (data.startsWith("vprof_")) {
    const targetId = data.split("_")[1];
    let targetUserStr = await env.COUPLES_KV.get(`user:${targetId}`);
    if (targetUserStr) {
      let tUser = JSON.parse(targetUserStr);
      let profText = t(lang,
        `<blockquote>👤 <b>Friend Profile</b>\n\n<b>Name:</b> ${sn(tUser.name)}\n<b>Age:</b> ${tUser.age || "Unknown"}\n<b>Gender:</b> ${sn(tUser.gender) || "Unknown"}\n${PREMIUM_EMOJIS.star} <b>Reputation:</b> ${tUser.reputation || 0}</blockquote>`,
        `<blockquote>👤 <b>پروفایل دوست</b>\n\n<b>نام:</b> ${sn(tUser.name)}\n<b>سن:</b> ${tUser.age || "نامشخص"}\n<b>جنسیت:</b> ${sn(tUser.gender) || "نامشخص"}\n${PREMIUM_EMOJIS.star} <b>اعتبار:</b> ${tUser.reputation || 0}</blockquote>`
      );
      await sendTelegram("sendMessage", { chat_id: chatId, text: profText, parse_mode: "HTML" }, env);

      // 🔔 Notify friend that their profile was visited
      const visitNotice = t(tUser.language || "en",
        `<blockquote>${PREMIUM_EMOJIS.profile} <b>Your friend ${sn(user.name)} visited your profile!</b></blockquote>`,
        `<blockquote>${PREMIUM_EMOJIS.profile} <b>دوست شما (${sn(user.name)}) از پروفایل شما بازدید کرد!</b></blockquote>`
      );
      ctx.waitUntil(sendTelegram("sendMessage", { chat_id: targetId, text: visitNotice, parse_mode: "HTML" }, env));
    }
    return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }

  // Start Direct Chat with Friend
  if (data.startsWith("msgf_")) {
    const targetId = data.split("_")[1];
    user.state = `FRIEND_MSG_${targetId}`;
    await env.COUPLES_KV.put(`user:${fromId}`, JSON.stringify(user));
    await sendTelegram("sendMessage", {
      chat_id: chatId,
      text: t(lang, `<blockquote>${PREMIUM_EMOJIS.writing} <b>Write your message to your friend below:</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.writing} <b>پیام خود را برای دوستتان بنویسید:</b></blockquote>`),
      parse_mode: "HTML"
    }, env);
    return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }

  if (data === "view_reqs") {
      if (!user.pendingRequests || user.pendingRequests.length === 0) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "No pending requests.", "هیچ درخواست دوستی جدیدی ندارید."), show_alert: true }, env);
      let kb = [];
      user.pendingRequests.slice(0, 5).forEach(req => {
          kb.push([ { text: `${sn(req.name)}`, callback_data: `addfriend_${req.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.check) }, { text: `Decline / رد`, callback_data: `nofriend_${req.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) } ]);
      });
      await sendTelegram("editMessageText", { chat_id: chatId, message_id: cb.message.message_id, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.profile} <b>Pending Friend Requests:</b>\nAccept or decline below:</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.profile} <b>درخواست‌های دوستی جدید:</b>\nمی‌توانید تایید یا رد کنید:</blockquote>`), parse_mode: "HTML", reply_markup: { inline_keyboard: kb } }, env);
      return;
  }

  if (data.startsWith("anonreply_")) {
    const targetId = data.split("_")[1];
    let targetUserStr = await env.COUPLES_KV.get(`user:${targetId}`);
    if(!targetUserStr) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "❌ User no longer exists.", "❌ کاربر دیگر وجود ندارد."), show_alert: true }, env);
    
    user.state = `ANON_MSG_${targetId}`;
    await env.COUPLES_KV.put(`user:${fromId}`, JSON.stringify(user));
    await sendTelegram("sendMessage", { chat_id: chatId, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.writing} <b>Write your reply below:</b>\n\n(It will be sent anonymously. Text only!)</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.writing} <b>پاسخ ناشناس خود را بنویسید:</b>\n\n(پیام شما کاملاً ناشناس ارسال می‌شود. لطفاً فقط متن بفرستید!)</blockquote>`), parse_mode: "HTML", reply_markup: { inline_keyboard: [[{ text: t(lang, "Cancel", "لغو"), callback_data: "cancel_anon", icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]] } }, env);
    return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }

  if (data.startsWith("anonreqfriend_")) {
    const targetId = data.split("_")[1];
    let targetUserStr = await env.COUPLES_KV.get(`user:${targetId}`);
    if (!targetUserStr) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "❌ User no longer exists.", "❌ کاربر دیگر وجود ندارد."), show_alert: true }, env);
    
    let targetUser = JSON.parse(targetUserStr);
    let tLang = targetUser.language || "en";

    if (!targetUser.pendingRequests) targetUser.pendingRequests = [];
    if (targetUser.friends && targetUser.friends.find(f => f.id === user.id)) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "You are already friends!", "شما از قبل دوست هستید!"), show_alert: true }, env);
    if (targetUser.pendingRequests.find(r => r.id === user.id)) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "Request already sent!", "درخواست قبلاً ارسال شده!"), show_alert: true }, env);

    targetUser.pendingRequests.push({ id: user.id, name: user.name });
    await env.COUPLES_KV.put(`user:${targetId}`, JSON.stringify(targetUser));

    await sendTelegram("sendMessage", { chat_id: targetId, text: t(tLang, `<blockquote>${PREMIUM_EMOJIS.profile} <b>An anonymous user (${sn(user.name)}) revealed their identity and sent a friend request to talk normally!</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.profile} <b>کاربر ناشناس (${sn(user.name)}) هویتش را فاش کرد و به شما درخواست دوستی داد تا بیشتر صحبت کنید!</b></blockquote>`), parse_mode: "HTML", reply_markup: { inline_keyboard: [[{ text: t(tLang, "Accept", "قبول"), callback_data: `addfriend_${user.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.check) }, { text: t(tLang, "Decline", "رد کردن"), callback_data: `nofriend_${user.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]] } }, env);
    return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "✅ Request sent! Your identity is revealed. They must accept it before you become friends and chat normally.", "✅ درخواست ارسال شد! هویت شما برای این شخص فاش شد. او باید درخواست شما را بپذیرد تا دوست شوید."), show_alert: true }, env);
  }

  if (data.startsWith("anonblock_")) {
    const targetId = data.split("_")[1];
    if (!user.blocked) user.blocked = [];
    if (!user.blocked.includes(targetId) && !user.blocked.includes(Number(targetId))) {
        user.blocked.push(targetId.toString());
        await env.COUPLES_KV.put(`user:${fromId}`, JSON.stringify(user));
    }
    await sendTelegram("editMessageReplyMarkup", { chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [] } }, env);
    return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "🚫 User blocked. They can no longer send you anonymous messages.", "🚫 کاربر مسدود شد. دیگر نمی‌تواند به شما پیام ناشناس بدهد."), show_alert: true }, env);
  }

  if (data === "cancel_anon") {
    if (user && user.state.startsWith("ANON_MSG_")) {
      user.state = "IDLE";
      await env.COUPLES_KV.put(`user:${fromId}`, JSON.stringify(user));
      await sendTelegram("editMessageText", { chat_id: chatId, message_id: cb.message.message_id, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.cross} <b>Canceled.</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} <b>لغو شد.</b></blockquote>`), parse_mode: "HTML" }, env);
      await sendTelegram("sendMessage", { chat_id: chatId, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.spin} Returning to menu...</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.spin} بازگشت به منو...</blockquote>`), parse_mode: "HTML", reply_markup: getMenu(lang) }, env);
    }
    return;
  }

  if (data === "accept_rules") {
    if (user) {
      user.rulesAccepted = true;
      await env.COUPLES_KV.put(`user:${fromId}`, JSON.stringify(user));
      await sendTelegram("editMessageText", { chat_id: chatId, message_id: cb.message.message_id, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.check} <b>Rules accepted!</b>\nTap <b>💬 Random Match</b> again to start.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.check} <b>قوانین پذیرفته شد!</b>\nبرای شروع جستجو دوباره دکمه <b>💬 چت ناشناس</b> را بزنید.</blockquote>`), parse_mode: "HTML" }, env);
    }
    return;
  }

  if (data === "cancel_queue") {
    if (user && user.state === "IN_QUEUE") {
      user.state = "IDLE"; 
      await env.COUPLES_KV.put(`user:${fromId}`, JSON.stringify(user));
      
      const queueKey = "match_queue_all"; 
      let queue = JSON.parse(await env.COUPLES_KV.get(queueKey) || "[]");
      // 🔄 Support both old string format and new object format for backward compatibility
      queue = queue.filter(item => {
          let itemId = typeof item === 'object' ? item.id : item;
          return itemId.toString() !== fromId.toString();
      });
      await env.COUPLES_KV.put(queueKey, JSON.stringify(queue));

      await sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "Search canceled.", "لغو شد.") }, env);
      await sendTelegram("editMessageText", { chat_id: chatId, message_id: cb.message.message_id, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.cross} <b>Search canceled.</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} <b>جستجو لغو شد.</b></blockquote>`), parse_mode: "HTML" }, env);
      await sendTelegram("sendMessage", { chat_id: chatId, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.spin} Returning to menu...</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.spin} بازگشت به منو...</blockquote>`), parse_mode: "HTML", reply_markup: getMenu(lang) }, env);
      return;
    }
    return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "Not in queue.", "شما در صف نیستید.") }, env);
  }

  if (data.startsWith("addfriend_")) {
    const targetId = data.split("_")[1];
    let u2Str = await env.COUPLES_KV.get(`user:${targetId}`);
    if (!u2Str) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: "Error", show_alert: true }, env);
    
    let u2 = JSON.parse(u2Str);
    
    if (user && u2) {
      if (!user.friends) user.friends = [];
      if (!u2.friends) u2.friends = [];
      if (!user.pendingRequests) user.pendingRequests = [];
      if (!u2.pendingRequests) u2.pendingRequests = [];
      
      if (!user.friends.find(f => f.id === u2.id)) user.friends.push({ id: u2.id, name: u2.name });
      if (!u2.friends.find(f => f.id === user.id)) u2.friends.push({ id: user.id, name: user.name });
      
      user.pendingRequests = user.pendingRequests.filter(r => r.id != u2.id);
      u2.pendingRequests = u2.pendingRequests.filter(r => r.id != user.id);
      
      await env.COUPLES_KV.put(`user:${user.id}`, JSON.stringify(user));
      await env.COUPLES_KV.put(`user:${u2.id}`, JSON.stringify(u2));
      
      await sendTelegram("editMessageText", { chat_id: chatId, message_id: cb.message.message_id, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.check} You are now friends with <b>${sn(u2.name)}</b>!</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.check} شما با <b>${sn(u2.name)}</b> دوست شدید!</blockquote>`), parse_mode: "HTML" }, env);
      await sendTelegram("sendMessage", { chat_id: targetId, text: t(u2.language || "en", `<blockquote>${PREMIUM_EMOJIS.party} <b>${sn(user.name)}</b> accepted your friend request!</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.party} <b>${sn(user.name)}</b> درخواست دوستی شما را قبول کرد!</blockquote>`), parse_mode: "HTML" }, env);
    }
    return;
  }
  
  if (data.startsWith("nofriend_")) {
    const targetId = data.split("_")[1];
    if (user.pendingRequests) {
        user.pendingRequests = user.pendingRequests.filter(r => r.id != targetId);
        await env.COUPLES_KV.put(`user:${fromId}`, JSON.stringify(user));
    }
    await sendTelegram("editMessageText", { chat_id: chatId, message_id: cb.message.message_id, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.cross} <b>Request declined.</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} <b>درخواست رد شد.</b></blockquote>`), parse_mode: "HTML" }, env);
    return;
  }

  if (data.startsWith("rate_")) {
    const parts = data.split("_"); 
    const targetId = parts[2];
    const isUp = parts[1] === "up";
    
    let targetUser = JSON.parse(await env.COUPLES_KV.get(`user:${targetId}`));
    if (targetUser) {
      targetUser.reputation = (targetUser.reputation || 0) + (isUp ? 1 : -1);
      await env.COUPLES_KV.put(`user:${targetId}`, JSON.stringify(targetUser));
    }
    await sendTelegram("editMessageText", { chat_id: chatId, message_id: cb.message.message_id, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.check} <b>Thanks for rating!</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.check} <b>ممنون بابت امتیاز!</b></blockquote>`), parse_mode: "HTML" }, env);
    return;
  }

  if (data.startsWith("truth_") || data.startsWith("dare_")) {
    const segments = data.split("_");
    const type = segments[0]; 
    const mode = segments[1] === "n" ? "normal" : "spicy";
    const initiatorId = segments[2];

    if (initiatorId && fromId !== initiatorId) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "❌ Not your turn!", "❌ نوبت شما نیست!"), show_alert: true }, env);

    const item = await getRandomItem(type, mode, env, lang);
    await sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
    
    const typeStr = t(lang, type.toUpperCase(), type === "truth" ? "حقیقت" : "جرعت");
    const modeStr = t(lang, mode.toUpperCase(), mode === "normal" ? "عادی" : "اروتیک");

    // Determine which premium emoji to use
    let activeEmoji = PREMIUM_EMOJIS.dare_n; // Default Target
  if (type === "truth" && mode === "normal") activeEmoji = PREMIUM_EMOJIS.truth_n;
  if (type === "truth" && mode === "spicy") activeEmoji = PREMIUM_EMOJIS.truth_s;
  if (type === "dare" && mode === "spicy") activeEmoji = PREMIUM_EMOJIS.dare_s;

    await sendTelegram("editMessageText", {
      chat_id: chatId, message_id: cb.message.message_id,
      text: `<blockquote>${activeEmoji} <b>${typeStr} (${modeStr}):</b>\n\n"${item}"\n\n<i>${t(lang, "Click done when you're finished!", "وقتی انجام دادید روی دکمه کلیک کنید!")}</i></blockquote>`,
      parse_mode: "HTML", // <-- Changed to HTML
      reply_markup: { inline_keyboard: [[{ text: t(lang, "Done!", "انجام شد!"), callback_data: `mark_done_${initiatorId}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.check) }]] }
    }, env);
    return;
  }


if (data.startsWith("efinish_")) {
      const shortId = data.substring(8);
      let gameStr = await env.COUPLES_KV.get(`game:${shortId}`);
      if (!gameStr) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: "Game expired!", show_alert: true }, env);
      
      let game = JSON.parse(gameStr);
      if (fromId !== game.hostId.toString()) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "Only the host can end it!", "فقط کسی که بازی رو شروع کرده میتونه ببنده!"), show_alert: true }, env);
      
      game.state = "ENDED_RANKING";
      const catCount = ESM_CATEGORIES.length;
      game.players.forEach(p => game.scores[p.id] = 0);

      for (let i = 0; i < catCount; i++) {
          let catAnswers = [];
          game.players.forEach(p => {
              if (game.answers[p.id] && game.answers[p.id][i]) {
                  let ans = game.answers[p.id][i].trim().toLowerCase();
                  if (ans && ans !== "-") catAnswers.push({ id: p.id, ans: ans, time: game.submitTimes[p.id] || 0 });
              }
          });

          let wordCounts = {};
          catAnswers.forEach(x => { wordCounts[x.ans] = (wordCounts[x.ans] || 0) + 1; });

          catAnswers.forEach(x => {
              if (wordCounts[x.ans] === 1) game.scores[x.id] += 10; 
              else {
                  let duplicates = catAnswers.filter(y => y.ans === x.ans).sort((a,b) => a.time - b.time);
                  if (duplicates[0].id === x.id) game.scores[x.id] += 10; 
                  else game.scores[x.id] += 5;  
              }
          });
      }
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      
      const sorted = [...game.players].sort((a, b) => (game.scores[b.id] || 0) - (game.scores[a.id] || 0));
      const leaderboard = sorted.map((p, i) => `${i===0?'🥇':i===1?'🥈':'🥉'} ${sn(p.name)}: ${game.scores[p.id] || 0} pts`).join("\n");

      for (let p of game.players) {
          await sendTelegram("sendMessage", { chat_id: p.id, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>Esm Famil Ended!</b>\n\n<b>Final Rankings:</b>\n${leaderboard}</blockquote>`, parse_mode: "HTML" }, env);
      }
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }

  if (data.startsWith("mark_done_")) {
    const initiatorId = data.split("_")[2];
    if (initiatorId && fromId !== initiatorId) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "Awesome! Passing the turn...", "عالی! نوبت نفر بعدی...") }, env);

    await sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(lang, "Awesome! Passing the turn...", "عالی! نوبت نفر بعدی...") }, env);
    await sendTelegram("editMessageReplyMarkup", { chat_id: chatId, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [] } }, env);
    await sendTelegram("sendMessage", { chat_id: chatId, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.check} <b>Task completed!</b>\nWho's next? Tap <b>🎲 Play Turn</b>.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.check} <b>انجام شد!</b>\nنفر بعدی کیست؟ دکمه <b>🎲 بازی نوبتی</b> را بزنید.</blockquote>`), parse_mode: "HTML" }, env);
  }
}

// ==========================================
// BACKGROUND TASKS & STATS
// ==========================================
async function runBroadcast(text, photoId, env, adminChatId) {
  let successCount = 0; let failedCount = 0;
  try {
    const { results } = await env.DB.prepare("SELECT id, data FROM users").all();
    
    for (const row of results) {
      const uId = row.id;
      if (!uId || isNaN(uId)) continue;
      
      if (row.data) {
          const uData = JSON.parse(row.data);
          if (uData.botBlocked) continue;
      }

      try {
        let res;
        if (photoId) {
            res = await sendTelegram("sendPhoto", { chat_id: Number(uId), photo: photoId, caption: text, parse_mode: "HTML" }, env);
        } else {
            res = await sendTelegram("sendMessage", { chat_id: Number(uId), text: text, parse_mode: "HTML" }, env);
        }
        const data = await res.json();
        if (data.ok) {
            successCount++; 
        } else {
            failedCount++;
            // 🧹 AUTO-CLEANUP: If Telegram says the bot was blocked (403) or account deleted (400)
            if (data.error_code === 403 || data.error_code === 400) {
                let uStr = await env.COUPLES_KV.get(`user:${uId}`);
                if (uStr) {
                    let uData = JSON.parse(uStr);
                    uData.botBlocked = true;
                    await env.COUPLES_KV.put(`user:${uId}`, JSON.stringify(uData));
                }
            }
        }
      } catch (e) { failedCount++; }
      await sleep(40);
    }
    
    await sendTelegram("sendMessage", { chat_id: adminChatId, text: `<blockquote>${PREMIUM_EMOJIS.globe} <b>Global Message Dispatch Finished!</b>\n\n${PREMIUM_EMOJIS.check} Delivered to: <b>${successCount}</b> users.\n${PREMIUM_EMOJIS.cross} Failed/Blocked by: <b>${failedCount}</b> users.</blockquote>`, parse_mode: "HTML" }, env);
  } catch (err) {
    await sendTelegram("sendMessage", { chat_id: adminChatId, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>Fatal Broadcast exception encountered:</b>\n<code>${err.message}</code></blockquote>`, parse_mode: "HTML" }, env);
  }
}


async function calculateStats(adminChatId, env) {
  try {
    const today = new Date().toISOString().split('T')[0];
    
    // Instant fast-reads from cache/counters
    const totalUsers = await env.COUPLES_KV.get("total_user_count") || "0";
    const totalBlockedDb = await env.COUPLES_KV.get("total_blocked_count") || "0";
    const blockedTotal = await env.COUPLES_KV.get("stat_blocks_total") || "0";
    const blockedToday = await env.COUPLES_KV.get(`stat_blocks_${today}`) || "0";
    const matchesTotal = await env.COUPLES_KV.get("stat_matches_total") || "0";
    const matchesToday = await env.COUPLES_KV.get(`stat_matches_${today}`) || "0";
    const gamesTotal = await env.COUPLES_KV.get("stat_inline_games_total") || "0";
    const gamesToday = await env.COUPLES_KV.get(`stat_inline_games_${today}`) || "0";
    const msgText = `<blockquote>${PREMIUM_EMOJIS.signal} <b>Bot Statistics (Instant)</b>\n\n` +
                    `${PREMIUM_EMOJIS.profile} <b>Users</b>\n` +
                    `• Total Registered: <b>${totalUsers}</b>\n` +
                    `• Currently Blocked (DB): <b>${totalBlockedDb}</b>\n` +
                    `• Block Events (Total): <b>${blockedTotal}</b>\n` +
                    `• Block Events (Today): <b>${blockedToday}</b>\n\n` +
                    `${PREMIUM_EMOJIS.masks} <b>Anonymous Matches</b>\n` +
                    `• Total Matches: <b>${matchesTotal}</b>\n` +
                    `• Matches Today: <b>${matchesToday}</b>\n\n` +
                    `${PREMIUM_EMOJIS.joystick} <b>Group Games</b>\n` +
                    `• Total Games: <b>${gamesTotal}</b>\n` +
                    `• Games Today: <b>${gamesToday}</b>\n\n` +
                    `<i>(Note: Use /scanstats if you need to manually recount database size)</i></blockquote>`;
    
    const res = await sendTelegram("sendMessage", { chat_id: adminChatId, text: msgText, parse_mode: "HTML" }, env);
    const data = await res.json();
    if (!data.ok) await sendTelegram("sendMessage", { chat_id: adminChatId, text: msgText.replace(/[*_]/g, "") }, env);
  } catch (err) {
    await sendTelegram("sendMessage", { chat_id: adminChatId, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>Failed to pull stats:</b>\n<code>${err.message}</code></blockquote>`, parse_mode: "HTML" }, env);
  }
}

async function scanAndCountTotalUsers(adminChatId, env) {
  let totalUsers = 0; let totalBlocked = 0;
  try {
    const { results } = await env.DB.prepare("SELECT data FROM users").all();
    totalUsers = results.length;
    
    for (const row of results) {
        if (row.data) {
            const uData = JSON.parse(row.data);
            if (uData.botBlocked) totalBlocked++;
        }
    }
    
    await env.COUPLES_KV.put("total_user_count", totalUsers.toString()); 
    await env.COUPLES_KV.put("total_blocked_count", totalBlocked.toString()); 
    
    await sendTelegram("sendMessage", { chat_id: adminChatId, text: `<blockquote>${PREMIUM_EMOJIS.check} <b>Database Scan Complete</b>\n\nExact Total Users: <b>${totalUsers}</b>\nExact Currently Blocked: <b>${totalBlocked}</b></blockquote>`, parse_mode: "HTML" }, env);  
  } catch (err) {
    await sendTelegram("sendMessage", { chat_id: adminChatId, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>Failed scan:</b>\n<code>${err.message}</code></blockquote>`, parse_mode: "HTML" }, env);
  }
}

async function broadcastGiveaway(ga, env, adminChatId) {
  let success = 0; let failed = 0;
  const finalHtml = ga.htmlText || ga.text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  try {
    const { results } = await env.DB.prepare("SELECT id, data FROM users").all();
    for (const row of results) {
      const uId = row.id;
      if (!uId || isNaN(uId)) continue;

      if (row.data) {
        const uData = JSON.parse(row.data);
        if (uData.botBlocked) continue;
      }

      try {
        const keyboard = getGaKeyboard(uId, ga.sponsors || ga.link, ga.text, env);
        const premiumCaption = `<blockquote>${PREMIUM_EMOJIS.gift} <b>Giveaway Alert!</b>\n\n${finalHtml}</blockquote>`;

        const payload = { chat_id: Number(uId), parse_mode: "HTML", reply_markup: keyboard };
        if (ga.photoId) {
          payload.photo = ga.photoId; payload.caption = premiumCaption;
          const res = await sendTelegram("sendPhoto", payload, env);
          if ((await res.json()).ok) success++; else failed++;
        } else {
          payload.text = premiumCaption;
          const res = await sendTelegram("sendMessage", payload, env);
          const data = await res.json();
          if (data.ok) {
            success++; 
          } else {
            failed++;
            // 🧹 AUTO-CLEANUP: Mark as blocked if forbidden/deleted
            if (data.error_code === 403 || data.error_code === 400) {
              let uStr = await env.COUPLES_KV.get(`user:${uId}`);
              if (uStr) {
                let uData = JSON.parse(uStr);
                uData.botBlocked = true;
                await env.COUPLES_KV.put(`user:${uId}`, JSON.stringify(uData));
              }
            }
          }
        }
      } catch (e) { failed++; }
      await sleep(40);
    }
    await sendTelegram("sendMessage", { chat_id: adminChatId, text: `<blockquote>${PREMIUM_EMOJIS.globe} <b>Broadcast Complete!</b>\n\n✅ Sent to: ${success} users\n❌ Failed/Blocked: ${failed} users</blockquote>`, parse_mode: "HTML" }, env);
  } catch (err) {}
}

async function checkGiveawayUserThreshold(env) {
    const gaStr = await env.COUPLES_KV.get("active_giveaway");
    if (!gaStr) return;
    const ga = JSON.parse(gaStr);
    
    if (ga.type === "users") {
        // FAST: Retrieve the cached total instead of a full database scan
        const currentUsers = parseInt(await env.COUPLES_KV.get("total_user_count") || "0");
        if (currentUsers >= ga.targetUsers) {
            await endGiveaway(env, ga);
        }
    }
}

async function endGiveaway(env, ga) {
  let participants = [];
  let totalTicketsInPlay = 0;

  // STEP 1: Gather participants and calculate total tickets using D1
  const { results } = await env.DB.prepare("SELECT data FROM users").all();
  for (const row of results) {
    if (row.data) {
      const user = JSON.parse(row.data);
      if (env.ADMIN_ID && env.ADMIN_ID.includes(user.id.toString())) continue;

      const total = user.giveawayTickets || 0;
      if (total > 0) { 
        participants.push({ user: user, tickets: total });
        totalTicketsInPlay += total;
      }
    }
  }

  if (participants.length === 0) {
    const admins = env.ADMIN_ID.split(",");
    for (let admin of admins) await sendTelegram("sendMessage", { chat_id: admin, text: `<blockquote>${PREMIUM_EMOJIS.cross} Giveaway ended, but nobody had any tickets!</blockquote>`, parse_mode: "HTML" }, env);
    await env.COUPLES_KV.delete("active_giveaway");
    return;
  }

  let winners = [];
  let numWinners = ga.winners || 1; 
  let attempts = 0;
  const maxAttempts = numWinners * 10; 

  // STEP 2: Draw Winners and Verify
  while (winners.length < numWinners && attempts < maxAttempts && participants.length > 0) {
    attempts++;

    let randomTicket = Math.floor(Math.random() * totalTicketsInPlay);
    let currentSum = 0;
    let selectedIndex = -1;

    for (let i = 0; i < participants.length; i++) {
      currentSum += participants[i].tickets;
      if (randomTicket < currentSum) {
        selectedIndex = i;
        break;
      }
    }

    if (selectedIndex === -1) continue;

    const candidate = participants[selectedIndex].user;

    // Verify Channel Membership ONLY for the drawn candidate
    const missing = await getMissingChannels(candidate.id, candidate.language || "en", env);
    
    if (missing.length === 0) {
      winners.push(candidate);
    }

    totalTicketsInPlay -= participants[selectedIndex].tickets;
    participants.splice(selectedIndex, 1);
  }

  // STEP 3: Reset Tickets for all users in D1
  for (const row of results) {
    if (row.data) {
      const u = JSON.parse(row.data);
      if (u.giveawayTickets > 0) {
        u.giveawayTickets = 0; 
        await env.COUPLES_KV.put(`user:${u.id}`, JSON.stringify(u));
      }
    }
  }

  await env.COUPLES_KV.delete("active_giveaway");

  // STEP 4: Notify Admin ONLY
  let winnersAdminText = winners.map((w, index) => {
    const usernameText = w.username ? `@${w.username}` : "<i>No username</i>";
    const profileLink = w.username ? `https://t.me/${w.username}` : `tg://user?id=${w.id}`;
    return `${PREMIUM_EMOJIS.trophy} <b>Winner ${index + 1}:</b> ${sn(w.name)}\n${PREMIUM_EMOJIS.link} ${usernameText} | 👉 <a href="${profileLink}">Chat</a>`;
  }).join("\n\n");

  const adminMsg = `<blockquote>${PREMIUM_EMOJIS.party} <b>GIVEAWAY ENDED!</b> ${PREMIUM_EMOJIS.party}\n\n${winnersAdminText || "No valid winners found (all disqualified)."}\n\n<i>All user tickets have been reset to 0. You can now manually announce the winners in your channel!</i></blockquote>`;
  
  const admins = env.ADMIN_ID.split(",");
  for (let admin of admins) {
    await sendTelegram("sendMessage", { chat_id: admin, text: adminMsg, parse_mode: "HTML", disable_web_page_preview: true }, env);
  }
}
// ==========================================
// MATCHMAKING HELPERS
// ==========================================
async function startMatchForUser(uId, matchId, env, ctx) {
  let uStr = await env.COUPLES_KV.get(`user:${uId}`);
  if (uStr) {
    let u = JSON.parse(uStr);
    u.state = "IN_MATCH"; u.matchId = matchId;

    // 🛡️ FAILSAFE: Reward old inviters whose friends registered before the update
    if (!u.hasChatted) {
       u.hasChatted = true;
       if (u.referredBy && !u.rewardClaimed) {
          u.rewardClaimed = true;
          let refUserStr = await env.COUPLES_KV.get(`user:${u.referredBy}`);
          if (refUserStr) {
             let refUser = JSON.parse(refUserStr);
             refUser.points = (refUser.points || 0) + 100;
             
             if (refUser.points >= 100) {
                 let convertedTickets = Math.floor(refUser.points / 100);
                 refUser.giveawayTickets = (refUser.giveawayTickets || 0) + convertedTickets;
                 refUser.points = refUser.points % 100;
             }
             
             await env.COUPLES_KV.put(`user:${u.referredBy}`, JSON.stringify(refUser));

             const progressEn = `<blockquote>${PREMIUM_EMOJIS.party} Your invited friend just started their first chat!\n\n${PREMIUM_EMOJIS.ticket} You earned +100 Points (1 Ticket)!</blockquote>`;
             const progressFa = `<blockquote>${PREMIUM_EMOJIS.party} دوستی که دعوت کردید اولین چت خود را شروع کرد!\n\n${PREMIUM_EMOJIS.ticket} شما ۱۰۰ امتیاز (۱ تیکت) گرفتید!</blockquote>`;
             await sendTelegram("sendMessage", { chat_id: u.referredBy, text: t(refUser.language, progressEn, progressFa), parse_mode: "HTML" }, env);
          }
       }
    }

    // 💬 ACTIVE PLAY REWARD: Give points for chatting (with 1-hour cooldown)
    const now = Date.now();
    if (!u.lastMatchReward || (now - u.lastMatchReward) > (60 * 60 * 1000)) {
        u.points = (u.points || 0) + 5; 
        u.lastMatchReward = now;
        
        // 🔄 Auto-convert match points to tickets
        if (u.points >= 100) {
            let convertedTickets = Math.floor(u.points / 100);
            u.giveawayTickets = (u.giveawayTickets || 0) + convertedTickets;
            u.points = u.points % 100;
        }
    }

    const res = await sendTelegram("sendMessage", { chat_id: uId, text: t(u.language, `<blockquote>${PREMIUM_EMOJIS.glow_star} <b>Match Found!</b>\nSay hi! Use the menu below to interact.\n\n<i>🔒 Secure Chat: All messages will self-destruct when you tap "End Chat".</i></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.glow_star} <b>هم‌صحبت پیدا شد!</b>\nسلام کنید! از منوی پایین استفاده کنید.\n\n<i>🔒 چت امن: با زدن دکمه "پایان چت"، تمام پیام‌ها خودکار پاک می‌شوند.</i></blockquote>`), parse_mode: "HTML", reply_markup: getMatchMenu(u.language) }, env);
    try {
        const data = await res.json();
        if (data.ok && data.result) u.matchStartMsgId = data.result.message_id; // 🧠 MARK STARTING ID
    } catch (e) {}
    await env.COUPLES_KV.put(`user:${uId}`, JSON.stringify(u));
  }
}

async function breakMatch(user, env, ctx) {
  if (!user.matchId) return;
  const matchIdToDelete = user.matchId;
  const matchStr = await env.COUPLES_KV.get(`chat:${matchIdToDelete}`);
  
  if (matchStr) {
    const match = JSON.parse(matchStr);
    const otherId = match.u1 == user.id ? match.u2 : match.u1;

    let oUser = null;
    let oStr = await env.COUPLES_KV.get(`user:${otherId}`);
    if (oStr) oUser = JSON.parse(oStr);

    const rateKeyboard = (target, lang) => ({ inline_keyboard: [[{ text: t(lang, "Good", "عالی"), callback_data: `rate_up_${target}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.thumbs_up) }, { text: t(lang, "Bad", "بد"), callback_data: `rate_down_${target}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.thumbs_down) }]] });

    // 1. Send closing messages and capture the END ID
    let endMsgIdUser = null;
    let endMsgIdOther = null;

    const resUser = await sendTelegram("sendMessage", { chat_id: user.id, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.cross} <b>You left the chat securely.</b>\nHow was your partner?</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} <b>شما از چت خارج شدید و پیام‌ها پاک شدند.</b>\nنظرتون چی بود؟</blockquote>`), parse_mode: "HTML", reply_markup: getMenu(user.language) }, env);
    try { const d = await resUser.json(); if (d.ok) endMsgIdUser = d.result.message_id; } catch(e){}

    if (oUser) {
        const resOther = await sendTelegram("sendMessage", { chat_id: otherId, text: t(oUser.language, `<blockquote>${PREMIUM_EMOJIS.cross} <b>The chat ended securely.</b>\nHow was your partner?</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} <b>چت با امنیت کامل پاک و بسته شد.</b>\nهم‌صحبت شما چطور بود؟</blockquote>`), parse_mode: "HTML", reply_markup: getMenu(oUser.language) }, env);
        try { const d = await resOther.json(); if (d.ok) endMsgIdOther = d.result.message_id; } catch(e){}
    }

    // Send the ratings underneath
    await sendTelegram("sendMessage", { chat_id: user.id, text: t(user.language, `<blockquote>${PREMIUM_EMOJIS.star} Rate them:</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.star} امتیاز دهید:</blockquote>`), parse_mode: "HTML", reply_markup: rateKeyboard(otherId, user.language) }, env);
    if (oUser) {
        await sendTelegram("sendMessage", { chat_id: otherId, text: t(oUser.language, `<blockquote>${PREMIUM_EMOJIS.star} Rate them:</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.star} امتیاز دهید:</blockquote>`), parse_mode: "HTML", reply_markup: rateKeyboard(user.id, oUser.language) }, env);
    }

    // 🔥 ZERO-WRITE RANGE DELETION 🔥
    const deleteRange = async (chatId, startId, endId) => {
        if (!startId || !endId || startId >= endId) return;
        let idsToDelete = [];
        // Generate every ID number between the start message and end message
        for (let i = startId + 1; i < endId; i++) idsToDelete.push(i);
        
        // Telegram accepts chunks of 100
        for (let i = 0; i < idsToDelete.length; i += 100) {
            await sendTelegram("deleteMessages", { chat_id: chatId, message_ids: idsToDelete.slice(i, i + 100) }, env);
        }
    };

    // Run the deletion safely in the background
    ctx.waitUntil((async () => {
        await Promise.all([
            deleteRange(user.id, user.matchStartMsgId, endMsgIdUser),
            oUser ? deleteRange(otherId, oUser.matchStartMsgId, endMsgIdOther) : Promise.resolve()
        ]);
    })());

    if (oUser) {
        oUser.state = "IDLE"; oUser.matchId = null; oUser.matchStartMsgId = null;
        await env.COUPLES_KV.put(`user:${otherId}`, JSON.stringify(oUser));
    }
  }
  
  user.state = "IDLE"; user.matchId = null; user.matchStartMsgId = null;
  await env.COUPLES_KV.put(`user:${user.id}`, JSON.stringify(user));
  await env.COUPLES_KV.delete(`chat:${matchIdToDelete}`);
}
async function forwardToMatch(user, msg, env) {
  if (!user.matchId) return;
  const matchStr = await env.COUPLES_KV.get(`chat:${user.matchId}`);
  if (matchStr) {
    const match = JSON.parse(matchStr);
    const otherId = (match.u1 == user.id) ? match.u2 : match.u1;

    if (msg.photo) {
      const fileId = msg.photo[msg.photo.length - 1].file_id;
      const htmlCaption = entitiesToHtml(msg.caption || "", msg.caption_entities || []);
      await sendTelegram("sendPhoto", { chat_id: otherId, photo: fileId, caption: htmlCaption, parse_mode: "HTML" }, env);
    } else if (msg.voice) {
      await sendTelegram("sendVoice", { chat_id: otherId, voice: msg.voice.file_id, caption: msg.caption || "" }, env);
    } else if (msg.video) {
      await sendTelegram("sendVideo", { chat_id: otherId, video: msg.video.file_id, caption: msg.caption || "" }, env);
    } else if (msg.video_note) {
      await sendTelegram("sendVideoNote", { chat_id: otherId, video_note: msg.video_note.file_id }, env);
    } else if (msg.sticker) {
      await sendTelegram("sendSticker", { chat_id: otherId, sticker: msg.sticker.file_id }, env);
    } else if (msg.document) {
      await sendTelegram("sendDocument", { chat_id: otherId, document: msg.document.file_id, caption: msg.caption || "" }, env);
    } else if (msg.text) {
      const htmlText = entitiesToHtml(msg.text, msg.entities || []);
      await sendTelegram("sendMessage", { chat_id: otherId, text: htmlText, parse_mode: "HTML" }, env);
    }
  }
}
async function forwardFriendRequest(user, env) {
  if (!user.matchId) return;
  const matchStr = await env.COUPLES_KV.get(`chat:${user.matchId}`);
  if (matchStr) {
    const match = JSON.parse(matchStr);
    const otherId = match.u1 == user.id ? match.u2 : match.u1;
    let oUser = JSON.parse(await env.COUPLES_KV.get(`user:${otherId}`));
    let lang = oUser ? oUser.language : "en";

    if (!oUser.pendingRequests) oUser.pendingRequests = [];
    if (!oUser.pendingRequests.find(r => r.id === user.id)) {
        oUser.pendingRequests.push({ id: user.id, name: user.name });
        await env.COUPLES_KV.put(`user:${otherId}`, JSON.stringify(oUser));
    }
    await sendTelegram("sendMessage", { chat_id: otherId, text: t(lang, `<blockquote>${PREMIUM_EMOJIS.profile} <b>Stranger (${sn(user.name)}) wants to add you as a friend!</b></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.profile} <b>شخص ناشناس (${sn(user.name)}) می‌خواهد به شما درخواست دوستی بدهد!</b></blockquote>`), parse_mode: "HTML", reply_markup: { inline_keyboard: [[{ text: t(lang, "Accept", "قبول"), callback_data: `addfriend_${user.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.check) }, { text: t(lang, "Decline", "رد کردن"), callback_data: `nofriend_${user.id}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]] } }, env);
  }
}

// ==========================================
// MULTIPLAYER INLINE (COUPLES & FRIENDS)
// ==========================================
async function handleInlineQuery(iq, env) {
  const channels = JSON.parse(await env.COUPLES_KV.get("required_channels") || "[]");
  let uStr = await env.COUPLES_KV.get(`user:${iq.from.id}`);
  let user = uStr ? JSON.parse(uStr) : null;
  let lang = user ? (user.language || "en") : "en";

  if (!user || user.state.startsWith("REG_")) {
    return sendTelegram("answerInlineQuery", { inline_query_id: iq.id, results: [], button: { text: "⚠️ Start Bot to Play / ورود به ربات", start_parameter: "play" }, cache_time: 0 }, env);
  }

  const query = iq.query.trim();
  if (query.length > 0) {
    const gameStr = await env.COUPLES_KV.get(`game:${query}`);
    if (gameStr) {
      const game = JSON.parse(gameStr);
      const results = [{ type: "article", id: "res_" + Date.now(), title: t(lang, "👇 Resume Game Here", "👇 ادامه بازی در اینجا"), description: t(lang, "Click to drop the active game board into the chat", "بازی را در گروه بفرستید"), input_message_content: { message_text: getGameText(game, channels), parse_mode: "HTML" }, reply_markup: getGameKeyboard(game) }];
      await sendTelegram("answerInlineQuery", { inline_query_id: iq.id, results, cache_time: 0 }, env);
      return;
    }
  }

  const cId = Date.now().toString(36) + Math.random().toString(36).substring(2, 5); 
  const fId = Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
  const eId = Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
  const tId = Date.now().toString(36) + Math.random().toString(36).substring(2, 5);

  const couplesGame = { id: cId, type: "couples", lang: lang, hostId: iq.from.id, players: [], state: "LOBBY", turn: 0, currentPrompt: null, manageMode: false };
  const friendsGame = { id: fId, type: "friends", lang: lang, hostId: iq.from.id, players: [], state: "LOBBY", turn: 0, asker: null, target: null, choice: null, currentPrompt: null, scores: {}, turnVotes: {}, manageMode: false };
  const esmGame = { id: eId, type: "esm", lang: lang, hostId: iq.from.id, players: [], state: "LOBBY", letter: "", answers: {}, submitTimes: {}, scores: {}, manageMode: false };
  const tttGame = { id: tId, type: "ttt", lang: lang, hostId: iq.from.id, players: [], state: "LOBBY", board: [0,0,0,0,0,0,0,0,0], turn: null, pX: null, pO: null, manageMode: false };

  await env.COUPLES_KV.put(`game:${cId}`, JSON.stringify(couplesGame), { expirationTtl: 3600 });
  await env.COUPLES_KV.put(`game:${fId}`, JSON.stringify(friendsGame), { expirationTtl: 3600 });
  await env.COUPLES_KV.put(`game:${eId}`, JSON.stringify(esmGame), { expirationTtl: 3600 });
  await env.COUPLES_KV.put(`game:${tId}`, JSON.stringify(tttGame), { expirationTtl: 3600 });

  const results = [
    { type: "article", id: "lobby_c_" + Date.now(), title: t(lang, "🎲 Start Couples Mode", "🎲 شروع بازی دونفره"), description: t(lang, "Standard Truth or Dare. Take turns.", "جرعت و حقیقت استاندارد. به نوبت."), input_message_content: { message_text: getGameText(couplesGame, channels), parse_mode: "HTML" }, reply_markup: getGameKeyboard(couplesGame) },
    { type: "article", id: "lobby_f_" + Date.now(), title: t(lang, "🍾 Start Friends Mode", "🍾 شروع بازی دوستانه (صندلی داغ)"), description: t(lang, "Spin the bottle, vote, and rank!", "صندلی داغ، جرعت بدهید و امتیاز بگیرید!"), input_message_content: { message_text: getGameText(friendsGame, channels), parse_mode: "HTML" }, reply_markup: getGameKeyboard(friendsGame) },
    { type: "article", id: "lobby_e_" + Date.now(), title: t(lang, "📝 Start Esm Famil", "📝 شروع بازی اسم فامیل"), description: t(lang, "Classic categories game. Fast & competitive!", "بازی نوستالژیک اسم فامیل. سرعتی و رقابتی!"), input_message_content: { message_text: getGameText(esmGame, channels), parse_mode: "HTML" }, reply_markup: getGameKeyboard(esmGame) },
    { type: "article", id: "lobby_t_" + Date.now(), title: t(lang, "❌⭕️ Start Tic-Tac-Toe", "❌⭕️ شروع بازی دوز"), description: t(lang, "Classic 2-player game.", "بازی دوز دونفره."), input_message_content: { message_text: getGameText(tttGame, channels), parse_mode: "HTML" }, reply_markup: getGameKeyboard(tttGame) }
  ];

  await sendTelegram("answerInlineQuery", { inline_query_id: iq.id, results, cache_time: 0 }, env);
}

// ==========================================
// INLINE CALLBACK HANDLER
// ==========================================
async function handleInlineCallback(cb, isAdmin, env, ctx) {
  const inlineId = cb.inline_message_id;
  const fromUser = cb.from;
  const channels = JSON.parse(await env.COUPLES_KV.get("required_channels") || "[]");
  const botUser = env.BOT_USERNAME || "TruthDareCouplesbot";

  let uStr = await env.COUPLES_KV.get(`user:${fromUser.id}`);
  let user = uStr ? JSON.parse(uStr) : null;
  let userLang = user ? user.language : "en";

  // 1. Parse game data FIRST so we can use game.hostId for the referral link
  const parts = cb.data.split("_");
  let action = parts[0]; 
  if (parts[0] === "ftaskdone") action = "ftaskdone"; 
  const shortId = parts[parts.length - 1]; 

  let gameStr = await env.COUPLES_KV.get(`game:${shortId}`);
  let game = gameStr ? JSON.parse(gameStr) : null;
  if (!game) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "❌ Game session expired.", "❌ نشست بازی منقضی شده است."), show_alert: true }, env);

  // 2. Unregistered Users (Force them to register under the host's referral tag)
  if (!user || user.state.startsWith("REG_")) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: "🛑 You must start the bot and create a profile first!\n\nابتدا وارد ربات شوید و پروفایل بسازید!", show_alert: true, url: `https://t.me/${botUser}?start=ref_${game.hostId}` }, env);
  
  if (!isAdmin) {
    const missingChannels = await getMissingChannels(fromUser.id, userLang, env);
    if (missingChannels.length > 0) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: "🛑 Please join the sponsor channels in the bot first!\n\nلطفاً برای بازی، اول در کانال‌های اسپانسر عضو شوید!", show_alert: true, url: `https://t.me/${botUser}?start=sub` }, env);
  }

  const l = game.lang || "en";

  // ==========================================
  // 🎮 GENERAL GAME ACTIONS (Lobby & Rewards)
  // ==========================================
  if (action === "ijoin") {
      if (game.state !== "LOBBY") return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "Game already started!", "بازی از قبل شروع شده!"), show_alert: true }, env);
      if (game.type === "ttt" && game.players.length >= 2) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "Game is full!", "ظرفیت پر است!"), show_alert: true }, env);
      if (game.players.find(p => p.id === fromUser.id)) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "You already joined!", "شما قبلاً وارد شدید!"), show_alert: true }, env);

      // Add player to the game
      game.players.push({ id: fromUser.id, name: user.name });
      if (game.type === "friends") game.scores[fromUser.id] = 0; 

      // 🎁 POINT REWARD SYSTEM (Host & Players)
      if (fromUser.id !== game.hostId) {
          let hostUserStr = await env.COUPLES_KV.get(`user:${game.hostId}`);
          if (hostUserStr) {
              let hostUser = JSON.parse(hostUserStr);
              
              // If the player has never played a group game before, they are "New" (100 points). Else "Old" (10 points).
              // BUG FIX: Prevent 200-point double reward if the host already got 100 points from the referral.
              let isNewPlayer = !user.playedGroupGames; 
              let hostReward = (isNewPlayer && user.referredBy != game.hostId) ? 100 : 10;
              
              hostUser.points = (hostUser.points || 0) + hostReward;
              
              // Auto-convert for Host
              if (hostUser.points >= 100) {
                  hostUser.giveawayTickets = (hostUser.giveawayTickets || 0) + Math.floor(hostUser.points / 100);
                  hostUser.points = hostUser.points % 100;
              }
              await env.COUPLES_KV.put(`user:${game.hostId}`, JSON.stringify(hostUser));
          }
      }

      // Reward the Player (5 points) and mark them as an "Old" player for future games
      user.points = (user.points || 0) + 5;
      user.playedGroupGames = (user.playedGroupGames || 0) + 1;
      
      // Auto-convert for Player
      if (user.points >= 100) {
          user.giveawayTickets = (user.giveawayTickets || 0) + Math.floor(user.points / 100);
          user.points = user.points % 100;
      }
      await env.COUPLES_KV.put(`user:${fromUser.id}`, JSON.stringify(user));
      // 🎁 END REWARD SYSTEM

      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "✅ Joined! (+5 Points)", "✅ وارد شدید! (+۵ امتیاز)") }, env);
  }

  if (action === "istart") {
      if (fromUser.id !== game.hostId) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "Only the host can start!", "فقط سازنده می‌تواند بازی را شروع کند!"), show_alert: true }, env);
      if (game.players.length < 2) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "Need at least 2 players!", "حداقل ۲ بازیکن نیاز است!"), show_alert: true }, env);

      if (game.type === "esm") {
          const pool = game.lang === "fa" ? ESM_LETTERS_FA : ESM_LETTERS_EN;
          game.letter = pool[Math.floor(Math.random() * pool.length)];
          game.state = "PLAYING";
      } else if (game.type === "ttt") {
          if (game.players.length !== 2) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "Need exactly 2 players!", "دقیقاً ۲ بازیکن نیاز است!"), show_alert: true }, env);
          game.pX = game.players[0].id.toString();
          game.pO = game.players[1].id.toString();
          game.turn = game.pX;
          game.state = "PLAYING";
      } else {
          game.state = game.type === "friends" ? "READY_TO_SPIN" : "PLAYING";
      }

      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      
      // 📈 Track stats correctly for your /daily command!
      if (game.type === "couples") ctx.waitUntil(incrementStat("game_couples", env));
      if (game.type === "friends") ctx.waitUntil(incrementStat("game_friends", env));
      
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "🚀 Game Started!", "🚀 بازی شروع شد!") }, env);
  }

  if (action === "ttt") {
      const pos = parseInt(parts[1]);
      if (fromUser.id.toString() !== game.pX && fromUser.id.toString() !== game.pO) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: "Not your game!", show_alert: true }, env);
      if (fromUser.id.toString() !== game.turn) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: "Not your turn!", show_alert: true }, env);
      if (game.board[pos] !== 0) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: "Spot taken!", show_alert: true }, env);

      game.board[pos] = fromUser.id.toString() === game.pX ? 1 : 2;
      game.turn = fromUser.id.toString() === game.pX ? game.pO : game.pX;

      let status = checkTttWin(game.board);
      if (status) {
         if (status === "draw") game.state = "ENDED_DRAW";
         else game.state = status === 1 ? "ENDED_WIN_X" : "ENDED_WIN_O";
      }
      
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }

  if (action === "iend") {
      if (fromUser.id !== game.hostId) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "Only host can end!", "فقط سازنده می‌تواند ببندد!"), show_alert: true }, env);
      game.state = game.type === "friends" ? "ENDED_RANKING" : "ENDED";
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }

  if (action === "imanage") {
      if (fromUser.id !== game.hostId) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "Only host!", "فقط سازنده!"), show_alert: true }, env);
      game.manageMode = true;
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }
  if (action === "efinish") {
      if (fromUser.id !== game.hostId) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "Only host can score!", "فقط سازنده میتواند پایان دهد!"), show_alert: true }, env);
      game.state = "ENDED_RANKING";
      
      const catCount = ESM_CATEGORIES.length;
      game.players.forEach(p => game.scores[p.id] = 0);

      for (let i = 0; i < catCount; i++) {
          let catAnswers = [];
          game.players.forEach(p => {
              if (game.answers[p.id] && game.answers[p.id][i]) {
                  let ans = game.answers[p.id][i].trim().toLowerCase();
                  if (ans && ans !== "-") {
                      catAnswers.push({ id: p.id, ans: ans, time: game.submitTimes[p.id] || 0 });
                  }
              }
          });

          let wordCounts = {};
          catAnswers.forEach(x => { wordCounts[x.ans] = (wordCounts[x.ans] || 0) + 1; });

          catAnswers.forEach(x => {
              if (wordCounts[x.ans] === 1) {
                  game.scores[x.id] += 10; 
              } else {
                  let duplicates = catAnswers.filter(y => y.ans === x.ans).sort((a,b) => a.time - b.time);
                  if (duplicates[0].id === x.id) game.scores[x.id] += 10; // Fastest Duplicate gets 10
                  else game.scores[x.id] += 5;  // Slower Duplicate gets 5
              }
          });
      }

      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }

  if (action === "iback") {
      if (fromUser.id !== game.hostId) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "Only host!", "فقط سازنده!"), show_alert: true }, env);
      game.manageMode = false;
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }

  if (action === "ikick") {
      if (fromUser.id !== game.hostId) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "Only host!", "فقط سازنده!"), show_alert: true }, env);
      const targetId = parseInt(parts[1]);
      game.players = game.players.filter(p => p.id !== targetId);
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(userLang, "Player removed.", "بازیکن حذف شد.") }, env);
  }

  if (action === "ispin") {
      if (fromUser.id !== game.hostId) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(l, "Only host can spin!", "فقط سازنده میتواند بچرخاند!"), show_alert: true }, env);
      
      game.asker = game.players[Math.floor(Math.random() * game.players.length)];
      let availableTargets = game.players.filter(p => p.id !== game.asker.id);
      game.target = availableTargets[Math.floor(Math.random() * availableTargets.length)];
      
      game.turnVotes = {}; 
      game.choice = null;
      game.currentPrompt = null;
      game.state = "TARGET_PICK";
      
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
  }

  // ==========================================
  // COUPLES LOGIC (Only runs if game is active)
  // ==========================================
  if (game.type === "couples" && game.state === "PLAYING") {
    if (game.players.length === 0) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: "Game empty!", show_alert: true }, env);
    const cp = game.players[game.turn % game.players.length];
    if (fromUser.id !== cp.id) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(l, "❌ Not your turn!", "❌ نوبت شما نیست!"), show_alert: true }, env);

    if (action === "it" || action === "id") {
      const type = action === "it" ? "truth" : "dare";
      const mode = parts[1] === "n" ? "normal" : "spicy";
      game.currentPrompt = { type, mode, text: await getRandomItem(type, mode, env, l) };
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
    }

    if (action === "ichange") {
      if (!game.currentPrompt) return;
      game.currentPrompt.text = await getRandomItem(game.currentPrompt.type, game.currentPrompt.mode, env, l);
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(l, "🔄 Changed!", "🔄 تغییر یافت!") }, env);
    }

    if (action === "idone" || action === "iskip") {
      game.turn++; game.currentPrompt = null; 
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: action === "iskip" ? t(l, "⏭ Skipped!", "⏭ رد شد!") : t(l, "Next turn!", "نوبت بعدی!") }, env);
    }
  }

  // ==========================================
  // FRIENDS LOGIC (Only runs if game is active)
  // ==========================================
  if (game.type === "friends" && game.state !== "LOBBY") {
    if (action === "ft" || action === "fd") {
      if (fromUser.id !== game.target.id) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(l, "❌ Not your turn!", "❌ نوبت شما نیست!"), show_alert: true }, env);
      game.choice = action === "ft" ? "truth" : "dare"; game.state = "ASKER_PICK";
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
    }

    if (action === "frand" || action === "fcust") {
      if (fromUser.id !== game.asker.id) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(l, `❌ Only ${sn(game.asker.name)} decides!`, `❌ فقط ${sn(game.asker.name)} تصمیم می‌گیرد!`), show_alert: true }, env);
      if (action === "frand") {
        game.currentPrompt = await getRandomItem(game.choice, "friends", env, l);
        game.state = "PLAYING_RANDOM";
      } else { game.state = "PLAYING_CUSTOM"; }
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id }, env);
    }

    if (action === "ftaskdone") {
      if (fromUser.id !== game.asker.id && fromUser.id !== game.target.id) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(l, "❌ Let them finish!", "❌ اجازه دهید کارشان تمام شود!"), show_alert: true }, env);
      game.state = "VOTING_TURN";
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(l, "Time to vote!", "زمان رای‌گیری است!") }, env);
    }

    if (action === "fvote") {
      game.turnVotes[fromUser.id] = parseInt(parts[1]);
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(l, `✅ Voted ${parts[1]} Stars!`, `✅ شما ${parts[1]} ستاره دادید!`), show_alert: true }, env);
    }

    if (action === "fnext") {
      if (fromUser.id !== game.asker.id && fromUser.id !== game.target.id) return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(l, "❌ Only active players can close voting!", "❌ فقط بازیکنان اصلی می‌توانند رای‌گیری را ببندند!"), show_alert: true }, env);
      const vIds = Object.keys(game.turnVotes);
      const totalScore = vIds.reduce((sum, id) => sum + game.turnVotes[id], 0);
      let pts = vIds.length > 0 ? Math.round(totalScore / vIds.length) : 0;
      game.scores[game.target.id] = (game.scores[game.target.id] || 0) + pts;
      game.state = "READY_TO_SPIN";
      await env.COUPLES_KV.put(`game:${shortId}`, JSON.stringify(game), { expirationTtl: 3600 });
      await updateInlineMessage(inlineId, game, channels, env);
      return sendTelegram("answerCallbackQuery", { callback_query_id: cb.id, text: t(l, `Earned ${pts} points!`, `شما ${pts} امتیاز گرفتید!`) }, env);
    }
  }
}

function getTttKeyboard(board, matchId) {
  const symbols = { 0: "⬜️", 1: "❌", 2: "⭕️" };
  let kb = [];
  for (let i = 0; i < 3; i++) {
    let row = [];
    for (let j = 0; j < 3; j++) {
      let pos = i * 3 + j;
      row.push({ text: symbols[board[pos]], callback_data: `ttt_${pos}_${matchId}` });
    }
    kb.push(row);
  }
  return { inline_keyboard: kb };
}

function checkTttWin(b) {
  const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  for (let w of wins) {
    if (b[w[0]] !== 0 && b[w[0]] === b[w[1]] && b[w[1]] === b[w[2]]) return b[w[0]];
  }
  if (!b.includes(0)) return "draw";
  return null;
}

// --- UI HELPERS ---
function getGameText(game, channels) {
  const l = game.lang || "en";
  if (game.state === "ENDED") return t(l, `<blockquote>${PREMIUM_EMOJIS.cross} <b>Game Ended!</b>\n\nThanks for playing!</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} <b>بازی پایان یافت!</b>\n\nممنون که بازی کردید!</blockquote>`);
  
  if (game.state === "ENDED_RANKING") {
    const sorted = [...game.players].sort((a, b) => (game.scores[b.id] || 0) - (game.scores[a.id] || 0));
    const winner = sorted.length > 0 ? sorted[0] : null;
    
    const leaderboard = sorted.map((p, i) => {
        let rankEmoji = "🏅";
        if (i === 0) rankEmoji = PREMIUM_EMOJIS.gold;
        else if (i === 1) rankEmoji = PREMIUM_EMOJIS.silver;
        else if (i === 2) rankEmoji = PREMIUM_EMOJIS.bronze;
        return `${rankEmoji} ${sn(p.name)}: ${game.scores[p.id] || 0} ${t(l, "pts", "امتیاز")}`;
    }).join("\n");

    let wEn = winner ? `${PREMIUM_EMOJIS.trophy} <b>WINNER: ${sn(winner.name)}</b> (${game.scores[winner.id] || 0} pts)! ${PREMIUM_EMOJIS.party}\n\n` : "";
    let wFa = winner ? `${PREMIUM_EMOJIS.trophy} <b>برنده بازی: ${sn(winner.name)}</b> (${game.scores[winner.id] || 0} امتیاز)! ${PREMIUM_EMOJIS.party}\n\n` : "";
    
    return t(l, `<blockquote>${PREMIUM_EMOJIS.cross} <b>Game Ended!</b>\n\n${wEn}<b>Final Rankings:</b>\n${leaderboard}</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.cross} <b>پایان بازی!</b>\n\n${wFa}<b>رتبه‌بندی نهایی:</b>\n${leaderboard}</blockquote>`);
  }
  
  if (game.manageMode) return t(l, `<blockquote>${PREMIUM_EMOJIS.thought} <b>Manage Players</b>\n\nAs the Host, you can remove inactive players from the game below.</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.thought} <b>مدیریت بازیکنان</b>\n\nشما به عنوان سازنده بازی می‌توانید بازیکنان غیرفعال را حذف کنید.</blockquote>`);

  if (game.type === "ttt") {
      if (game.state === "LOBBY") {
          let pList = game.players.length > 0 ? game.players.map((p, i) => `${i + 1} - ${sn(p.name)}`).join("\n") : "(No one yet...)";
          return `<blockquote><b>❌⭕️ Tic-Tac-Toe</b>\n\n<b>Players:</b> (Need 2)\n${pList}</blockquote>`;
      }
      if (game.state === "PLAYING") {
          let isXTurn = game.turn === game.pX;
          let cpId = isXTurn ? game.pX : game.pO;
          let cp = game.players.find(p => p.id.toString() === cpId);
          return `<blockquote><b>❌⭕️ Tic-Tac-Toe</b>\n\n👉 Turn: <b>${sn(cp ? cp.name : "Player")}</b> (${isXTurn ? "❌" : "⭕️"})</blockquote>`;
      }
      if (game.state.startsWith("ENDED")) {
          if (game.state === "ENDED_DRAW") return `<blockquote>🤝 <b>Game Draw! / مساوی!</b></blockquote>`;
          let winnerId = game.state === "ENDED_WIN_X" ? game.pX : game.pO;
          let winner = game.players.find(p => p.id.toString() === winnerId);
          return `<blockquote>🏆 <b>Winner / برنده: ${sn(winner ? winner.name : "Player")}</b>!</blockquote>`;
      }
  }

  if (game.state === "LOBBY") {
    let title = "";
    let tutorial = "";
    if (game.type === "esm") {
      title = `${PREMIUM_EMOJIS.writing} <b>Esm Famil (Categories)</b>`;
      let titleFa = `${PREMIUM_EMOJIS.writing} <b>بازی اسم فامیل</b>`;
      tutorial = t(l, 
        `1️⃣ Join the lobby.\n2️⃣ Host starts.\n3️⃣ Click "📝 Write Answers" to DM the bot.\n4️⃣ Send words separated by a dash (-).\n5️⃣ Host ends round to auto-score!`,
        `1️⃣ در لابی عضو بشید.\n2️⃣ سازنده بازی رو استارت میکنه.\n3️⃣ دکمه "📝 نوشتن جواب‌ها" رو بزنید و برید پی‌وی ربات.\n4️⃣ جواب‌هاتون رو با خط فاصله (-) بفرستید.\n5️⃣ سازنده پایان رو میزنه تا امتیازها خودکار حساب بشه!`
      );
      title = t(l, title, titleFa);
    } else
  if (game.type === "esm") {
      title = `${PREMIUM_EMOJIS.writing} <b>Esm Famil (Categories)</b>`;
      let titleFa = `${PREMIUM_EMOJIS.writing} <b>بازی اسم فامیل</b>`;
      tutorial = t(l, 
        `1️⃣ Join the lobby.\n2️⃣ Host starts.\n3️⃣ Click "📝 Write Answers" to DM the bot.\n4️⃣ Send words separated by a dash (-).\n5️⃣ Host ends round to auto-score!`,
        `1️⃣ در لابی عضو بشید.\n2️⃣ سازنده بازی رو استارت میکنه.\n3️⃣ دکمه "📝 نوشتن جواب‌ها" رو بزنید و برید پی‌وی ربات.\n4️⃣ جواب‌هاتون رو با خط فاصله (-) بفرستید.\n5️⃣ سازنده پایان رو میزنه تا امتیازها خودکار حساب بشه!`
      );
      title = t(l, title, titleFa);
    } else
    
   if (game.type === "friends") {
      title = `${PREMIUM_EMOJIS.party} <b>Friends Mode: Hot Seat & Rank!</b>`;
      let titleFa = `${PREMIUM_EMOJIS.party} <b>بازی دوستانه: صندلی داغ!</b>`;
      tutorial = t(l, 
        `${PREMIUM_EMOJIS.writing} <b>How to play:</b>\n1️⃣ Everyone taps <b>"🖐 I'm in!"</b> to join.\n2️⃣ The Host taps <b>"🔥 Start Game"</b> to spin the bottle.\n3️⃣ The chosen Asker gives the Target a Truth or Dare.\n4️⃣ Everyone votes 1-5 ${PREMIUM_EMOJIS.star} on the performance!`,
        `${PREMIUM_EMOJIS.writing} <b>آموزش بازی:</b>\n1️⃣ همه روی <b>"🖐 پایه ام!"</b> کلیک کنید.\n2️⃣ سازنده بازی <b>"🔥 شروع بازی"</b> را می‌زند تا بطری بچرخد.\n3️⃣ شخص سوال‌کننده از هدف یک جرعت یا حقیقت می‌پرسد.\n4️⃣ بقیه به جواب او از ۱ تا ۵ ${PREMIUM_EMOJIS.star} امتیاز می‌دهند!`
      );
      title = t(l, title, titleFa);
    } else {
      title = `${PREMIUM_EMOJIS.masks} <b>Couples Mode: Truth or Dare!</b>`;
      let titleFa = `${PREMIUM_EMOJIS.masks} <b>بازی دونفره: جرعت و حقیقت!</b>`;
      tutorial = t(l, 
        `${PREMIUM_EMOJIS.writing} <b>How to play:</b>\n1️⃣ Both players tap <b>"🖐 I'm in!"</b> to join.\n2️⃣ The Host taps <b>"🔥 Start Game"</b>.\n3️⃣ Take turns choosing Normal/Spicy Truth or Dare!\n4️⃣ Tap 'Done' to pass the turn to your partner.`,
        `${PREMIUM_EMOJIS.writing} <b>آموزش بازی:</b>\n1️⃣ هر دو نفر روی <b>"🖐 پایه ام!"</b> کلیک کنید.\n2️⃣ سازنده بازی <b>"🔥 شروع بازی"</b> را می‌زند.\n3️⃣ به نوبت جرعت یا حقیقت (عادی/اروتیک) را انتخاب کنید!\n4️⃣ بعد از انجام، دکمه 'انجام شد' را بزنید تا نوبت عوض شود.`
      );
      title = t(l, title, titleFa);
    }
    
  let pList = game.players.length > 0 ? game.players.map((p, i) => `${i + 1} - ${sn(p.name)}`).join("\n") : t(l, "(No one yet...)", "(هنوز هیچکس...)");
    
    const botUser = "TruthDareCouplesbot";
    const joinAlertEn = `\n\n🚀 Not registered yet? Tap @${botUser} to set up your profile and join the match instantly!`;
    const joinAlertFa = `\n\n🚀 هنوز ثبت‌نام نکردید؟ روی @${botUser} کلیک کنید تا پروفایلتون ساخته بشه و بتونید وارد بازی بشید!`;

    return t(l,  
      `<blockquote>${title}\n\n${tutorial}\n\n<b>Players Lobby:</b> <i>(Need 2+ players)</i>\n${pList}${joinAlertEn}</blockquote>`,  
      `<blockquote>${title}\n\n${tutorial}\n\n<b>لیست بازیکنان:</b> <i>(حداقل ۲ نفر)</i>\n${pList}${joinAlertFa}</blockquote>`
    );
  }
  if (game.type === "esm") {
      if (game.state === "PLAYING") {
          let submitted = game.players.map(p => `• ${sn(p.name)}: ${game.answers && game.answers[p.id] ? "✅" : "⏳"}`).join("\n");
          return t(l, `<blockquote>📝 <b>Esm Famil!</b>\n\n🎯 <b>Letter:</b> 【 <b>${game.letter}</b> 】\n\n<b>Categories:</b>\n${ESM_CATEGORIES.join(" | ")}\n\n<b>Status:</b>\n${submitted}</blockquote>`, `<blockquote>📝 <b>اسم فامیل!</b>\n\n🎯 <b>حرف انتخابی:</b> 【 <b>${game.letter}</b> 】\n\n<b>دسته‌بندی‌ها:</b>\n${ESM_CATEGORIES.join(" | ")}\n\n<b>وضعیت بازیکنان:</b>\n${submitted}</blockquote>`);
      }
  }

  if (game.type === "couples") {
    const cp = game.players[game.turn % game.players.length];
    if (game.state === "PLAYING" && game.currentPrompt) {
        const typeStr = t(l, game.currentPrompt.type.toUpperCase(), game.currentPrompt.type === "truth" ? "حقیقت" : "جرعت");
        const modeStr = t(l, game.currentPrompt.mode.toUpperCase(), game.currentPrompt.mode === "normal" ? "عادی" : "اروتیک");
        return `<blockquote>👀 <b>${sn(cp.name)} - ${typeStr} (${modeStr}):</b>\n\n"${game.currentPrompt.text}"</blockquote>`;
    }
    return t(l, `<blockquote>${PREMIUM_EMOJIS.joystick} <b>Game Active!</b>\n\n👉 It is <b>${sn(cp.name)}</b>'s turn.\nChoose your category:</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.joystick} <b>بازی در جریان است!</b>\n\n👉 نوبت <b>${sn(cp.name)}</b> است.\nدسته‌بندی را انتخاب کن:</blockquote>`);
  }

  if (game.type === "friends") {
    const choiceStr = game.choice ? t(l, game.choice.toUpperCase(), game.choice === "truth" ? "حقیقت" : "جرعت") : "";
    if (game.state === "SPIN_1") return t(l, `<blockquote>🍾 <b>Choosing for the Hot Seat...</b>\n\n👉 ${sn(game.asker.name)} ➔ ??? 🌀</blockquote>`, `<blockquote>🍾 <b>در حال انتخاب برای صندلی داغ...</b>\n\n👉 ${sn(game.asker.name)} ➔ ??? 🌀</blockquote>`);
    if (game.state === "SPIN_2") return t(l, `<blockquote>🍾 <b>Still choosing...</b>\n\n👉 ??? ➔ ${sn(game.target.name)} 🌀</blockquote>`, `<blockquote>🍾 <b>در حال انتخاب...</b>\n\n👉 ??? ➔ ${sn(game.target.name)} 🌀</blockquote>`);
    if (game.state === "TARGET_PICK") return t(l, `<blockquote>🎯 <b>The Hot Seat is ready!</b>\n\n<b>${sn(game.asker.name)}</b> must ask <b>${sn(game.target.name)}</b>!\n👉 <b>${sn(game.target.name)}</b>, truth or dare?</blockquote>`, `<blockquote>🎯 <b>صندلی داغ مشخص شد!</b>\n\n<b>${sn(game.asker.name)}</b> باید از <b>${sn(game.target.name)}</b> بپرسد!\n👉 <b>${sn(game.target.name)}</b>، جرعت یا حقیقت؟</blockquote>`);
    if (game.state === "ASKER_PICK") return t(l, `<blockquote>🔥 <b>${sn(game.target.name)}</b> picked <b>${choiceStr}</b>!\n👉 <b>${sn(game.asker.name)}</b>, random prompt or custom?</blockquote>`, `<blockquote>🔥 <b>${sn(game.target.name)}</b> انتخاب کرد: <b>${choiceStr}</b>!\n👉 <b>${sn(game.asker.name)}</b>، جرعت رندوم یا دلخواه؟</blockquote>`);
    if (game.state === "PLAYING_RANDOM") return t(l, `<blockquote>👀 <b>${sn(game.asker.name)}</b> asks <b>${sn(game.target.name)}</b>:\n\n<i>"${game.currentPrompt}"</i></blockquote>`, `<blockquote>👀 <b>${sn(game.asker.name)}</b> از <b>${sn(game.target.name)}</b> می‌پرسد:\n\n<i>"${game.currentPrompt}"</i></blockquote>`);
    if (game.state === "PLAYING_CUSTOM") return t(l, `<blockquote>✍️ <b>${sn(game.asker.name)}</b> is writing a custom ${choiceStr} in the chat!</blockquote>`, `<blockquote>✍️ <b>${sn(game.asker.name)}</b> در حال نوشتن ${choiceStr} دلخواه در چت است!</blockquote>`);
    if (game.state === "VOTING_TURN") return t(l, `<blockquote>${PREMIUM_EMOJIS.star} <b>Rate ${sn(game.target.name)}'s performance!</b>\n\nTap a star below. (1 = Terrible, 5 = Legendary!)\n<i>Votes cast: ${Object.keys(game.turnVotes || {}).length}</i></blockquote>`, `<blockquote>${PREMIUM_EMOJIS.star} <b>عملکرد ${sn(game.target.name)} را ارزیابی کنید!</b>\n\nیک ستاره انتخاب کنید (۱=بد، ۵=عالی!)\n<i>آرای ثبت شده: ${Object.keys(game.turnVotes || {}).length}</i></blockquote>`);
    if (game.state === "READY_TO_SPIN") return t(l, `<blockquote>✅ <b>Turn Finished!</b>\n\nReady for the next round? Spin the bottle!</blockquote>`, `<blockquote>✅ <b>نوبت تمام شد!</b>\n\nآماده‌اید؟ صندلی داغ بعدی!</blockquote>`);
  }
  return t(l, "⚠️ Game state error.", "⚠️ خطای بازی.");
}

function getGameKeyboard(game) {
  const sid = game.id; 
  const l = game.lang || "en";
  if (game.state === "ENDED" || game.state === "ENDED_RANKING") return { inline_keyboard: [] }; 
  
  if (game.manageMode) {
      let kb = game.players.map(p => [{ text: t(l, `Kick ${sn(p.name)}`, `حذف ${sn(p.name)}`), callback_data: `ikick_${p.id}_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]);
      kb.push([{ text: t(l, "Back to Game", "بازگشت به بازی"), callback_data: `iback_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.spin) }]);
      return { inline_keyboard: kb };
  }

  if (game.state === "LOBBY") return { inline_keyboard: [
      [{ text: t(l, "I'm in!", "پایه ام!"), callback_data: `ijoin_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.thumbs_up) }, { text: t(l, "Start Game", "شروع بازی"), callback_data: `istart_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.dare_s) }], 
      [{ text: t(l, "Manage Players", "مدیریت بازیکنان"), callback_data: `imanage_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) }, { text: t(l, "Bring to Bottom", "انتقال به پایین چت"), switch_inline_query_current_chat: sid, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.top) }]
  ] };

  if (game.type === "ttt" && game.state === "PLAYING") {
      return getTttKeyboard(game.board, game.id);
  }

  if (game.type === "esm" && game.state === "PLAYING") {
      let botUsername = "TruthDareCouplesbot"; // Fixed: removed 'env'
      return { inline_keyboard: [
          [{ text: t(l, "📝 Write Answers", "📝 نوشتن جواب‌ها"), url: `https://t.me/${botUsername}?start=esm_${sid}` }],
          [{ text: t(l, "🛑 End Round & Score", "🛑 پایان و محاسبه امتیاز"), callback_data: `efinish_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]
      ]};
  }

  if (game.type === "couples") {
    if (game.state === "PLAYING" && game.currentPrompt) return { inline_keyboard: [
        [{ text: t(l, "Done! Next Turn", "انجام شد! نوبت بعد"), callback_data: `idone_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.check) }], 
        [{ text: t(l, "Change Question", "تغییر سوال"), callback_data: `ichange_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.spin) }, { text: t(l, "Skip Turn", "رد کردن"), callback_data: `iskip_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }], 
        [{ text: t(l, "Bring to Bottom", "انتقال به پایین چت"), switch_inline_query_current_chat: sid, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.top) }], 
        [{ text: t(l, "Manage Players", "مدیریت بازیکنان"), callback_data: `imanage_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) }]
    ] };
    return { inline_keyboard: [
        [{ text: t(l, "Normal Truth", "حقیقت عادی"), callback_data: `it_n_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.truth_n) }, { text: t(l, "Spicy Truth", "حقیقت اروتیک"), callback_data: `it_s_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.truth_s) }], 
        [{ text: t(l, "Normal Dare", "جرعت عادی"), callback_data: `id_n_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.dare_n) }, { text: t(l, "Spicy Dare", "جرعت اروتیک"), callback_data: `id_s_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.dare_s) }], 
        [{ text: t(l, "Skip Turn", "رد کردن نوبت"), callback_data: `iskip_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }], 
        [{ text: t(l, "Bring to Bottom", "انتقال به پایین چت"), switch_inline_query_current_chat: sid, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.top) }], 
        [{ text: t(l, "Manage Players", "مدیریت بازیکنان"), callback_data: `imanage_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) }]
    ] };
  }

  if (game.type === "friends") {
    if (game.state.startsWith("SPIN")) return { inline_keyboard: [] }; 
    if (game.state === "TARGET_PICK") return { inline_keyboard: [
        [{ text: t(l, "Truth", "حقیقت"), callback_data: `ft_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.truth_n) }, { text: t(l, "Dare", "جرعت"), callback_data: `fd_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.dare_s) }], 
        [{ text: t(l, "Manage Players", "مدیریت بازیکنان"), callback_data: `imanage_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) }, { text: t(l, "End Game", "پایان بازی"), callback_data: `iend_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]
    ] };
    if (game.state === "ASKER_PICK") return { inline_keyboard: [
        [{ text: t(l, "Random", "رندوم"), callback_data: `frand_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.spin) }, { text: t(l, "Write my own", "دلخواه می‌نویسم"), callback_data: `fcust_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.writing) }], 
        [{ text: t(l, "Manage Players", "مدیریت بازیکنان"), callback_data: `imanage_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) }, { text: t(l, "End Game", "پایان بازی"), callback_data: `iend_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]
    ] };
    if (game.state === "PLAYING_RANDOM" || game.state === "PLAYING_CUSTOM") return { inline_keyboard: [
        [{ text: t(l, "Task Done (Vote!)", "انجام شد (بریم رای‌گیری!)"), callback_data: `ftaskdone_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.check) }], 
        [{ text: t(l, "Bring to Bottom", "انتقال به پایین چت"), switch_inline_query_current_chat: sid, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.top) }], 
        [{ text: t(l, "Manage Players", "مدیریت بازیکنان"), callback_data: `imanage_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) }, { text: t(l, "End Game", "پایان بازی"), callback_data: `iend_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]
    ] };
    if (game.state === "VOTING_TURN") return { inline_keyboard: [
        [{ text: "1", callback_data: `fvote_1_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.star) }, { text: "2", callback_data: `fvote_2_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.star) }, { text: "3", callback_data: `fvote_3_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.star) }], 
        [{ text: "4", callback_data: `fvote_4_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.star) }, { text: "5", callback_data: `fvote_5_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.glow_star) }], 
        [{ text: t(l, "Next Spin", "صندلی داغ بعدی"), callback_data: `fnext_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.spin) }], 
        [{ text: t(l, "Manage Players", "مدیریت بازیکنان"), callback_data: `imanage_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) }, { text: t(l, "End Game", "پایان بازی"), callback_data: `iend_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]
    ] };
    if (game.state === "READY_TO_SPIN") return { inline_keyboard: [
        [{ text: t(l, "Spin the Bottle", "شروع بازی"), callback_data: `ispin_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.spin) }], 
        [{ text: t(l, "Bring to Bottom", "انتقال به پایین چت"), switch_inline_query_current_chat: sid, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.top) }], 
        [{ text: t(l, "Manage Players", "مدیریت بازیکنان"), callback_data: `imanage_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.profile) }, { text: t(l, "End Game", "پایان بازی"), callback_data: `iend_${sid}`, icon_custom_emoji_id: getEmojiId(PREMIUM_EMOJIS.cross) }]
    ] };
  }
  return { inline_keyboard: [] };
}
async function updateInlineMessage(inlineId, game, channels, env) {
  await sendTelegram("editMessageText", { inline_message_id: inlineId, text: getGameText(game, channels), parse_mode: "HTML", reply_markup: getGameKeyboard(game) }, env);
}

async function getRandomItem(type, mode, env, lang = "en") {
  let poolObject;
  if (mode === "friends") poolObject = type === "truth" ? friendsTruth : friendsDare;
  else if (mode === "normal") poolObject = type === "truth" ? normalTruthCouples : normalDareCouples;
  else if (mode === "spicy") poolObject = type === "truth" ? spicyTruthCouples : spicyDareCouples;

  let pool = poolObject ? poolObject[lang] : undefined;
  
  if (lang === "fa" && (!pool || pool.length === 0)) {
     let fallback = poolObject ? poolObject["en"] : [];
     if (fallback && fallback.length > 0) return fallback[Math.floor(Math.random() * fallback.length)] + "\n\n_(⚠️ Admin: Farsi question missing in file! Add it to the 'fa' array.)_";
  }
  if (!pool || pool.length === 0) pool = poolObject ? poolObject["en"] : [];
  if (!pool || pool.length === 0) return "Oops! No question found.";
  return pool[Math.floor(Math.random() * pool.length)];
}

async function getGiveawayInfo(adminChatId, env) {
  let participants = [];
  let totalTickets = 0;

  try {
    const { results } = await env.DB.prepare("SELECT data FROM users").all();
    for (const row of results) {
      if (row.data) {
        const u = JSON.parse(row.data);
        const ticketsCount = u.giveawayTickets || 0;
        const pointsCount = u.points || 0;
        
        if (ticketsCount > 0 || pointsCount > 0) {
          participants.push({
            name: u.name,
            username: u.username,
            id: u.id,
            points: pointsCount,
            tickets: ticketsCount
          });
          totalTickets += ticketsCount;
        }
      }
    }

    // Sort users by the highest number of tickets, then points
    participants.sort((a, b) => b.tickets !== a.tickets ? b.tickets - a.tickets : b.points - a.points);
    const top = participants.slice(0, 30); 
    
    let msgText = `<blockquote>${PREMIUM_EMOJIS.ticket} <b>Giveaway Status (Current Pool)</b>\n\n`;
    msgText += `Total Tickets circulating: <b>${totalTickets}</b>\n`;
    msgText += `Users with tickets/points: <b>${participants.length}</b>\n\n`;
    msgText += `${PREMIUM_EMOJIS.trophy} <b>Top Participants Leaderboard:</b>\n`;

    top.forEach((p, index) => {
      try {
        const safeName = p.name ? String(p.name) : "Unknown";
        const cleanName = safeName.replace(/[_*`\[\]]/g, ""); 
        const userLink = p.username ? `@${String(p.username).replace(/_/g, "\\_")}` : `[Link](tg://user?id=${p.id})`;
        
        const pointsCount = Number(p.points) || 0;
        const ticketsCount = Number(p.tickets) || 0;
        const ticketText = ticketsCount > 0 ? `🎟 ${ticketsCount}` : `0`;
        
        msgText += `${index + 1}. ${sn(cleanName)} (${userLink}) - ${PREMIUM_EMOJIS.money} ${pointsCount} Points ➡️ ${ticketText} Tickets\n`;
      } catch (formatError) {
        msgText += `${index + 1}. (Error loading user ID: ${p.id})\n`;
      }
    });

    if (participants.length > 30) {
      msgText += `\n...and ${participants.length - 30} more participants.`;
    }

    msgText += `</blockquote>`;
    const res = await sendTelegram("sendMessage", { chat_id: adminChatId, text: msgText, parse_mode: "HTML", disable_web_page_preview: true }, env);
    const data = await res.json();
    
    // Failsafe if Telegram still rejects the markdown format
    if (!data.ok) {
      await sendTelegram("sendMessage", { 
        chat_id: adminChatId, 
        text: `⚠️ Sending plain text version due to API error:\n\n` + msgText.replace(/[*_]/g, ""), 
        disable_web_page_preview: true 
      }, env);
    }

  } catch (err) {
    await sendTelegram("sendMessage", { chat_id: adminChatId, text: `<blockquote>${PREMIUM_EMOJIS.cross} <b>Error fetching giveaway info:</b>\n<code>${err.message}</code></blockquote>`, parse_mode: "HTML" }, env);
  }
}
async function handleDailyBonus(user, env, chatId) {
  const now = Date.now();
  const ONE_DAY = 24 * 60 * 60 * 1000;
  
  if (!user.lastCheckIn || (now - user.lastCheckIn) >= ONE_DAY) {
    user.points = (user.points || 0) + 15; // 15 points for daily login
    user.reputation = (user.reputation || 0) + 2; 
    user.lastCheckIn = now;
    
    // 🔄 Auto-convert daily bonus points to tickets
    if (user.points >= 100) {
        let convertedTickets = Math.floor(user.points / 100);
        user.giveawayTickets = (user.giveawayTickets || 0) + convertedTickets;
        user.points = user.points % 100;
    }
    
    await env.COUPLES_KV.put(`user:${user.id}`, JSON.stringify(user));
    
    return t(user.language, `<blockquote>${PREMIUM_EMOJIS.gift} <b>Daily Bonus:</b>\n\nYou earned <b>+15 Points</b> and <b>+2 Rep</b> for checking in today!</blockquote>`, `<blockquote>${PREMIUM_EMOJIS.gift} <b>پاداش روزانه:</b>\n\nشما <b>۱۵ امتیاز</b> و <b>۲ اعتبار</b> دریافت کردید!</blockquote>`);
  }
  return null;
}

// --- NEW STATS TRACKER ---
async function incrementStat(statName, env) {
  const today = new Date().toISOString().split('T')[0];
  const globalKey = `stat_${statName}_total`;
  const dailyKey = `stat_${statName}_${today}`;
  
  let globalVal = parseInt(await env.COUPLES_KV.get(globalKey) || "0") + 1;
  let dailyVal = parseInt(await env.COUPLES_KV.get(dailyKey) || "0") + 1;
  
  await env.COUPLES_KV.put(globalKey, globalVal.toString());
  await env.COUPLES_KV.put(dailyKey, dailyVal.toString());
}
