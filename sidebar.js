// ===== القائمة الجانبية للمحادثات (Sidebar مثل ChatGPT / Gemini) =====
// ملف مستقل 100% — لا يحتاج تعديل app.js أو style.css
(function () {
  const SESSIONS_KEY = 'nox_ai_sessions_v1';
  const ACTIVE_KEY = 'nox_ai_active_session_v1';
  const CHAT_KEY = 'nox_ai_history_v3';

  const topbar = document.querySelector('.topbar');
  const brand = document.querySelector('.topbar .brand');
  const chatLog = document.getElementById('chat-log');
  const welcomeEl = document.getElementById('welcome');
  const newChatBtn = document.getElementById('new-chat-btn');

  if (!topbar || !chatLog) return;

  // --- CSS مدمج تلقائياً ---
  const style = document.createElement('style');
  style.textContent = `
    .nox-menu-btn {
      width: 36px;
      height: 36px;
      padding: 0 !important;
      border-radius: 10px !important;
      background: #282a2c !important;
      color: #e3e3e3 !important;
      font-size: 18px !important;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-left: 8px;
      border: 1px solid #333537 !important;
    }
    .nox-menu-btn:hover { background: #3a3d40 !important; }

    .nox-sb-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.55);
      z-index: 60;
      display: none;
    }
    .nox-sb-backdrop.open { display: block; }

    .nox-sidebar {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      width: min(290px, 84vw);
      background: #1a1b1e;
      border-left: 1px solid #2f3136;
      z-index: 70;
      display: flex;
      flex-direction: column;
      transform: translateX(100%);
      transition: transform 0.22s ease;
      box-shadow: -8px 0 28px rgba(0, 0, 0, 0.45);
    }
    .nox-sidebar.open { transform: translateX(0); }

    .nox-sb-head {
      padding: 14px;
      border-bottom: 1px solid #2f3136;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .nox-sb-head strong {
      font-size: 15px;
      color: #e3e3e3;
    }
    .nox-sb-close {
      width: 32px;
      height: 32px;
      padding: 0 !important;
      border-radius: 8px !important;
      background: #282a2c !important;
      font-size: 16px !important;
    }

    .nox-sb-new {
      margin: 12px 12px 8px;
      padding: 11px 14px !important;
      border-radius: 12px !important;
      background: #7c6ff6 !important;
      color: #fff !important;
      font-size: 13.5px !important;
      font-weight: 700 !important;
      text-align: center;
    }
    .nox-sb-new:hover { background: #6758ea !important; }

    .nox-sb-search {
      margin: 0 12px 10px;
      padding: 8px 11px;
      border-radius: 10px;
      border: 1px solid #333537;
      background: #131314;
      color: #e3e3e3;
      font-family: inherit;
      font-size: 12.5px;
      outline: none;
    }
    .nox-sb-search:focus { border-color: #7c6ff6; }

    .nox-sb-list {
      flex: 1;
      overflow-y: auto;
      padding: 4px 10px 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .nox-sb-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 11px;
      border-radius: 10px;
      background: transparent;
      border: 1px solid transparent;
      cursor: pointer;
      color: #d1d5db;
      font-size: 13px;
      transition: background 0.14s, border-color 0.14s;
    }
    .nox-sb-item:hover { background: #26282c; }
    .nox-sb-item.active {
      background: rgba(124, 111, 246, 0.18);
      border-color: rgba(124, 111, 246, 0.45);
      color: #fff;
    }

    .nox-sb-title {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      text-align: right;
    }

    .nox-sb-del {
      padding: 2px 7px !important;
      border-radius: 6px !important;
      background: transparent !important;
      color: #9aa0a6 !important;
      font-size: 14px !important;
      flex-shrink: 0;
    }
    .nox-sb-del:hover {
      background: rgba(225, 29, 72, 0.25) !important;
      color: #fda4af !important;
    }

    .nox-sb-empty {
      text-align: center;
      color: #7c828c;
      font-size: 12.5px;
      padding: 24px 8px;
    }

    .nox-sb-foot {
      padding: 10px 14px;
      border-top: 1px solid #2f3136;
      font-size: 11px;
      color: #8b929c;
      text-align: center;
    }
  `;
  document.head.appendChild(style);

  // --- Storage ---
  function readJSON(k, fb) {
    try {
      const r = localStorage.getItem(k);
      return r ? JSON.parse(r) : fb;
    } catch (e) { return fb; }
  }
  function writeJSON(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  let sessions = readJSON(SESSIONS_KEY, []);
  let activeId = null;
  try { activeId = localStorage.getItem(ACTIVE_KEY); } catch (e) {}

  let saveTimer = null;
  let restoring = false;

  // --- بناء زر القائمة الجانبية ---
  const menuBtn = document.createElement('button');
  menuBtn.type = 'button';
  menuBtn.className = 'nox-menu-btn';
  menuBtn.title = 'سجل المحادثات';
  menuBtn.setAttribute('aria-label', 'سجل المحادثات');
  menuBtn.textContent = '☰';
  if (brand) {
    brand.insertBefore(menuBtn, brand.firstChild);
  } else {
    topbar.insertBefore(menuBtn, topbar.firstChild);
  }

  // --- بناء الـ Sidebar ---
  const backdrop = document.createElement('div');
  backdrop.className = 'nox-sb-backdrop';

  const sidebar = document.createElement('aside');
  sidebar.className = 'nox-sidebar';
  sidebar.innerHTML = `
    <div class="nox-sb-head">
      <strong>محادثات NOX AI</strong>
      <button type="button" class="nox-sb-close" id="nox-sb-close-btn" aria-label="إغلاق">×</button>
    </div>
    <button type="button" class="nox-sb-new" id="nox-sb-new-btn">+ محادثة جديدة</button>
    <input type="text" class="nox-sb-search" id="nox-sb-search" placeholder="ابحث في المحادثات..." />
    <div class="nox-sb-list" id="nox-sb-list"></div>
    <div class="nox-sb-foot" id="nox-sb-count"></div>
  `;

  document.body.appendChild(backdrop);
  document.body.appendChild(sidebar);

  const listEl = sidebar.querySelector('#nox-sb-list');
  const searchEl = sidebar.querySelector('#nox-sb-search');
  const countEl = sidebar.querySelector('#nox-sb-count');

  function openSidebar() {
    renderList();
    sidebar.classList.add('open');
    backdrop.classList.add('open');
  }
  function closeSidebar() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('open');
  }

  menuBtn.addEventListener('click', openSidebar);
  backdrop.addEventListener('click', closeSidebar);
  sidebar.querySelector('#nox-sb-close-btn').addEventListener('click', closeSidebar);
  searchEl.addEventListener('input', renderList);

  function getCurrentTitle() {
    const firstUser = chatLog.querySelector('.msg.user');
    if (firstUser) {
      const txt = firstUser.textContent.trim().replace(/\s+/g, ' ');
      if (txt) return txt.length > 34 ? txt.slice(0, 34) + '…' : txt;
    }
    return 'محادثة بدون عنوان';
  }

  function hasMessages() {
    return chatLog.querySelectorAll('.msg').length > 0;
  }

  function saveActiveSession() {
    if (restoring || !hasMessages()) return;
    if (!activeId) {
      activeId = 'c_' + Date.now();
      try { localStorage.setItem(ACTIVE_KEY, activeId); } catch (e) {}
    }

    const html = chatLog.innerHTML;
    const title = getCurrentTitle();
    const rawHistory = readJSON(CHAT_KEY, []);

    const idx = sessions.findIndex(s => s.id === activeId);
    const entry = {
      id: activeId,
      title,
      html,
      history: Array.isArray(rawHistory) ? rawHistory : [],
      updatedAt: Date.now()
    };

    if (idx !== -1) {
      sessions.splice(idx, 1);
    }
    sessions.unshift(entry);
    sessions = sessions.slice(0, 40); // يحتفظ بآخر 40 محادثة
    writeJSON(SESSIONS_KEY, sessions);
    renderList();
  }

  function scheduleSave() {
    if (restoring) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveActiveSession, 450);
  }

  function attachCopyHandlers() {
    chatLog.querySelectorAll('.code-card-head button').forEach(btn => {
      if (btn.dataset.noxBound) return;
      btn.dataset.noxBound = '1';
      btn.addEventListener('click', async () => {
        const pre = btn.closest('.code-card')?.querySelector('pre');
        if (!pre) return;
        try { await navigator.clipboard.writeText(pre.textContent); } catch (e) {}
        btn.textContent = 'تم النسخ';
        setTimeout(() => { btn.textContent = 'نسخ'; }, 1400);
      });
    });

    chatLog.querySelectorAll('.bot-actions button').forEach(btn => {
      if (btn.dataset.noxBound) return;
      btn.dataset.noxBound = '1';
      btn.addEventListener('click', async () => {
        const textEl = btn.closest('.msg.bot')?.querySelector('.bot-text');
        if (!textEl) return;
        if (btn.textContent.includes('قراءة')) {
          if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(textEl.textContent);
            u.lang = 'ar-SA';
            window.speechSynthesis.speak(u);
          }
        } else {
          try { await navigator.clipboard.writeText(textEl.textContent); } catch (e) {}
          const old = btn.textContent;
          btn.textContent = 'تم النسخ';
          setTimeout(() => { btn.textContent = old; }, 1400);
        }
      });
    });
  }

  function loadSession(id) {
    const target = sessions.find(s => s.id === id);
    if (!target) return;
    restoring = true;
    activeId = target.id;
    try { localStorage.setItem(ACTIVE_KEY, activeId); } catch (e) {}
    writeJSON(CHAT_KEY, target.history || []);
    chatLog.innerHTML = target.html || '';
    if (welcomeEl) welcomeEl.style.display = hasMessages() ? 'none' : 'block';
    attachCopyHandlers();
    restoring = false;
    renderList();
    closeSidebar();
  }

  function startNewSession() {
    saveActiveSession();
    restoring = true;
    activeId = null;
    try { localStorage.removeItem(ACTIVE_KEY); } catch (e) {}
    writeJSON(CHAT_KEY, []);
    chatLog.innerHTML = '';
    if (welcomeEl) welcomeEl.style.display = 'block';
    restoring = false;
    renderList();
    closeSidebar();
  }

  sidebar.querySelector('#nox-sb-new-btn').addEventListener('click', startNewSession);

  if (newChatBtn) {
    newChatBtn.addEventListener('click', () => {
      activeId = null;
      try { localStorage.removeItem(ACTIVE_KEY); } catch (e) {}
      renderList();
    });
  }

  function renderList() {
    const q = searchEl.value.trim().toLowerCase();
    const filtered = sessions.filter(s => !q || (s.title || '').toLowerCase().includes(q));
    countEl.textContent = `المحفوظة: ${sessions.length} محادثة`;

    listEl.innerHTML = '';
    if (!filtered.length) {
      const empty = document.createElement('div');
      empty.className = 'nox-sb-empty';
      empty.textContent = q ? 'ما لقينا محادثة بهذا الاسم.' : 'لا توجد محادثات محفوظة بعد.';
      listEl.appendChild(empty);
      return;
    }

    filtered.forEach(s => {
      const row = document.createElement('div');
      row.className = 'nox-sb-item' + (s.id === activeId ? ' active' : '');

      const title = document.createElement('span');
      title.className = 'nox-sb-title';
      title.textContent = s.title || 'محادثة';
      row.appendChild(title);

      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'nox-sb-del';
      del.title = 'حذف المحادثة';
      del.textContent = '×';
      del.addEventListener('click', e => {
        e.stopPropagation();
        sessions = sessions.filter(x => x.id !== s.id);
        writeJSON(SESSIONS_KEY, sessions);
        if (activeId === s.id) {
          restoring = true;
          activeId = null;
          try { localStorage.removeItem(ACTIVE_KEY); } catch (err) {}
          chatLog.innerHTML = '';
          writeJSON(CHAT_KEY, []);
          if (welcomeEl) welcomeEl.style.display = 'block';
          restoring = false;
        }
        renderList();
      });
      row.appendChild(del);

      row.addEventListener('click', () => loadSession(s.id));
      listEl.appendChild(row);
    });
  }

  // مراقبة المحادثة تلقائياً لحفظ كل تحديث
  const observer = new MutationObserver(scheduleSave);
  observer.observe(chatLog, { childList: true, subtree: true, characterData: true });

  // حفظ المحادثة الحالية أول فتح إذا كانت موجودة أصلاً
  if (hasMessages() && !sessions.some(s => s.id === activeId)) {
    saveActiveSession();
  }
  renderList();
})();