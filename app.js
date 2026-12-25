// ===== إعدادات مُبرمِج (NOX AI) =====
const STORAGE_KEY = 'nox_ai_custom_commands_v1';
let currentColor = '#6366f1';

function loadCommands() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
}

function saveCommands(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {}
}

let customCommands = loadCommands();

// ===== عناصر الصفحة =====
const chatLog = document.getElementById('chat-log');
const cmdForm = document.getElementById('cmd-form');
const cmdInput = document.getElementById('cmd-input');
const codeEditor = document.getElementById('code-editor');
const previewFrame = document.getElementById('preview-frame');
const toastEl = document.getElementById('toast');

let toastTimer = null;
function showToast(text) {
  toastEl.textContent = text;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function addMsg(text, who) {
  const div = document.createElement('div');
  div.className = 'msg ' + who;
  div.textContent = text;
  chatLog.appendChild(div);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function loadCode(code) {
  codeEditor.value = code;
  previewFrame.srcdoc = code;
}

// ===== القوالب الجاهزة =====
function gameTemplate(color) {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>لعبة NOX AI</title>
<style>
  * { box-sizing: border-box; user-select: none; }
  body { margin: 0; background: #090d1a; color: #fff; font-family: Tahoma, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; padding: 12px; }
  .hud { display: flex; gap: 20px; font-weight: bold; margin-bottom: 10px; }
  canvas { background: #020617; border: 2px solid ${color}; border-radius: 12px; max-width: 100%; touch-action: none; }
  .btns { display: flex; gap: 10px; margin-top: 12px; }
  button { background: ${color}; color: #fff; border: none; border-radius: 10px; padding: 10px 20px; font-size: 15px; font-weight: bold; cursor: pointer; }
</style>
</head>
<body>
  <div class="hud">
    <div>النقاط: <span id="sc">0</span></div>
    <div>الأرواح: <span id="lv">3</span></div>
  </div>
  <canvas id="cv" width="340" height="390"></canvas>
  <div class="btns">
    <button id="bl">◀ يسار</button>
    <button id="brt">إعادة</button>
    <button id="br">يمين ▶</button>
  </div>
<script>
  const cv = document.getElementById('cv');
  const ctx = cv.getContext('2d');
  let player = { x: 142, y: 356, w: 56, h: 15, s: 6 };
  let items = [], sc = 0, lv = 3, over = false, tick = 0, keys = {};

  function reset() {
    player.x = 142; items = []; sc = 0; lv = 3; over = false; tick = 0;
    document.getElementById('sc').textContent = sc;
    document.getElementById('lv').textContent = lv;
  }

  document.addEventListener('keydown', e => keys[e.key] = true);
  document.addEventListener('keyup', e => keys[e.key] = false);
  function bind(id, k) {
    const el = document.getElementById(id);
    el.addEventListener('touchstart', e => { e.preventDefault(); keys[k] = true; });
    el.addEventListener('touchend', e => { e.preventDefault(); keys[k] = false; });
    el.addEventListener('mousedown', () => keys[k] = true);
    el.addEventListener('mouseup', () => keys[k] = false);
    el.addEventListener('mouseleave', () => keys[k] = false);
  }
  bind('bl', 'ArrowLeft');
  bind('br', 'ArrowRight');
  document.getElementById('brt').addEventListener('click', reset);

  function frame() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (!over) {
      if (keys['ArrowLeft'] || keys['a']) player.x -= player.s;
      if (keys['ArrowRight'] || keys['d']) player.x += player.s;
      player.x = Math.max(0, Math.min(cv.width - player.w, player.x));

      tick++;
      if (tick > 34) {
        tick = 0;
        items.push({ x: Math.random() * (cv.width - 24) + 12, y: -15, r: 9, v: 2.5 + Math.random() * 2 + sc * 0.04, bad: Math.random() < 0.3 });
      }

      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.v;
        if (it.y + it.r >= player.y && it.y - it.r <= player.y + player.h && it.x >= player.x && it.x <= player.x + player.w) {
          if (it.bad) {
            lv--;
            document.getElementById('lv').textContent = lv;
            if (lv <= 0) over = true;
          } else {
            sc++;
            document.getElementById('sc').textContent = sc;
          }
          items.splice(i, 1);
        } else if (it.y > cv.height + 20) {
          items.splice(i, 1);
        }
      }
    }

    ctx.fillStyle = '${color}';
    ctx.fillRect(player.x, player.y, player.w, player.h);

    items.forEach(it => {
      ctx.beginPath();
      ctx.arc(it.x, it.y, it.r, 0, Math.PI * 2);
      ctx.fillStyle = it.bad ? '#f43f5e' : '#facc15';
      ctx.fill();
    });

    if (over) {
      ctx.fillStyle = 'rgba(2,6,23,0.8)';
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 22px Tahoma';
      ctx.textAlign = 'center';
      ctx.fillText('انتهت اللعبة!', cv.width / 2, cv.height / 2 - 10);
      ctx.font = '16px Tahoma';
      ctx.fillText('نقاطك: ' + sc, cv.width / 2, cv.height / 2 + 20);
    }
    requestAnimationFrame(frame);
  }
  frame();
<\/script>
</body>
</html>`;
}

function siteTemplate(color) {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>موقعي الشخصي</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Tahoma, sans-serif; background: #f1f5f9; color: #0f172a; }
  header { background: ${color}; color: #fff; padding: 42px 16px; text-align: center; }
  .grid { max-width: 720px; margin: -20px auto 30px; padding: 0 14px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; }
  .card { background: #fff; padding: 18px; border-radius: 14px; box-shadow: 0 6px 18px rgba(0,0,0,0.08); }
  .card h3 { margin: 0 0 6px; color: ${color}; }
</style>
</head>
<body>
  <header>
    <h1>أهلاً بكم في موقعي</h1>
    <p>مبني من الصفر عبر NOX AI</p>
  </header>
  <main class="grid">
    <div class="card"><h3>مشاريعي</h3><p>ألعاب ومواقع وأدوات أطوّرها بنفسي.</p></div>
    <div class="card"><h3>البرمجة</h3><p>أتعلم وأقوّي الكود خطوة بخطوة.</p></div>
    <div class="card"><h3>تواصل</h3><p>عدّل هذه البطاقة كما تحب من المحرر.</p></div>
  </main>
</body>
</html>`;
}

function calcTemplate(color) {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>حاسبة NOX AI</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #0f172a; font-family: Tahoma, sans-serif; padding: 12px; }
  .calc { width: 100%; max-width: 280px; background: #1e293b; border-radius: 16px; padding: 14px; }
  #disp { width: 100%; background: #090d1a; color: #fff; border: none; border-radius: 10px; padding: 12px; font-size: 22px; text-align: left; direction: ltr; margin-bottom: 10px; }
  .keys { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; direction: ltr; }
  button { padding: 14px 0; font-size: 18px; font-weight: bold; border: none; border-radius: 10px; background: #334155; color: #fff; cursor: pointer; }
  .op { background: ${color}; }
  .clr { background: #e11d48; grid-column: span 2; }
  .eq { background: #16a34a; grid-column: span 2; }
</style>
</head>
<body>
  <div class="calc">
    <input id="disp" value="0" readonly />
    <div class="keys">
      <button class="clr" onclick="clr()">مسح</button>
      <button class="op" onclick="add('/')">÷</button>
      <button class="op" onclick="add('*')">×</button>
      <button onclick="add('7')">7</button><button onclick="add('8')">8</button><button onclick="add('9')">9</button><button class="op" onclick="add('-')">−</button>
      <button onclick="add('4')">4</button><button onclick="add('5')">5</button><button onclick="add('6')">6</button><button class="op" onclick="add('+')">+</button>
      <button onclick="add('1')">1</button><button onclick="add('2')">2</button><button onclick="add('3')">3</button><button onclick="add('.')">.</button>
      <button onclick="add('0')" style="grid-column:span 2;">0</button>
      <button class="eq" onclick="eq()">=</button>
    </div>
  </div>
<script>
  let expr = '';
  const d = document.getElementById('disp');
  function add(v) { expr += v; d.value = expr; }
  function clr() { expr = ''; d.value = '0'; }
  function eq() {
    try {
      const safe = expr.replace(/[^0-9+\\-*/.]/g, '');
      expr = String(Function('"use strict";return (' + (safe || '0') + ')')());
      d.value = expr;
    } catch (e) { d.value = 'خطأ'; expr = ''; }
  }
<\/script>
</body>
</html>`;
}

function todoTemplate(color) {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>قائمة مهامي</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; background: #0f172a; color: #fff; font-family: Tahoma, sans-serif; padding: 20px 12px; }
  .box { max-width: 400px; margin: 0 auto; background: #1e293b; border-radius: 16px; padding: 18px; }
  .row { display: flex; gap: 8px; margin-bottom: 14px; }
  input { flex: 1; padding: 10px; border-radius: 10px; border: 1px solid #475569; background: #090d1a; color: #fff; }
  button { padding: 10px 14px; border-radius: 10px; border: none; background: ${color}; color: #fff; font-weight: bold; cursor: pointer; }
  ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
  li { display: flex; justify-content: space-between; align-items: center; background: #090d1a; padding: 10px 12px; border-radius: 10px; }
  .done { text-decoration: line-through; opacity: 0.55; }
  .del { background: #e11d48; padding: 4px 10px; font-size: 12px; }
</style>
</head>
<body>
  <div class="box">
    <h2>مهامي اليومية</h2>
    <div class="row">
      <input id="inp" placeholder="اكتب مهمة جديدة..." />
      <button onclick="add()">إضافة</button>
    </div>
    <ul id="ul"></ul>
  </div>
<script>
  let tasks = [{ t: 'تطوير منصة NOX AI', d: false }];
  function render() {
    document.getElementById('ul').innerHTML = tasks.map((x, i) =>
      '<li><span onclick="tog(' + i + ')" style="cursor:pointer" class="' + (x.d ? 'done' : '') + '">' + x.t + '</span><button class="del" onclick="rm(' + i + ')">حذف</button></li>'
    ).join('');
  }
  function add() {
    const i = document.getElementById('inp');
    if (!i.value.trim()) return;
    tasks.push({ t: i.value.trim(), d: false });
    i.value = ''; render();
  }
  function tog(i) { tasks[i].d = !tasks[i].d; render(); }
  function rm(i) { tasks.splice(i, 1); render(); }
  render();
<\/script>
</body>
</html>`;
}

// ===== محرك الأوامر =====
function runCommand(text) {
  const clean = text.trim();
  if (!clean) return;
  addMsg(clean, 'user');
  const q = clean.toLowerCase();

  // 1) فحص أوامر المستخدم الخاصة
  const custom = customCommands.find(c => q.includes(c.trigger.toLowerCase()));
  if (custom) {
    addMsg(custom.reply || 'تم تنفيذ أمرك الخاص!', 'bot');
    if (custom.code && custom.code.trim()) loadCode(custom.code);
    return;
  }

  // 2) الأوامر المدمجة
  if (q.includes('لعب') || q.includes('game')) {
    loadCode(gameTemplate(currentColor));
    addMsg('جهزت لك لعبة جاهزة وتشتغل على البيسي والموبايل!', 'bot');
    return;
  }

  if (q.includes('موقع') || q.includes('صفح')) {
    loadCode(siteTemplate(currentColor));
    addMsg('صنعت لك موقعاً شخصياً مرتباً. عدّل النصوص من المحرر واضغط تشغيل.', 'bot');
    return;
  }

  if (q.includes('حاسب') || q.includes('calc')) {
    loadCode(calcTemplate(currentColor));
    addMsg('جهزت لك آلة حاسبة تفاعلية جاهزة للاستخدام.', 'bot');
    return;
  }

  if (q.includes('مهام') || q.includes('todo')) {
    loadCode(todoTemplate(currentColor));
    addMsg('جهزت لك تطبيق قائمة مهام يومية.', 'bot');
    return;
  }

  if (q.includes('اوامر') || q.includes('أوامر') || q.includes('مساعد')) {
    const extra = customCommands.map(c => '- ' + c.trigger).join('\n');
    addMsg(
      'الأوامر المتاحة:\n- اصنع لعبة\n- اصنع موقع\n- اصنع حاسبة\n- اصنع مهام' +
      (extra ? '\n\nأوامرك الخاصة:\n' + extra : '\n\nتقدر تضيف أوامر جديدة من زر "أوامري" بالأعلى!'),
      'bot'
    );
    return;
  }

  addMsg('ما عرفت هذا الأمر بعد. اكتب "الأوامر" أو أضف الأمر بنفسك من زر "أوامري" بالأعلى.', 'bot');
}

// ===== ربط الأزرار =====
cmdForm.addEventListener('submit', e => {
  e.preventDefault();
  const val = cmdInput.value;
  cmdInput.value = '';
  runCommand(val);
});

document.querySelectorAll('.chip').forEach(btn => {
  btn.addEventListener('click', () => runCommand(btn.dataset.cmd));
});

document.getElementById('clear-chat-btn').addEventListener('click', () => {
  chatLog.innerHTML = '';
  addMsg('هلا بيك في مُبرمِج NOX AI! اكتب أمراً مثل: اصنع لعبة أو اصنع موقع.', 'bot');
});

document.getElementById('run-btn').addEventListener('click', () => {
  previewFrame.srcdoc = codeEditor.value;
  showToast('تم تشغيل الكود');
});

document.getElementById('reload-btn').addEventListener('click', () => {
  previewFrame.srcdoc = codeEditor.value;
  showToast('تمت إعادة التشغيل');
});

document.getElementById('copy-btn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(codeEditor.value);
    showToast('تم نسخ الكود');
  } catch (e) {
    codeEditor.select();
    document.execCommand('copy');
    showToast('تم نسخ الكود');
  }
});

document.getElementById('download-btn').addEventListener('click', () => {
  const blob = new Blob([codeEditor.value], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'nox_project.html';
  a.click();
  URL.revokeObjectURL(url);
  showToast('تم تحميل الملف');
});

// ===== تنقل الموبايل =====
document.querySelectorAll('.m-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.m-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('show'));
    document.getElementById(tab.dataset.target).classList.add('show');
  });
});

// ===== نافذة الأوامر الخاصة =====
const modalBg = document.getElementById('cmds-modal');
const customListEl = document.getElementById('custom-list');

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
}

function renderCustomList() {
  if (!customCommands.length) {
    customListEl.innerHTML = '<div style="font-size:12px; color:#9aa7cc; text-align:center;">ما أضفت أوامر خاصة بعد.</div>';
    return;
  }
  customListEl.innerHTML = customCommands.map((c, i) => `
    <div class="custom-item">
      <div><strong>${escapeHtml(c.trigger)}</strong></div>
      <button type="button" class="btn-small btn-danger" data-del="${i}">حذف</button>
    </div>
  `).join('');

  customListEl.querySelectorAll('[data-del]').forEach(b => {
    b.addEventListener('click', () => {
      customCommands.splice(Number(b.dataset.del), 1);
      saveCommands(customCommands);
      renderCustomList();
      showToast('تم حذف الأمر');
    });
  });
}

document.getElementById('open-cmds-btn').addEventListener('click', () => {
  renderCustomList();
  modalBg.classList.add('open');
});
document.getElementById('close-cmds-btn').addEventListener('click', () => modalBg.classList.remove('open'));
document.getElementById('use-current-code').addEventListener('click', () => {
  document.getElementById('new-code').value = codeEditor.value;
  showToast('تم أخذ الكود الحالي');
});
document.getElementById('save-cmd-btn').addEventListener('click', () => {
  const trigger = document.getElementById('new-trigger').value.trim();
  const reply = document.getElementById('new-reply').value.trim();
  const code = document.getElementById('new-code').value;
  if (!trigger) return showToast('اكتب كلمة الأمر أولاً');
  customCommands.unshift({ trigger, reply, code });
  saveCommands(customCommands);
  document.getElementById('new-trigger').value = '';
  document.getElementById('new-reply').value = '';
  document.getElementById('new-code').value = '';
  renderCustomList();
  showToast('تم حفظ أمرك الخاص!');
});

// ===== البداية =====
addMsg('هلا بيك في منصتك الخاصة «مُبرمِج NOX AI»!\nمبنية 100% على حسابك في GitHub بدون أي ربط خارجي.\nجرّب اكتب: اصنع لعبة، اصنع موقع، اصنع حاسبة، أو اصنع مهام.', 'bot');
loadCode(gameTemplate(currentColor));
