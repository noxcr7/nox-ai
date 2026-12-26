/* =====================================================================
 * NOX AI — webmaster.js (DYNAMIC & INTERACTIVE WEB APP ENGINE)
 * يبني 15 نوع موقع وتطبيق ويب تفاعلي كامل (مطاعم، عطورات، ملابس، إلكترونيات،
 * عيادات، جيم، عقارات، سيارات، صالونات، لوحة تحكم، كاشير POS، Kanban،
 * ملاحظات، حجوزات، وكالة رقمية) — ويتغير ديناميكياً حسب طلب المستخدم:
 *   - الألوان (أحمر، أخضر، أزرق، أسود، أبيض، ذهبي، بنفسجي، وردي، برتقالي، #HEX)
 *   - الاسم (مثال: «اسمه ليالي بغداد» أو «name NOX»)
 *   - اللغة والاتجاه (عربي RTL أو إنجليزي LTR عند كتابة «بالانجليزي»)
 *   - العملة (د.ع، $، ر.س، د.إ، €)
 *
 * 1) index.html (قبل app.js):
 *    <script src="webmaster.js"></script>
 *
 * 2) app.js (فوق window.NOX_BUILD مباشرة):
 *    if (window.NOX_WEBMASTER) {
 *      const wm = window.NOX_WEBMASTER(text);
 *      if (wm) return wm;
 *    }
 * ===================================================================== */

(function () {
  "use strict";

  const COLOR_MAP = [
    { keys: ["احمر", "red"], hex: "#ef4444" },
    { keys: ["اخضر", "green"], hex: "#22c55e" },
    { keys: ["ازرق", "blue"], hex: "#3b82f6" },
    { keys: ["سماوي", "cyan", "sky"], hex: "#06b6d4" },
    { keys: ["ذهبي", "gold"], hex: "#d4af37" },
    { keys: ["اصفر", "yellow"], hex: "#eab308" },
    { keys: ["بنفسجي", "purple", "violet"], hex: "#8b5cf6" },
    { keys: ["وردي", "زهري", "pink"], hex: "#ec4899" },
    { keys: ["برتقالي", "orange"], hex: "#f97316" },
    { keys: ["تركواز", "teal"], hex: "#14b8a6" },
    { keys: ["نيلي", "indigo"], hex: "#6366f1" },
    { keys: ["بني", "brown"], hex: "#a16207" },
    { keys: ["رمادي", "gray", "grey"], hex: "#64748b" },
    { keys: ["اسود", "black", "داكن", "dark"], hex: "#0b0f19" },
    { keys: ["ابيض", "white", "فاتح", "light"], hex: "#f8fafc" },
  ];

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

  function escHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseConfig(rawText, defaultArName, defaultEnName, defaultPrimary, defaultAccent) {
    const q = norm(rawText);
    const isEn = /(?:بالانجليزي|انجليزي|english|\ben\b|\bltr\b)/.test(q);

    // Detect explicit hex colors
    const hexes = String(rawText).match(/#[0-9a-fA-F]{6}\b/g) || [];

    // Detect Arabic/English named colors in order of appearance
    const foundColors = [];
    for (let i = 0; i < COLOR_MAP.length; i++) {
      const c = COLOR_MAP[i];
      for (let j = 0; j < c.keys.length; j++) {
        const idx = q.indexOf(c.keys[j]);
        if (idx !== -1) {
          foundColors.push({ idx, hex: c.hex, key: c.keys[j] });
          break;
        }
      }
    }
    foundColors.sort(function (a, b) { return a.idx - b.idx; });

    const wantsLight = foundColors.some(function (c) { return c.hex === "#f8fafc"; }) &&
      !/(?:اسود وابيض|ابيض واسود|black and white)/.test(q);
    const bgBlack = foundColors.some(function (c) { return c.hex === "#0b0f19"; });

    const nonNeutral = hexes.concat(
      foundColors
        .filter(function (c) { return c.hex !== "#0b0f19" && c.hex !== "#f8fafc"; })
        .map(function (c) { return c.hex; })
    );

    const primary = nonNeutral[0] || (bgBlack && wantsLight ? "#0f172a" : (bgBlack ? "#ffffff" : defaultPrimary));
    const accent = nonNeutral[1] || defaultAccent || primary;
    const isLight = wantsLight && !bgBlack;
    const bg = isLight ? "#f8fafc" : (bgBlack ? "#05070b" : "#0b1120");
    const card = isLight ? "#ffffff" : (bgBlack ? "#111827" : "#111827");
    const border = isLight ? "#cbd5e1" : "#1f2937";
    const text = isLight ? "#0f172a" : "#f1f5f9";
    const muted = isLight ? "#475569" : "#94a3b8";

    // Detect custom name: "اسمه ..." / "بعنوان ..." / "name ..." / "called ..."
    let name = isEn ? defaultEnName : defaultArName;
    const nameMatch = String(rawText).match(
      /(?:اسمه|اسمها|اسم الموقع|بعنوان|title|name|called)\s*[:\-]?\s*["«]?([^"\n»،,]+?)(?=\s+(?:لون|لونه|ألوان|الوان|بالانجليزي|انجليزي|عمله|عملة|بعمله|بعملة|price|color|theme|$)|["»،,\n]|$)/i
    );
    if (nameMatch && nameMatch[1] && nameMatch[1].trim().length >= 2) {
      name = nameMatch[1].trim().slice(0, 40);
    }

    // Detect currency
    let currency = isEn ? "$" : "د.ع";
    if (/(?:دولار|\$|usd)/.test(q)) currency = "$";
    else if (/(?:دينار|د\.ع|iqd)/.test(q)) currency = "د.ع";
    else if (/(?:ريال|ر\.س|sar)/.test(q)) currency = "ر.س";
    else if (/(?:درهم|د\.ا|aed)/.test(q)) currency = "د.إ";
    else if (/(?:يورو|€|eur)/.test(q)) currency = "€";

    // Detect optional custom hero subtitle inside quotes: شعار "..." or نص "..."
    let subtitle = "";
    const subMatch = String(rawText).match(/(?:شعار|وصف|نص|subtitle)\s*[:\-]?\s*["«]?([^"\n»]{3,80})/i);
    if (subMatch && subMatch[1]) {
      subtitle = subMatch[1].trim();
    }

    return {
      name: escHtml(name),
      primary,
      accent,
      bg,
      card,
      border,
      text,
      muted,
      isLight,
      isEn,
      dir: isEn ? "ltr" : "rtl",
      lang: isEn ? "en" : "ar",
      currency,
      subtitle: escHtml(subtitle),
    };
  }

  function baseCss(cfg) {
    return [
      ":root{--primary:" + cfg.primary + ";--accent:" + cfg.accent + ";--bg:" + cfg.bg + ";--card:" + cfg.card + ";--border:" + cfg.border + ";--text:" + cfg.text + ";--muted:" + cfg.muted + "}",
      "*{box-sizing:border-box;font-family:system-ui,-apple-system,sans-serif;margin:0}",
      "body{background:var(--bg);color:var(--text);min-height:100vh;padding:18px;max-width:1080px;margin:auto;line-height:1.6}",
      "header{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:16px 20px;background:var(--card);border:1px solid var(--border);border-radius:16px;margin-bottom:18px}",
      ".brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:20px}",
      ".dot{width:14px;height:14px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--accent))}",
      ".hero{padding:26px 22px;border-radius:16px;background:linear-gradient(135deg,var(--primary),var(--accent));color:#fff;margin-bottom:18px}",
      ".hero p{opacity:.92;margin-top:6px}",
      ".bar{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px}",
      "input,select,textarea{padding:10px 14px;border-radius:10px;border:1px solid var(--border);background:var(--card);color:var(--text);font-size:14px}",
      ".btn{padding:9px 16px;border:0;border-radius:10px;background:var(--primary);color:#fff;font-weight:700;cursor:pointer;transition:.15s}",
      ".btn:hover{filter:brightness(1.08)}",
      ".btn.alt{background:transparent;border:1px solid var(--border);color:var(--text)}",
      ".btn.accent{background:var(--accent)}",
      ".grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px}",
      ".card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px}",
      ".price{font-size:18px;font-weight:800;color:var(--primary)}",
      ".badge{display:inline-block;font-size:11px;padding:3px 9px;border-radius:999px;background:var(--accent);color:#fff;font-weight:700;width:fit-content}",
      ".muted{color:var(--muted);font-size:13px}",
      ".modal{position:fixed;inset:0;background:rgba(0,0,0,.68);display:none;place-items:center;padding:16px;z-index:50}",
      ".modal.open{display:grid}",
      ".box{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:20px;width:100%;max-width:440px;max-height:86vh;overflow:auto}",
      ".row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--border)}",
    ].join("\n  ");
  }

  function wrapPage(cfg, bodyHtml, scriptJs) {
    return [
      "<!DOCTYPE html>",
      '<html lang="' + cfg.lang + '" dir="' + cfg.dir + '">',
      '<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
      "<title>" + cfg.name + "</title>",
      "<style>\n  " + baseCss(cfg) + "\n</style></head>",
      "<body>",
      bodyHtml,
      "<script>\n" + scriptJs + "\n</script>",
      "</body></html>",
    ].join("\n");
  }

  function buildStoreApp(cfg, meta) {
    const heroSub = cfg.subtitle || (cfg.isEn ? meta.subEn : meta.subAr);
    const itemsJson = JSON.stringify(cfg.isEn ? meta.itemsEn : meta.itemsAr);
    const catsJson = JSON.stringify(cfg.isEn ? meta.catsEn : meta.catsAr);
    const T = cfg.isEn
      ? { search: "Search...", all: "All", cart: "Cart", add: "Add to cart", checkout: "Confirm order", close: "Close", empty: "Cart is empty", total: "Total", done: "Order received! Thank you." }
      : { search: "ابحث هنا...", all: "الكل", cart: "السلة", add: "+ إضافة للسلة", checkout: "تأكيد الطلب", close: "إغلاق", empty: "السلة فارغة", total: "المجموع", done: "تم استلام طلبك بنجاح!" };

    const body = [
      '<header><div class="brand"><span class="dot"></span><span>' + cfg.name + '</span></div>',
      '<div style="display:flex;gap:8px"><button class="btn alt" onclick="document.body.classList.toggle(\'sw\');toggleTheme()">🌓</button>',
      '<button class="btn" onclick="openCart()">' + T.cart + ' (<span id="cc">0</span>)</button></div></header>',
      '<section class="hero"><h1>' + cfg.name + "</h1><p>" + heroSub + "</p></section>",
      '<div class="bar"><input id="q" placeholder="' + T.search + '" oninput="draw()" style="flex:1"><select id="cat" onchange="draw()"></select></div>',
      '<div class="grid" id="grid"></div>',
      '<div class="modal" id="cm"><div class="box"><h3>' + T.cart + '</h3><div id="cl" style="margin:12px 0"></div><div class="price" id="ct"></div>',
      '<div style="display:flex;gap:8px;margin-top:14px"><button class="btn" style="flex:1" onclick="checkout()">' + T.checkout + '</button><button class="btn alt" onclick="cm.classList.remove(\'open\')">' + T.close + "</button></div></div></div>",
    ].join("\n");

    const js = [
      "const ITEMS = " + itemsJson + ";",
      "const CATS = " + catsJson + ";",
      "const CUR = " + JSON.stringify(cfg.currency) + ";",
      "let cart = JSON.parse(localStorage.getItem('nox_cart_" + meta.id + "') || '[]');",
      "let light = " + (cfg.isLight ? "true" : "false") + ";",
      "cat.innerHTML = '<option value=\"all\">" + T.all + "</option>' + CATS.map(c => `<option value=\"${c}\">${c}</option>`).join('');",
      "function toggleTheme(){ light = !light; document.documentElement.style.setProperty('--bg', light?'#f8fafc':'#0b1120'); document.documentElement.style.setProperty('--card', light?'#ffffff':'#111827'); document.documentElement.style.setProperty('--text', light?'#0f172a':'#f1f5f9'); document.documentElement.style.setProperty('--border', light?'#cbd5e1':'#1f2937'); }",
      "function draw(){ const s=q.value.toLowerCase(), f=cat.value; grid.innerHTML = ITEMS.filter(i=>(f==='all'||i.c===f)&&i.n.toLowerCase().includes(s)).map(i=>`<div class=\"card\"><div><span class=\"badge\">${i.c}</span><h3 style=\"margin:8px 0 4px\">${i.n}</h3><p class=\"muted\">${i.d}</p></div><div style=\"display:flex;justify-content:space-between;align-items:center;margin-top:8px\"><span class=\"price\">${i.p.toLocaleString()} ${CUR}</span><button class=\"btn\" onclick=\"add(${i.id})\">" + T.add + "</button></div></div>`).join(''); cc.textContent = cart.length; }",
      "function add(id){ cart.push(ITEMS.find(x=>x.id===id)); localStorage.setItem('nox_cart_" + meta.id + "', JSON.stringify(cart)); cc.textContent = cart.length; }",
      "function openCart(){ const sum = cart.reduce((s,i)=>s+i.p,0); cl.innerHTML = cart.map((i,idx)=>`<div class=\"row\"><span>${i.n} — ${i.p.toLocaleString()} ${CUR}</span><button class=\"btn alt\" onclick=\"cart.splice(${idx},1);localStorage.setItem('nox_cart_" + meta.id + "',JSON.stringify(cart));openCart();cc.textContent=cart.length\">✕</button></div>`).join('') || '<p class=\"muted\">" + T.empty + "</p>'; ct.textContent = '" + T.total + ": ' + sum.toLocaleString() + ' ' + CUR; cm.classList.add('open'); }",
      "function checkout(){ if(!cart.length)return; alert('" + T.done + "'); cart=[]; localStorage.removeItem('nox_cart_" + meta.id + "'); cc.textContent=0; cm.classList.remove('open'); }",
      "draw();",
    ].join("\n");

    return wrapPage(cfg, body, js);
  }

  function buildBookingApp(cfg, meta) {
    const heroSub = cfg.subtitle || (cfg.isEn ? meta.subEn : meta.subAr);
    const services = cfg.isEn ? meta.itemsEn : meta.itemsAr;
    const T = cfg.isEn
      ? { name: "Full Name", phone: "Phone", service: "Service", date: "Date", submit: "Confirm Booking", list: "Saved Bookings", empty: "No bookings yet." }
      : { name: "الاسم الكامل", phone: "رقم الهاتف", service: "الخدمة", date: "التاريخ والوقت", submit: "تأكيد الحجز", list: "الحجوزات المحفوظة", empty: "لا توجد حجوزات بعد." };

    const body = [
      '<header><div class="brand"><span class="dot"></span><span>' + cfg.name + "</span></div></header>",
      '<section class="hero"><h1>' + cfg.name + "</h1><p>" + heroSub + "</p></section>",
      '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(290px,1fr))">',
      '<div class="card"><h3>' + T.submit + '</h3>',
      '<input id="bn" placeholder="' + T.name + '">',
      '<input id="bp" placeholder="' + T.phone + '">',
      '<select id="bs">' + services.map(s => "<option>" + s.n + " (" + s.p + " " + cfg.currency + ")</option>").join("") + "</select>",
      '<input id="bd" type="datetime-local">',
      '<button class="btn" onclick="book()">' + T.submit + "</button></div>",
      '<div class="card"><h3>' + T.list + '</h3><div id="bl"></div></div></div>',
    ].join("\n");

    const js = [
      "let list = JSON.parse(localStorage.getItem('nox_book_" + meta.id + "') || '[]');",
      "function render(){ bl.innerHTML = list.map((b,i)=>`<div class=\"row\"><div><b>${b.n}</b><div class=\"muted\">${b.s} • ${b.d}</div></div><button class=\"btn alt\" onclick=\"list.splice(${i},1);save()\">✕</button></div>`).join('') || '<p class=\"muted\">" + T.empty + "</p>'; }",
      "function save(){ localStorage.setItem('nox_book_" + meta.id + "', JSON.stringify(list)); render(); }",
      "function book(){ if(!bn.value.trim()||!bp.value.trim())return; list.unshift({n:bn.value.trim(),p:bp.value.trim(),s:bs.value,d:bd.value||'ASAP'}); bn.value=''; bp.value=''; save(); }",
      "render();",
    ].join("\n");

    return wrapPage(cfg, body, js);
  }

  function buildDashboardApp(cfg) {
    const T = cfg.isEn
      ? { orders: "Orders", rev: "Revenue", users: "Customers", add: "Add Order", search: "Filter orders...", cust: "Customer", amt: "Amount", status: "Status" }
      : { orders: "الطلبات", rev: "المبيعات", users: "العملاء", add: "إضافة طلب", search: "ابحث عن طلب...", cust: "العميل", amt: "المبلغ", status: "الحالة" };

    const body = [
      '<header><div class="brand"><span class="dot"></span><span>' + cfg.name + '</span></div><button class="btn" onclick="addOrder()">+ ' + T.add + "</button></header>",
      '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr));margin-bottom:16px">',
      '<div class="card"><span class="muted">' + T.orders + '</span><b style="font-size:26px" id="k1">0</b></div>',
      '<div class="card"><span class="muted">' + T.rev + '</span><b style="font-size:26px;color:var(--primary)" id="k2">0</b></div>',
      '<div class="card"><span class="muted">' + T.users + '</span><b style="font-size:26px;color:var(--accent)" id="k3">128</b></div></div>',
      '<div class="bar"><input id="q" placeholder="' + T.search + '" oninput="draw()" style="flex:1"></div>',
      '<div class="card" id="rows"></div>',
    ].join("\n");

    const js = [
      "const CUR = " + JSON.stringify(cfg.currency) + ";",
      "let data = JSON.parse(localStorage.getItem('nox_dash_orders') || JSON.stringify([{id:101,c:'Ali',a:45,s:'Paid'},{id:102,c:'Sara',a:90,s:'Pending'},{id:103,c:'Omar',a:30,s:'Paid'}]));",
      "function save(){ localStorage.setItem('nox_dash_orders', JSON.stringify(data)); draw(); }",
      "function draw(){ const f=q.value.toLowerCase(); const vis=data.filter(x=>x.c.toLowerCase().includes(f)||String(x.id).includes(f)); k1.textContent=data.length; k2.textContent=data.reduce((s,x)=>s+x.a,0).toLocaleString()+' '+CUR; rows.innerHTML = vis.map(x=>`<div class=\"row\"><div><b>#${x.id} — ${x.c}</b><div class=\"muted\">${x.a.toLocaleString()} ${CUR}</div></div><div style=\"display:flex;gap:8px\"><button class=\"btn alt\" onclick=\"toggle(${x.id})\">${x.s}</button><button class=\"btn alt\" onclick=\"del(${x.id})\">✕</button></div></div>`).join(''); }",
      "function addOrder(){ const c=prompt('" + T.cust + ":'); const a=Number(prompt('" + T.amt + ":')||0); if(!c||a<=0)return; data.unshift({id:Math.floor(200+Math.random()*700),c,a,s:'Pending'}); save(); }",
      "function toggle(id){ const it=data.find(x=>x.id===id); if(it) it.s = it.s==='Paid'?'Pending':'Paid'; save(); }",
      "function del(id){ data=data.filter(x=>x.id!==id); save(); }",
      "draw();",
    ].join("\n");

    return wrapPage(cfg, body, js);
  }

  function buildPosApp(cfg) {
    const T = cfg.isEn
      ? { item: "Item name", price: "Price", add: "Add Line", disc: "Discount %", total: "Net Total", print: "Print Invoice", clear: "Clear" }
      : { item: "اسم المادة", price: "السعر", add: "إضافة للفاتورة", disc: "الخصم %", total: "الصافي", print: "طباعة الفاتورة", clear: "تفريغ" };

    const body = [
      '<header><div class="brand"><span class="dot"></span><span>' + cfg.name + ' — POS</span></div><button class="btn" onclick="window.print()">' + T.print + "</button></header>",
      '<div class="bar"><input id="inm" placeholder="' + T.item + '" style="flex:2"><input id="ipr" type="number" placeholder="' + T.price + '" style="flex:1"><button class="btn" onclick="add()">' + T.add + "</button></div>",
      '<div class="card"><div id="lines"></div><div class="row" style="border:0;margin-top:10px"><span>' + T.disc + '</span><input id="dsc" type="number" value="0" min="0" max="100" oninput="draw()" style="width:90px"></div><div class="price" id="net"></div><button class="btn alt" style="margin-top:10px" onclick="items=[];draw()">' + T.clear + "</button></div>",
    ].join("\n");

    const js = [
      "const CUR = " + JSON.stringify(cfg.currency) + ";",
      "let items = [];",
      "function add(){ const n=inm.value.trim(), p=Number(ipr.value); if(!n||p<=0)return; items.push({n,p}); inm.value=''; ipr.value=''; draw(); }",
      "function draw(){ lines.innerHTML = items.map((x,i)=>`<div class=\"row\"><span>${x.n}</span><div><b>${x.p.toLocaleString()} ${CUR}</b> <button class=\"btn alt\" onclick=\"items.splice(${i},1);draw()\">✕</button></div></div>`).join(''); const sub=items.reduce((s,x)=>s+x.p,0); const d=Math.min(100,Math.max(0,Number(dsc.value)||0)); const fin=sub*(1-d/100); net.textContent='" + T.total + ": '+fin.toLocaleString()+' '+CUR; }",
      "draw();",
    ].join("\n");

    return wrapPage(cfg, body, js);
  }

  function buildKanbanApp(cfg) {
    const T = cfg.isEn
      ? { placeholder: "New task...", add: "Add", todo: "To Do", prog: "In Progress", done: "Done" }
      : { placeholder: "مهمة جديدة...", add: "إضافة", todo: "قيد الانتظار", prog: "قيد التنفيذ", done: "مكتملة" };

    const body = [
      '<header><div class="brand"><span class="dot"></span><span>' + cfg.name + "</span></div></header>",
      '<div class="bar"><input id="ti" placeholder="' + T.placeholder + '" style="flex:1"><button class="btn" onclick="addTask()">' + T.add + "</button></div>",
      '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">',
      '<div class="card"><h3>' + T.todo + '</h3><div id="c0"></div></div>',
      '<div class="card"><h3>' + T.prog + '</h3><div id="c1"></div></div>',
      '<div class="card"><h3>' + T.done + '</h3><div id="c2"></div></div></div>',
    ].join("\n");

    const js = [
      "let tasks = JSON.parse(localStorage.getItem('nox_kanban') || '[]');",
      "function save(){ localStorage.setItem('nox_kanban', JSON.stringify(tasks)); draw(); }",
      "function addTask(){ const t=ti.value.trim(); if(!t)return; tasks.push({id:Date.now(),t,col:0}); ti.value=''; save(); }",
      "function move(id,dir){ const x=tasks.find(k=>k.id===id); if(x){ x.col=Math.max(0,Math.min(2,x.col+dir)); save(); } }",
      "function draw(){ [c0,c1,c2].forEach((el,i)=>{ el.innerHTML = tasks.filter(x=>x.col===i).map(x=>`<div class=\"row\" style=\"flex-direction:column;align-items:stretch\"><span>${x.t}</span><div style=\"display:flex;gap:6px;margin-top:6px\"><button class=\"btn alt\" onclick=\"move(${x.id},-1)\">◀</button><button class=\"btn alt\" onclick=\"move(${x.id},1)\">▶</button><button class=\"btn alt\" onclick=\"tasks=tasks.filter(k=>k.id!==${x.id});save()\">✕</button></div></div>`).join(''); }); }",
      "draw();",
    ].join("\n");

    return wrapPage(cfg, body, js);
  }

  const APPS = [
    {
      id: "restaurant",
      triggers: ["مطعم", "كافيه", "منيو", "restaurant", "cafe", "menu"],
      arName: "مطعم وكافيه نوكس", enName: "NOX Restaurant", primary: "#f97316", accent: "#ef4444",
      kind: "store",
      subAr: "أشهى المأكولات والمشروبات مع طلب فوري وسلة تفاعلية.",
      subEn: "Fresh dishes and drinks with instant interactive ordering.",
      catsAr: ["مشاوي", "برغر وبيتزا", "مشروبات", "حلويات"],
      catsEn: ["Grill", "Burgers & Pizza", "Drinks", "Desserts"],
      itemsAr: [
        { id: 1, n: "كباب عراقي (نفر)", c: "مشاوي", p: 12000, d: "مشوي على الفحم مع خبز تنور" },
        { id: 2, n: "تكة لحم", c: "مشاوي", p: 14000, d: "تتبيلة خاصة وسلطة طازجة" },
        { id: 3, n: "بيتزا بيبروني", c: "برغر وبيتزا", p: 10000, d: "عجينة مقرمشة وجبنة موزاريلا" },
        { id: 4, n: "موهيتو ليمون نعناع", c: "مشروبات", p: 3000, d: "منعش وبارد" },
        { id: 5, n: "كنافة بالقشطة", c: "حلويات", p: 5000, d: "مقدمة ساخنة مع فستق" },
      ],
      itemsEn: [
        { id: 1, n: "Grilled Kebab", c: "Grill", p: 14, d: "Charcoal-grilled with fresh bread" },
        { id: 2, n: "Classic Smash Burger", c: "Burgers & Pizza", p: 10, d: "Double patty with melted cheese" },
        { id: 3, n: "Pepperoni Pizza", c: "Burgers & Pizza", p: 12, d: "Crispy crust and mozzarella" },
        { id: 4, n: "Mint Lemonade", c: "Drinks", p: 4, d: "Freshly squeezed" },
      ],
    },
    {
      id: "perfume",
      triggers: ["عطورات", "عطور", "عطر", "perfume", "fragrance"],
      arName: "دار العطور الفاخرة", enName: "NOX Perfumes", primary: "#d4af37", accent: "#8b5cf6",
      kind: "store",
      subAr: "تشكيلة عطور شرقية وفرنسية بثبات عالٍ وتغليف هدايا.",
      subEn: "Luxury oriental & French fragrances crafted to last.",
      catsAr: ["رجالي", "نسائي", "للجنسين", "بخور وعود"],
      catsEn: ["Men", "Women", "Unisex", "Oud"],
      itemsAr: [
        { id: 1, n: "عود ملكي 100ml", c: "بخور وعود", p: 45000, d: "فخامة العود والعنبر" },
        { id: 2, n: "سوفاج كلاسيك 100ml", c: "رجالي", p: 35000, d: "منعش وخشبي" },
        { id: 3, n: "فانيليا روز 50ml", c: "نسائي", p: 28000, d: "ناعم يدوم طويلاً" },
        { id: 4, n: "مسك أبيض صافي", c: "للجنسين", p: 20000, d: "رائحة نظافة وهدوء" },
      ],
      itemsEn: [
        { id: 1, n: "Royal Oud 100ml", c: "Oud", p: 65, d: "Rich agarwood and amber" },
        { id: 2, n: "Midnight Bergamot", c: "Men", p: 50, d: "Fresh woody signature" },
        { id: 3, n: "Velvet Rose 50ml", c: "Women", p: 45, d: "Floral vanilla blend" },
      ],
    },
    {
      id: "clothing",
      triggers: ["ملابس", "ازياء", "بوتيك", "clothing", "fashion", "store apparel"],
      arName: "متجر الأزياء العصري", enName: "NOX Fashion", primary: "#ec4899", accent: "#6366f1",
      kind: "store",
      subAr: "أحدث موديلات الملابس بمقاسات متعددة وشحن سريع.",
      subEn: "Modern streetwear and essentials with fast shipping.",
      catsAr: ["تيشيرتات", "هوديز", "بناطيل", "أحذية"],
      catsEn: ["T-Shirts", "Hoodies", "Pants", "Shoes"],
      itemsAr: [
        { id: 1, n: "هودي أوفرسايز أسود", c: "هوديز", p: 25000, d: "قطن 100% مقاسات S–XL" },
        { id: 2, n: "تيشيرت كاجوال قطن", c: "تيشيرتات", p: 12000, d: "خامة باردة ومريحة" },
        { id: 3, n: "بنطال كارغو", c: "بناطيل", p: 22000, d: "تصميم عصري عملي" },
      ],
      itemsEn: [
        { id: 1, n: "Oversized Hoodie", c: "Hoodies", p: 38, d: "100% heavy cotton" },
        { id: 2, n: "Essential Tee", c: "T-Shirts", p: 18, d: "Relaxed fit" },
        { id: 3, n: "Cargo Pants", c: "Pants", p: 35, d: "Utility pockets" },
      ],
    },
    {
      id: "electronics",
      triggers: ["الكترونيات", "موبايلات", "كمبيوتر", "electronics", "tech store"],
      arName: "متجر التقنية والإلكترونيات", enName: "NOX Tech Store", primary: "#3b82f6", accent: "#06b6d4",
      kind: "store",
      subAr: "أحدث الهواتف والإكسسوارات وقطع الجيمنج مع ضمان.",
      subEn: "Latest gadgets, gaming gear, and accessories with warranty.",
      catsAr: ["سماعات", "كيبورد وماوس", "شواحن", "شاشات"],
      catsEn: ["Audio", "Peripherals", "Chargers", "Monitors"],
      itemsAr: [
        { id: 1, n: "كيبورد ميكانيكي RGB", c: "كيبورد وماوس", p: 55000, d: "سويتشات سريعة للألعاب" },
        { id: 2, n: "ماوس لاسلكي خفيف", c: "كيبورد وماوس", p: 35000, d: "دقة عالية وبطارية طويلة" },
        { id: 3, n: "سماعة جيمنج 7.1", c: "سماعات", p: 45000, d: "صوت محيطي ومايك عازل" },
      ],
      itemsEn: [
        { id: 1, n: "Mechanical Keyboard RGB", c: "Peripherals", p: 79, d: "Hot-swappable switches" },
        { id: 2, n: "Wireless Gaming Mouse", c: "Peripherals", p: 49, d: "Ultra-lightweight sensor" },
      ],
    },
    {
      id: "clinic",
      triggers: ["عياده", "اسنان", "مركز طبي", "clinic", "dental", "doctor"],
      arName: "عيادة نوكس الطبية", enName: "NOX Medical Clinic", primary: "#14b8a6", accent: "#3b82f6",
      kind: "booking",
      subAr: "احجز موعدك الطبي إلكترونياً خلال ثوانٍ.",
      subEn: "Book your medical appointment online in seconds.",
      itemsAr: [
        { n: "كشفية واستشارة عامة", p: 25000 },
        { n: "تنظيف وتبييض أسنان", p: 50000 },
        { n: "فحص شامل ومختبر", p: 40000 },
      ],
      itemsEn: [
        { n: "General Consultation", p: 35 },
        { n: "Dental Cleaning", p: 60 },
      ],
    },
    {
      id: "salon",
      triggers: ["صالون", "حلاقه", "تجميل", "salon", "barber"],
      arName: "صالون ستايل", enName: "Style Lounge Salon", primary: "#a16207", accent: "#d4af37",
      kind: "booking",
      subAr: "خدمات عناية متكاملة — احجز وقتك بدون انتظار.",
      subEn: "Grooming & styling appointments with zero waiting.",
      itemsAr: [
        { n: "قص شعر عصري", p: 10000 },
        { n: "تحديد لحية وتبخير", p: 8000 },
        { n: "باكج عناية كامل", p: 25000 },
      ],
      itemsEn: [
        { n: "Modern Haircut", p: 20 },
        { n: "Beard Trim", p: 12 },
      ],
    },
    {
      id: "gym",
      triggers: ["جيم", "صاله رياضيه", "لياقه", "gym", "fitness"],
      arName: "نادي نوكس الرياضي", enName: "NOX Fitness Club", primary: "#22c55e", accent: "#06b6d4",
      kind: "booking",
      subAr: "خطط تدريب احترافية ومعدات حديثة — اشترك الآن.",
      subEn: "Pro equipment and coaching plans — reserve your trial.",
      itemsAr: [
        { n: "اشتراك شهري", p: 40000 },
        { n: "اشتراك 3 أشهر", p: 100000 },
        { n: "تدريب شخصي (10 حصص)", p: 120000 },
      ],
      itemsEn: [
        { n: "Monthly Pass", p: 45 },
        { n: "Personal Coaching", p: 150 },
      ],
    },
    {
      id: "realestate",
      triggers: ["عقارات", "شقق", "بيوت", "real estate", "property"],
      arName: "نوكس للعقارات", enName: "NOX Real Estate", primary: "#06b6d4", accent: "#3b82f6",
      kind: "store",
      subAr: "أفضل عروض البيع والإيجار مع تفاصيل واضحة.",
      subEn: "Curated homes and apartments for sale and rent.",
      catsAr: ["بيع", "إيجار", "أراضي"],
      catsEn: ["Buy", "Rent", "Land"],
      itemsAr: [
        { id: 1, n: "شقة 3 غرف — المنصور", c: "إيجار", p: 900000, d: "تشطيب حديث وموقف خاص" },
        { id: 2, n: "بيت 200م — طابقين", c: "بيع", p: 320000000, d: "موقع هادئ وقريب على الخدمات" },
      ],
      itemsEn: [
        { id: 1, n: "3BR Apartment Downtown", c: "Rent", p: 1200, d: "Modern finish & parking" },
        { id: 2, n: "Family Villa 250m²", c: "Buy", p: 280000, d: "Private garden" },
      ],
    },
    {
      id: "car_rental",
      triggers: ["سيارات", "تاجير سيارات", "معرض سيارات", "car rental", "cars"],
      arName: "معرض نوكس للسيارات", enName: "NOX Motors", primary: "#ef4444", accent: "#64748b",
      kind: "booking",
      subAr: "اختر سيارتك واحجزها بسرعة وأسعار شفافة.",
      subEn: "Pick your car and reserve with transparent pricing.",
      itemsAr: [
        { n: "سيدان اقتصادية (يوم)", p: 45000 },
        { n: "دفع رباعي SUV (يوم)", p: 90000 },
        { n: "سيارة فخمة (يوم)", p: 180000 },
      ],
      itemsEn: [
        { n: "Economy Sedan / day", p: 45 },
        { n: "SUV / day", p: 85 },
      ],
    },
    {
      id: "dashboard",
      triggers: ["لوحه تحكم", "داشبورد", "اداره طلبات", "dashboard", "admin panel"],
      arName: "لوحة تحكم الأعمال", enName: "NOX Admin Dashboard", primary: "#3b82f6", accent: "#8b5cf6",
      kind: "dashboard",
    },
    {
      id: "pos_invoice",
      triggers: ["كاشير", "فواتير", "نقطه بيع", "pos", "invoice"],
      arName: "نظام الكاشير والفواتير", enName: "NOX POS", primary: "#22c55e", accent: "#3b82f6",
      kind: "pos",
    },
    {
      id: "kanban_app",
      triggers: ["كانبان", "اداره مهام", "مشاريع", "kanban", "tasks app"],
      arName: "لوحة مهام Kanban", enName: "NOX Kanban", primary: "#8b5cf6", accent: "#06b6d4",
      kind: "kanban",
    },
  ];

  function renderApp(app, rawText) {
    const cfg = parseConfig(rawText, app.arName, app.enName, app.primary, app.accent);
    let html = "";
    if (app.kind === "store") html = buildStoreApp(cfg, app);
    else if (app.kind === "booking") html = buildBookingApp(cfg, app);
    else if (app.kind === "dashboard") html = buildDashboardApp(cfg);
    else if (app.kind === "pos") html = buildPosApp(cfg);
    else if (app.kind === "kanban") html = buildKanbanApp(cfg);

    const summary = [
      "🌐 تطبيق **" + cfg.name + "** — جاهز للتشغيل المباشر (HTML/CSS/JS في ملف واحد)",
      "الألوان: `" + cfg.primary + "` + `" + cfg.accent + "` | الوضع: `" + (cfg.isLight ? "فاتح" : "داكن") + "` | الاتجاه: `" + cfg.dir.toUpperCase() + "` | العملة: `" + cfg.currency + "`",
      "```html",
      html,
      "```",
      "تقدر تغير أي شيء بنفس الأمر مثل: `موقع مطعم اسمه ليالي بغداد لونه احمر واخضر عمله دولار` أو `متجر عطورات بالانجليزي اسود وذهبي`.",
    ].join("\n");

    return { text: summary };
  }

  window.NOX_WEBMASTER_COUNT = APPS.length;

  window.NOX_WEBMASTER = function (rawText) {
    const q = norm(rawText);
    if (!q) return null;

    if (/^(?:اوامر مواقع|اوامر ويب|تطبيقات ويب|قايمه المواقع|webmaster)$/.test(q)) {
      const list = [
        "مولد تطبيقات الويب التفاعلية — webmaster.js (" + APPS.length + " نوع):",
        "1) مطعم / كافيه (منيو + سلة + بحث)",
        "2) متجر عطورات فاخرة",
        "3) متجر ملابس وأزياء",
        "4) متجر إلكترونيات وموبايلات",
        "5) عيادة / مركز طبي (حجوزات)",
        "6) صالون حلاقة وتجميل (حجوزات)",
        "7) صالة رياضية / جيم",
        "8) موقع عقارات (بيع/إيجار)",
        "9) معرض / تأجير سيارات",
        "10) لوحة تحكم إدارية Dashboard",
        "11) نظام كاشير وفواتير POS",
        "12) لوحة مهام Kanban",
        "",
        "💡 خصص أي موقع مباشرة من كلامك:",
        "- `موقع مطعم اسمه ليالي بغداد لون احمر واخضر`",
        "- `متجر عطورات اسود وذهبي عمله دولار`",
        "- `موقع عياده اسنان بالانجليزي ازرق وابيض`",
        "- `لوحه تحكم لون بنفسجي واسود`",
      ];
      return { text: list.join("\n") };
    }

    // Only trigger when user clearly wants a website/store/app OR mentions a known app keyword
    const hasWebIntent = /(?:موقع|متجر|تطبيق|صفحه|نظام|منيو|لوحه|داشبورد|كاشير|كانبان|فواتير|website|store|app|menu|dashboard|pos|kanban)/.test(q);
    for (let i = 0; i < APPS.length; i++) {
      const app = APPS[i];
      for (let j = 0; j < app.triggers.length; j++) {
        if (q.indexOf(app.triggers[j]) !== -1) {
          // Avoid hijacking Discord dashboard queries
          if (app.id === "dashboard" && /(?:ديسكورد|discord|بوت)/.test(q)) continue;
          if (hasWebIntent || app.triggers[j].length >= 4) {
            return renderApp(app, rawText);
          }
        }
      }
    }

    return null;
  };
})();