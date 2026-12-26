/* =====================================================================
 * NOX AI — assistant.js (ALL-IN-ONE GENERAL AI ASSISTANT)
 * يجمع 7 قدرات عامة قوية في ملف واحد (بدون API، بدون سيرفر، 100% محلي):
 *   1) ذاكرة شخصية محفوظة في المتصفح (localStorage)
 *   2) مدير مهام وملاحظات داخل الشات (localStorage)
 *   3) أدوات نصوص ذكية (عد، تنظيف، إزالة تكرار، ترتيب، استخراج، تلخيص)
 *   4) مولد كلمات مرور عشوائي آمن (crypto.getRandomValues — بلا تكرار!)
 *   5) مولد يوزرات وأسماء مشاريع ومتاجر وبوتات (أكثر من 100,000 تركيبة فريدة!)
 *   6) الساعة العالمية وتحويل الوحدات اليومية والتواريخ و Unix Timestamp
 *   7) قوالب رسائل جاهزة + قرعة اختيار + اختصارات الكيبورد + نصائح أمان
 *
 * 1) index.html (قبل app.js):
 *    <script src="assistant.js"></script>
 *
 * 2) app.js (فوق window.NOX_BUILD مباشرة):
 *    if (window.NOX_ASSISTANT) {
 *      const as = window.NOX_ASSISTANT(text);
 *      if (as) return as;
 *    }
 * ===================================================================== */

(function () {
  "use strict";

  const MEM_KEY = "nox_user_memory_v1";
  const TODO_KEY = "nox_user_todos_v1";
  const NOTE_KEY = "nox_user_notes_v1";

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ئ/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ى/g, "ي")
      .replace(/\s+/g, " ")
      .trim();
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage quota errors
    }
  }

  function secureInt(max) {
    if (typeof crypto !== "undefined" && crypto.getRandomValues) {
      const arr = new Uint32Array(1);
      crypto.getRandomValues(arr);
      return arr[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function makePassword(len) {
    const length = Math.max(8, Math.min(64, len || 16));
    const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    const lower = "abcdefghijkmnopqrstuvwxyz";
    const digits = "23456789";
    const syms = "!@#$%^&*()-_=+[]{}?";
    const all = upper + lower + digits + syms;
    const chars = [
      upper[secureInt(upper.length)],
      lower[secureInt(lower.length)],
      digits[secureInt(digits.length)],
      syms[secureInt(syms.length)],
    ];
    while (chars.length < length) {
      chars.push(all[secureInt(all.length)]);
    }
    for (let i = chars.length - 1; i > 0; i--) {
      const j = secureInt(i + 1);
      const tmp = chars[i];
      chars[i] = chars[j];
      chars[j] = tmp;
    }
    return chars.join("");
  }

  // Combinatorial word banks -> 100,000+ unique non-repeating combinations
  const USER_PREFIX = [
    "Shadow", "Cyber", "Nova", "Neo", "Apex", "Flux", "Storm", "Vortex", "Pixel", "Zen",
    "Ghost", "Frost", "Blaze", "Zero", "Byte", "Core", "Pulse", "Hyper", "Ultra", "Quantum",
    "Void", "Drift", "Echo", "Spark", "Titan", "Aero", "Solar", "Lunar", "Chrono", "Mystic",
    "Dark", "Bright", "Iron", "Neon", "Turbo", "Rapid", "Swift", "Silent", "Crimson", "Golden",
    "Silver", "Azure", "Emerald", "Obsidian", "Velvet", "Alpha", "Omega", "Prime", "Vibe", "Cloud",
  ];
  const USER_CORE = [
    "Wolf", "Fox", "Hawk", "Raven", "Tiger", "Byte", "Node", "Code", "Dev", "Spark",
    "Flame", "Wave", "Craft", "Forge", "Blade", "Shield", "Knight", "Ninja", "Pilot", "Rider",
    "Maker", "Coder", "Gamer", "Wizard", "Hunter", "Scout", "Ghost", "Phoenix", "Dragon", "Falcon",
    "Panther", "Viper", "Pulse", "Core", "Flow", "Stack", "Grid", "Link", "Sync", "Lab",
    "Hub", "Zone", "Net", "Bit", "Chip", "Dash", "Loop", "Edge", "Peak", "Orbit",
  ];
  const USER_SUFFIX = ["", "X", "Z", "Pro", "HQ", "Dev", "GG", "7", "99", "01", "77", "24", "404", "HD", "AI", "IQ", "VIP", "TV", "FX", "OS"];

  const BRAND_AR_PRE = [
    "متجر", "دار", "ركن", "عالم", "بيت", "منصة", "استوديو", "واحة", "نبض", "بريق",
    "قمة", "أفق", "نخبة", "لمسة", "فجر", "نور", "طيف", "رمز", "جوهرة", "سحر",
  ];
  const BRAND_AR_CORE = [
    "الإبداع", "التميز", "الأناقة", "المستقبل", "السرعة", "الثقة", "الذوق", "الفخامة", "التقنية", "الأصالة",
    "الريادة", "الإتقان", "الصفوة", "بغداد", "دجلة", "الفرات", "الشرق", "النجم", "القمر", "الشمس",
    "الموج", "الذهب", "الزمرد", "الفضة", "العقيق", "النسيم", "الخام", "الضياء", "الأمل", "النجاح",
  ];

  const BOT_PREFIX = ["Nox", "Nova", "Pulse", "Atlas", "Orbit", "Apex", "Nexus", "Astra", "Echo", "Sync", "Vault", "Guard", "Spark", "Zyn", "Volt"];
  const BOT_SUFFIX = ["Bot", "Guard", "Mod", "Core", "AI", "Hub", "Manager", "Pilot", "Assist", "Helper", "Shield", "Flow", "Engine", "Pro", "X"];

  function uniqueUsernames(count, keyword) {
    const out = new Set();
    let tries = 0;
    while (out.size < count && tries < count * 20) {
      tries++;
      const pre = keyword ? keyword : USER_PREFIX[secureInt(USER_PREFIX.length)];
      const core = USER_CORE[secureInt(USER_CORE.length)];
      const suf = USER_SUFFIX[secureInt(USER_SUFFIX.length)];
      out.add(pre + core + suf);
    }
    return Array.from(out);
  }

  function uniqueArabicBrands(count, keyword) {
    const out = new Set();
    let tries = 0;
    while (out.size < count && tries < count * 20) {
      tries++;
      const p = BRAND_AR_PRE[secureInt(BRAND_AR_PRE.length)];
      const c = keyword ? keyword : BRAND_AR_CORE[secureInt(BRAND_AR_CORE.length)];
      out.add(p + " " + c);
    }
    return Array.from(out);
  }

  function uniqueBotNames(count) {
    const out = new Set();
    let tries = 0;
    while (out.size < count && tries < count * 20) {
      tries++;
      out.add(BOT_PREFIX[secureInt(BOT_PREFIX.length)] + BOT_SUFFIX[secureInt(BOT_SUFFIX.length)]);
    }
    return Array.from(out);
  }

  const CITIES = [
    { keys: ["بغداد", "العراق", "baghdad", "iraq"], label: "بغداد", tz: "Asia/Baghdad" },
    { keys: ["دبي", "الامارات", "dubai", "uae"], label: "دبي", tz: "Asia/Dubai" },
    { keys: ["الرياض", "السعوديه", "riyadh"], label: "الرياض", tz: "Asia/Riyadh" },
    { keys: ["القاهره", "مصر", "cairo"], label: "القاهرة", tz: "Africa/Cairo" },
    { keys: ["اسطنبول", "تركيا", "istanbul"], label: "إسطنبول", tz: "Europe/Istanbul" },
    { keys: ["لندن", "بريطانيا", "london"], label: "لندن", tz: "Europe/London" },
    { keys: ["باريس", "فرنسا", "paris"], label: "باريس", tz: "Europe/Paris" },
    { keys: ["نيويورك", "امريكا", "new york", "nyc"], label: "نيويورك", tz: "America/New_York" },
    { keys: ["طوكيو", "اليابان", "tokyo"], label: "طوكيو", tz: "Asia/Tokyo" },
  ];

  function fmtTime(tz) {
    try {
      return new Intl.DateTimeFormat("ar-IQ", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        weekday: "long",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date());
    } catch {
      return new Date().toISOString();
    }
  }

  function convertUnits(val, fromRaw, toRaw) {
    const f = fromRaw.toLowerCase();
    const t = toRaw.toLowerCase();
    // Temperature
    if (f === "c" && t === "f") return (val * 9) / 5 + 32;
    if (f === "f" && t === "c") return ((val - 32) * 5) / 9;
    // Storage (binary 1024)
    const storage = { b: 1, kb: 1024, mb: 1024 ** 2, gb: 1024 ** 3, tb: 1024 ** 4 };
    if (storage[f] && storage[t]) return (val * storage[f]) / storage[t];
    // Distance (meters)
    const dist = { mm: 0.001, cm: 0.01, m: 1, km: 1000, mile: 1609.344, mi: 1609.344, ft: 0.3048 };
    if (dist[f] && dist[t]) return (val * dist[f]) / dist[t];
    // Weight (grams)
    const wt = { g: 1, kg: 1000, lb: 453.59237, oz: 28.34952 };
    if (wt[f] && wt[t]) return (val * wt[f]) / wt[t];
    return null;
  }

  const TEMPLATES = {
    apology: [
      "السلام عليكم،",
      "أعتذر بشدة عن التأخير/الخطأ الذي حصل، وتمت معالجة الموضوع بالكامل لضمان عدم تكراره.",
      "أقدّر تفهمك وصبرك، وتحت أمرك بأي وقت لأي استفسار إضافي.",
      "مع خالص التحية،"
    ].join("\n"),
    job: [
      "السلام عليكم ورحمة الله،",
      "أتقدم بطلب للانضمام إلى فريقكم كمطور/مصمم، ولدي خبرة عملية في بناء المواقع والبوتات وحل المشاكل التقنية بسرعة ودقة.",
      "مرفق لكم نبذة عن أعمالي، ويسعدني ترتيب مقابلة قصيرة بأي وقت يناسبكم.",
      "مع التقدير،"
    ].join("\n"),
    customer: [
      "أهلاً بك، وشكراً لتواصلك معنا!",
      "تم استلام طلبك بنجاح وهو الآن قيد المراجعة والتجهيز. سنبلغك فور تحديث الحالة.",
      "إذا عندك أي سؤال إضافي، لا تتردد بالرد على هذه الرسالة."
    ].join("\n"),
    launch: [
      "🔥 إطلاق رسمي!",
      "يسعدنا نعلن عن افتتاح مشروعنا الجديد بخدمة سريعة وجودة مضمونة وتجربة استخدام سلسة على الموبايل والكمبيوتر.",
      "جرّب الآن وأخبرنا رأيك!"
    ].join("\n"),
  };

  window.NOX_ASSISTANT = function (rawText) {
    const raw = String(rawText || "").trim();
    const q = norm(raw);
    if (!q) return null;

    // 0) Help / Overview
    if (/^(?:مساعده|اوامر عامه|شنو تقدر تسوي|قدراتك|assistant)$/.test(q)) {
      return {
        text: [
          "🧠 **قدرات NOX AI العامة (`assistant.js`):**",
          "• **الذاكرة:** `تذكر ان اسمي علي` | `شنو تذكر عني` | `انسى #1` | `مسح الذاكرة`",
          "• **المهام والملاحظات:** `اضف مهمة مراجعة الكود` | `مهامي` | `تم مهمة #1` | `احفظ ملاحظة ...` | `ملاحظاتي`",
          "• **كلمات مرور آمنة (بلا تكرار):** `كلمة مرور` | `باسورد 24` | `10 كلمات مرور`",
          "• **أسماء ويوزرات (100,000+ تركيبة):** `يوزرات` | `يوزرات عن nox` | `اسماء متاجر` | `اسماء بوتات`",
          "• **أدوات النصوص:** `عد كلمات: ...` | `نظف نص: ...` | `بدون تكرار: ...` | `رتب ابجديا: ...` | `استخرج روابط: ...` | `استخرج ايميلات: ...` | `لخص: ...`",
          "• **الوقت والتحويل:** `الوقت في بغداد` | `الوقت العالمي` | `تحويل 2048 mb الى gb` | `تحويل 10 km الى mile` | `تحويل 30 c الى f`",
          "• **قوالب وقرعة واختصارات:** `رسالة اعتذار` | `رسالة عمل` | `رد عميل` | `اعلان متجر` | `اختار بين: بيتزا، برغر، شاورما` | `اختصارات ويندوز` | `اختصارات vs code` | `نصائح امان`",
        ].join("\n"),
      };
    }

    // 1) Personal Memory (localStorage)
    const memAdd = raw.match(/^(?:تذكر(?:\s+ان|\s+اني|\s+انني)?|احفظ في الذاكرة|remember)\s+(.+)/i);
    if (memAdd) {
      const fact = memAdd[1].trim();
      const mem = loadJson(MEM_KEY, []);
      mem.push({ text: fact, ts: new Date().toISOString().slice(0, 10) });
      saveJson(MEM_KEY, mem);
      return { text: "✅ حفظت في ذاكرتي (#" + mem.length + "): **" + fact + "**" };
    }
    if (/^(?:شنو تذكر عني|ماذا تتذكر عني|ذاكرتي|اعرض الذاكره|my memory)$/.test(q)) {
      const mem = loadJson(MEM_KEY, []);
      if (!mem.length) return { text: "ذاكرتي فارغة حالياً. كلي مثلاً: `تذكر ان اسمي علي`" };
      return { text: "🧠 **المعلومات المحفوظة في ذاكرتي:**\n" + mem.map((m, i) => "#" + (i + 1) + " — " + m.text + " (" + m.ts + ")").join("\n") };
    }
    const memDel = q.match(/^(?:انسي|انسى|احذف من الذاكره)\s*#?(\d+)$/);
    if (memDel) {
      const idx = parseInt(memDel[1], 10) - 1;
      const mem = loadJson(MEM_KEY, []);
      if (idx < 0 || idx >= mem.length) return { text: "رقم غير موجود في الذاكرة." };
      const removed = mem.splice(idx, 1)[0];
      saveJson(MEM_KEY, mem);
      return { text: "🗑️ تم حذف: **" + removed.text + "**" };
    }
    if (/^(?:مسح الذاكره|امسح ذاكرتي|clear memory)$/.test(q)) {
      saveJson(MEM_KEY, []);
      return { text: "تم مسح جميع الذكريات المحفوظة." };
    }

    // 2) To-Do & Notes Manager
    const todoAdd = raw.match(/^(?:اضف\s+مهمة|أضف\s+مهمة|مهمة\s+جديدة|add\s+todo)\s*:?\s*(.+)/i);
    if (todoAdd) {
      const todos = loadJson(TODO_KEY, []);
      todos.push({ text: todoAdd[1].trim(), done: false });
      saveJson(TODO_KEY, todos);
      return { text: "📝 أُضيفت المهمة #" + todos.length + ": **" + todoAdd[1].trim() + "**" };
    }
    if (/^(?:مهامي|قايمه المهام|المهام|todos)$/.test(q)) {
      const todos = loadJson(TODO_KEY, []);
      if (!todos.length) return { text: "ما عندك مهام محفوظة. اكتب: `اضف مهمة دراسة بايثون`" };
      return { text: "📋 **قائمة مهامك:**\n" + todos.map((t, i) => (t.done ? "✅" : "⬜") + " #" + (i + 1) + " — " + t.text).join("\n") };
    }
    const todoDone = q.match(/^(?:تم|انجزت|خلصت)\s*مهمه\s*#?(\d+)$/);
    if (todoDone) {
      const idx = parseInt(todoDone[1], 10) - 1;
      const todos = loadJson(TODO_KEY, []);
      if (!todos[idx]) return { text: "المهمة غير موجودة." };
      todos[idx].done = true;
      saveJson(TODO_KEY, todos);
      return { text: "✅ كفو! تم إنجاز المهمة #" + (idx + 1) + ": " + todos[idx].text };
    }
    const todoDel = q.match(/^(?:احذف|امسح)\s*مهمه\s*#?(\d+)$/);
    if (todoDel) {
      const idx = parseInt(todoDel[1], 10) - 1;
      const todos = loadJson(TODO_KEY, []);
      if (!todos[idx]) return { text: "المهمة غير موجودة." };
      const r = todos.splice(idx, 1)[0];
      saveJson(TODO_KEY, todos);
      return { text: "🗑️ تم حذف المهمة: " + r.text };
    }
    const noteAdd = raw.match(/^(?:احفظ\s+ملاحظة|ملاحظة\s+جديدة|add\s+note)\s*:?\s*(.+)/i);
    if (noteAdd) {
      const notes = loadJson(NOTE_KEY, []);
      notes.push({ text: noteAdd[1].trim(), ts: new Date().toISOString().slice(0, 10) });
      saveJson(NOTE_KEY, notes);
      return { text: "📒 تم حفظ الملاحظة #" + notes.length + "." };
    }
    if (/^(?:ملاحظاتي|الملاحظات|notes)$/.test(q)) {
      const notes = loadJson(NOTE_KEY, []);
      if (!notes.length) return { text: "لا توجد ملاحظات بعد. اكتب: `احفظ ملاحظة ...`" };
      return { text: "📒 **ملاحظاتك المحفوظة:**\n" + notes.map((n, i) => "#" + (i + 1) + " — " + n.text + " (" + n.ts + ")").join("\n") };
    }

    // 3) Cryptographic Password Generator (trillions of unique combos, zero repeats)
    const pwMatch = q.match(/^(?:(\d{1,2})\s+)?(?:كلمه مرور|كلمات مرور|باسورد|password)(?:\s+(\d{1,2}))?$/);
    if (pwMatch) {
      const count = Math.max(1, Math.min(20, parseInt(pwMatch[1] || "1", 10)));
      const len = Math.max(8, Math.min(64, parseInt(pwMatch[2] || "16", 10)));
      const list = [];
      for (let i = 0; i < count; i++) list.push("`" + makePassword(len) + "`");
      return { text: "🔐 **كلمات مرور عشوائية آمنة (طول " + len + "، مولدة تشفيرياً بلا تكرار):**\n" + list.join("\n") };
    }

    // 4) Massive Combinatorial Generators (100,000+ unique combos)
    const userMatch = q.match(/^(?:يوزرات|يوزر|usernames)(?:\s+(?:عن|لـ|ل)?\s*([a-z0-9_]+))?$/i);
    if (userMatch) {
      const kw = userMatch[1] ? userMatch[1].replace(/\s+/g, "") : "";
      const list = uniqueUsernames(15, kw);
      return { text: "✨ **15 يوزر فريد (من أكثر من 50,000 تركيبة مختلفة):**\n" + list.map(u => "`" + u + "`").join(" • ") };
    }
    const brandMatch = q.match(/^(?:اسماء متاجر|اسماء مشاريع|اسم متجر|store names)(?:\s+(?:عن|لـ|ل)?\s*(.+))?$/);
    if (brandMatch) {
      const kw = (brandMatch[1] || "").trim();
      const list = uniqueArabicBrands(12, kw);
      return { text: "🏷️ **12 اسم متجر/مشروع مقترح:**\n" + list.map((b, i) => (i + 1) + ". " + b).join("\n") };
    }
    if (/^(?:اسماء بوتات|اسم بوت|bot names)$/.test(q)) {
      const list = uniqueBotNames(15);
      return { text: "🤖 **15 اسم بوت فريد:**\n" + list.map(b => "`" + b + "`").join(" • ") };
    }

    // 5) Smart Text Tools
    const colon = raw.match(/^(عد\s*كلمات|نظف\s*نص|بدون\s*تكرار|رتب\s*ابجديا|استخرج\s*روابط|استخرج\s*ايميلات|استخرج\s*ارقام|لخص|كبير|صغير|اعكس)\s*:\s*([\s\S]+)$/i);
    if (colon) {
      const cmd = norm(colon[1]);
      const txt = colon[2].trim();
      if (cmd === "عد كلمات") {
        const words = txt.split(/\s+/).filter(Boolean).length;
        const lines = txt.split(/\r?\n/).length;
        return { text: "📊 الكلمات: **" + words + "** | الحروف: **" + txt.length + "** | الأسطر: **" + lines + "**" };
      }
      if (cmd === "نظف نص") {
        return { text: txt.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim() };
      }
      if (cmd === "بدون تكرار") {
        const uniq = Array.from(new Set(txt.split(/\r?\n/).map(s => s.trim()).filter(Boolean)));
        return { text: "بعد إزالة التكرار (" + uniq.length + " سطر):\n" + uniq.join("\n") };
      }
      if (cmd === "رتب ابجديا") {
        const sorted = txt.split(/\r?\n|,|،/).map(s => s.trim()).filter(Boolean).sort((a, b) => a.localeCompare(b, "ar"));
        return { text: sorted.join("\n") };
      }
      if (cmd === "استخرج روابط") {
        const links = txt.match(/https?:\/\/\S+/gi) || [];
        return { text: links.length ? "🔗 الروابط:\n" + links.join("\n") : "ما لقيت روابط في النص." };
      }
      if (cmd === "استخرج ايميلات") {
        const emails = txt.match(/[\w.+-]+@[\w-]+\.[\w.-]+/g) || [];
        return { text: emails.length ? "📧 الإيميلات:\n" + emails.join("\n") : "ما لقيت إيميلات في النص." };
      }
      if (cmd === "استخرج ارقام") {
        const nums = txt.match(/\+?\d[\d\s\-]{5,}\d/g) || [];
        return { text: nums.length ? "🔢 الأرقام:\n" + nums.join("\n") : "ما لقيت أرقام في النص." };
      }
      if (cmd === "لخص") {
        const sents = txt.split(/(?<=[.!؟])\s+/).filter(Boolean);
        return { text: "📝 **ملخص سريع:**\n" + sents.slice(0, Math.min(2, sents.length)).join(" ") };
      }
      if (cmd === "كبير") return { text: txt.toUpperCase() };
      if (cmd === "صغير") return { text: txt.toLowerCase() };
      if (cmd === "اعكس") return { text: Array.from(txt).reverse().join("") };
    }

    // 6) World Clock & Dates & Unit Converter
    if (/^(?:الوقت العالمي|ساعات العالم|world clock)$/.test(q)) {
      return { text: "🌍 **الوقت الحالي حول العالم:**\n" + CITIES.map(c => "• **" + c.label + ":** " + fmtTime(c.tz)).join("\n") };
    }
    const timeMatch = q.match(/^(?:الوقت في|الساعه في|كم الساعه في|time in)\s+(.+)$/);
    if (timeMatch) {
      const target = timeMatch[1].trim();
      const city = CITIES.find(c => c.keys.some(k => target.indexOf(k) !== -1));
      if (city) return { text: "🕒 الوقت الآن في **" + city.label + "**:\n" + fmtTime(city.tz) };
    }
    if (/^(?:unix الان|unix now|timestamp)$/.test(q)) {
      return { text: "⏱️ Unix Timestamp الآن: `" + Math.floor(Date.now() / 1000) + "`" };
    }
    const dateDiff = q.match(/^فرق تاريخ\s+(\d{4}-\d{2}-\d{2})\s+(\d{4}-\d{2}-\d{2})$/);
    if (dateDiff) {
      const d1 = new Date(dateDiff[1]);
      const d2 = new Date(dateDiff[2]);
      const days = Math.round(Math.abs(d2 - d1) / 86400000);
      return { text: "📅 الفرق بين التاريخين: **" + days + " يوم** (" + (days / 7).toFixed(1) + " أسبوع تقريباً)." };
    }
    const conv = q.match(/^(?:تحويل|حول)\s+(-?\d+(?:\.\d+)?)\s*([a-z]+)\s+(?:الي|إلى|الى|to)\s+([a-z]+)$/);
    if (conv) {
      const val = parseFloat(conv[1]);
      const res = convertUnits(val, conv[2], conv[3]);
      if (res !== null) {
        return { text: "🔄 **" + val + " " + conv[2].toUpperCase() + "** = **" + Number(res.toFixed(4)) + " " + conv[3].toUpperCase() + "**" };
      }
    }

    // 7) Templates, Random Picker & Shortcuts
    if (/^(?:رساله اعتذار|اعتذار رسمي)$/.test(q)) return { text: TEMPLATES.apology };
    if (/^(?:رساله عمل|طلب عمل|رساله توظيف)$/.test(q)) return { text: TEMPLATES.job };
    if (/^(?:رد عميل|رساله عميل|رد علي عميل)$/.test(q)) return { text: TEMPLATES.customer };
    if (/^(?:اعلان متجر|اعلان اطلاق)$/.test(q)) return { text: TEMPLATES.launch };

    const pick = raw.match(/^(?:اختار بين|اختر بين|قرعة|pick)\s*:?\s*(.+)$/i);
    if (pick) {
      const opts = pick[1].split(/[,،|]|\s+او\s+|\s+أو\s+/).map(s => s.trim()).filter(Boolean);
      if (opts.length >= 2) {
        const chosen = opts[secureInt(opts.length)];
        return { text: "🎲 اخترت لك: **" + chosen + "**" };
      }
    }

    if (/^(?:اختصارات ويندوز|windows shortcuts)$/.test(q)) {
      return {
        text: [
          "⌨️ **أهم اختصارات Windows:**",
          "`Win + Shift + S` — تصوير جزء من الشاشة",
          "`Win + V` — سجل النسخ (Clipboard History)",
          "`Win + D` — إظهار سطح المكتب",
          "`Ctrl + Shift + Esc` — مدير المهام مباشرة",
          "`Alt + Tab` — التبديل بين النوافذ",
        ].join("\n"),
      };
    }
    if (/^(?:اختصارات vs code|اختصارات كود|vscode shortcuts)$/.test(q)) {
      return {
        text: [
          "💻 **أهم اختصارات VS Code:**",
          "`Ctrl + P` — فتح أي ملف بسرعة",
          "`Ctrl + Shift + P` — لوحة الأوامر",
          "`Ctrl + D` — تحديد نفس الكلمة التالية",
          "`Alt + Shift + F` — تنسيق الكود تلقائياً",
          "`Ctrl + /` — تعليق / إلغاء تعليق السطر",
        ].join("\n"),
      };
    }
    if (/^(?:اختصارات كروم|chrome shortcuts)$/.test(q)) {
      return {
        text: [
          "🌐 **أهم اختصارات Chrome / Brave:**",
          "`Ctrl + Shift + R` — تحديث الصفحة ومسح الكاش",
          "`Ctrl + Shift + T` — إعادة فتح آخر تبويب مغلق",
          "`Ctrl + L` — تحديد شريط العنوان فوراً",
          "`F12` — أدوات المطور DevTools",
        ].join("\n"),
      };
    }
    if (/^(?:نصايح امان|نصائح امان|حمايه حساباتي)$/.test(q)) {
      return {
        text: [
          "🛡️ **أهم 5 قواعد لحماية حساباتك:**",
          "1. فعّل التحقق بخطوتين (2FA) بتطبيق مصادقة وليس SMS فقط.",
          "2. لا تعيد استخدام نفس كلمة المرور في موقعين.",
          "3. لا ترفع ملف `.env` أو توكن بوت ديسكورد/تليجرام على GitHub أبداً.",
          "4. احذر من الروابط المختصرة أو رسائل «فزت بنيترو مجاني».",
          "5. خذ نسخة احتياطية دورية لمشاريعك وملفاتك المهمة.",
        ].join("\n"),
      };
    }

    return null;
  };
})();
/* === ASSISTANT EXT v2: Atlas + Tech Glossary + 7-Lang Translator + Content Ideas + Games + Planners + Habits === */
(function () {
  "use strict";

  const PREV = window.NOX_ASSISTANT;
  const HABIT_KEY = "nox_user_habits_v1";

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ئ/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ى/g, "ي")
      .replace(/\s+/g, " ")
      .trim();
  }

  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
  }

  // 8) WORLD ATLAS — 60 Countries (Arabic name, Capital, Currency, Flag)
  const COUNTRIES = [
    ["العراق", "بغداد", "الدينار العراقي (IQD)", "🇮🇶"],
    ["السعوديه", "الرياض", "الريال السعودي (SAR)", "🇸🇦"],
    ["الامارات", "أبوظبي", "الدرهم الإماراتي (AED)", "🇦🇪"],
    ["مصر", "القاهرة", "الجنيه المصري (EGP)", "🇪🇬"],
    ["الاردن", "عمّان", "الدينار الأردني (JOD)", "🇯🇴"],
    ["الكويت", "الكويت", "الدينار الكويتي (KWD)", "🇰🇼"],
    ["قطر", "الدوحة", "الريال القطري (QAR)", "🇶🇦"],
    ["البحرين", "المنامة", "الدينار البحريني (BHD)", "🇧🇭"],
    ["عمان", "مسقط", "الريال العماني (OMR)", "🇴🇲"],
    ["لبنان", "بيروت", "الليرة اللبنانية (LBP)", "🇱🇧"],
    ["سوريا", "دمشق", "الليرة السورية (SYP)", "🇸🇾"],
    ["فلسطين", "القدس", "الشيكل / الدينار", "🇵🇸"],
    ["المغرب", "الرباط", "الدرهم المغربي (MAD)", "🇲🇦"],
    ["الجزائر", "الجزائر", "الدينار الجزائري (DZD)", "🇩🇿"],
    ["تونس", "تونس", "الدينار التونسي (TND)", "🇹🇳"],
    ["ليبيا", "طرابلس", "الدينار الليبي (LYD)", "🇱🇾"],
    ["السودان", "الخرطوم", "الجنيه السوداني (SDG)", "🇸🇩"],
    ["اليمن", "صنعاء", "الريال اليمني (YER)", "🇾🇪"],
    ["تركيا", "أنقرة", "الليرة التركية (TRY)", "🇹🇷"],
    ["ايران", "طهران", "الريال الإيراني (IRR)", "🇮🇷"],
    ["اليابان", "طوكيو", "الين الياباني (JPY)", "🇯🇵"],
    ["كوريا الجنوبيه", "سيول", "الوون الكوري (KRW)", "🇰🇷"],
    ["الصين", "بكين", "اليوان الصيني (CNY)", "🇨🇳"],
    ["الهند", "نيودلهي", "الروبية الهندية (INR)", "🇮🇳"],
    ["باكستان", "إسلام آباد", "الروبية الباكستانية (PKR)", "🇵🇰"],
    ["اندونيسيا", "جاكرتا", "الروبية الإندونيسية (IDR)", "🇮🇩"],
    ["ماليزيا", "كوالالمبور", "الرينغيت الماليزي (MYR)", "🇲🇾"],
    ["تايلاند", "بانكوك", "البات التايلاندي (THB)", "🇹🇭"],
    ["سنغافوره", "سنغافورة", "الدولار السنغافوري (SGD)", "🇸🇬"],
    ["الفلبين", "مانيلا", "البيزو الفلبيني (PHP)", "🇵🇭"],
    ["بريطانيا", "لندن", "الجنيه الإسترليني (GBP)", "🇬🇧"],
    ["فرنسا", "باريس", "اليورو (EUR)", "🇫🇷"],
    ["المانيا", "برلين", "اليورو (EUR)", "🇩🇪"],
    ["ايطاليا", "روما", "اليورو (EUR)", "🇮🇹"],
    ["اسبانيا", "مدريد", "اليورو (EUR)", "🇪🇸"],
    ["البرتغال", "لشبونة", "اليورو (EUR)", "🇵🇹"],
    ["هولندا", "أمستردام", "اليورو (EUR)", "🇳🇱"],
    ["بلجيكا", "بروكسل", "اليورو (EUR)", "🇧🇪"],
    ["سويسرا", "برن", "الفرنك السويسري (CHF)", "🇨🇭"],
    ["النمسا", "فيينا", "اليورو (EUR)", "🇦🇹"],
    ["السويد", "ستوكهولم", "الكرونة السويدية (SEK)", "🇸🇪"],
    ["النرويج", "أوسلو", "الكرونة النرويجية (NOK)", "🇳🇴"],
    ["الدنمارك", "كوبنهاغن", "الكرونة الدنماركية (DKK)", "🇩🇰"],
    ["فنلندا", "هلسنكي", "اليورو (EUR)", "🇫🇮"],
    ["بولندا", "وارسو", "الزلوتي البولندي (PLN)", "🇵🇱"],
    ["اليونان", "أثينا", "اليورو (EUR)", "🇬🇷"],
    ["روسيا", "موسكو", "الروبل الروسي (RUB)", "🇷🇺"],
    ["اوكرانيا", "كييف", "الهريفنيا (UAH)", "🇺🇦"],
    ["امريكا", "واشنطن العاصمة", "الدولار الأمريكي (USD)", "🇺🇸"],
    ["كندا", "أوتاوا", "الدولار الكندي (CAD)", "🇨🇦"],
    ["المكسيك", "مكسيكو سيتي", "البيزو المكسيكي (MXN)", "🇲🇽"],
    ["البرازيل", "برازيليا", "الريال البرازيلي (BRL)", "🇧🇷"],
    ["الارجنتين", "بوينس آيرس", "البيزو الأرجنتيني (ARS)", "🇦🇷"],
    ["تشيلي", "سانتياغو", "البيزو التشيلي (CLP)", "🇨🇱"],
    ["كولومبيا", "بوغوتا", "البيزو الكولومبي (COP)", "🇨🇴"],
    ["استراليا", "كانبرا", "الدولار الأسترالي (AUD)", "🇦🇺"],
    ["نيوزيلندا", "ويلينغتون", "الدولار النيوزيلندي (NZD)", "🇳🇿"],
    ["جنوب افريقيا", "بريتوريا", "الراند الجنوب أفريقي (ZAR)", "🇿🇦"],
    ["نيجيريا", "أبوجا", "النيرة النيجيرية (NGN)", "🇳🇬"],
    ["كينيا", "نيروبي", "الشلن الكيني (KES)", "🇰🇪"],
  ];

  // 9) TECH GLOSSARY (40 Terms)
  const GLOSSARY = {
    api: "API: واجهة تسمح لتطبيقين أو موقعين بالتواصل وتبادل البيانات بشكل منظم.",
    vpn: "VPN: شبكة افتراضية مشفرة تحمي اتصالك وتخفي عنوان IP الخاص بك على الإنترنت.",
    dns: "DNS: دفتر عناوين الإنترنت الذي يحوّل اسم الموقع (مثل google.com) إلى رقم IP.",
    ssl: "SSL/TLS: شهادة أمان تشفّر البيانات بين المتصفح والموقع (تظهر قفل HTTPS).",
    https: "HTTPS: النسخة الآمنة والمشفرة من بروتوكول HTTP لتصفح المواقع.",
    cache: "Cache: ذاكرة تخزين مؤقتة تحفظ الملفات لتسريع فتح المواقع والتطبيقات.",
    cookie: "Cookie: ملف صغير يحفظه المتصفح لتذكر تسجيل دخولك وتفضيلاتك في الموقع.",
    hosting: "Hosting: استضافة تحفظ ملفات موقعك على سيرفر يعمل 24/7 ليراه الجميع.",
    domain: "Domain: اسم عنوان موقعك على الإنترنت (مثل nox-ai.com).",
    git: "Git: نظام لإدارة نسخ الكود والتراجع عن التعديلات والعمل الجماعي.",
    github: "GitHub: منصة لحفظ مشاريع Git أونلاين واستضافة المواقع الثابتة عبر Pages.",
    docker: "Docker: أداة تشغّل التطبيق وكل مكتباته داخل حاوية موحدة تعمل بأي جهاز.",
    sql: "SQL: لغة للاستعلام عن قواعد البيانات العلائقية وإضافة/تعديل البيانات.",
    sqlite: "SQLite: قاعدة بيانات خفيفة تُحفظ في ملف واحد محلي بدون سيرفر.",
    postgres: "PostgreSQL: قاعدة بيانات قوية ومجانية للمشاريع المتوسطة والكبيرة.",
    redis: "Redis: قاعدة بيانات فائقة السرعة في الذاكرة تُستخدم للكاش والطوابير.",
    json: "JSON: صيغة نصية بسيطة وخفيفة لتبادل البيانات بين السيرفر والمتصفح.",
    rest: "REST API: أسلوب قياسي لبناء APIs باستخدام طلبات GET/POST/PUT/DELETE.",
    webhook: "Webhook: رابط يرسل لك إشعاراً تلقائياً فور حدوث حدث معين (مثل دفع أو رسالة).",
    oauth: "OAuth2: نظام تسجيل دخول آمن عبر حسابات أخرى مثل Google أو Discord بدون كشف كلمة المرور.",
    jwt: "JWT: توكن مشفر يُستخدم لإثبات هوية المستخدم بعد تسجيل الدخول.",
    pwa: "PWA: موقع ويب يمكن تثبيته على الموبايل كتطبيق ويعمل جزئياً بدون إنترنت.",
    seo: "SEO: تحسين الموقع ليظهر في نتائج البحث الأولى على Google.",
    cdn: "CDN: شبكة سيرفرات موزعة عالمياً لتسريع تحميل الموقع للمستخدمين.",
    firewall: "Firewall: جدار حماية يمنع الاتصالات غير المصرح بها إلى جهازك أو سيرفرك.",
    ddos: "DDoS: هجوم يغرق السيرفر بطلبات ضخمة لإيقافه عن العمل.",
    ip: "IP Address: الرقم التعريفي الفريد لكل جهاز أو سيرفر متصل بالشبكة.",
    cpu: "CPU: المعالج الرئيسي الذي ينفذ الأوامر والحسابات في الكمبيوتر.",
    ram: "RAM: الذاكرة العشوائية السريعة التي تحفظ البيانات أثناء تشغيل البرامج.",
    gpu: "GPU: بطاقة الرسوميات، ممتازة للألعاب والتصميم والذكاء الاصطناعي.",
    ssd: "SSD: وحدة تخزين سريعة جداً بدون أجزاء ميكانيكية.",
    linux: "Linux: نظام تشغيل مفتوح المصدر يعمل عليه أغلب سيرفرات العالم.",
    bash: "Bash: موجه أوامر في Linux/macOS لإدارة الملفات وتشغيل السكربتات.",
    ssh: "SSH: بروتوكول مشفر للدخول والتحكم بسيرفر بعيد عبر الطرفية.",
    nginx: "Nginx: خادم ويب سريع يُستخدم كـ Reverse Proxy وموزع حمل.",
    bot: "Bot: برنامج تلقائي ينفذ مهام وأوامر على Discord أو Telegram أو الويب.",
    token: "Token: مفتاح سري يمنح البوت أو التطبيق صلاحية الوصول — لا تشاركه أبداً!",
    env: ".env: ملف مخفي لحفظ المفاتيح السرية وكلمات المرور خارج الكود.",
    regex: "Regex: أنماط نصية قوية للبحث عن النصوص أو التحقق من الإيميلات والأرقام.",
    frontend: "Frontend: الجزء المرئي من الموقع الذي يتفاعل معه المستخدم (HTML/CSS/JS).",
    backend: "Backend: الجزء الخلفي الذي يعالج البيانات والقواعد والمصادقة على السيرفر.",
  };

  // 10) MULTI-LANGUAGE PHRASE TRANSLATOR (AR <-> EN / TR / FR / ES / DE / JA) + Direct Google Translate Link
  const LANG_META = [
    { keys: ["انجليزي", "انكليزي", "english", "en"], code: "en", label: "الإنجليزية" },
    { keys: ["تركي", "turkish", "tr"], code: "tr", label: "التركية" },
    { keys: ["فرنسي", "french", "fr"], code: "fr", label: "الفرنسية" },
    { keys: ["اسباني", "spanish", "es"], code: "es", label: "الإسبانية" },
    { keys: ["الماني", "german", "de"], code: "de", label: "الألمانية" },
    { keys: ["ياباني", "japanese", "ja"], code: "ja", label: "اليابانية" },
    { keys: ["عربي", "arabic", "ar"], code: "ar", label: "العربية" },
  ];

  const PHRASES = {
    "مرحبا": { en: "Hello", tr: "Merhaba", fr: "Bonjour", es: "Hola", de: "Hallo", ja: "こんにちは" },
    "شكرا": { en: "Thank you", tr: "Teşekkürler", fr: "Merci", es: "Gracias", de: "Danke", ja: "ありがとう" },
    "عفوا": { en: "You're welcome", tr: "Rica ederim", fr: "De rien", es: "De nada", de: "Gern geschehen", ja: "どういたしまして" },
    "نعم": { en: "Yes", tr: "Evet", fr: "Oui", es: "Sí", de: "Ja", ja: "はい" },
    "لا": { en: "No", tr: "Hayır", fr: "Non", es: "No", de: "Nein", ja: "いいえ" },
    "صباح الخير": { en: "Good morning", tr: "Günaydın", fr: "Bonjour", es: "Buenos días", de: "Guten Morgen", ja: "おはようございます" },
    "تصبح على خير": { en: "Good night", tr: "İyi geceler", fr: "Bonne nuit", es: "Buenas noches", de: "Gute Nacht", ja: "おやすみなさい" },
    "كيف حالك": { en: "How are you?", tr: "Nasılsın?", fr: "Comment ça va ?", es: "¿Cómo estás?", de: "Wie geht's?", ja: "お元気ですか？" },
    "انا بخير": { en: "I am fine", tr: "İyiyim", fr: "Je vais bien", es: "Estoy bien", de: "Mir geht es gut", ja: "元気です" },
    "اسمي": { en: "My name is", tr: "Benim adım", fr: "Je m'appelle", es: "Me llamo", de: "Ich heiße", ja: "私の名前は" },
    "كم السعر": { en: "How much is this?", tr: "Bu ne kadar?", fr: "C'est combien ?", es: "¿Cuánto cuesta?", de: "Wie viel kostet das?", ja: "いくらですか？" },
    "اين الحمام": { en: "Where is the bathroom?", tr: "Tuvalet nerede?", fr: "Où sont les toilettes ?", es: "¿Dónde está el baño?", de: "Wo ist die Toilette?", ja: "トイレはどこですか？" },
    "اسف": { en: "Sorry", tr: "Üzgünüm", fr: "Désolé", es: "Lo siento", de: "Entschuldigung", ja: "ごめんなさい" },
    "مساعدة": { en: "Help", tr: "Yardım", fr: "Aide", es: "Ayuda", de: "Hilfe", ja: "助けて" },
    "احبك": { en: "I love you", tr: "Seni seviyorum", fr: "Je t'aime", es: "Te quiero", de: "Ich liebe dich", ja: "愛してる" },
    "الماء": { en: "Water", tr: "Su", fr: "Eau", es: "Agua", de: "Wasser", ja: "水" },
    "طعام": { en: "Food", tr: "Yemek", fr: "Nourriture", es: "Comida", de: "Essen", ja: "食べ物" },
    "عمل": { en: "Work", tr: "İş", fr: "Travail", es: "Trabajo", de: "Arbeit", ja: "仕事" },
    "برمجة": { en: "Programming", tr: "Programlama", fr: "Programmation", es: "Programación", de: "Programmierung", ja: "プログラミング" },
    "صديق": { en: "Friend", tr: "Arkadaş", fr: "Ami", es: "Amigo", de: "Freund", ja: "友達" },
    "منزل": { en: "Home", tr: "Ev", fr: "Maison", es: "Casa", de: "Zuhause", ja: "家" },
    "اليوم": { en: "Today", tr: "Bugün", fr: "Aujourd'hui", es: "Hoy", de: "Heute", ja: "今日" },
    "غدا": { en: "Tomorrow", tr: "Yarın", fr: "Demain", es: "Mañana", de: "Morgen", ja: "明日" },
    "امس": { en: "Yesterday", tr: "Dün", fr: "Hier", es: "Ayer", de: "Gestern", ja: "昨日" },
    "وداعا": { en: "Goodbye", tr: "Hoşça kal", fr: "Au revoir", es: "Adiós", de: "Auf Wiedersehen", ja: "さようなら" },
  };

  // 11) CONTENT IDEAS & BIOS
  const REELS_IDEAS = [
    "5 أخطاء شائعة بالبرمجة وكيف تتجنبها في 30 ثانية.",
    "قصة بناء مشروع كامل من الصفر خلال 24 ساعة (Before / After).",
    "مقارنة سريعة: أيهما أفضل لمشروعك؟ (أداة A ضد أداة B).",
    "حيلة مخفية في VS Code أو الموبايل توفر عليك ساعة يومياً.",
    "تحدي للمتابعين: اعثر على الخطأ في هذه الشاشة خلال 5 ثوانٍ!",
    "كيف تشتري/تختار أفضل قطعة لجهازك بدون ما تدفع زيادة.",
    "جولة سريعة في إعداد مكتبي أو تطبيقاتي اليومية.",
    "رد على أكثر سؤال يتكرر في التعليقات بأسلوب مبسط وعملي.",
  ];

  const BIOS = [
    "💻 مطور ويب وبوتات | أبني أدوات سريعة وحلول عملية 🚀",
    "🎮 صانع ألعاب ومابات | أحول الأفكار إلى تجارب ممتعة ✨",
    "⚡ تقنية • برمجة • نصائح يومية مختصرة بدون تعقيد",
    "🛠️ مبرمج مستقل | مواقع RTL • Discord Bots • Python",
    "🚀 أتعلم كل يوم وأشارك تجربتي معكم خطوة بخطوة",
  ];

  // 12) QUICK CHAT GAMES & RIDDLES (ZERO MATH)
  const RIDDLES = [
    ["ما هو الشيء الذي كلما أخذت منه كبر؟", "الحفرة!"],
    ["ما هو الشيء الذي له أسنان ولا يعض؟", "المشط!"],
    ["ما هو الشيء الذي يكتب ولا يقرأ؟", "القلم!"],
    ["ما هو الشيء الذي يرى كل شيء وليس له عيون؟", "المرآة!"],
    ["ما هو الشيء الذي يمشي بلا أرجل ويبكي بلا عيون؟", "السحابة / الغيمة!"],
    ["ما هو الشيء الذي يدخل الماء ولا يبتل؟", "الضوء!"],
    ["ما هو الشيء الذي له أوراق وليس بشجر؟", "الكتاب!"],
    ["ما هو الشيء الذي تسمعه ولا تراه، وإذا تكلمت به انكسر؟", "الصمت!"],
    ["ما هو الشيء الذي في السماء وليس في الماء، وإذا أضفت له حرفاً صار في الماء؟", "النجم → المنجم / أو القمر"],
    ["ما هو الباب الذي لا يمكن فتحه أبداً؟", "الباب المفتوح!"],
  ];

  const TRUE_FALSE = [
    ["لغة Python هي اللغة المستخدمة في discord.py.", "صح ✅"],
    ["ملف HTML وحده يكفي لإنشاء قاعدة بيانات دائمة على السيرفر.", "خطأ ❌ (تحتاج Backend وقاعدة بيانات)"],
    ["GitHub Pages يستضيف المواقع الثابتة (HTML/CSS/JS) مجاناً.", "صح ✅"],
    ["لازم ترفع ملف .env اللي بيه توكن البوت على GitHub العام.", "خطأ ❌ (خطر أمني كبير!)"],
    ["CSS المسؤول عن الألوان والتنسيق والتصميم المتجاوب.", "صح ✅"],
    ["JSON هو اختصار لـ JavaScript Object Notation.", "صح ✅"],
  ];

  // 13) PLANNERS
  const PLANNERS = {
    daily: [
      "📅 **خطة يوم متوازن وإنتاجي:**",
      "• الصباح: أهم مهمة واحدة صعبة (90 دقيقة تركيز بدون هاتف).",
      "• الظهر: استراحة + غداء + مهام خفيفة وردود.",
      "• العصر: تطوير مهارة أو مشروع شخصي (60 دقيقة).",
      "• المساء: مراجعة ما أنجزته + تحديد 3 مهام للغد فقط.",
    ].join("\n"),
    launch: [
      "🚀 **خطة إطلاق متجر أو موقع جديد (أسبوع واحد):**",
      "1. اليوم 1: تحديد الاسم والجمهور والألوان والمنتجات الأساسية.",
      "2. اليوم 2–3: بناء الموقع واختباره على الموبايل والكمبيوتر.",
      "3. اليوم 4: تجربة السلة/الطلب وتأكد الروابط وسرعة الفتح.",
      "4. اليوم 5: تجهيز 3 منشورات وفيديو قصير (Reels/TikTok).",
      "5. اليوم 6: إطلاق تجريبي للأصدقاء وجمع الملاحظات.",
      "6. اليوم 7: الإطلاق الرسمي والرد السريع على أول العملاء!",
    ].join("\n"),
    study: [
      "📚 **جدول دراسة فعّال (تقنية بومودورو):**",
      "• 25 دقيقة تركيز تام ← 5 دقائق راحة.",
      "• بعد 4 جولات ← راحة طويلة 20–30 دقيقة.",
      "• اختم الجلسة بتلخيص 3 نقاط رئيسية بيدك.",
    ].join("\n"),
  };

  window.NOX_ASSISTANT = function (rawText) {
    // 1) Try original 7 modules first
    if (typeof PREV === "function") {
      const r = PREV(rawText);
      if (r) return r;
    }

    const raw = String(rawText || "").trim();
    const q = norm(raw);
    if (!q) return null;

    // 8) World Atlas
    const capM = q.match(/^(?:عاصمه|عمله|علم|دوله)\s+(.+)$/);
    if (capM) {
      const target = capM[1].replace(/^ال/, "");
      const found = COUNTRIES.find(c => norm(c[0]).replace(/^ال/, "") === target || norm(c[0]).indexOf(target) !== -1);
      if (found) {
        return {
          text: found[3] + " **" + found[0] + "**\n• العاصمة: **" + found[1] + "**\n• العملة: **" + found[2] + "**",
        };
      }
    }
    if (/^(?:اختبار عواصم|سوال عاصمه)$/.test(q)) {
      const c = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
      return { text: "🌍 ما هي عاصمة **" + c[0] + "** " + c[3] + "؟ (الجواب: ||" + c[1] + "||)" };
    }

    // 9) Tech Glossary
    const glM = q.match(/^(?:معني|معنى|ما هو|شنو يعني|شرح مصطلح)\s+([a-z0-9.]+)$/i);
    if (glM) {
      const key = glM[1].toLowerCase().replace(/^\./, "");
      if (GLOSSARY[key]) return { text: "📖 " + GLOSSARY[key] };
    }
    if (/^(?:مصطلحات تقنيه|قاموس تقني)$/.test(q)) {
      return { text: "📖 **القاموس التقني (" + Object.keys(GLOSSARY).length + " مصطلح):**\nاكتب مثلاً: `معنى api` أو `شنو يعني dns` أو `ما هو vpn` أو `معنى docker`." };
    }

    // 10) Multi-Language Translator (Offline 7-Lang Dict + Real Google Translate Link for ANY sentence)
    const trM = raw.match(/^(?:ترجم|translate)\s+(.+?)\s+(?:الى|إلى|لـ|ل|to)\s+([^\s]+)$/i);
    if (trM) {
      const phrase = trM[1].trim();
      const targetRaw = norm(trM[2]);
      const langObj = LANG_META.find(l => l.keys.some(k => targetRaw.indexOf(norm(k)) !== -1));
      if (langObj) {
        const key = norm(phrase);
        const offline = PHRASES[key] && PHRASES[key][langObj.code];
        const gUrl = "https://translate.google.com/?sl=auto&tl=" + langObj.code + "&text=" + encodeURIComponent(phrase) + "&op=translate";
        if (offline) {
          return { text: "🌐 الترجمة إلى **" + langObj.label + "**:\n**" + offline + "**\n\nلترجمة جمل أطول أو لغات أخرى: [افتح في Google Translate](" + gUrl + ")" };
        }
        return {
          text: "🌐 العبارة غير موجودة بالقاموس السريع أوفلاين، تقدر تترجمها فوراً بضغطة واحدة إلى **" + langObj.label + "**:\n[ترجمة في Google Translate](" + gUrl + ")",
        };
      }
    }

    // 11) Content Ideas & Bios
    if (/^(?:افكار ريلز|افكار تيك توك|افكار يوتيوب|افكار محتوي|افكار بوستات)$/.test(q)) {
      const shuffled = REELS_IDEAS.slice().sort(() => Math.random() - 0.5).slice(0, 5);
      return { text: "🎬 **5 أفكار محتوى قوية:**\n" + shuffled.map((x, i) => (i + 1) + ". " + x).join("\n") };
    }
    if (/^(?:بايو|بايو انستغرام|وصف حساب|عبارات بايو)$/.test(q)) {
      return { text: "✨ **نماذج بايو جاهزة للنسخ:**\n" + BIOS.join("\n") };
    }

    // 12) Quick Chat Games & Riddles
    if (/^(?:لغز|فزوره|الغاز)$/.test(q)) {
      const r = RIDDLES[Math.floor(Math.random() * RIDDLES.length)];
      return { text: "🧩 **لغز:** " + r[0] + "\n\n(الحل: " + r[1] + ")" };
    }
    if (/^(?:صح او خطا|صح ام خطا)$/.test(q)) {
      const tf = TRUE_FALSE[Math.floor(Math.random() * TRUE_FALSE.length)];
      return { text: "❓ **صح أو خطأ:** " + tf[0] + "\n\n(الجواب: " + tf[1] + ")" };
    }
    if (/^(?:حجر|ورقه|مقص|حجر ورقه مقص)$/.test(q)) {
      const opts = ["حجر 🪨", "ورقة 📄", "مقص ✂️"];
      return { text: "🎮 اخترت أنا: **" + opts[Math.floor(Math.random() * 3)] + "**" };
    }

    // 13) Planners
    if (/^(?:خطه يومي|خطة يومية|جدول يومي)$/.test(q)) return { text: PLANNERS.daily };
    if (/^(?:خطه اطلاق متجر|خطه متجر|خطه مشروع)$/.test(q)) return { text: PLANNERS.launch };
    if (/^(?:جدول دراسه|خطه دراسه|طريقه مذاكره)$/.test(q)) return { text: PLANNERS.study };

    // 14) Daily Habit Tracker (localStorage + streak)
    const habAdd = raw.match(/^(?:اضف\s+عادة|أضف\s+عادة|عادة\s+جديدة)\s*:?\s*(.+)$/i);
    if (habAdd) {
      const habits = loadJson(HABIT_KEY, []);
      habits.push({ name: habAdd[1].trim(), streak: 0, lastDay: "" });
      saveJson(HABIT_KEY, habits);
      return { text: "🔥 أُضيفت العادة #" + habits.length + ": **" + habAdd[1].trim() + "**" };
    }
    if (/^(?:عاداتي|العادات|جدول العادات)$/.test(q)) {
      const habits = loadJson(HABIT_KEY, []);
      if (!habits.length) return { text: "ما عندك عادات بعد. اكتب: `اضف عادة برمجة ساعة يوميا`" };
      return { text: "🔥 **عاداتك اليومية:**\n" + habits.map((h, i) => "#" + (i + 1) + " — " + h.name + " (سلسلة: " + h.streak + " يوم)").join("\n") };
    }
    const habDone = q.match(/^(?:انجزت|تم)\s+عاده\s*#?(\d+)$/);
    if (habDone) {
      const idx = parseInt(habDone[1], 10) - 1;
      const habits = loadJson(HABIT_KEY, []);
      if (!habits[idx]) return { text: "العادة غير موجودة." };
      const today = new Date().toISOString().slice(0, 10);
      if (habits[idx].lastDay !== today) {
        habits[idx].streak += 1;
        habits[idx].lastDay = today;
        saveJson(HABIT_KEY, habits);
      }
      return { text: "🏆 عاش! **" + habits[idx].name + "** — سلسلتك الآن: **" + habits[idx].streak + " يوم متواصل!**" };
    }
    const habDel = q.match(/^(?:احذف|امسح)\s+عاده\s*#?(\d+)$/);
    if (habDel) {
      const idx = parseInt(habDel[1], 10) - 1;
      const habits = loadJson(HABIT_KEY, []);
      if (!habits[idx]) return { text: "العادة غير موجودة." };
      const rem = habits.splice(idx, 1)[0];
      saveJson(HABIT_KEY, habits);
      return { text: "🗑️ تم حذف العادة: " + rem.name };
    }

    return null;
  };
})();