/*!
 * NOX AI — Pure Real-World Web Apps & UI Systems (web_components.js v1.0)
 * ZERO math | ZERO trivia | 100% practical runnable HTML/CSS/JS apps & UI systems
 *
 * Hook in app.js (place above window.NOX_BUILD):
 *   if (typeof window.NOX_WEB === 'function') {
 *     const web = window.NOX_WEB(text);
 *     if (web) return web;
 *   }
 */
(function (root) {
  'use strict';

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

  const APPS = [
    {
      keys: ['لوحه تحكم', 'ادمن', 'dashboard', 'admin panel', 'لوحه اداره'],
      title: 'لوحة تحكم إدارية (Admin Dashboard) كاملة مع بحث وترتيب وتصدير CSV',
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Admin Dashboard</title>
<style>
  *{box-sizing:border-box;font-family:system-ui,sans-serif}
  body{margin:0;background:#0b1120;color:#f1f5f9;display:grid;grid-template-columns:220px 1fr;min-height:100vh}
  aside{background:#111827;padding:20px;border-left:1px solid #1e293b}
  aside h2{margin:0 0 20px;font-size:18px;color:#60a5fa}
  aside a{display:block;padding:10px 12px;border-radius:10px;color:#cbd5e1;text-decoration:none;margin-bottom:6px;cursor:pointer}
  aside a.active,aside a:hover{background:#1e293b;color:#fff}
  main{padding:24px;min-width:0}
  .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:20px}
  .kpi{background:#111827;border:1px solid #1e293b;padding:16px;border-radius:14px}
  .kpi small{color:#94a3b8}.kpi b{display:block;font-size:26px;margin-top:6px;color:#38bdf8}
  .toolbar{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px}
  input{flex:1;min-width:180px;padding:10px 12px;border-radius:10px;border:1px solid #334155;background:#111827;color:#fff}
  button{padding:10px 16px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer}
  .table-wrap{overflow-x:auto;background:#111827;border:1px solid #1e293b;border-radius:14px}
  table{width:100%;border-collapse:collapse;min-width:480px}
  th,td{padding:12px 14px;text-align:right;border-bottom:1px solid #1e293b}
  th{color:#94a3b8;cursor:pointer;user-select:none}
  .badge{padding:4px 10px;border-radius:99px;font-size:12px;font-weight:600}
  .ok{background:#064e3b;color:#34d399}.wait{background:#78350f;color:#fbbf24}
  @media(max-width:720px){body{grid-template-columns:1fr}aside{display:flex;gap:8px;overflow-x:auto;padding:12px;border-left:0;border-bottom:1px solid #1e293b}aside h2{display:none}}
</style></head><body>
<aside>
  <h2>⚡ NOX Admin</h2>
  <a class="active">الرئيسية</a><a>الطلبات</a><a>المستخدمين</a><a>الإعدادات</a>
</aside>
<main>
  <div class="kpis">
    <div class="kpi"><small>إجمالي المبيعات</small><b id="kSales">$0</b></div>
    <div class="kpi"><small>عدد الطلبات</small><b id="kOrders">0</b></div>
    <div class="kpi"><small>الطلبات المكتملة</small><b id="kDone">0</b></div>
  </div>
  <div class="toolbar">
    <input id="q" placeholder="ابحث باسم العميل أو الحالة..." oninput="render()">
    <button onclick="exportCsv()">⬇ تصدير CSV</button>
  </div>
  <div class="table-wrap"><table>
    <thead><tr><th onclick="sortBy('id')">#</th><th onclick="sortBy('name')">العميل</th><th onclick="sortBy('item')">المنتج</th><th onclick="sortBy('price')">السعر</th><th onclick="sortBy('status')">الحالة</th></tr></thead>
    <tbody id="tb"></tbody>
  </table></div>
</main>
<script>
  let rows=[
    {id:101,name:'علي حسن',item:'كيبورد ميكانيكي',price:65,status:'مكتمل'},
    {id:102,name:'نور أحمد',item:'ماوس لاسلكي',price:40,status:'قيد الانتظار'},
    {id:103,name:'مصطفى كريم',item:'شاشة 27 بوصة',price:280,status:'مكتمل'},
    {id:104,name:'سارة علي',item:'سماعة رأس',price:95,status:'قيد الانتظار'},
    {id:105,name:'حسين جواد',item:'مايكروفون USB',price:110,status:'مكتمل'}
  ];
  let asc=true;
  function sortBy(k){asc=!asc;rows.sort((a,b)=>a[k]>b[k]?(asc?1:-1):(asc?-1:1));render();}
  function exportCsv(){
    const csv=['ID,Name,Item,Price,Status',...rows.map(r=>[r.id,r.name,r.item,r.price,r.status].join(','))].join('\\n');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='orders.csv';a.click();
  }
  function render(){
    const kw=q.value.trim().toLowerCase();
    const list=rows.filter(r=>!kw||r.name.toLowerCase().includes(kw)||r.status.includes(kw)||r.item.toLowerCase().includes(kw));
    kSales.textContent='$'+rows.reduce((s,r)=>s+r.price,0);
    kOrders.textContent=rows.length;
    kDone.textContent=rows.filter(r=>r.status==='مكتمل').length;
    tb.innerHTML=list.map(r=>'<tr><td>'+r.id+'</td><td>'+r.name+'</td><td>'+r.item+'</td><td>$'+r.price+'</td><td><span class="badge '+(r.status==='مكتمل'?'ok':'wait')+'">'+r.status+'</span></td></tr>').join('');
  }
  render();
</script></body></html>`
    },

    {
      keys: ['متجر كامل', 'ecommerce', 'متجر الكتروني', 'سله تسوق', 'shop ui'],
      title: 'متجر إلكتروني كامل (بحث + فلتر تصنيفات + سلة تسوق + حفظ)',
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>NOX Store</title>
<style>
  *{box-sizing:border-box;font-family:system-ui,sans-serif}
  body{margin:0;background:#0f172a;color:#f8fafc;padding-bottom:60px}
  header{position:sticky;top:0;background:#111827ee;backdrop-filter:blur(10px);padding:14px 20px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;z-index:10}
  .cart-btn{background:#3b82f6;color:#fff;border:0;padding:8px 16px;border-radius:10px;font-weight:700;cursor:pointer}
  .filters{display:flex;gap:8px;padding:16px 20px;flex-wrap:wrap;align-items:center}
  .filters button{background:#1e293b;color:#cbd5e1;border:1px solid #334155;padding:7px 14px;border-radius:99px;cursor:pointer}
  .filters button.on{background:#3b82f6;color:#fff;border-color:#3b82f6}
  .filters input{flex:1;min-width:180px;padding:8px 12px;border-radius:10px;border:1px solid #334155;background:#111827;color:#fff}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;padding:0 20px}
  .card{background:#1e293b;border:1px solid #334155;border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:8px}
  .emoji{font-size:44px;text-align:center;background:#0f172a;padding:18px;border-radius:12px}
  .price{color:#34d399;font-size:19px;font-weight:800}
  .card button{margin-top:auto;padding:10px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer}
  dialog{background:#1e293b;color:#fff;border:1px solid #334155;border-radius:16px;padding:20px;width:min(400px,92vw)}
  dialog::backdrop{background:#000a}
  .ci{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #334155}
</style></head><body>
<header><strong>🛒 متجر NOX</strong><button class="cart-btn" onclick="openCart()">السلة (<span id="cnt">0</span>)</button></header>
<div class="filters" id="flt">
  <button class="on" onclick="setCat('الكل',this)">الكل</button>
  <button onclick="setCat('إلكترونيات',this)">إلكترونيات</button>
  <button onclick="setCat('ألعاب',this)">ألعاب</button>
  <button onclick="setCat('اكسسوارات',this)">اكسسوارات</button>
  <input id="srch" placeholder="ابحث عن منتج..." oninput="render()">
</div>
<div class="grid" id="grid"></div>
<dialog id="dlg"><h3>🛒 سلة التسوق</h3><div id="citems"></div><p>الإجمالي: <b id="tot">$0</b></p>
<div style="display:flex;gap:8px"><button class="cart-btn" style="flex:1" onclick="checkout()">إتمام الطلب</button><button class="cart-btn" style="background:#475569" onclick="dlg.close()">إغلاق</button></div></dialog>
<script>
  const PRODUCTS=[
    {id:1,name:'كيبورد ميكانيكي RGB',cat:'إلكترونيات',price:59,icon:'⌨️'},
    {id:2,name:'ماوس ألعاب خفيف',cat:'ألعاب',price:39,icon:'🖱️'},
    {id:3,name:'سماعة محيطية',cat:'ألعاب',price:75,icon:'🎧'},
    {id:4,name:'ستاند لابتوب ألمنيوم',cat:'اكسسوارات',price:28,icon:'💻'},
    {id:5,name:'شاشة 144Hz',cat:'إلكترونيات',price:240,icon:'🖥️'},
    {id:6,name:'ذراع تحكم لاسلكية',cat:'ألعاب',price:55,icon:'🎮'}
  ];
  let cat='الكل', cart=JSON.parse(localStorage.getItem('nox_cart')||'[]');
  function setCat(c,b){cat=c;document.querySelectorAll('#flt button').forEach(x=>x.classList.remove('on'));b.classList.add('on');render();}
  function add(id){cart.push(PRODUCTS.find(p=>p.id===id));localStorage.setItem('nox_cart',JSON.stringify(cart));cnt.textContent=cart.length;}
  function openCart(){
    citems.innerHTML=cart.length?cart.map((x,i)=>'<div class="ci"><span>'+x.name+' ($'+x.price+')</span><button style="background:#ef4444;border:0;color:#fff;border-radius:6px;padding:3px 8px;cursor:pointer" onclick="cart.splice('+i+',1);localStorage.setItem(\\'nox_cart\\',JSON.stringify(cart));cnt.textContent=cart.length;openCart()">✕</button></div>').join(''):'<p>السلة فارغة</p>';
    tot.textContent='$'+cart.reduce((s,x)=>s+x.price,0);
    if(!dlg.open)dlg.showModal();
  }
  function checkout(){if(!cart.length)return;alert('تم تأكيد طلبك بمبلغ $'+cart.reduce((s,x)=>s+x.price,0)+'! 🎉');cart=[];localStorage.setItem('nox_cart','[]');cnt.textContent='0';dlg.close();}
  function render(){
    cnt.textContent=cart.length;
    const kw=srch.value.trim().toLowerCase();
    const list=PRODUCTS.filter(p=>(cat==='الكل'||p.cat===cat)&&(!kw||p.name.toLowerCase().includes(kw)));
    grid.innerHTML=list.map(p=>'<div class="card"><div class="emoji">'+p.icon+'</div><b>'+p.name+'</b><span class="price">$'+p.price+'</span><button onclick="add('+p.id+')">إضافة للسلة</button></div>').join('');
  }
  render();
</script></body></html>`
    },

    {
      keys: ['تطبيق ملاحظات', 'notes app', 'مفكره', 'ملاحظات ملونه'],
      title: 'تطبيق ملاحظات كامل (إنشاء + تثبيت + ألوان + بحث + حفظ تلقائي)',
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>NOX Notes</title>
<style>
  *{box-sizing:border-box;font-family:system-ui,sans-serif}
  body{margin:0;background:#0f172a;color:#fff;padding:20px}
  .wrap{max-width:780px;margin:auto}
  .box{background:#1e293b;padding:16px;border-radius:14px;display:grid;gap:10px;margin-bottom:16px}
  input,textarea{width:100%;padding:10px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#fff}
  .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
  .dot{width:26px;height:26px;border-radius:50%;cursor:pointer;border:2px solid transparent}
  .dot.on{border-color:#fff;transform:scale(1.12)}
  button{padding:9px 16px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
  .note{padding:14px;border-radius:14px;color:#0f172a;display:flex;flex-direction:column;gap:8px}
  .note p{margin:0;white-space:pre-wrap;line-height:1.5;font-size:14px}
  .actions{margin-top:auto;display:flex;gap:6px}
  .actions button{padding:4px 10px;font-size:12px;background:#0002;color:#0f172a}
</style></head><body>
<div class="wrap">
  <h2>📝 ملاحظاتي</h2>
  <div class="box">
    <input id="title" placeholder="عنوان الملاحظة...">
    <textarea id="body" rows="3" placeholder="اكتب تفاصيل ملاحظتك..."></textarea>
    <div class="row">
      <div class="dot on" style="background:#fde047" onclick="pick('#fde047',this)"></div>
      <div class="dot" style="background:#86efac" onclick="pick('#86efac',this)"></div>
      <div class="dot" style="background:#93c5fd" onclick="pick('#93c5fd',this)"></div>
      <div class="dot" style="background:#f9a8d4" onclick="pick('#f9a8d4',this)"></div>
      <button onclick="saveNote()">حفظ الملاحظة</button>
      <input id="srch" placeholder="بحث..." style="flex:1;min-width:140px" oninput="render()">
    </div>
  </div>
  <div class="grid" id="grid"></div>
</div>
<script>
  let color='#fde047', notes=JSON.parse(localStorage.getItem('nox_notes')||'[]');
  function pick(c,el){color=c;document.querySelectorAll('.dot').forEach(d=>d.classList.remove('on'));el.classList.add('on');}
  function sync(){localStorage.setItem('nox_notes',JSON.stringify(notes));render();}
  function saveNote(){
    if(!title.value.trim()&&!body.value.trim())return;
    notes.unshift({id:Date.now(),t:title.value.trim()||'بدون عنوان',b:body.value.trim(),c:color,pin:false});
    title.value='';body.value='';sync();
  }
  function togglePin(id){const n=notes.find(x=>x.id===id);if(n){n.pin=!n.pin;sync();}}
  function delNote(id){notes=notes.filter(x=>x.id!==id);sync();}
  function render(){
    const kw=srch.value.trim().toLowerCase();
    const list=[...notes].sort((a,b)=>b.pin-a.pin).filter(n=>!kw||n.t.toLowerCase().includes(kw)||n.b.toLowerCase().includes(kw));
    grid.innerHTML=list.map(n=>'<div class="note" style="background:'+n.c+'"><b>'+(n.pin?'📌 ':'')+n.t+'</b><p>'+n.b.replace(/</g,'&lt;')+'</p><div class="actions"><button onclick="togglePin('+n.id+')">'+(n.pin?'إلغاء تثبيت':'تثبيت')+'</button><button onclick="delNote('+n.id+')">حذف</button></div></div>').join('');
  }
  render();
</script></body></html>`
    },

    {
      keys: ['واجهة تسجيل دخول', 'auth ui', 'login signup', 'تسجيل دخول وانشاء حساب'],
      title: 'واجهة تسجيل دخول وإنشاء حساب كاملة (تبويبات + إظهار كلمة المرور + مؤشر القوة)',
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Auth UI</title>
<style>
  *{box-sizing:border-box;font-family:system-ui,sans-serif}
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(circle at top,#1d4ed855,#0b1120 60%);color:#fff;padding:16px}
  .card{width:min(380px,100%);background:#111827dd;backdrop-filter:blur(12px);border:1px solid #334155;border-radius:18px;padding:24px}
  .tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#0f172a;padding:4px;border-radius:12px;margin-bottom:16px}
  .tabs button{padding:9px;border:0;border-radius:9px;background:transparent;color:#94a3b8;font-weight:700;cursor:pointer}
  .tabs button.on{background:#3b82f6;color:#fff}
  .field{margin-bottom:12px;position:relative}
  input{width:100%;padding:11px 12px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#fff}
  .eye{position:absolute;left:10px;top:9px;background:0;border:0;color:#94a3b8;cursor:pointer;font-size:16px}
  .bar{height:5px;border-radius:99px;background:#1e293b;margin-top:6px;overflow:hidden}
  .bar i{display:block;height:100%;width:0;transition:.25s}
  .submit{width:100%;padding:11px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer;margin-top:6px}
  #msg{margin-top:10px;font-size:13px;text-align:center}
</style></head><body>
<div class="card">
  <div class="tabs">
    <button class="on" onclick="setMode('login',this)">تسجيل الدخول</button>
    <button onclick="setMode('signup',this)">إنشاء حساب</button>
  </div>
  <form onsubmit="submitForm(event)">
    <div class="field" id="nameWrap" style="display:none"><input id="nameInp" placeholder="الاسم الكامل"></div>
    <div class="field"><input id="emailInp" type="email" placeholder="البريد الإلكتروني" required></div>
    <div class="field">
      <input id="pwInp" type="password" placeholder="كلمة المرور" required oninput="checkStrength()">
      <button type="button" class="eye" onclick="pwInp.type=pwInp.type==='password'?'text':'password'">👁</button>
      <div class="bar"><i id="meter"></i></div>
    </div>
    <button class="submit" id="subBtn">دخول</button>
  </form>
  <div id="msg"></div>
</div>
<script>
  let mode='login';
  function setMode(m,b){mode=m;document.querySelectorAll('.tabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');nameWrap.style.display=m==='signup'?'block':'none';subBtn.textContent=m==='signup'?'إنشاء الحساب':'دخول';msg.textContent='';}
  function checkStrength(){
    const v=pwInp.value;let s=0;
    if(v.length>=8)s+=25;if(/[A-Z]/.test(v))s+=25;if(/[0-9]/.test(v))s+=25;if(/[^A-Za-z0-9]/.test(v))s+=25;
    meter.style.width=s+'%';meter.style.background=s<50?'#ef4444':s<75?'#f59e0b':'#10b981';
  }
  function submitForm(e){
    e.preventDefault();
    if(mode==='signup'&&pwInp.value.length<6){msg.style.color='#f87171';msg.textContent='كلمة المرور يجب أن تكون 6 أحرف على الأقل';return;}
    msg.style.color='#34d399';msg.textContent=mode==='signup'?'✅ واجهة صالحة — اربطها بـ Backend / Firebase للحفظ الحقيقي!':'✅ جاهز لإرسال طلب الدخول إلى الـ API!';
  }
</script></body></html>`
    },

    {
      keys: ['مولد الوان', 'palette generator', 'الوان متناسقه'],
      title: 'مولّد لوحات ألوان احترافية (قفل الألوان + نسخ HEX + معاينة تدرج)',
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Palette Generator</title>
<style>
  *{box-sizing:border-box;font-family:system-ui,sans-serif}
  body{margin:0;background:#0f172a;color:#fff;min-height:100vh;display:flex;flex-direction:column}
  header{padding:14px 20px;display:flex;justify-content:space-between;align-items:center;background:#111827}
  button{padding:9px 16px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer}
  .cols{flex:1;display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr))}
  .col{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:24px;gap:10px;cursor:pointer}
  .hex{background:#0006;padding:6px 12px;border-radius:8px;font-family:monospace;font-size:15px}
  .grad{height:56px;border-top:2px solid #0f172a}
</style></head><body>
<header><strong>🎨 مولّد لوحات الألوان</strong><button onclick="gen()">توليد ألوان جديدة (Space)</button></header>
<div class="cols" id="cols"></div>
<div class="grad" id="grad"></div>
<script>
  const slots=Array.from({length:5},()=>({hex:'#3b82f6',lock:false}));
  const rndHex=()=>'#'+Math.floor(Math.random()*16777215).toString(16).padStart(6,'0');
  function gen(){slots.forEach(s=>{if(!s.lock)s.hex=rndHex();});render();}
  function render(){
    cols.innerHTML=slots.map((s,i)=>'<div class="col" style="background:'+s.hex+'" onclick="navigator.clipboard.writeText(\\''+s.hex+'\\')"><div class="hex">'+s.hex.toUpperCase()+'</div><button onclick="event.stopPropagation();slots['+i+'].lock=!slots['+i+'].lock;render()" style="background:#0007">'+(s.lock?'🔒 مقفول':'🔓 قفل')+'</button></div>').join('');
    grad.style.background='linear-gradient(90deg,'+slots.map(s=>s.hex).join(',')+')';
  }
  document.addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();gen();}});
  gen();
</script></body></html>`
    },

    {
      keys: ['لعبة xo ضد الذكاء', 'xo minimax', 'tictactoe ai', 'لعبه xo ذكيه'],
      title: 'لعبة XO ضد خصم ذكاء اصطناعي لا يُهزم (خوارزمية Minimax)',
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>XO AI Minimax</title>
<style>
  *{box-sizing:border-box;font-family:system-ui,sans-serif}
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0f172a;color:#fff}
  .wrap{text-align:center}
  .board{display:grid;grid-template-columns:repeat(3,96px);gap:10px;margin:16px auto}
  .cell{width:96px;height:96px;border-radius:14px;background:#1e293b;border:1px solid #334155;font-size:44px;font-weight:800;color:#60a5fa;cursor:pointer;display:grid;place-items:center}
  .cell.o{color:#f472b6}
  button{padding:10px 20px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer}
</style></head><body>
<div class="wrap">
  <h2 id="st">دورك (X) — حاول تفوز على الذكاء!</h2>
  <div class="board" id="b"></div>
  <button onclick="reset()">إعادة اللعب</button>
</div>
<script>
  const WINS=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  let board=Array(9).fill(''), over=false;
  function win(bd){for(const [a,b,c] of WINS)if(bd[a]&&bd[a]===bd[b]&&bd[a]===bd[c])return bd[a];return bd.every(Boolean)?'draw':null;}
  function minimax(bd,isMax){
    const w=win(bd); if(w==='O')return 10; if(w==='X')return -10; if(w==='draw')return 0;
    let best=isMax?-Infinity:Infinity;
    for(let i=0;i<9;i++){
      if(!bd[i]){bd[i]=isMax?'O':'X';const sc=minimax(bd,!isMax);bd[i]='';best=isMax?Math.max(best,sc):Math.min(best,sc);}
    }
    return best;
  }
  function aiMove(){
    let best=-Infinity,move=-1;
    for(let i=0;i<9;i++){if(!board[i]){board[i]='O';const sc=minimax(board,false);board[i]='';if(sc>best){best=sc;move=i;}}}
    if(move>=0)board[move]='O';
  }
  function clickCell(i){
    if(over||board[i])return;
    board[i]='X';
    let w=win(board);
    if(!w){aiMove();w=win(board);}
    if(w){over=true;st.textContent=w==='draw'?'🤝 تعادل!':'🏆 الفائز: '+w;}
    render();
  }
  function reset(){board=Array(9).fill('');over=false;st.textContent='دورك (X) — حاول تفوز على الذكاء!';render();}
  function render(){b.innerHTML=board.map((v,i)=>'<div class="cell '+(v==='O'?'o':'')+'" onclick="clickCell('+i+')">'+v+'</div>').join('');}
  render();
</script></body></html>`
    },

    {
      keys: ['مشغل موسيقى', 'audio player', 'music player', 'مشغل صوت'],
      title: 'واجهة مشغل صوتيات حديثة (قائمة تشغيل + شريط تقدم + تشغيل/تالي/سابق)',
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Audio Player</title>
<style>
  *{box-sizing:border-box;font-family:system-ui,sans-serif}
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1120;color:#fff;padding:16px}
  .player{width:min(360px,100%);background:#111827;border:1px solid #1e293b;border-radius:20px;padding:22px;text-align:center}
  .cover{height:160px;border-radius:16px;background:linear-gradient(135deg,#2563eb,#9333ea);display:grid;place-items:center;font-size:56px;margin-bottom:14px}
  input[type=range]{width:100%;accent-color:#3b82f6}
  .ctrl{display:flex;justify-content:center;gap:14px;margin:14px 0}
  .ctrl button{width:46px;height:46px;border-radius:50%;border:0;background:#1e293b;color:#fff;font-size:18px;cursor:pointer}
  .ctrl .play{background:#3b82f6;width:54px;height:54px}
  .pl{text-align:right;margin-top:12px;display:grid;gap:6px}
  .tr{padding:8px 10px;border-radius:10px;background:#0f172a;cursor:pointer;font-size:14px}
  .tr.on{border:1px solid #3b82f6;color:#60a5fa}
</style></head><body>
<div class="player">
  <div class="cover" id="cov">🎵</div>
  <h3 id="tn" style="margin:6px 0">مقطع 1</h3>
  <input id="bar" type="range" min="0" max="100" value="0">
  <div class="ctrl">
    <button onclick="go(-1)">⏮</button>
    <button class="play" id="pb" onclick="toggle()">▶</button>
    <button onclick="go(1)">⏭</button>
  </div>
  <div class="pl" id="pl"></div>
</div>
<script>
  const TRACKS=[{name:'نغمة تركيز هادئة',freq:261.6},{name:'إيقاع برمجة ليلي',freq:329.6},{name:'موجة إبداع',freq:392.0}];
  let idx=0, playing=false, timer=null, prog=0, ctx=null, osc=null;
  function stopOsc(){if(osc){try{osc.stop();}catch{}osc=null;}clearInterval(timer);}
  function startOsc(){
    stopOsc();
    ctx=ctx||new AudioContext();
    osc=ctx.createOscillator();const g=ctx.createGain();g.gain.value=0.04;
    osc.frequency.value=TRACKS[idx].freq;osc.connect(g);g.connect(ctx.destination);osc.start();
    timer=setInterval(()=>{prog=(prog+2)%100;bar.value=prog;},300);
  }
  function toggle(){playing=!playing;pb.textContent=playing?'⏸':'▶';playing?startOsc():stopOsc();}
  function go(d){idx=(idx+d+TRACKS.length)%TRACKS.length;prog=0;bar.value=0;render();if(playing)startOsc();}
  function render(){tn.textContent=TRACKS[idx].name;pl.innerHTML=TRACKS.map((t,i)=>'<div class="tr '+(i===idx?'on':'')+'" onclick="idx='+i+';prog=0;render();if(playing)startOsc()">'+(i+1)+'. '+t.name+'</div>').join('');}
  render();
</script></body></html>`
    },

    {
      keys: ['معرض صور', 'gallery', 'lightbox', 'صور مع تكبير'],
      title: 'معرض بطاقات/صور مع نافذة تكبير (Lightbox) وتصنيف',
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Gallery Lightbox</title>
<style>
  *{box-sizing:border-box;font-family:system-ui,sans-serif}
  body{margin:0;background:#0f172a;color:#fff;padding:20px}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px;max-width:900px;margin:auto}
  .tile{height:150px;border-radius:14px;cursor:pointer;display:grid;place-items:center;font-weight:700;font-size:18px;transition:.2s}
  .tile:hover{transform:scale(1.03)}
  dialog{background:#0b1120;border:1px solid #334155;border-radius:16px;padding:18px;color:#fff;text-align:center;width:min(420px,92vw)}
  dialog::backdrop{background:#000b}
  .big{height:240px;border-radius:12px;margin-bottom:12px;display:grid;place-items:center;font-size:28px;font-weight:800}
  button{padding:8px 18px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer}
</style></head><body>
<h2 style="text-align:center">🖼️ معرض الأعمال</h2>
<div class="grid" id="g"></div>
<dialog id="lb"><div class="big" id="big"></div><button onclick="lb.close()">إغلاق</button></dialog>
<script>
  const ITEMS=[
    {t:'تصميم ويب',bg:'linear-gradient(135deg,#2563eb,#06b6d4)'},
    {t:'واجهة موبايل',bg:'linear-gradient(135deg,#7c3aed,#ec4899)'},
    {t:'لعبة 2D',bg:'linear-gradient(135deg,#10b981,#0ea5e9)'},
    {t:'لوحة تحكم',bg:'linear-gradient(135deg,#f59e0b,#ef4444)'},
    {t:'بوت ذكي',bg:'linear-gradient(135deg,#6366f1,#14b8a6)'},
    {t:'تطبيق مهام',bg:'linear-gradient(135deg,#ec4899,#f97316)'}
  ];
  g.innerHTML=ITEMS.map((x,i)=>'<div class="tile" style="background:'+x.bg+'" onclick="openLb('+i+')">'+x.t+'</div>').join('');
  function openLb(i){big.style.background=ITEMS[i].bg;big.textContent=ITEMS[i].t;lb.showModal();}
</script></body></html>`
    },

    {
      keys: ['صفحة هبوط', 'landing page', 'موقع تعريفي', 'saas'],
      title: 'صفحة هبوط عصرية (Landing Page) متجاوبة بالكامل',
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>NOX Landing</title>
<style>
  *{box-sizing:border-box;font-family:system-ui,sans-serif}
  body{margin:0;background:#090d16;color:#f8fafc}
  nav{display:flex;justify-content:space-between;align-items:center;padding:16px 24px;max-width:1080px;margin:auto}
  .btn{background:#3b82f6;color:#fff;padding:10px 20px;border-radius:10px;border:0;font-weight:700;cursor:pointer;text-decoration:none}
  .hero{text-align:center;padding:70px 20px 50px;max-width:760px;margin:auto}
  h1{font-size:clamp(2rem,5vw,3.4rem);margin:0 0 14px;background:linear-gradient(90deg,#60a5fa,#a78bfa);-webkit-background-clip:text;color:transparent}
  .hero p{color:#94a3b8;font-size:18px;line-height:1.7;margin:0 0 26px}
  .feats{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;max-width:1040px;margin:0 auto 60px;padding:0 20px}
  .f{background:#111827;border:1px solid #1e293b;padding:22px;border-radius:16px}
  footer{text-align:center;padding:24px;border-top:1px solid #1e293b;color:#64748b;font-size:14px}
</style></head><body>
<nav><strong>⚡ NOX Studio</strong><a class="btn" href="#features">ابدأ مجاناً</a></nav>
<section class="hero">
  <h1>ابنِ مشاريعك البرمجية بسرعة خارقة</h1>
  <p>منصة حديثة، سريعة، متجاوبة مع كل الشاشات، ومصممة لتعطيك كل أدوات التطوير في مكان واحد.</p>
  <a class="btn" href="#features">اكتشف المزايا</a>
</section>
<section class="feats" id="features">
  <div class="f"><h3>🚀 أداء عالي</h3><p style="color:#94a3b8">كود نظيف وخفيف يعمل بسلاسة على الموبايل والبيسي.</p></div>
  <div class="f"><h3>🔒 أمان متكامل</h3><p style="color:#94a3b8">أفضل ممارسات الحماية الحديثة بدون ثغرات.</p></div>
  <div class="f"><h3>🎨 تصميم عصري</h3><p style="color:#94a3b8">واجهات أنيقة جاهزة للتخصيص خلال دقائق.</p></div>
</section>
<footer>© 2026 NOX Studio — جميع الحقوق محفوظة</footer>
</body></html>`
    },

    {
      keys: ['محرر ماركداون', 'markdown editor', 'ماركداون'],
      title: 'محرر Markdown مباشر مع معاينة حية وتصدير HTML',
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Markdown Editor</title>
<style>
  *{box-sizing:border-box;font-family:system-ui,sans-serif}
  body{margin:0;height:100vh;display:flex;flex-direction:column;background:#0b1120;color:#fff}
  header{padding:10px 16px;background:#111827;border-bottom:1px solid #1e293b;display:flex;justify-content:space-between;align-items:center}
  button{padding:7px 14px;border:0;border-radius:8px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer}
  .panes{flex:1;display:grid;grid-template-columns:1fr 1fr;min-height:0}
  textarea{background:#0f172a;color:#e2e8f0;border:0;border-left:1px solid #1e293b;padding:16px;font-size:15px;resize:none;outline:none;line-height:1.7}
  #pv{padding:16px;overflow:auto;line-height:1.8}
  code{background:#1e293b;padding:2px 6px;border-radius:5px}
  @media(max-width:700px){.panes{grid-template-columns:1fr;grid-template-rows:1fr 1fr}}
</style></head><body>
<header><strong>✍️ محرر Markdown</strong><button onclick="dl()">⬇ تصدير HTML</button></header>
<div class="panes">
  <textarea id="md"># مرحباً في NOX
اكتب **نص عريض** أو *مائل* أو \`كود\`.

- عنصر أول
- عنصر ثاني</textarea>
  <div id="pv"></div>
</div>
<script>
  function toHtml(s){
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')
      .replace(/^### (.*)$/gm,'<h3>$1</h3>')
      .replace(/^## (.*)$/gm,'<h2>$1</h2>')
      .replace(/^# (.*)$/gm,'<h1>$1</h1>')
      .replace(/\\*\\*(.*?)\\*\\*/g,'<b>$1</b>')
      .replace(/\\*(.*?)\\*/g,'<i>$1</i>')
      .replace(/\`([^\`]+)\`/g,'<code>$1</code>')
      .replace(/^- (.*)$/gm,'<li>$1</li>')
      .replace(/\\n/g,'<br>');
  }
  function render(){pv.innerHTML=toHtml(md.value);}
  function dl(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['<!DOCTYPE html><html dir="rtl"><meta charset="utf-8"><body>'+pv.innerHTML+'</body></html>'],{type:'text/html'}));a.download='doc.html';a.click();}
  md.addEventListener('input',render);render();
</script></body></html>`
    },

    {
      keys: ['صفحة اسعار', 'pricing page', 'خطط الاسعار'],
      title: 'صفحة خطط أسعار تفاعلية (تبديل شهري/سنوي بخصم 20%)',
      code: `<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pricing</title>
<style>
  *{box-sizing:border-box;font-family:system-ui,sans-serif}
  body{margin:0;background:#0b1120;color:#fff;padding:40px 20px;text-align:center}
  .tog{display:inline-flex;background:#1e293b;padding:4px;border-radius:99px;margin:16px 0 30px;gap:4px}
  .tog button{border:0;padding:8px 18px;border-radius:99px;background:transparent;color:#cbd5e1;font-weight:700;cursor:pointer}
  .tog button.on{background:#3b82f6;color:#fff}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;max-width:860px;margin:auto}
  .plan{background:#111827;border:1px solid #1e293b;padding:24px;border-radius:18px;text-align:right}
  .pro{border:2px solid #3b82f6;box-shadow:0 0 28px #3b82f633}
  .p{font-size:36px;font-weight:800;margin:12px 0;color:#60a5fa}
  ul{padding-right:18px;line-height:2;color:#cbd5e1}
  .cta{width:100%;padding:11px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer;margin-top:10px}
</style></head><body>
<h1>اختر الخطة المناسبة لك</h1>
<div class="tog">
  <button class="on" onclick="setBill(1,this)">شهري</button>
  <button onclick="setBill(0.8,this)">سنوي (خصم 20%)</button>
</div>
<div class="grid">
  <div class="plan"><h3>مجاني</h3><div class="p">$0</div><ul><li>مشاريع أساسية</li><li>دعم مجتمعي</li></ul><button class="cta" style="background:#334155">ابدأ</button></div>
  <div class="plan pro"><h3>احترافي ⭐</h3><div class="p" id="pPro">$12</div><ul><li>مشاريع غير محدودة</li><li>أولوية في الدعم</li><li>تصدير متقدم</li></ul><button class="cta">اشترك الآن</button></div>
  <div class="plan"><h3>فرق</h3><div class="p" id="pTeam">$35</div><ul><li>حتى 10 أعضاء</li><li>لوحة تحكم كاملة</li></ul><button class="cta" style="background:#334155">تواصل معنا</button></div>
</div>
<script>
  function setBill(mult,b){
    document.querySelectorAll('.tog button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
    pPro.textContent='$'+Math.round(12*mult);
    pTeam.textContent='$'+Math.round(35*mult);
  }
</script></body></html>`
    }
  ];

  function noxWeb(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return null;
    const q = norm(text);

    if (/(تطبيقات الويب|واجهات جاهزه|web components|قائمه التطبيقات|قايمه التطبيقات)/.test(q)) {
      return {
        text: `🌐 مكتبة **web_components.js** (${APPS.length} تطبيق وواجهة ويب كاملة قابلة للتشغيل فوراً):\n` +
          APPS.map((a, i) => `${i + 1}. **${a.title}**`).join('\n')
      };
    }

    let best = null, bestScore = 0;
    for (const app of APPS) {
      for (const k of app.keys) {
        const nk = norm(k);
        if (q === nk) return { text: `🌐 **${app.title}**\n(اضغط زر ▶ تشغيل لعرضها مباشرة!)`, code: app.code };
        if (q.includes(nk) && nk.length > bestScore) { bestScore = nk.length; best = app; }
      }
    }
    if (best) return { text: `🌐 **${best.title}**\n(اضغط زر ▶ تشغيل لعرضها مباشرة!)`, code: best.code };
    return null;
  }

  root.NOX_WEB = noxWeb;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { NOX_WEB: noxWeb, APPS_COUNT: APPS.length };
  }
})(typeof window !== 'undefined' ? window : globalThis);