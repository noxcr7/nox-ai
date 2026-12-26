const CMD_KEY = 'nox_ai_commands_v3';
const CHAT_KEY = 'nox_ai_history_v3';

function getJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) { return fallback; }
}
function setJSON(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}

let customCommands = getJSON(CMD_KEY, []);
let history = getJSON(CHAT_KEY, []);
let pendingFiles = []; // { name, size, type, dataUrl?, lines? }
let isGenerating = false;
let stopFlag = false;
// ===== نظام الأونر (المالك) والمستخدمين =====
const OWNER_KEY = 'nox_ai_is_owner';
const OWNER_PIN = '2026'; // غيّر هذا الرمز السري برقم خاص فيك
const openCmdsBtn = document.getElementById('open-cmds-btn');

function isOwner() {
  try { return localStorage.getItem(OWNER_KEY) === '1'; } catch (e) { return false; }
}

function updateOwnerUI() {
  if (openCmdsBtn) {
    openCmdsBtn.style.display = isOwner() ? 'inline-flex' : 'none';
  }
}
updateOwnerUI();
const welcomeEl = document.getElementById('welcome');
const chatLog = document.getElementById('chat-log');
const chatWrapper = document.getElementById('chat-wrapper');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const toastEl = document.getElementById('toast');
const attachMenu = document.getElementById('attach-menu');
const attachPreview = document.getElementById('attach-preview');

let toastTimer = null;
function showToast(text) {
  toastEl.textContent = text;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function scrollBottom() {
  chatWrapper.scrollTop = chatWrapper.scrollHeight;
}

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

function setGenerating(state) {
  isGenerating = state;
  if (state) {
    sendBtn.classList.add('stop');
    sendBtn.textContent = '■';
    sendBtn.title = 'إيقاف الكتابة';
  } else {
    sendBtn.classList.remove('stop');
    sendBtn.textContent = '➤';
    sendBtn.title = 'إرسال';
  }
}

// ===== رسم الرسائل =====
function renderUserMsg(text, files = []) {
  welcomeEl.style.display = 'none';
  const div = document.createElement('div');
  div.className = 'msg user';

  if (text) {
    const t = document.createElement('div');
    t.textContent = text;
    div.appendChild(t);
  }

  if (files.length) {
    const box = document.createElement('div');
    box.className = 'msg-attachments';
    files.forEach(f => {
      if (f.dataUrl) {
        const img = document.createElement('img');
        img.src = f.dataUrl;
        img.alt = f.name;
        img.className = 'msg-img';
        box.appendChild(img);
      } else {
        const pill = document.createElement('span');
        pill.className = 'file-pill';
        pill.textContent = `📎 ${f.name}`;
        box.appendChild(pill);
      }
    });
    div.appendChild(box);
  }

  chatLog.appendChild(div);
  scrollBottom();
}

function buildCodeCard(codeText) {
  const card = document.createElement('div');
  card.className = 'code-card';
  const head = document.createElement('div');
  head.className = 'code-card-head';
  head.innerHTML = '<span>Code</span>';

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.textContent = 'نسخ';
  copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(codeText); } catch (e) {}
    showToast('تم نسخ الكود');
  });
  head.appendChild(copyBtn);

  const pre = document.createElement('pre');
  pre.textContent = codeText;
  card.appendChild(head);
  card.appendChild(pre);
  return card;
}

function buildBotActions(text) {
  const bar = document.createElement('div');
  bar.className = 'bot-actions';

  const copy = document.createElement('button');
  copy.type = 'button';
  copy.textContent = 'نسخ';
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(text); } catch (e) {}
    showToast('تم نسخ الرد');
  });

  const speak = document.createElement('button');
  speak.type = 'button';
  speak.textContent = '🔊 قراءة';
  speak.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) return showToast('المتصفح لا يدعم القراءة الصوتية');
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ar-SA';
    window.speechSynthesis.speak(u);
  });

  bar.appendChild(copy);
  bar.appendChild(speak);
  return bar;
}

function renderSavedBotMsg(text, codeText = '') {
  welcomeEl.style.display = 'none';
  const div = document.createElement('div');
  div.className = 'msg bot';
  const p = document.createElement('div');
  p.className = 'bot-text';
  p.textContent = text;
  div.appendChild(p);
  if (codeText) div.appendChild(buildCodeCard(codeText));
  div.appendChild(buildBotActions(text));
  chatLog.appendChild(div);
  scrollBottom();
}

// ===== تأثير التفكير والكتابة كلمة كلمة =====
async function streamBotReply(text, codeText = '') {
  welcomeEl.style.display = 'none';
  stopFlag = false;
  setGenerating(true);

  const div = document.createElement('div');
  div.className = 'msg bot';

  const think = document.createElement('div');
  think.className = 'thinking';
  think.innerHTML = '<span>يفكر</span><span class="dots"><span></span><span></span><span></span></span>';
  div.appendChild(think);
  chatLog.appendChild(div);
  scrollBottom();

  await sleep(650 + Math.random() * 550);
  if (stopFlag) {
    think.textContent = 'تم الإيقاف.';
    setGenerating(false);
    return;
  }

  div.removeChild(think);
  const p = document.createElement('div');
  p.className = 'bot-text';
  div.appendChild(p);

  const words = text.split(/(\s+)/);
  for (let i = 0; i < words.length; i++) {
    if (stopFlag) break;
    p.textContent += words[i];
    scrollBottom();
    if (words[i].trim()) await sleep(28 + Math.random() * 45);
  }

  if (codeText && !stopFlag) {
    div.appendChild(buildCodeCard(codeText));
  }
  div.appendChild(buildBotActions(p.textContent));
  scrollBottom();

  history.push({ role: 'bot', text: p.textContent, code: stopFlag ? '' : codeText });
  setJSON(CHAT_KEY, history.slice(-60));
  setGenerating(false);
}

// ===== العقل المحلي لـ NOX AI =====
function buildReply(rawText, files) {
  const text = rawText.trim();
  const q = text.toLowerCase();
// أمر تفعيل وضع الأونر (لا تخبر به أحداً)
  if (text === `/owner ${OWNER_PIN}`) {
    try { localStorage.setItem(OWNER_KEY, '1'); } catch (e) {}
    updateOwnerUI();
    return { text: 'أهلاً بك يا أونر! تم تفعيل صلاحياتك وإظهار زر «أوامري» لك وحدك.' };
  }
  if (q === '/logout') {
    try { localStorage.removeItem(OWNER_KEY); } catch (e) {}
    updateOwnerUI();
    return { text: 'تم التحويل إلى وضع المستخدم العادي.' };
  }
  // تحليل المرفقات إذا وُجدت
  if (files.length && !text) {
    const summary = files.map(f => {
      if (f.dataUrl) return `• صورة: ${f.name} (${Math.round(f.size / 1024)} KB)`;
      if (f.lines !== undefined) return `• ملف نصي/كود: ${f.name} — يحتوي على ${f.lines} سطر`;
      return `• ملف: ${f.name} (${Math.round(f.size / 1024)} KB)`;
    }).join('\n');
    return {
      text: `استلمت المرفقات بنجاح! هذا اللي قرأته محلياً:\n${summary}\n\nقل لي شنو تريد أسوي بيها.`
    };
  }

  // أوامرك الخاصة
  const custom = customCommands.find(c => q.includes(c.trigger.toLowerCase()));
  if (custom) {
    return { text: custom.reply || 'تم تنفيذ أمرك الخاص.', code: custom.code || '' };
 }
if (typeof window.NOX_CODER === 'function') {
  const coded = window.NOX_CODER(text);
  if (coded) return coded;
}
if (window.NOX_BOTMASTER) {
  const bm = window.NOX_BOTMASTER(text);
  if (bm) return bm;
}
  if (typeof window.NOX_CMD120 === 'function') {
  const c = window.NOX_CMD120(text);
  if (c) return c;
}
if (window.NOX_MEGAPACK) {
  const mp = window.NOX_MEGAPACK(text);
  if (mp) return mp;
}
  if (typeof window.NOX_QUIZ === 'function') {
  const qz = window.NOX_QUIZ(text);
  if (qz) return qz;
}
if (window.NOX_ASSISTANT) {
  const as = window.NOX_ASSISTANT(text);
  if (as) return as;
}
  if (window.NOX_WEBSTUDIO) {
  const ws = window.NOX_WEBSTUDIO(text);
  if (ws) return ws;
}
  if (typeof window.NOX_WEB === 'function') {
  const web = window.NOX_WEB(text);
  if (web) return web;
}
  if (typeof window.NOX_ENGINE === 'function') {
  const eng = window.NOX_ENGINE(text);
  if (eng) return eng;
}
  if (typeof window.NOX_TOOLS === 'function') {
    const toolRes = window.NOX_TOOLS(text);
    if (toolRes) return toolRes;
  }
if (typeof window.NOX_CODER === 'function') {
    const coderRes = window.NOX_CODER(text);
    if (coderRes) return coderRes;
  }
if (window.NOX_WEBMASTER) {
  const wm = window.NOX_WEBMASTER(text);
  if (wm) return wm;
}
  if (typeof window.NOX_BUILD === 'function') {
    const built = window.NOX_BUILD(text);
    if (built) return built;
  }
  // فحص الردود العامة من ملف brain.js
if (typeof window.NOX_FIND === 'function') {
    const match = window.NOX_FIND(text);
    if (match) return { text: match.reply, code: match.code || '' };
  }
  // حاسبة ذكية فورية
  if (q.startsWith('احسب') || /^[0-9+\-*/().\s]+$/.test(text)) {
    const expr = text.replace(/احسب|كم يساوي|يساوي/g, '').replace(/[^0-9+\-*/().]/g, '');
    if (expr && /[0-9]/.test(expr)) {
      try {
        const res = Function('"use strict";return (' + expr + ')')();
        if (Number.isFinite(res)) {
          return { text: `الناتج هو: ${res}` };
        }
      } catch (e) {}
    }
  }

  // الوقت والتاريخ
  if (q.includes('الساعة') || q.includes('الوقت')) {
    const now = new Date();
    return { text: `الساعة الآن: ${now.toLocaleTimeString('ar-IQ')}` };
  }
  if (q.includes('التاريخ') || q.includes('اليوم')) {
    const now = new Date();
    return { text: `تاريخ اليوم: ${now.toLocaleDateString('ar-IQ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}` };
  }

  // دردشة
  if (q.includes('هلا') || q.includes('سلام') || q.includes('مرحبا') || q.includes('شلونك')) {
    return { text: 'هلا بيك! أنا NOX AI الخاص فيك. جاهز أجاوبك أو نبرمج سوا — شتريد نسوي اليوم؟' };
  }

  // أوامر برمجية
  if (q.includes('لعب') || q.includes('game')) {
    return {
      text: 'ممتاز! لصناعة لعبة 2D بسيطة بالمتصفح نستخدم HTML Canvas + JavaScript. هذا قالب بداية نظيف تقدر تطوّره خطوة بخطوة:',
      code: `<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<body>\n<canvas id="c" width="320" height="320" style="background:#111"></canvas>\n<script>\n  const ctx = document.getElementById('c').getContext('2d');\n  ctx.fillStyle = '#7c6ff6';\n  ctx.fillRect(135, 135, 50, 50);\n<\/script>\n</body>\n</html>`
    };
  }

  if (q.includes('موقع') || q.includes('صفح')) {
    return {
      text: 'هذا هيكل موقع ويب عربي متجاوب يفتح على البيسي والموبايل:',
      code: `<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>موقعي</title>\n</head>\n<body style="font-family:Tahoma; text-align:center; padding:40px;">\n  <h1>أهلاً بكم في موقعي</h1>\n  <p>بنيته من الصفر عبر NOX AI</p>\n</body>\n</html>`
    };
  }

  if (q.includes('بايثون') || q.includes('python')) {
    return {
      text: 'بايثون لغة سهلة وقوية جداً للمبتدئين! هذا أول برنامج بسيط يطبع رسالة ويجمع رقمين:',
      code: `name = input("شنو اسمك؟ ")\nprint("هلا بيك يا", name)\nprint("5 + 7 =", 5 + 7)`
    };
  }

  if (q.includes('html')) {
    return { text: 'HTML هي هيكل أي موقع:\n- <h1> للعنوان الكبير\n- <p> للنص\n- <button> للزر\n- <img> للصورة\n- <a> للرابط' };
  }

  if (q.includes('css')) {
    return { text: 'CSS تعطي الموقع الشكل والألوان:\n- color: لون النص\n- background: الخلفية\n- border-radius: تدوير الزوايا\n- display: flex: ترتيب العناصر بجانب بعض' };
  }

  if (q.includes('js') || q.includes('جافاسكربت')) {
    return { text: 'JavaScript هي اللي تعطي الموقع الحركة والذكاء:\n- let x = 10; (متغير)\n- function hi() {} (دالة)\n- addEventListener("click", ...) (انتظار ضغطة زر)' };
  }

  if (q.includes('اوامر') || q.includes('أوامر')) {
    const extra = customCommands.map(c => `- ${c.trigger}`).join('\n');
    return {
      text: 'الأشياء اللي أقدر أسويها هسه:\n- اصنع لعبة / اصنع موقع\n- احسب (مثال: احسب 50 * 4)\n- كم الساعة / التاريخ اليوم\n- علّمني html / css / js / بايثون\n- إرفاق صور، ملفات، مجلدات، أو تصوير' +
      (extra ? '\n\nأوامرك الخاصة:\n' + extra : '\n\nأضف أوامر أكثر من زر "أوامري" بالأعلى!')
    };
  }

let extraFileNote = files.length ? `\n\n(وصلني ${files.length} مرفق بنجاح)` : '';

  // إذا كنت إنت الأونر فقط
  if (isOwner()) {
    return {
      text: `ماكو رد مبرمج لهذا السؤال بعد — تقدر تضيفه هسه من زر «أوامري» أو داخل ملف brain.js.${extraFileNote}`
    };
  }

  // رد طبيعي وذكي للمستخدمين العاديين (يصرف الموضوع بلطف)
  const userFallbacks = [
    'سؤال حلو! حالياً أركز أكثر على البرمجة، الألعاب، الحسابات، والمعلومات العامة — شنو تحب نجرّب سوا؟',
    'تقدر تسألني عن البرمجة، تصنع لعبة أو موقع، تطلب مني أحسب لك شي، أو نحكي بأي موضوع عام ثاني!',
    'خلينا نجرب شي أقدر أفيدك بيه فوراً: أكتبلك كود، أشرحلك HTML/Python، أو أعطيك نكتة ونصيحة؟',
    'ممكن نغيّر الاتجاه شوية؟ قولي إذا تريد كود جاهز، معلومة عامة، أو احسب لك عملية حسابية.'
  ];
  const pick = userFallbacks[Math.floor(Math.random() * userFallbacks.length)];
  return { text: pick + extraFileNote };
}

// ===== إرسال الرسالة =====
async function sendMessage(rawText) {
  const text = rawText.trim();
  if (!text && !pendingFiles.length) return;

  const filesToSend = pendingFiles.slice();
  pendingFiles = [];
  renderAttachPreview();

  renderUserMsg(text, filesToSend);
  history.push({ role: 'user', text, files: filesToSend.map(f => ({ name: f.name, size: f.size, dataUrl: f.dataUrl || '' })) });
  setJSON(CHAT_KEY, history.slice(-60));

  const reply = buildReply(text, filesToSend);
  await streamBotReply(reply.text, reply.code || '');
}

chatForm.addEventListener('submit', e => {
  e.preventDefault();
  if (isGenerating) {
    stopFlag = true;
    return;
  }
  const val = chatInput.value;
  chatInput.value = '';
  sendMessage(val);
});

document.querySelectorAll('.chip').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!isGenerating) sendMessage(btn.dataset.msg);
  });
});

document.getElementById('new-chat-btn').addEventListener('click', () => {
  stopFlag = true;
  history = [];
  setJSON(CHAT_KEY, []);
  chatLog.innerHTML = '';
  welcomeEl.style.display = 'block';
  showToast('بدأنا محادثة جديدة');
});

// ===== المايكروفون الحقيقي + موجات اهتزاز الصوت =====
const micBtn = document.getElementById('mic-btn');
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

// إنشاء شريط موجات الصوت تلقائياً فوق مربع الكتابة
const waveBar = document.createElement('div');
waveBar.className = 'voice-wave';
waveBar.innerHTML = '<span></span><span></span><span></span><span></span><span></span><span></span><span></span><small>أسمعك الآن... تكلّم</small>';
chatForm.parentNode.insertBefore(waveBar, chatForm);
const waveDots = waveBar.querySelectorAll('span');

let recognition = null;
let isRecording = false;
let micStream = null;
let audioCtx = null;
let rafId = null;

async function startWave() {
  waveBar.classList.add('active');
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const src = audioCtx.createMediaStreamSource(micStream);
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    src.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);

    function animate() {
      analyser.getByteFrequencyData(data);
      waveDots.forEach((bar, i) => {
        const val = data[i * 2] || 0;
        const h = Math.max(6, Math.min(26, Math.round((val / 255) * 28)));
        bar.style.height = h + 'px';
      });
      rafId = requestAnimationFrame(animate);
    }
    animate();
  } catch (e) {
    // إذا لم يعمل المحلل، تتحرك الموجات بشكل خفيف كإشارة للاستماع
    waveDots.forEach((bar, i) => {
      bar.style.height = (10 + (i % 3) * 6) + 'px';
    });
  }
}

function stopWave() {
  waveBar.classList.remove('active');
  if (rafId) cancelAnimationFrame(rafId);
  if (micStream) {
    micStream.getTracks().forEach(t => t.stop());
    micStream = null;
  }
  if (audioCtx) {
    audioCtx.close().catch(() => {});
    audioCtx = null;
  }
  waveDots.forEach(bar => { bar.style.height = '6px'; });
}

if (SpeechRec) {
  recognition = new SpeechRec();
  recognition.lang = 'ar-SA'; // مدعومة بأغلب المتصفحات أكثر من ar-IQ
  recognition.interimResults = true;
  recognition.continuous = false;

  recognition.onresult = event => {
    let transcript = '';
    for (let i = 0; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    chatInput.value = transcript;
  };

  recognition.onerror = event => {
    const code = event.error || '';
    if (code === 'not-allowed' || code === 'service-not-allowed') {
      showToast('الصلاحية مرفوضة من إعدادات المتصفح');
    } else if (code === 'no-speech') {
      showToast('ما سمعت صوت، قرّب المايك وحاول مرة ثانية');
    } else if (code === 'network') {
      showToast('التعرف على الصوت يحتاج إنترنت في المتصفح');
    } else if (code === 'audio-capture') {
      showToast('ماكو مايكروفون متصل أو شغال');
    } else {
      showToast('خطأ بالمايك: ' + code);
    }
    stopAllMic();
  };

  recognition.onend = () => {
    stopAllMic();
  };
}

function stopAllMic() {
  isRecording = false;
  micBtn.classList.remove('recording');
  stopWave();
}

micBtn.addEventListener('click', () => {
  if (!recognition) {
    return showToast('متصفحك لا يدعم تحويل الصوت لنص — استخدم Chrome أو Edge');
  }
  if (isRecording) {
    recognition.stop();
    stopAllMic();
  } else {
    isRecording = true;
    micBtn.classList.add('recording');
    startWave();
    try {
      recognition.start();
    } catch (e) {
      stopAllMic();
    }
  }
});

// ===== المرفقات (صورة، ملف، مجلد، كاميرا) =====
document.getElementById('attach-btn').addEventListener('click', () => {
  attachMenu.classList.toggle('open');
});

document.addEventListener('click', e => {
  if (!attachMenu.contains(e.target) && e.target.id !== 'attach-btn') {
    attachMenu.classList.remove('open');
  }
});

document.getElementById('pick-camera').addEventListener('click', () => {
  attachMenu.classList.remove('open');
  document.getElementById('input-camera').click();
});
document.getElementById('pick-image').addEventListener('click', () => {
  attachMenu.classList.remove('open');
  document.getElementById('input-image').click();
});
document.getElementById('pick-file').addEventListener('click', () => {
  attachMenu.classList.remove('open');
  document.getElementById('input-file').click();
});
document.getElementById('pick-folder').addEventListener('click', () => {
  attachMenu.classList.remove('open');
  document.getElementById('input-folder').click();
});

function handleFilesSelected(fileList) {
  Array.from(fileList).forEach(file => {
    const entry = { name: file.webkitRelativePath || file.name, size: file.size, type: file.type };
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        entry.dataUrl = reader.result;
        pendingFiles.push(entry);
        renderAttachPreview();
      };
      reader.readAsDataURL(file);
    } else if (file.type.startsWith('text/') || /\.(html|css|js|py|json|txt|md)$/i.test(file.name)) {
      const reader = new FileReader();
      reader.onload = () => {
        entry.lines = String(reader.result || '').split('\n').length;
        pendingFiles.push(entry);
        renderAttachPreview();
      };
      reader.readAsText(file);
    } else {
      pendingFiles.push(entry);
      renderAttachPreview();
    }
  });
}

['input-camera', 'input-image', 'input-file', 'input-folder'].forEach(id => {
  document.getElementById(id).addEventListener('change', e => {
    handleFilesSelected(e.target.files);
    e.target.value = '';
  });
});

function renderAttachPreview() {
  attachPreview.innerHTML = '';
  pendingFiles.forEach((f, idx) => {
    const item = document.createElement('div');
    item.className = 'preview-item';
    if (f.dataUrl) {
      const img = document.createElement('img');
      img.src = f.dataUrl;
      item.appendChild(img);
    }
    const name = document.createElement('span');
    name.textContent = f.name.length > 22 ? f.name.slice(0, 22) + '…' : f.name;
    item.appendChild(name);

    const rm = document.createElement('button');
    rm.type = 'button';
    rm.className = 'preview-remove';
    rm.textContent = '×';
    rm.addEventListener('click', () => {
      pendingFiles.splice(idx, 1);
      renderAttachPreview();
    });
    item.appendChild(rm);
    attachPreview.appendChild(item);
  });
}

// ===== نافذة الأوامر الخاصة =====
const modalBg = document.getElementById('cmds-modal');
const customList = document.getElementById('custom-list');

function renderList() {
  customList.innerHTML = '';
  if (!customCommands.length) {
    customList.innerHTML = '<div style="font-size:12px; color:#9aa0a6; text-align:center;">ما أضفت أوامر بعد.</div>';
    return;
  }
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
      setJSON(CMD_KEY, customCommands);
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
  setJSON(CMD_KEY, customCommands);
  document.getElementById('new-trigger').value = '';
  document.getElementById('new-reply').value = '';
  document.getElementById('new-code').value = '';
  renderList();
  showToast('تم حفظ الأمر!');
});

// ===== استعادة المحادثة عند فتح الصفحة =====
if (history.length) {
  history.forEach(item => {
    if (item.role === 'user') renderUserMsg(item.text, item.files || []);
    else renderSavedBotMsg(item.text, item.code || '');
  });
}
