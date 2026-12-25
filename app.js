const STORAGE_KEY = 'nox_ai_commands_v2';

function loadCommands() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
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

const welcomeEl = document.getElementById('welcome');
const chatLog = document.getElementById('chat-log');
const chatWrapper = document.querySelector('.chat-wrapper');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const toastEl = document.getElementById('toast');

let toastTimer = null;
function showToast(text) {
  toastEl.textContent = text;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2000);
}

function addUserMessage(text) {
  welcomeEl.style.display = 'none';
  const div = document.createElement('div');
  div.className = 'msg user';
  div.textContent = text;
  chatLog.appendChild(div);
  chatWrapper.scrollTop = chatWrapper.scrollHeight;
}

function addBotMessage(text, codeText = '') {
  welcomeEl.style.display = 'none';
  const div = document.createElement('div');
  div.className = 'msg bot';

  const p = document.createElement('div');
  p.className = 'bot-text';
  p.textContent = text;
  div.appendChild(p);

  if (codeText && codeText.trim()) {
    const card = document.createElement('div');
    card.className = 'code-card';

    const head = document.createElement('div');
    head.className = 'code-card-head';
    head.innerHTML = '<span>Code</span>';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.textContent = 'نسخ';
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(codeText);
      } catch (e) {}
      showToast('تم نسخ الكود');
    });
    head.appendChild(copyBtn);

    const pre = document.createElement('pre');
    pre.textContent = codeText;

    card.appendChild(head);
    card.appendChild(pre);
    div.appendChild(card);
  }

  chatLog.appendChild(div);
  chatWrapper.scrollTop = chatWrapper.scrollHeight;
}

function handleMessage(raw) {
  const text = raw.trim();
  if (!text) return;
  addUserMessage(text);
  const q = text.toLowerCase();

  // 1) فحص أوامرك الخاصة أولاً
  const custom = customCommands.find(c => q.includes(c.trigger.toLowerCase()));
  if (custom) {
    addBotMessage(custom.reply || 'تم!', custom.code || '');
    return;
  }

  // 2) ردود جاهزة للبرمجة والدردشة
  if (q.includes('هلا') || q.includes('سلام') || q.includes('مرحبا') || q.includes('شلونك')) {
    addBotMessage('هلا بيك! أنا NOX AI الخاص فيك. شتريد نبرمج اليوم؟');
    return;
  }

  if (q.includes('لعب') || q.includes('game')) {
    addBotMessage(
      'أكيد! حتى تسوي لعبة 2D بسيطة بالمتصفح نستخدم HTML Canvas + JavaScript. هذا قالب بداية جاهز، تقدر تنسخه وتحفظه باسم game.html:',
      `<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<body>\n<canvas id="c" width="320" height="320" style="background:#111"></canvas>\n<script>\n  const ctx = document.getElementById('c').getContext('2d');\n  ctx.fillStyle = '#7c6ff6';\n  ctx.fillRect(135, 135, 50, 50);\n<\/script>\n</body>\n</html>`
    );
    return;
  }

  if (q.includes('موقع') || q.includes('صفح')) {
    addBotMessage(
      'هذا هيكل موقع ويب عربي نظيف وجاهز للتعديل:',
      `<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head><meta charset="UTF-8"><title>موقعي</title></head>\n<body style="font-family:Tahoma; text-align:center; padding:40px;">\n  <h1>أهلاً بكم في موقعي</h1>\n  <p>بنيته من الصفر مع NOX AI</p>\n</body>\n</html>`
    );
    return;
  }

  if (q.includes('حاسب')) {
    addBotMessage(
      'مثال سريع لعمل جمع رقمين بـ JavaScript:',
      `function sum(a, b) {\n  return a + b;\n}\nconsole.log(sum(5, 7)); // 12`
    );
    return;
  }

  if (q.includes('html')) {
    addBotMessage('HTML هي هيكل الصفحة:\n- <h1> للعنوان الكبير\n- <p> للنص العادي\n- <button> للزر\n- <a> للرابط');
    return;
  }

  if (q.includes('اوامر') || q.includes('أوامر')) {
    const extra = customCommands.map(c => '- ' + c.trigger).join('\n');
    addBotMessage(
      'الأوامر المتاحة:\n- اصنع لعبة\n- اصنع موقع\n- اصنع حاسبة\n- علّمني html' +
      (extra ? '\n\nأوامرك الخاصة:\n' + extra : '\n\nتقدر تضيف ردود وأوامر جديدة من زر "أوامري" بالأعلى!')
    );
    return;
  }

  addBotMessage('لسه ما برمجت رد لهذا السؤال داخل NOX AI. تقدر تضيفه بنفسك فوراً من زر "أوامري" بالأعلى حتى أتعلمه وأجاوبك عليه كل مرة!');
}

chatForm.addEventListener('submit', e => {
  e.preventDefault();
  const val = chatInput.value;
  chatInput.value = '';
  handleMessage(val);
});

document.querySelectorAll('.chip').forEach(btn => {
  btn.addEventListener('click', () => handleMessage(btn.dataset.msg));
});

document.getElementById('new-chat-btn').addEventListener('click', () => {
  chatLog.innerHTML = '';
  welcomeEl.style.display = 'block';
});

// نافذة الأوامر الخاصة
const modalBg = document.getElementById('cmds-modal');
const customList = document.getElementById('custom-list');

function renderList() {
  if (!customCommands.length) {
    customList.innerHTML = '<div style="font-size:12px; color:#9aa0a6; text-align:center;">ما أضفت أوامر بعد.</div>';
    return;
  }
  customList.innerHTML = '';
  customCommands.forEach((c, i) => {
    const row = document.createElement('div');
    row.className = 'custom-item';
    const label = document.createElement('strong');
    label.textContent = c.trigger;
    const del = document.createElement('button');
    del.type = 'button';
    del.textContent = 'حذف';
    del.addEventListener('click', () => {
      customCommands.splice(i, 1);
      saveCommands(customCommands);
      renderList();
      showToast('تم الحذف');
    });
    row.appendChild(label);
    row.appendChild(del);
    customList.appendChild(row);
  });
}

document.getElementById('open-cmds-btn').addEventListener('click', () => {
  renderList();
  modalBg.classList.add('open');
});
document.getElementById('close-cmds-btn').addEventListener('click', () => modalBg.classList.remove('open'));
document.getElementById('save-cmd-btn').addEventListener('click', () => {
  const trigger = document.getElementById('new-trigger').value.trim();
  const reply = document.getElementById('new-reply').value.trim();
  const code = document.getElementById('new-code').value;
  if (!trigger || !reply) return showToast('اكتب الكلمة والرد أولاً');
  customCommands.unshift({ trigger, reply, code });
  saveCommands(customCommands);
  document.getElementById('new-trigger').value = '';
  document.getElementById('new-reply').value = '';
  document.getElementById('new-code').value = '';
  renderList();
  showToast('تم حفظ الأمر!');
});
