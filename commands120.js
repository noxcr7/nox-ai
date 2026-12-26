/*!
 * NOX AI — 120 Pure Programming Commands Engine (commands120.js v1.0)
 * 120 DISTINCT real-world coding commands | ZERO math | ZERO filler
 * Categories: HTML, CSS, JS DOM, JS Data, Python, Py Web, Roblox, Unity/Godot, DevOps, Security
 *
 * Hook in app.js (place above window.NOX_BUILD):
 *   if (typeof window.NOX_CMD120 === 'function') {
 *     const c = window.NOX_CMD120(text);
 *     if (c) return c;
 *   }
 */
(function (root) {
  'use strict';

  const CMDS = [
  {
    "id": 1,
    "c": "HTML",
    "k": [
      "شريط تنقل",
      "navbar",
      "هيدر"
    ],
    "t": "شريط تنقل علوي متجاوب (Navbar)",
    "code": "<header style=\"display:flex;justify-content:space-between;align-items:center;padding:12px 20px;background:#111827;color:#fff\">\n  <strong>موقعي</strong>\n  <nav style=\"display:flex;gap:14px\">\n    <a href=\"#home\" style=\"color:#fff;text-decoration:none\">الرئيسية</a>\n    <a href=\"#work\" style=\"color:#fff;text-decoration:none\">أعمالي</a>\n    <a href=\"#contact\" style=\"color:#fff;text-decoration:none\">تواصل</a>\n  </nav>\n</header>"
  },
  {
    "id": 2,
    "c": "HTML",
    "k": [
      "قسم هيرو",
      "hero section",
      "واجهه رئيسيه"
    ],
    "t": "قسم واجهة رئيسية (Hero Section)",
    "code": "<section style=\"text-align:center;padding:70px 20px;background:#0f172a;color:#fff\">\n  <h1 style=\"font-size:2.4rem;margin:0 0 12px\">أهلاً بك في مشروعي</h1>\n  <p style=\"opacity:.8;margin:0 0 22px\">وصف قصير وجذاب لما يقدمه موقعك.</p>\n  <a href=\"#start\" style=\"background:#3b82f6;color:#fff;padding:12px 24px;border-radius:10px;text-decoration:none\">ابدأ الآن</a>\n</section>"
  },
  {
    "id": 3,
    "c": "HTML",
    "k": [
      "تذييل",
      "footer",
      "فوتر"
    ],
    "t": "تذييل صفحة منظم (Footer)",
    "code": "<footer style=\"background:#0b1120;color:#94a3b8;padding:28px 20px;text-align:center;border-top:1px solid #1e293b\">\n  <p style=\"margin:0 0 8px\">© 2026 NOX AI — جميع الحقوق محفوظة</p>\n  <a href=\"#privacy\" style=\"color:#60a5fa;margin:0 8px\">الخصوصية</a>\n  <a href=\"#terms\" style=\"color:#60a5fa;margin:0 8px\">الشروط</a>\n</footer>"
  },
  {
    "id": 4,
    "c": "HTML",
    "k": [
      "نافذه منبثقه",
      "modal",
      "dialog"
    ],
    "t": "نافذة منبثقة أصلية بـ <dialog>",
    "code": "<button onclick=\"m.showModal()\">افتح النافذة</button>\n<dialog id=\"m\" style=\"background:#1e293b;color:#fff;border:1px solid #334155;border-radius:14px;padding:20px\">\n  <h3>عنوان الرسالة</h3>\n  <p>محتوى النافذة هنا.</p>\n  <button onclick=\"m.close()\">إغلاق</button>\n</dialog>"
  },
  {
    "id": 5,
    "c": "HTML",
    "k": [
      "نموذج تواصل",
      "contact form",
      "فورم تواصل"
    ],
    "t": "نموذج تواصل مع تحقق تلقائي",
    "code": "<form style=\"display:grid;gap:10px;max-width:400px\">\n  <input type=\"text\" placeholder=\"الاسم\" required>\n  <input type=\"email\" placeholder=\"البريد الإلكتروني\" required>\n  <textarea rows=\"4\" placeholder=\"رسالتك...\" required></textarea>\n  <button type=\"submit\">إرسال</button>\n</form>"
  },
  {
    "id": 6,
    "c": "HTML",
    "k": [
      "نموذج دخول",
      "login form",
      "فورم دخول"
    ],
    "t": "نموذج تسجيل دخول HTML",
    "code": "<form style=\"display:grid;gap:10px;max-width:320px\">\n  <input type=\"email\" placeholder=\"البريد\" autocomplete=\"email\" required>\n  <input type=\"password\" placeholder=\"كلمة المرور\" autocomplete=\"current-password\" required>\n  <button type=\"submit\">دخول</button>\n</form>"
  },
  {
    "id": 7,
    "c": "HTML",
    "k": [
      "شريط بحث",
      "search bar",
      "مربع بحث"
    ],
    "t": "شريط بحث مع زر إرسال",
    "code": "<form role=\"search\" style=\"display:flex;gap:8px;max-width:420px\">\n  <input type=\"search\" placeholder=\"ابحث هنا...\" style=\"flex:1;padding:10px;border-radius:10px;border:1px solid #334155\">\n  <button type=\"submit\" style=\"padding:10px 16px;border-radius:10px;border:0;background:#3b82f6;color:#fff\">بحث</button>\n</form>"
  },
  {
    "id": 8,
    "c": "HTML",
    "k": [
      "قائمه جانبيه",
      "sidebar html",
      "سايدبار"
    ],
    "t": "هيكل قائمة جانبية (Sidebar)",
    "code": "<div style=\"display:flex;min-height:240px\">\n  <aside style=\"width:200px;background:#111827;color:#fff;padding:16px\">القائمة</aside>\n  <main style=\"flex:1;padding:16px\">المحتوى الرئيسي</main>\n</div>"
  },
  {
    "id": 9,
    "c": "HTML",
    "k": [
      "مسار تنقل",
      "breadcrumb",
      "بريدكرامب"
    ],
    "t": "مسار تنقل (Breadcrumbs)",
    "code": "<nav aria-label=\"breadcrumb\">\n  <a href=\"/\">الرئيسية</a> / <a href=\"/docs\">الدروس</a> / <span>الحالي</span>\n</nav>"
  },
  {
    "id": 10,
    "c": "HTML",
    "k": [
      "تبويبات",
      "tabs html",
      "تابات"
    ],
    "t": "تبويبات تفاعلية (Tabs) جاهزة",
    "code": "<div>\n  <button onclick=\"showTab(0)\">عام</button>\n  <button onclick=\"showTab(1)\">إعدادات</button>\n  <div class=\"tb\">محتوى التبويب الأول</div>\n  <div class=\"tb\" style=\"display:none\">محتوى التبويب الثاني</div>\n</div>\n<script>function showTab(i){document.querySelectorAll(\".tb\").forEach((el,k)=>el.style.display=k===i?\"block\":\"none\");}</script>"
  },
  {
    "id": 11,
    "c": "HTML",
    "k": [
      "اكورديون",
      "accordion",
      "سوال مطوي"
    ],
    "t": "قائمة مطوية (Accordion) بدون JS",
    "code": "<details style=\"background:#1e293b;color:#fff;padding:12px;border-radius:10px\">\n  <summary style=\"cursor:pointer;font-weight:700\">اضغط لفتح التفاصيل</summary>\n  <p>هذا المحتوى يفتح ويغلق تلقائياً!</p>\n</details>"
  },
  {
    "id": 12,
    "c": "HTML",
    "k": [
      "جدول متجاوب",
      "responsive table",
      "جدول html"
    ],
    "t": "جدول بيانات متجاوب مع الموبايل",
    "code": "<div style=\"overflow-x:auto\">\n  <table border=\"1\" cellpadding=\"8\" style=\"width:100%;border-collapse:collapse;min-width:420px\">\n    <thead><tr><th>الاسم</th><th>الدور</th><th>الحالة</th></tr></thead>\n    <tbody><tr><td>علي</td><td>مطور</td><td>نشط</td></tr></tbody>\n  </table>\n</div>"
  },
  {
    "id": 13,
    "c": "CSS",
    "k": [
      "توسيط flex",
      "flex center",
      "سنتر"
    ],
    "t": "توسيط مثالي بـ Flexbox",
    "code": ".center {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n}"
  },
  {
    "id": 14,
    "c": "CSS",
    "k": [
      "شبكه متجاوبه",
      "css grid",
      "جريد"
    ],
    "t": "شبكة بطاقات متجاوبة تلقائياً",
    "code": ".grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 16px;\n}"
  },
  {
    "id": 15,
    "c": "CSS",
    "k": [
      "زجاجي",
      "glassmorphism",
      "بلور"
    ],
    "t": "تأثير الزجاج الضبابي (Glassmorphism)",
    "code": ".glass {\n  background: rgba(255, 255, 255, 0.08);\n  backdrop-filter: blur(12px);\n  border: 1px solid rgba(255, 255, 255, 0.16);\n  border-radius: 16px;\n}"
  },
  {
    "id": 16,
    "c": "CSS",
    "k": [
      "توهج نيون",
      "neon glow",
      "نيون"
    ],
    "t": "تأثير توهج نيون",
    "code": ".neon {\n  color: #e0f2fe;\n  box-shadow: 0 0 10px #38bdf8, 0 0 28px rgba(56, 189, 248, 0.55);\n}"
  },
  {
    "id": 17,
    "c": "CSS",
    "k": [
      "نص متدرج",
      "gradient text",
      "تدرج نص"
    ],
    "t": "نص ملوّن بتدرج لوني",
    "code": ".grad-text {\n  background: linear-gradient(90deg, #60a5fa, #a78bfa, #f472b6);\n  -webkit-background-clip: text;\n  color: transparent;\n}"
  },
  {
    "id": 18,
    "c": "CSS",
    "k": [
      "تحميل سكيليتون",
      "skeleton loader",
      "شيمر"
    ],
    "t": "مؤشر تحميل لامع (Skeleton Shimmer)",
    "code": "@keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }\n.skeleton {\n  height: 18px; border-radius: 8px;\n  background: linear-gradient(90deg, #1e293b 25%, #334155 50%, #1e293b 75%);\n  background-size: 200% 100%;\n  animation: shimmer 1.4s infinite;\n}"
  },
  {
    "id": 19,
    "c": "CSS",
    "k": [
      "دائره تحميل",
      "spinner css",
      "لودر"
    ],
    "t": "دائرة تحميل دوّارة (Spinner)",
    "code": "@keyframes spin { to { transform: rotate(360deg); } }\n.spinner {\n  width: 28px; height: 28px; border-radius: 50%;\n  border: 3px solid rgba(255,255,255,.2);\n  border-top-color: #3b82f6;\n  animation: spin .8s linear infinite;\n}"
  },
  {
    "id": 20,
    "c": "CSS",
    "k": [
      "نقطه نابضه",
      "pulse dot",
      "مؤشر اونلاين"
    ],
    "t": "نقطة حالة متصلة نابضة (Live Pulse)",
    "code": "@keyframes pulse { 0%,100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.3); opacity: .5; } }\n.live-dot { width: 10px; height: 10px; border-radius: 50%; background: #22c55e; animation: pulse 1.5s infinite; }"
  },
  {
    "id": 21,
    "c": "CSS",
    "k": [
      "سكرول بار",
      "custom scrollbar",
      "شريط تمرير"
    ],
    "t": "تخصيص شكل شريط التمرير",
    "code": "::-webkit-scrollbar { width: 8px; }\n::-webkit-scrollbar-track { background: #0f172a; }\n::-webkit-scrollbar-thumb { background: #334155; border-radius: 99px; }"
  },
  {
    "id": 22,
    "c": "CSS",
    "k": [
      "زر سويتش",
      "toggle switch",
      "مفتاح تشغيل"
    ],
    "t": "مفتاح تشغيل/إيقاف (Toggle Switch)",
    "code": ".switch { appearance: none; width: 46px; height: 26px; background: #475569; border-radius: 99px; position: relative; cursor: pointer; transition: .2s; }\n.switch::after { content: \"\"; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: .2s; }\n.switch:checked { background: #3b82f6; }\n.switch:checked::after { transform: translateX(20px); }"
  },
  {
    "id": 23,
    "c": "CSS",
    "k": [
      "تلميح",
      "tooltip css",
      "هينت"
    ],
    "t": "تلميح يظهر عند التمرير (Tooltip)",
    "code": ".tip { position: relative; }\n.tip:hover::after {\n  content: attr(data-tip); position: absolute; bottom: 125%; left: 50%;\n  transform: translateX(-50%); background: #000; color: #fff;\n  padding: 5px 9px; border-radius: 6px; font-size: 12px; white-space: nowrap;\n}"
  },
  {
    "id": 24,
    "c": "CSS",
    "k": [
      "تنسيق طباعه",
      "print css",
      "طباعه"
    ],
    "t": "تنسيق خاص للطباعة وحفظ PDF",
    "code": "@media print {\n  nav, aside, .no-print { display: none !important; }\n  body { background: #fff; color: #000; }\n}"
  },
  {
    "id": 25,
    "c": "JS DOM",
    "k": [
      "نسخ للحافظه",
      "copy clipboard",
      "زر نسخ"
    ],
    "t": "نسخ أي نص للحافظة بضغطة زر",
    "code": "async function copyText(text) {\n  await navigator.clipboard.writeText(text);\n  console.log(\"تم النسخ ✅\");\n}"
  },
  {
    "id": 26,
    "c": "JS DOM",
    "k": [
      "تنزيل ملف",
      "download file",
      "تصدير ملف"
    ],
    "t": "تنزيل نص كملف مباشرة من المتصفح",
    "code": "function downloadFile(filename, content, type = \"text/plain;charset=utf-8\") {\n  const url = URL.createObjectURL(new Blob([content], { type }));\n  const a = document.createElement(\"a\");\n  a.href = url; a.download = filename; a.click();\n  URL.revokeObjectURL(url);\n}"
  },
  {
    "id": 27,
    "c": "JS DOM",
    "k": [
      "قراءه ملف",
      "read file",
      "رفع ملف"
    ],
    "t": "قراءة محتوى ملف يختاره المستخدم",
    "code": "document.querySelector(\"input[type=file]\").addEventListener(\"change\", async e => {\n  const file = e.target.files[0];\n  if (!file) return;\n  console.log(file.name, await file.text());\n});"
  },
  {
    "id": 28,
    "c": "JS DOM",
    "k": [
      "وضع ليلي",
      "dark mode",
      "تبديل ثيم"
    ],
    "t": "تبديل الوضع الليلي/النهاري مع الحفظ",
    "code": "function toggleDark() {\n  const next = document.documentElement.dataset.theme === \"light\" ? \"dark\" : \"light\";\n  document.documentElement.dataset.theme = next;\n  localStorage.setItem(\"theme\", next);\n}"
  },
  {
    "id": 29,
    "c": "JS DOM",
    "k": [
      "اختصار كيبورد",
      "keyboard shortcut",
      "ctrl k"
    ],
    "t": "التقاط اختصار Ctrl+K",
    "code": "document.addEventListener(\"keydown\", e => {\n  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === \"k\") {\n    e.preventDefault();\n    console.log(\"فتح البحث السريع!\");\n  }\n});"
  },
  {
    "id": 30,
    "c": "JS DOM",
    "k": [
      "صعود للاعلى",
      "scroll top",
      "زر الاعلى"
    ],
    "t": "تمرير سلس لأعلى الصفحة",
    "code": "function scrollToTop() {\n  window.scrollTo({ top: 0, behavior: \"smooth\" });\n}"
  },
  {
    "id": 31,
    "c": "JS DOM",
    "k": [
      "ظهور عند التمرير",
      "intersection observer",
      "انيميشن سكرول"
    ],
    "t": "إظهار العناصر عند التمرير عليها",
    "code": "const obs = new IntersectionObserver(entries => {\n  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add(\"visible\"); });\n});\ndocument.querySelectorAll(\".reveal\").forEach(el => obs.observe(el));"
  },
  {
    "id": 32,
    "c": "JS DOM",
    "k": [
      "مراقبه dom",
      "mutation observer",
      "مراقبه تغييرات"
    ],
    "t": "مراقبة أي تغيير جديد في الصفحة",
    "code": "const mo = new MutationObserver(muts => console.log(\"تغييرات:\", muts.length));\nmo.observe(document.body, { childList: true, subtree: true });"
  },
  {
    "id": 33,
    "c": "JS DOM",
    "k": [
      "اشعار عائم",
      "toast",
      "توست"
    ],
    "t": "إشعار Toast عائم يختفي تلقائياً",
    "code": "function toast(msg, ms = 2500) {\n  const t = document.createElement(\"div\");\n  t.textContent = msg;\n  t.style.cssText = \"position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#10b981;color:#fff;padding:10px 18px;border-radius:10px;z-index:9999\";\n  document.body.appendChild(t);\n  setTimeout(() => t.remove(), ms);\n}"
  },
  {
    "id": 34,
    "c": "JS DOM",
    "k": [
      "ديباونس",
      "debounce",
      "تاخير البحث"
    ],
    "t": "تأخير تنفيذ البحث حتى ينتهي المستخدم",
    "code": "function debounce(fn, ms = 300) {\n  let t;\n  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };\n}"
  },
  {
    "id": 35,
    "c": "JS DOM",
    "k": [
      "ثروتل",
      "throttle",
      "تقليل الاحداث"
    ],
    "t": "تحديد أقصى تنفيذ دالة في فترة زمنية",
    "code": "function throttle(fn, ms = 200) {\n  let last = 0;\n  return (...args) => { const now = Date.now(); if (now - last >= ms) { last = now; fn(...args); } };\n}"
  },
  {
    "id": 36,
    "c": "JS DOM",
    "k": [
      "حفظ محلي",
      "localstorage crud",
      "ذاكره متصفح"
    ],
    "t": "دوال حفظ واسترجاع وحذف من localStorage",
    "code": "const store = {\n  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),\n  get: (k, d = null) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },\n  del: k => localStorage.removeItem(k)\n};"
  },
  {
    "id": 37,
    "c": "JS Data",
    "k": [
      "fetch get",
      "جلب api",
      "طلب get"
    ],
    "t": "جلب بيانات JSON من API عبر GET",
    "code": "async function getJson(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error(\"HTTP \" + res.status);\n  return res.json();\n}"
  },
  {
    "id": 38,
    "c": "JS Data",
    "k": [
      "fetch post",
      "ارسال api",
      "طلب post"
    ],
    "t": "إرسال بيانات JSON عبر POST",
    "code": "async function postJson(url, body) {\n  const res = await fetch(url, {\n    method: \"POST\",\n    headers: { \"Content-Type\": \"application/json\" },\n    body: JSON.stringify(body)\n  });\n  if (!res.ok) throw new Error(\"HTTP \" + res.status);\n  return res.json();\n}"
  },
  {
    "id": 39,
    "c": "JS Data",
    "k": [
      "fetch timeout",
      "الغاء طلب",
      "abortcontroller"
    ],
    "t": "طلب fetch مع مهلة زمنية وإلغاء",
    "code": "async function fetchTimeout(url, ms = 5000) {\n  const ctrl = new AbortController();\n  const id = setTimeout(() => ctrl.abort(), ms);\n  try { return await fetch(url, { signal: ctrl.signal }); }\n  finally { clearTimeout(id); }\n}"
  },
  {
    "id": 40,
    "c": "JS Data",
    "k": [
      "promise all",
      "طلبات متوازيه",
      "توازي js"
    ],
    "t": "تشغيل عدة طلبات API بالتوازي",
    "code": "const [users, posts] = await Promise.all([\n  fetch(\"/api/users\").then(r => r.json()),\n  fetch(\"/api/posts\").then(r => r.json())\n]);"
  },
  {
    "id": 41,
    "c": "JS Data",
    "k": [
      "اعاده محاوله",
      "retry async",
      "ريتراي"
    ],
    "t": "إعادة محاولة عملية فاشلة تلقائياً",
    "code": "async function retry(fn, tries = 3, delay = 400) {\n  for (let i = 0; i < tries; i++) {\n    try { return await fn(); }\n    catch (e) { if (i === tries - 1) throw e; await new Promise(r => setTimeout(r, delay * (i + 1))); }\n  }\n}"
  },
  {
    "id": 42,
    "c": "JS Data",
    "k": [
      "قراءه رابط",
      "url params",
      "باراميتر رابط"
    ],
    "t": "قراءة معاملات الرابط (?page=2&q=nox)",
    "code": "const params = new URLSearchParams(location.search);\nconsole.log(params.get(\"q\"), params.get(\"page\"));"
  },
  {
    "id": 43,
    "c": "JS Data",
    "k": [
      "تحويل csv",
      "parse csv",
      "قراءه csv js"
    ],
    "t": "تحويل نص CSV إلى مصفوفة كائنات",
    "code": "function parseCsv(txt) {\n  const [head, ...rows] = txt.trim().split(/\\r?\\n/).map(l => l.split(\",\"));\n  return rows.map(r => Object.fromEntries(head.map((k, i) => [k.trim(), r[i]?.trim() ?? \"\"])));\n}"
  },
  {
    "id": 44,
    "c": "JS Data",
    "k": [
      "تصدير csv",
      "export csv js",
      "csv download"
    ],
    "t": "تحويل مصفوفة كائنات وتنزيلها كـ CSV",
    "code": "function exportCsv(rows, name = \"data.csv\") {\n  if (!rows.length) return;\n  const keys = Object.keys(rows[0]);\n  const csv = [keys.join(\",\"), ...rows.map(r => keys.map(k => JSON.stringify(r[k] ?? \"\")).join(\",\"))].join(\"\\n\");\n  const a = document.createElement(\"a\");\n  a.href = URL.createObjectURL(new Blob([csv], { type: \"text/csv;charset=utf-8\" }));\n  a.download = name; a.click();\n}"
  },
  {
    "id": 45,
    "c": "JS Data",
    "k": [
      "تجميع مصفوفه",
      "groupby",
      "تجميع حسب"
    ],
    "t": "تجميع عناصر مصفوفة حسب خاصية",
    "code": "const groupBy = (arr, key) => arr.reduce((acc, item) => ((acc[item[key]] ||= []).push(item), acc), {});"
  },
  {
    "id": 46,
    "c": "JS Data",
    "k": [
      "ازاله تكرار",
      "unique array",
      "حذف المكرر js"
    ],
    "t": "إزالة العناصر المكررة من مصفوفة",
    "code": "const unique = arr => [...new Set(arr)];"
  },
  {
    "id": 47,
    "c": "JS Data",
    "k": [
      "تقسيم مصفوفه",
      "chunk array",
      "تقطيع مصفوفه"
    ],
    "t": "تقسيم مصفوفة لمجموعات صغيرة",
    "code": "const chunk = (arr, size) => Array.from({ length: Math.ceil(arr.length / size) }, (_, i) => arr.slice(i * size, i * size + size));"
  },
  {
    "id": 48,
    "c": "JS Data",
    "k": [
      "خلط عشوائي",
      "shuffle array",
      "شفل"
    ],
    "t": "خلط مصفوفة عشوائياً بشكل عادل",
    "code": "function shuffle(arr) {\n  const a = [...arr];\n  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }\n  return a;\n}"
  },
  {
    "id": 49,
    "c": "Python",
    "k": [
      "قراءه نص بايثون",
      "read txt python",
      "ملف نصي بايثون"
    ],
    "t": "قراءة وكتابة ملف نصي بالعربية في Python",
    "code": "from pathlib import Path\np = Path(\"notes.txt\")\np.write_text(\"مرحباً NOX!\", encoding=\"utf-8\")\nprint(p.read_text(encoding=\"utf-8\"))"
  },
  {
    "id": 50,
    "c": "Python",
    "k": [
      "json بايثون",
      "read json python",
      "حفظ json"
    ],
    "t": "قراءة وحفظ JSON بالعربية في Python",
    "code": "import json\nfrom pathlib import Path\ndata = {\"name\": \"نوكس\", \"active\": True}\nPath(\"data.json\").write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding=\"utf-8\")\nprint(json.loads(Path(\"data.json\").read_text(encoding=\"utf-8\")))"
  },
  {
    "id": 51,
    "c": "Python",
    "k": [
      "csv بايثون",
      "read csv python",
      "كتابه csv"
    ],
    "t": "كتابة وقراءة جدول CSV في Python",
    "code": "import csv\nwith open(\"users.csv\", \"w\", newline=\"\", encoding=\"utf-8\") as f:\n    w = csv.writer(f)\n    w.writerow([\"name\", \"role\"])\n    w.writerow([\"Ali\", \"Dev\"])"
  },
  {
    "id": 52,
    "c": "Python",
    "k": [
      "عرض ملفات مجلد",
      "list folder python",
      "ملفات المجلد"
    ],
    "t": "عرض جميع الملفات داخل مجلد بـ Python",
    "code": "from pathlib import Path\nfor p in Path(\".\").iterdir():\n    print(p.name, \"DIR\" if p.is_dir() else f\"{p.stat().st_size}B\")"
  },
  {
    "id": 53,
    "c": "Python",
    "k": [
      "نسخ ونقل ملف",
      "copy move python",
      "نقل ملف"
    ],
    "t": "نسخ ونقل وإعادة تسمية الملفات",
    "code": "import shutil\nshutil.copy(\"a.txt\", \"backup.txt\")\nshutil.move(\"backup.txt\", \"folder/backup.txt\")"
  },
  {
    "id": 54,
    "c": "Python",
    "k": [
      "ضغط zip بايثون",
      "zip backup",
      "عمل ارشيف"
    ],
    "t": "ضغط ملفات إلى أرشيف ZIP",
    "code": "import zipfile\nwith zipfile.ZipFile(\"backup.zip\", \"w\", zipfile.ZIP_DEFLATED) as z:\n    z.write(\"app.py\")"
  },
  {
    "id": 55,
    "c": "Python",
    "k": [
      "فك ضغط zip",
      "unzip python",
      "استخراج zip"
    ],
    "t": "فك ضغط أرشيف ZIP إلى مجلد",
    "code": "import zipfile\nwith zipfile.ZipFile(\"backup.zip\", \"r\") as z:\n    z.extractall(\"extracted/\")"
  },
  {
    "id": 56,
    "c": "Python",
    "k": [
      "تحميل ملف بايثون",
      "download file python",
      "تنزيل رابط"
    ],
    "t": "تنزيل ملف من رابط بـ requests",
    "code": "import requests\nwith requests.get(\"https://example.com/file.zip\", stream=True, timeout=15) as r:\n    r.raise_for_status()\n    with open(\"file.zip\", \"wb\") as f:\n        for chunk in r.iter_content(8192): f.write(chunk)"
  },
  {
    "id": 57,
    "c": "Python",
    "k": [
      "ارسال ايميل بايثون",
      "send email python",
      "smtp"
    ],
    "t": "إرسال بريد إلكتروني عبر SMTP",
    "code": "import smtplib\nfrom email.message import EmailMessage\nmsg = EmailMessage()\nmsg[\"Subject\"] = \"اختبار NOX\"\nmsg[\"From\"] = \"me@gmail.com\"\nmsg[\"To\"] = \"to@gmail.com\"\nmsg.set_content(\"مرحباً!\")\nwith smtplib.SMTP_SSL(\"smtp.gmail.com\", 465) as s:\n    s.login(\"me@gmail.com\", \"APP_PASSWORD\")\n    s.send_message(msg)"
  },
  {
    "id": 58,
    "c": "Python",
    "k": [
      "مهمه مجدوله بايثون",
      "schedule loop",
      "مؤقت بايثون"
    ],
    "t": "تشغيل دالة تلقائياً كل N ثانية",
    "code": "import time\ndef job(): print(\"تنفيذ المهمة...\")\nwhile True:\n    job()\n    time.sleep(60)"
  },
  {
    "id": 59,
    "c": "Python",
    "k": [
      "اداه cli",
      "argparse",
      "سطر اوامر بايثون"
    ],
    "t": "بناء أداة CLI احترافية بـ argparse",
    "code": "import argparse\np = argparse.ArgumentParser()\np.add_argument(\"--name\", default=\"NOX\")\nargs = p.parse_args()\nprint(f\"Hello {args.name}\")"
  },
  {
    "id": 60,
    "c": "Python",
    "k": [
      "لوق بايثون",
      "logging python",
      "تسجيل احداث"
    ],
    "t": "تسجيل الأحداث والأخطاء في ملف Log",
    "code": "import logging\nlogging.basicConfig(filename=\"app.log\", level=logging.INFO, format=\"%(asctime)s %(levelname)s: %(message)s\")\nlogging.info(\"بدأ تشغيل البرنامج\")"
  },
  {
    "id": 61,
    "c": "Py Web",
    "k": [
      "flask api",
      "فلاسك api",
      "سيرفر فلاسك"
    ],
    "t": "خادم Flask JSON API جاهز",
    "code": "from flask import Flask, jsonify\napp = Flask(__name__)\n@app.get(\"/api/ping\")\ndef ping(): return jsonify({\"ok\": True, \"app\": \"NOX\"})\napp.run(debug=True)"
  },
  {
    "id": 62,
    "c": "Py Web",
    "k": [
      "flask html",
      "فلاسك صفحه",
      "render template"
    ],
    "t": "عرض صفحة HTML داخل Flask",
    "code": "from flask import Flask, render_template\napp = Flask(__name__)\n@app.get(\"/\")\ndef home(): return render_template(\"index.html\", title=\"NOX\")"
  },
  {
    "id": 63,
    "c": "Py Web",
    "k": [
      "fastapi crud",
      "سيرفر fastapi",
      "api بايثون"
    ],
    "t": "سيرفر FastAPI CRUD كامل",
    "code": "from fastapi import FastAPI\napp = FastAPI()\nitems = []\n@app.get(\"/items\")\ndef list_items(): return items\n@app.post(\"/items\")\ndef add_item(item: dict): items.append(item); return item"
  },
  {
    "id": 64,
    "c": "Py Web",
    "k": [
      "fastapi cors",
      "تفعيل cors fastapi",
      "cors بايثون"
    ],
    "t": "تفعيل CORS في FastAPI للسماح للمتصفح",
    "code": "from fastapi.middleware.cors import CORSMiddleware\napp.add_middleware(CORSMiddleware, allow_origins=[\"*\"], allow_methods=[\"*\"], allow_headers=[\"*\"])"
  },
  {
    "id": 65,
    "c": "Py Web",
    "k": [
      "sqlite انشاء",
      "sqlite create",
      "قاعده sqlite"
    ],
    "t": "إنشاء جدول وإضافة سجل في SQLite",
    "code": "import sqlite3\nwith sqlite3.connect(\"app.db\") as con:\n    con.execute(\"CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, name TEXT)\")\n    con.execute(\"INSERT INTO users(name) VALUES(?)\", (\"Ali\",))"
  },
  {
    "id": 66,
    "c": "Py Web",
    "k": [
      "sqlite بحث",
      "sqlite select",
      "قراءه sqlite"
    ],
    "t": "البحث الآمن في SQLite",
    "code": "import sqlite3\nwith sqlite3.connect(\"app.db\") as con:\n    rows = con.execute(\"SELECT * FROM users WHERE name LIKE ?\", (\"%Ali%\",)).fetchall()\n    print(rows)"
  },
  {
    "id": 67,
    "c": "Py Web",
    "k": [
      "sqlite تعديل وحذف",
      "sqlite update delete",
      "تحديث sqlite"
    ],
    "t": "تحديث وحذف سجل في SQLite",
    "code": "import sqlite3\nwith sqlite3.connect(\"app.db\") as con:\n    con.execute(\"UPDATE users SET name = ? WHERE id = ?\", (\"Ahmed\", 1))\n    con.execute(\"DELETE FROM users WHERE id = ?\", (1,))"
  },
  {
    "id": 68,
    "c": "Py Web",
    "k": [
      "ديسكورد ping",
      "discord ping",
      "بوت ديسكورد"
    ],
    "t": "بوت ديسكورد أساسي بأمر !ping",
    "code": "import discord\nfrom discord.ext import commands\nbot = commands.Bot(command_prefix=\"!\", intents=discord.Intents.all())\n@bot.command()\nasync def ping(ctx): await ctx.send(\"Pong!\")\nbot.run(\"TOKEN\")"
  },
  {
    "id": 69,
    "c": "Py Web",
    "k": [
      "ترحيب ديسكورد",
      "discord welcome",
      "حدث ترحيب"
    ],
    "t": "رسالة ترحيب تلقائية عند دخول عضو",
    "code": "@bot.event\nasync def on_member_join(member):\n    ch = member.guild.system_channel\n    if ch: await ch.send(f\"أهلاً بك {member.mention}!\")"
  },
  {
    "id": 70,
    "c": "Py Web",
    "k": [
      "تيليجرام start",
      "telegram start",
      "بوت تيليجرام"
    ],
    "t": "بوت تيليجرام أساسي بأمر /start",
    "code": "from telegram import Update\nfrom telegram.ext import Application, CommandHandler, ContextTypes\nasync def start(u: Update, c: ContextTypes.DEFAULT_TYPE): await u.message.reply_text(\"مرحباً بك!\")\napp = Application.builder().token(\"TOKEN\").build()\napp.add_handler(CommandHandler(\"start\", start))\napp.run_polling()"
  },
  {
    "id": 71,
    "c": "Py Web",
    "k": [
      "ازرار تيليجرام",
      "inline keyboard",
      "كيبورد تيليجرام"
    ],
    "t": "أزرار Inline تفاعلية في بوت تيليجرام",
    "code": "from telegram import InlineKeyboardButton, InlineKeyboardMarkup\nkb = InlineKeyboardMarkup([[InlineKeyboardButton(\"الموقع\", url=\"https://noxcr7.github.io/nox-ai/\")]])\nawait update.message.reply_text(\"اختر:\", reply_markup=kb)"
  },
  {
    "id": 72,
    "c": "Py Web",
    "k": [
      "سحب روابط",
      "beautifulsoup links",
      "سكرابر"
    ],
    "t": "سحب العنوان والروابط من صفحة ويب",
    "code": "import requests\nfrom bs4 import BeautifulSoup\nsoup = BeautifulSoup(requests.get(\"https://example.com\", timeout=10).text, \"html.parser\")\nprint(soup.title.text)\nfor a in soup.select(\"a[href]\"): print(a[\"href\"])"
  },
  {
    "id": 73,
    "c": "Roblox",
    "k": [
      "روبلوكس ليدربورد",
      "leaderstats",
      "نقاط روبلوكس"
    ],
    "t": "لوحة نقاط اللاعبين (leaderstats)",
    "code": "game.Players.PlayerAdded:Connect(function(p)\n  local ls = Instance.new(\"Folder\", p); ls.Name = \"leaderstats\"\n  local c = Instance.new(\"IntValue\", ls); c.Name = \"Coins\"; c.Value = 0\nend)"
  },
  {
    "id": 74,
    "c": "Roblox",
    "k": [
      "بلوك قتل",
      "kill brick",
      "قتل روبلوكس"
    ],
    "t": "بلوك يقتل اللاعب عند لمسه",
    "code": "script.Parent.Touched:Connect(function(hit)\n  local hum = hit.Parent:FindFirstChildOfClass(\"Humanoid\")\n  if hum then hum.Health = 0 end\nend)"
  },
  {
    "id": 75,
    "c": "Roblox",
    "k": [
      "زياده سرعه",
      "speed pad",
      "سرعه روبلوكس"
    ],
    "t": "منصة تزيد سرعة اللاعب مؤقتاً",
    "code": "script.Parent.Touched:Connect(function(hit)\n  local hum = hit.Parent:FindFirstChildOfClass(\"Humanoid\")\n  if hum then hum.WalkSpeed = 40; task.wait(5); hum.WalkSpeed = 16 end\nend)"
  },
  {
    "id": 76,
    "c": "Roblox",
    "k": [
      "منصه قفز",
      "jump pad",
      "قفز روبلوكس"
    ],
    "t": "منصة تقذف اللاعب للأعلى",
    "code": "script.Parent.Touched:Connect(function(hit)\n  local hrp = hit.Parent:FindFirstChild(\"HumanoidRootPart\")\n  if hrp then hrp.AssemblyLinearVelocity = Vector3.new(0, 95, 0) end\nend)"
  },
  {
    "id": 77,
    "c": "Roblox",
    "k": [
      "منصه علاج",
      "heal pad",
      "علاج روبلوكس"
    ],
    "t": "منصة تزيد دم اللاعب عند اللمس",
    "code": "script.Parent.Touched:Connect(function(hit)\n  local hum = hit.Parent:FindFirstChildOfClass(\"Humanoid\")\n  if hum and hum.Health < hum.MaxHealth then hum.Health += 15 end\nend)"
  },
  {
    "id": 78,
    "c": "Roblox",
    "k": [
      "انتقال روبلوكس",
      "teleport pad",
      "تليبورت"
    ],
    "t": "نقل اللاعب لموقع آخر",
    "code": "local dest = workspace.Spawn2\nscript.Parent.Touched:Connect(function(hit)\n  local hrp = hit.Parent:FindFirstChild(\"HumanoidRootPart\")\n  if hrp then hrp.CFrame = dest.CFrame + Vector3.new(0, 4, 0) end\nend)"
  },
  {
    "id": 79,
    "c": "Roblox",
    "k": [
      "عمله روبلوكس",
      "coin pickup",
      "جمع عملات"
    ],
    "t": "عملة تُجمع وتعود للظهور",
    "code": "local ready = true\nscript.Parent.Touched:Connect(function(hit)\n  local p = game.Players:GetPlayerFromCharacter(hit.Parent)\n  if p and ready then ready = false; p.leaderstats.Coins.Value += 1; script.Parent.Transparency = 1; task.wait(5); script.Parent.Transparency = 0; ready = true end\nend)"
  },
  {
    "id": 80,
    "c": "Roblox",
    "k": [
      "تشيك بوينت",
      "checkpoint",
      "نقطه حفظ"
    ],
    "t": "نقطة حفظ Checkpoint للاعب",
    "code": "script.Parent.Touched:Connect(function(hit)\n  local p = game.Players:GetPlayerFromCharacter(hit.Parent)\n  if p then p.RespawnLocation = script.Parent end\nend)"
  },
  {
    "id": 81,
    "c": "Roblox",
    "k": [
      "ليل ونهار",
      "day night",
      "دوره وقت"
    ],
    "t": "دورة ليل ونهار مستمرة",
    "code": "local L = game:GetService(\"Lighting\")\nwhile task.wait(0.1) do L.ClockTime += 0.05 end"
  },
  {
    "id": 82,
    "c": "Roblox",
    "k": [
      "دوران جزء",
      "spin part",
      "جزء دوار"
    ],
    "t": "جزء يدور باستمرار",
    "code": "while task.wait() do script.Parent.CFrame *= CFrame.Angles(0, math.rad(3), 0) end"
  },
  {
    "id": 83,
    "c": "Roblox",
    "k": [
      "منصه تختفي",
      "fade platform",
      "اختفاء بلوك"
    ],
    "t": "منصة تختفي عند الوقوف عليها ثم تعود",
    "code": "script.Parent.Touched:Connect(function()\n  for i = 0, 1, 0.1 do script.Parent.Transparency = i; task.wait(0.08) end\n  script.Parent.CanCollide = false; task.wait(3)\n  script.Parent.Transparency = 0; script.Parent.CanCollide = true\nend)"
  },
  {
    "id": 84,
    "c": "Roblox",
    "k": [
      "تفاعل حرف e",
      "proximity prompt",
      "فتح باب e"
    ],
    "t": "تفاعل بالضغط على زر E",
    "code": "script.Parent:WaitForChild(\"ProximityPrompt\").Triggered:Connect(function(p)\n  print(p.Name .. \" تفاعل بالزر E!\")\nend)"
  },
  {
    "id": 85,
    "c": "Unity/Godot",
    "k": [
      "حركه يونيتي",
      "unity move",
      "تحريك لاعب يونيتي"
    ],
    "t": "حركة لاعب 3D في Unity C#",
    "code": "void Update() {\n  float h = Input.GetAxis(\"Horizontal\");\n  float v = Input.GetAxis(\"Vertical\");\n  transform.Translate(new Vector3(h, 0, v) * 6f * Time.deltaTime);\n}"
  },
  {
    "id": 86,
    "c": "Unity/Godot",
    "k": [
      "قفز يونيتي",
      "unity jump",
      "نط يونيتي"
    ],
    "t": "قفز فيزيائي في Unity",
    "code": "if (Input.GetKeyDown(KeyCode.Space) && isGrounded)\n  GetComponent<Rigidbody>().AddForce(Vector3.up * 7f, ForceMode.Impulse);"
  },
  {
    "id": 87,
    "c": "Unity/Godot",
    "k": [
      "كاميرا يونيتي",
      "unity camera follow",
      "تتبع كاميرا"
    ],
    "t": "كاميرا ناعمة تتبع اللاعب",
    "code": "public Transform target;\npublic Vector3 offset = new Vector3(0, 5, -8);\nvoid LateUpdate() { transform.position = Vector3.Lerp(transform.position, target.position + offset, 5f * Time.deltaTime); }"
  },
  {
    "id": 88,
    "c": "Unity/Godot",
    "k": [
      "صحه يونيتي",
      "unity health",
      "دم لاعب"
    ],
    "t": "نظام صحة وموت في Unity",
    "code": "public int hp = 100;\npublic void TakeDamage(int dmg) {\n  hp = Mathf.Max(0, hp - dmg);\n  if (hp == 0) Destroy(gameObject);\n}"
  },
  {
    "id": 89,
    "c": "Unity/Godot",
    "k": [
      "جمع عنصر يونيتي",
      "unity pickup",
      "كوين يونيتي"
    ],
    "t": "جمع عملة/عنصر بـ Trigger",
    "code": "void OnTriggerEnter(Collider other) {\n  if (other.CompareTag(\"Player\")) Destroy(gameObject);\n}"
  },
  {
    "id": 90,
    "c": "Unity/Godot",
    "k": [
      "اطلاق رصاص",
      "unity shoot",
      "سباون بريفاب"
    ],
    "t": "إطلاق رصاصة أو توليد Prefab",
    "code": "public GameObject bulletPrefab;\npublic Transform muzzle;\nvoid Shoot() { Instantiate(bulletPrefab, muzzle.position, muzzle.rotation); }"
  },
  {
    "id": 91,
    "c": "Unity/Godot",
    "k": [
      "اعاده مرحله",
      "unity restart",
      "ريستارت يونيتي"
    ],
    "t": "إعادة تحميل المرحلة الحالية",
    "code": "using UnityEngine.SceneManagement;\npublic void Restart() { SceneManager.LoadScene(SceneManager.GetActiveScene().buildIndex); }"
  },
  {
    "id": 92,
    "c": "Unity/Godot",
    "k": [
      "ايقاف مؤقت",
      "unity pause",
      "بوز يونيتي"
    ],
    "t": "إيقاف مؤقت واستئناف اللعبة",
    "code": "void TogglePause() { Time.timeScale = Time.timeScale == 0 ? 1 : 0; }"
  },
  {
    "id": 93,
    "c": "Unity/Godot",
    "k": [
      "صوت يونيتي",
      "unity audio",
      "تشغيل صوت sfx"
    ],
    "t": "تشغيل مؤثر صوتي SFX مرة واحدة",
    "code": "public AudioSource src;\npublic AudioClip sfx;\npublic void PlaySfx() { src.PlayOneShot(sfx); }"
  },
  {
    "id": 94,
    "c": "Unity/Godot",
    "k": [
      "حركه جودوت",
      "godot move",
      "gdscript move"
    ],
    "t": "حركة 2D في Godot 4",
    "code": "extends CharacterBody2D\nconst SPEED = 260.0\nfunc _physics_process(delta):\n  velocity.x = Input.get_axis(\"ui_left\", \"ui_right\") * SPEED\n  move_and_slide()"
  },
  {
    "id": 95,
    "c": "Unity/Godot",
    "k": [
      "قفز جودوت",
      "godot jump",
      "gdscript jump"
    ],
    "t": "جاذبية وقفز في Godot 4",
    "code": "if not is_on_floor(): velocity.y += 980 * delta\nif Input.is_action_just_pressed(\"ui_accept\") and is_on_floor(): velocity.y = -420"
  },
  {
    "id": 96,
    "c": "Unity/Godot",
    "k": [
      "زر جودوت",
      "godot signal",
      "اشاره جودوت"
    ],
    "t": "ربط إشارة زر في Godot",
    "code": "func _ready():\n  $Button.pressed.connect(func(): print(\"تم الضغط!\"))"
  },
  {
    "id": 97,
    "c": "DevOps",
    "k": [
      "ربط جداول sql",
      "sql join",
      "inner join"
    ],
    "t": "ربط جدولين في SQL عبر JOIN",
    "code": "SELECT u.name, o.total\nFROM users u\nINNER JOIN orders o ON u.id = o.user_id;"
  },
  {
    "id": 98,
    "c": "DevOps",
    "k": [
      "تجميع sql",
      "sql group by",
      "احصاء sql"
    ],
    "t": "تجميع البيانات وعدّها بـ GROUP BY",
    "code": "SELECT category, COUNT(*) AS cnt, SUM(price) AS total\nFROM products\nGROUP BY category\nHAVING cnt > 3;"
  },
  {
    "id": 99,
    "c": "DevOps",
    "k": [
      "فهرس sql",
      "sql index",
      "تسريع sql"
    ],
    "t": "تسريع البحث في جدول ضخم بـ INDEX",
    "code": "CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);"
  },
  {
    "id": 100,
    "c": "DevOps",
    "k": [
      "صفحات sql",
      "sql pagination",
      "limit offset"
    ],
    "t": "تقسيم نتائج SQL لصفحات",
    "code": "SELECT * FROM posts ORDER BY id DESC LIMIT 20 OFFSET 40;"
  },
  {
    "id": 101,
    "c": "DevOps",
    "k": [
      "بحث نصي sql",
      "sql like",
      "فلتره نص sql"
    ],
    "t": "بحث جزئي بالنص في SQL",
    "code": "SELECT * FROM products WHERE title LIKE '%phone%';"
  },
  {
    "id": 102,
    "c": "DevOps",
    "k": [
      "تراجع commit",
      "git undo",
      "الغاء اخر commit"
    ],
    "t": "التراجع عن آخر Commit مع إبقاء الملفات",
    "code": "git reset --soft HEAD~1"
  },
  {
    "id": 103,
    "c": "DevOps",
    "k": [
      "ستاش git",
      "git stash",
      "اخفاء تعديلات"
    ],
    "t": "حفظ تعديلاتك مؤقتاً والتبديل لفرع آخر",
    "code": "git stash push -m \"wip\"\n# بعد العودة:\ngit stash pop"
  },
  {
    "id": 104,
    "c": "DevOps",
    "k": [
      "فرع ودمج git",
      "git branch merge",
      "برانش"
    ],
    "t": "إنشاء فرع جديد ودمجه",
    "code": "git checkout -b feature/ui\n# بعد التعديل:\ngit checkout main && git merge feature/ui"
  },
  {
    "id": 105,
    "c": "DevOps",
    "k": [
      "قالب gitignore",
      "gitignore",
      "تجاهل ملفات"
    ],
    "t": "قالب .gitignore نظيف لمشاريعك",
    "code": "node_modules/\n.env\n__pycache__/\n.venv/\n*.log\ndist/\n.DS_Store"
  },
  {
    "id": 106,
    "c": "DevOps",
    "k": [
      "دوكر نود",
      "dockerfile node",
      "حاويه node"
    ],
    "t": "ملف Dockerfile جاهز لـ Node.js",
    "code": "FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --only=production\nCOPY . .\nCMD [\"node\", \"index.js\"]"
  },
  {
    "id": 107,
    "c": "DevOps",
    "k": [
      "دوكر كومبوز",
      "docker compose",
      "compose yml"
    ],
    "t": "ملف docker-compose أساسي",
    "code": "services:\n  api:\n    build: .\n    ports: [\"3000:3000\"]\n    env_file: .env"
  },
  {
    "id": 108,
    "c": "DevOps",
    "k": [
      "اوامر لينكس",
      "linux search kill",
      "grep find"
    ],
    "t": "بحث في الملفات وإيقاف عملية في Linux",
    "code": "grep -rn \"keyword\" .\nfind . -name \"*.js\"\nps aux | grep node\nkill -9 <PID>"
  },
  {
    "id": 109,
    "c": "Security",
    "k": [
      "حمايه xss",
      "escape html",
      "تنظيف html"
    ],
    "t": "تنظيف أي نص من المستخدم لمنع XSS",
    "code": "const escapeHtml = s => String(s).replace(/[&<>\"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));"
  },
  {
    "id": 110,
    "c": "Security",
    "k": [
      "تشفير sha256",
      "sha256 js",
      "هاش متصفح"
    ],
    "t": "حساب بصمة SHA-256 بالمتصفح",
    "code": "async function sha256(text) {\n  const buf = await crypto.subtle.digest(\"SHA-256\", new TextEncoder().encode(text));\n  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, \"0\")).join(\"\");\n}"
  },
  {
    "id": 111,
    "c": "Security",
    "k": [
      "توليد uuid",
      "uuid v4",
      "معرف فريد"
    ],
    "t": "توليد معرّف فريد عالمياً UUID",
    "code": "const id = crypto.randomUUID();"
  },
  {
    "id": 112,
    "c": "Security",
    "k": [
      "باسورد عشوائي",
      "secure password",
      "مولد باسورد"
    ],
    "t": "توليد كلمة مرور قوية بـ crypto",
    "code": "function genPass(len = 16) {\n  const ch = \"ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*\";\n  const arr = new Uint32Array(len); crypto.getRandomValues(arr);\n  return [...arr].map(x => ch[x % ch.length]).join(\"\");\n}"
  },
  {
    "id": 113,
    "c": "Security",
    "k": [
      "فحص ايميل",
      "validate email",
      "تحقق بريد"
    ],
    "t": "التحقق من صيغة البريد الإلكتروني",
    "code": "const isEmail = s => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(String(s).trim());"
  },
  {
    "id": 114,
    "c": "Security",
    "k": [
      "فحص باسورد",
      "password strength",
      "قوه كلمه المرور"
    ],
    "t": "قياس قوة كلمة المرور (0-4)",
    "code": "function pwScore(p) {\n  let s = 0;\n  if (p.length >= 8) s++;\n  if (/[A-Z]/.test(p)) s++;\n  if (/\\d/.test(p)) s++;\n  if (/[^A-Za-z0-9]/.test(p)) s++;\n  return s;\n}"
  },
  {
    "id": 115,
    "c": "Security",
    "k": [
      "فحص رقم عراقي",
      "iraqi phone",
      "تحقق موبايل عراقي"
    ],
    "t": "التحقق من رقم موبايل عراقي",
    "code": "const isIraqiPhone = s => /^(?:\\+?964|0)7[3-9]\\d{8}$/.test(String(s).replace(/\\s+/g, \"\"));"
  },
  {
    "id": 116,
    "c": "Security",
    "k": [
      "فحص رابط",
      "validate url",
      "تحقق رابط"
    ],
    "t": "التحقق من رابط http/https آمن",
    "code": "function isSafeUrl(u) {\n  try { const p = new URL(u); return p.protocol === \"https:\" || p.protocol === \"http:\"; } catch { return false; }\n}"
  },
  {
    "id": 117,
    "c": "Security",
    "k": [
      "معالجه اخطاء js",
      "safe try catch",
      "حمايه من الكراش"
    ],
    "t": "تشغيل دالة بأمان بدون توقف التطبيق",
    "code": "async function safeRun(fn) {\n  try { return [await fn(), null]; }\n  catch (err) { return [null, err]; }\n}"
  },
  {
    "id": 118,
    "c": "Security",
    "k": [
      "قراءه jwt",
      "decode jwt",
      "فك توكن"
    ],
    "t": "قراءة محتوى JWT Payload للعرض",
    "code": "function readJwt(token) {\n  const p = token.split(\".\")[1];\n  return JSON.parse(atob(p.replace(/-/g, \"+\").replace(/_/g, \"/\")));\n}"
  },
  {
    "id": 119,
    "c": "Security",
    "k": [
      "محدد سبام",
      "rate limit js",
      "منع السبام"
    ],
    "t": "حماية ضد تكرار الطلبات بسرعة",
    "code": "function makeLimiter(max, ms) {\n  const hits = new Map();\n  return key => { const now = Date.now(); const a = (hits.get(key) || []).filter(t => now - t < ms); if (a.length >= max) return false; a.push(now); hits.set(key, a); return true; };\n}"
  },
  {
    "id": 120,
    "c": "Security",
    "k": [
      "نظام احداث",
      "event emitter",
      "pubsub js"
    ],
    "t": "ناقل أحداث خفيف للتواصل بين الإضافات",
    "code": "class Events {\n  #m = {};\n  on(e, fn) { (this.#m[e] ||= []).push(fn); }\n  emit(e, d) { (this.#m[e] || []).forEach(fn => fn(d)); }\n}"
  }
];

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/ـ/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function listCategory(cat) {
    const items = CMDS.filter(x => x.c === cat);
    return `📂 أوامر **${cat}** (${items.length}):\n` + items.map(x => `• ${x.t} — \`${x.k[0]}\``).join('\n');
  }

  function noxCmd120(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return null;
    const q = norm(text);

    // Master list
    if (/(اوامر 120|كل الاوامر|قائمه الاوامر|قايمه الاوامر|120 امر|cmd120)/.test(q)) {
      const byCat = {};
      for (const x of CMDS) byCat[x.c] = (byCat[x.c] || 0) + 1;
      return {
        text: `⚡ **commands120.js** — إجمالي **${CMDS.length} أمر برمجي مختلف جاهز للتنفيذ**:\n` +
          Object.entries(byCat).map(([k, v]) => `• **${k}**: ${v} أمر`).join('\n') +
          `\n\nاكتب مثلاً: \`اوامر html\` | \`اوامر css\` | \`اوامر js\` | \`اوامر بايثون\` | \`اوامر روبلوكس\` | \`اوامر يونيتي\` | \`اوامر امان\` | \`امر #50\``
      };
    }

    // Category listings
    if (/^اوامر\s+html$/.test(q)) return { text: listCategory('HTML') };
    if (/^اوامر\s+css$/.test(q)) return { text: listCategory('CSS') };
    if (/^اوامر\s+(js|جافاسكربت)$/.test(q)) return { text: listCategory('JS DOM') + '\n\n' + listCategory('JS Data') };
    if (/^اوامر\s+(بايثون|python)$/.test(q)) return { text: listCategory('Python') + '\n\n' + listCategory('Py Web') };
    if (/^اوامر\s+(روبلوكس|roblox)$/.test(q)) return { text: listCategory('Roblox') };
    if (/^اوامر\s+(يونيتي|godot|unity)$/.test(q)) return { text: listCategory('Unity/Godot') };
    if (/^اوامر\s+(sql|git|devops)$/.test(q)) return { text: listCategory('DevOps') };
    if (/^اوامر\s+(امان|security)$/.test(q)) return { text: listCategory('Security') };

    // Direct command by number: "امر #42"
    const numM = q.match(/^(?:امر|كود)\s*#?\s*(\d{1,3})$/);
    if (numM) {
      const found = CMDS.find(x => x.id === Number(numM[1]));
      if (found) return { text: `⚡ أمر #${found.id} [${found.c}] — **${found.t}**`, code: found.code };
    }

    // Best keyword match across all 120 commands
    let best = null, bestScore = 0;
    for (const cmd of CMDS) {
      for (const k of cmd.k) {
        const nk = norm(k);
        if (q === nk) return { text: `⚡ **${cmd.t}** [${cmd.c}]`, code: cmd.code };
        if (q.includes(nk) && nk.length > bestScore) { bestScore = nk.length; best = cmd; }
      }
    }
    if (best) return { text: `⚡ **${best.t}** [${best.c}]`, code: best.code };

    return null;
  }

  root.NOX_CMD120 = noxCmd120;
  root.NOX_CMD120_COUNT = CMDS.length;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { NOX_CMD120: noxCmd120, NOX_CMD120_COUNT: CMDS.length };
  }
})(typeof window !== 'undefined' ? window : globalThis);