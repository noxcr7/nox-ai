/* =====================================================================
 * NOX AI — fx.js (Settings + 10 Languages + Admin Lock + +Menu + Voice FX)
 * ملف مستقل 100% — يضيف كل التعديلات بدون تعديل app.js أو plugins.js
 *
 * التركيب في index.html (قبل </body>):
 *   <script src="fx.js"></script>
 * ===================================================================== */

(function () {
  "use strict";

  // ★ غيّر رمز الأدمن من هنا متى ما تحب:
  const ADMIN_PIN = "nox2026";

  const THEME_KEY = "nox_fx_theme_v2";
  const LANG_KEY  = "nox_fx_lang_v2";
  const ADMIN_KEY = "nox_fx_admin_v2";

  /* -------------------------------------------------------------------
   * 1) 5 Themes (Dark / Light / Neon / Ocean / Emerald)
   * ------------------------------------------------------------------- */
  const THEMES = {
    aurora: {
      icon: "🌌",
      mode: "dark",
      label: { ar: "أورورا داكن", en: "Aurora Dark" },
      vars: {
        "--bg": "#07080d",
        "--surface": "rgba(18, 21, 33, 0.80)",
        "--surface-2": "rgba(28, 33, 52, 0.88)",
        "--border": "rgba(148, 163, 255, 0.16)",
        "--border-strong": "rgba(148, 163, 255, 0.36)",
        "--text": "#eef1ff",
        "--muted": "#98a2c4",
        "--accent": "#7c5cff",
        "--accent-2": "#22d3ee",
        "--user-bubble": "linear-gradient(135deg, #252b48 0%, #2f2358 100%)"
      }
    },
    light: {
      icon: "☀️",
      mode: "light",
      label: { ar: "أبيض نهاري", en: "Light White" },
      vars: {
        "--bg": "#f0f3fb",
        "--surface": "rgba(255, 255, 255, 0.90)",
        "--surface-2": "rgba(235, 240, 255, 0.96)",
        "--border": "rgba(79, 70, 229, 0.16)",
        "--border-strong": "rgba(79, 70, 229, 0.35)",
        "--text": "#171c30",
        "--muted": "#58627a",
        "--accent": "#4f46e5",
        "--accent-2": "#06b6d4",
        "--user-bubble": "linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)"
      }
    },
    cyber: {
      icon: "⚡",
      mode: "dark",
      label: { ar: "نيون سايبربانك", en: "Cyber Neon" },
      vars: {
        "--bg": "#05030a",
        "--surface": "rgba(16, 10, 28, 0.84)",
        "--surface-2": "rgba(32, 18, 52, 0.90)",
        "--border": "rgba(244, 114, 182, 0.22)",
        "--border-strong": "rgba(34, 211, 238, 0.45)",
        "--text": "#fdf2f8",
        "--muted": "#c4b5d8",
        "--accent": "#ec4899",
        "--accent-2": "#06b6d4",
        "--user-bubble": "linear-gradient(135deg, #3b0764 0%, #831843 100%)"
      }
    },
    ocean: {
      icon: "🌊",
      mode: "dark",
      label: { ar: "محيط ليلي", en: "Ocean Night" },
      vars: {
        "--bg": "#040b18",
        "--surface": "rgba(10, 24, 48, 0.82)",
        "--surface-2": "rgba(17, 37, 72, 0.90)",
        "--border": "rgba(56, 189, 248, 0.2)",
        "--border-strong": "rgba(56, 189, 248, 0.42)",
        "--text": "#e6f3ff",
        "--muted": "#8ab0d4",
        "--accent": "#0ea5e9",
        "--accent-2": "#38bdf8",
        "--user-bubble": "linear-gradient(135deg, #0c2d52 0%, #0e4a73 100%)"
      }
    },
    emerald: {
      icon: "💎",
      mode: "dark",
      label: { ar: "زمردي فخم", en: "Emerald Lux" },
      vars: {
        "--bg": "#040c0a",
        "--surface": "rgba(10, 28, 22, 0.82)",
        "--surface-2": "rgba(16, 44, 34, 0.90)",
        "--border": "rgba(52, 211, 153, 0.2)",
        "--border-strong": "rgba(52, 211, 153, 0.4)",
        "--text": "#ecfdf5",
        "--muted": "#86b8a5",
        "--accent": "#10b981",
        "--accent-2": "#2dd4bf",
        "--user-bubble": "linear-gradient(135deg, #064e3b 0%, #0f766e 100%)"
      }
    }
  };

  /* -------------------------------------------------------------------
   * 2) 10 Languages Dictionary (UI auto-switch + RTL/LTR)
   * ------------------------------------------------------------------- */
  const LANGS = {
    ar: {
      name: "🇮🇶 العربية", dir: "rtl",
      newChat: "محادثة جديدة", settings: "الإعدادات", cmds: "أوامري",
      welcomeTitle: "أهلاً بك في NOX AI",
      welcomeSub: "تكلّم بالصوت، ارفق صور أو ملفات أو مجلدات، أو اطلب كود مباشر.",
      placeholder: "اكتب رسالتك هنا...",
      listening: "أسمعك الآن... تكلّم",
      langLabel: "🌍 اللغة (10 لغات)",
      themeLabel: "🎨 المظهر (داكن / أبيض)",
      adminLabel: "🔐 وضع الأدمن (أوامري الخاصة)",
      adminPinPh: "أدخل رمز الأدمن...",
      unlock: "تفعيل", lock: "قفل",
      adminOn: "تم تفعيل وضع الأدمن",
      adminOff: "تم قفل وضع الأدمن",
      adminWrong: "رمز الأدمن غير صحيح",
      close: "إغلاق"
    },
    en: {
      name: "🇬🇧 English", dir: "ltr",
      newChat: "New Chat", settings: "Settings", cmds: "Commands",
      welcomeTitle: "Welcome to NOX AI",
      welcomeSub: "Speak by voice, attach images, files or folders, or ask for code directly.",
      placeholder: "Type your message...",
      listening: "Listening now... speak",
      langLabel: "🌍 Language (10 languages)",
      themeLabel: "🎨 Theme (Dark / Light)",
      adminLabel: "🔐 Admin Mode (Custom Commands)",
      adminPinPh: "Enter admin PIN...",
      unlock: "Unlock", lock: "Lock",
      adminOn: "Admin mode unlocked",
      adminOff: "Admin mode locked",
      adminWrong: "Wrong admin PIN",
      close: "Close"
    },
    zh: {
      name: "🇨🇳 中文", dir: "ltr",
      newChat: "新对话", settings: "设置", cmds: "我的命令",
      welcomeTitle: "欢迎使用 NOX AI",
      welcomeSub: "支持语音输入、附件上传或直接生成代码。",
      placeholder: "输入你的消息...",
      listening: "正在聆听...",
      langLabel: "🌍 语言 (10 种语言)",
      themeLabel: "🎨 主题（深色 / 浅色）",
      adminLabel: "🔐 管理员模式（自定义命令）",
      adminPinPh: "输入管理员密码...",
      unlock: "解锁", lock: "锁定",
      adminOn: "已开启管理员模式",
      adminOff: "已锁定管理员模式",
      adminWrong: "密码错误",
      close: "关闭"
    },
    ja: {
      name: "🇯🇵 日本語", dir: "ltr",
      newChat: "新しいチャット", settings: "設定", cmds: "コマンド",
      welcomeTitle: "NOX AI へようこそ",
      welcomeSub: "音声入力、画像・ファイル添付、コード作成に対応。",
      placeholder: "メッセージを入力...",
      listening: "聞き取り中...",
      langLabel: "🌍 言語 (10言語)",
      themeLabel: "🎨 テーマ（ダーク / ライト）",
      adminLabel: "🔐 管理者モード（カスタムコマンド）",
      adminPinPh: "管理者PINを入力...",
      unlock: "解除", lock: "ロック",
      adminOn: "管理者モードを有効化しました",
      adminOff: "管理者モードをロックしました",
      adminWrong: "PINが違います",
      close: "閉じる"
    },
    es: {
      name: "🇪🇸 Español", dir: "ltr",
      newChat: "Nuevo chat", settings: "Ajustes", cmds: "Comandos",
      welcomeTitle: "Bienvenido a NOX AI",
      welcomeSub: "Habla por voz, adjunta imágenes o archivos, o pide código directamente.",
      placeholder: "Escribe tu mensaje...",
      listening: "Escuchando ahora...",
      langLabel: "🌍 Idioma (10 idiomas)",
      themeLabel: "🎨 Tema (Oscuro / Claro)",
      adminLabel: "🔐 Modo Admin (Comandos)",
      adminPinPh: "PIN de admin...",
      unlock: "Activar", lock: "Bloquear",
      adminOn: "Modo admin activado",
      adminOff: "Modo admin bloqueado",
      adminWrong: "PIN incorrecto",
      close: "Cerrar"
    },
    fr: {
      name: "🇫🇷 Français", dir: "ltr",
      newChat: "Nouveau chat", settings: "Paramètres", cmds: "Commandes",
      welcomeTitle: "Bienvenue sur NOX AI",
      welcomeSub: "Parlez par voix, joignez des images ou fichiers, ou demandez du code.",
      placeholder: "Écrivez votre message...",
      listening: "Écoute en cours...",
      langLabel: "🌍 Langue (10 langues)",
      themeLabel: "🎨 Thème (Sombre / Clair)",
      adminLabel: "🔐 Mode Admin (Commandes)",
      adminPinPh: "Code admin...",
      unlock: "Activer", lock: "Verrouiller",
      adminOn: "Mode admin activé",
      adminOff: "Mode admin verrouillé",
      adminWrong: "Code incorrect",
      close: "Fermer"
    },
    de: {
      name: "🇩🇪 Deutsch", dir: "ltr",
      newChat: "Neuer Chat", settings: "Einstellungen", cmds: "Befehle",
      welcomeTitle: "Willkommen bei NOX AI",
      welcomeSub: "Sprich per Mikrofon, hänge Dateien an oder frage direkt nach Code.",
      placeholder: "Nachricht eingeben...",
      listening: "Ich höre zu...",
      langLabel: "🌍 Sprache (10 Sprachen)",
      themeLabel: "🎨 Design (Dunkel / Hell)",
      adminLabel: "🔐 Admin-Modus (Befehle)",
      adminPinPh: "Admin-PIN...",
      unlock: "Aktivieren", lock: "Sperren",
      adminOn: "Admin-Modus aktiviert",
      adminOff: "Admin-Modus gesperrt",
      adminWrong: "Falsche PIN",
      close: "Schließen"
    },
    tr: {
      name: "🇹🇷 Türkçe", dir: "ltr",
      newChat: "Yeni Sohbet", settings: "Ayarlar", cmds: "Komutlar",
      welcomeTitle: "NOX AI'ye Hoş Geldin",
      welcomeSub: "Sesle konuş, resim veya dosya ekle, ya da doğrudan kod iste.",
      placeholder: "Mesajını yaz...",
      listening: "Dinliyorum...",
      langLabel: "🌍 Dil (10 dil)",
      themeLabel: "🎨 Tema (Koyu / Açık)",
      adminLabel: "🔐 Yönetici Modu (Özel Komutlar)",
      adminPinPh: "Yönetici şifresi...",
      unlock: "Aç", lock: "Kilitle",
      adminOn: "Yönetici modu açıldı",
      adminOff: "Yönetici modu kilitlendi",
      adminWrong: "Hatalı şifre",
      close: "Kapat"
    },
    ru: {
      name: "🇷🇺 Русский", dir: "ltr",
      newChat: "Новый чат", settings: "Настройки", cmds: "Команды",
      welcomeTitle: "Добро пожаловать в NOX AI",
      welcomeSub: "Говорите голосом, прикрепляйте файлы или запрашивайте код напрямую.",
      placeholder: "Введите сообщение...",
      listening: "Слушаю...",
      langLabel: "🌍 Язык (10 языков)",
      themeLabel: "🎨 Тема (Тёмная / Светлая)",
      adminLabel: "🔐 Режим админа (Команды)",
      adminPinPh: "PIN админа...",
      unlock: "Включить", lock: "Заблокировать",
      adminOn: "Режим админа включён",
      adminOff: "Режим админа заблокирован",
      adminWrong: "Неверный PIN",
      close: "Закрыть"
    },
    ko: {
      name: "🇰🇷 한국어", dir: "ltr",
      newChat: "새 대화", settings: "설정", cmds: "명령어",
      welcomeTitle: "NOX AI에 오신 것을 환영합니다",
      welcomeSub: "음성 입력, 이미지·파일 첨부, 코드 생성을 바로 사용할 수 있습니다.",
      placeholder: "메시지를 입력하세요...",
      listening: "듣고 있습니다...",
      langLabel: "🌍 언어 (10개 언어)",
      themeLabel: "🎨 테마 (다크 / 라이트)",
      adminLabel: "🔐 관리자 모드 (사용자 명령어)",
      adminPinPh: "관리자 PIN 입력...",
      unlock: "해제", lock: "잠금",
      adminOn: "관리자 모드 활성화됨",
      adminOff: "관리자 모드 잠금됨",
      adminWrong: "PIN이 틀렸습니다",
      close: "닫기"
    }
  };

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._noxTimer);
    t._noxTimer = setTimeout(() => t.classList.remove("show"), 2000);
  }

  /* -------------------------------------------------------------------
   * 3) Apply Theme, Language & Admin Mode
   * ------------------------------------------------------------------- */
  let currentTheme = "aurora";
  let currentLang = "ar";
  let isAdmin = false;

  try {
    const st = localStorage.getItem(THEME_KEY);
    if (st && THEMES[st]) currentTheme = st;
    const sl = localStorage.getItem(LANG_KEY);
    if (sl && LANGS[sl]) currentLang = sl;
    isAdmin = localStorage.getItem(ADMIN_KEY) === "1";
  } catch (e) {}

  function applyTheme(key) {
    const theme = THEMES[key] || THEMES.aurora;
    const root = document.documentElement;
    root.setAttribute("data-theme", theme.mode);
    Object.keys(theme.vars).forEach(k => root.style.setProperty(k, theme.vars[k]));
    currentTheme = key;
    try { localStorage.setItem(THEME_KEY, key); } catch (e) {}
    document.querySelectorAll(".nox-theme-pill").forEach(p => {
      p.classList.toggle("active", p.dataset.theme === key);
    });
  }

  function applyAdmin(val) {
    isAdmin = !!val;
    document.body.classList.toggle("nox-admin", isAdmin);
    try { localStorage.setItem(ADMIN_KEY, isAdmin ? "1" : "0"); } catch (e) {}
    // Also hide commands modal if locked
    if (!isAdmin) {
      document.querySelectorAll(".modal-backdrop, .modal").forEach(m => {
        if ((m.textContent || "").includes("أوامري الخاصة")) m.classList.remove("open");
      });
    }
  }

  function applyLang(code) {
    const d = LANGS[code] || LANGS.ar;
    currentLang = code;
    document.documentElement.lang = code;
    document.documentElement.dir = d.dir;
    try { localStorage.setItem(LANG_KEY, code); } catch (e) {}

    const newChat = document.getElementById("new-chat-btn");
    if (newChat) newChat.textContent = d.newChat;
    const openCmds = document.getElementById("open-cmds-btn");
    if (openCmds) openCmds.textContent = d.cmds;
    const wTitle = document.querySelector("#welcome h1");
    if (wTitle) wTitle.textContent = d.welcomeTitle;
    const wSub = document.querySelector("#welcome p");
    if (wSub) wSub.textContent = d.welcomeSub;
    const input = document.querySelector('form#chat-form input[type="text"], form#chat-form textarea, .composer input, .composer textarea');
    if (input) input.placeholder = d.placeholder;
    const setBtn = document.getElementById("nox-settings-btn");
    if (setBtn) setBtn.title = d.settings;
    const waveLbl = document.querySelector("#nox-voice-wave .nox-wave-text");
    if (waveLbl) waveLbl.textContent = d.listening;

    // Refresh Settings modal labels if mounted
    const smTitle = document.getElementById("nox-sm-title");
    if (smTitle) smTitle.textContent = "⚙️ " + d.settings;
    const smLang = document.getElementById("nox-sm-lang-lbl");
    if (smLang) smLang.textContent = d.langLabel;
    const smTheme = document.getElementById("nox-sm-theme-lbl");
    if (smTheme) smTheme.textContent = d.themeLabel;
    const smAdmin = document.getElementById("nox-sm-admin-lbl");
    if (smAdmin) smAdmin.textContent = d.adminLabel;
    const smPin = document.getElementById("nox-admin-pin-input");
    if (smPin) smPin.placeholder = d.adminPinPh;
    const smUnlock = document.getElementById("nox-admin-toggle-btn");
    if (smUnlock) smUnlock.textContent = isAdmin ? d.lock : d.unlock;
    const smClose = document.getElementById("nox-sm-close");
    if (smClose) smClose.textContent = d.close;
  }

  /* -------------------------------------------------------------------
   * 4) Build Settings Modal + Topbar Gear Button
   * ------------------------------------------------------------------- */
  const backdrop = document.createElement("div");
  backdrop.className = "nox-settings-backdrop";
  backdrop.innerHTML = `
    <div class="nox-settings-card" role="dialog" aria-modal="true">
      <div class="nox-settings-head">
        <h3 id="nox-sm-title">⚙️ الإعدادات</h3>
        <button id="nox-sm-close" type="button" class="btn-outline">إغلاق</button>
      </div>

      <div class="nox-setting-group">
        <label class="nox-setting-label" id="nox-sm-lang-lbl" for="nox-lang-select">🌍 اللغة (10 لغات)</label>
        <select id="nox-lang-select">
          ${Object.keys(LANGS).map(k => `<option value="${k}">${LANGS[k].name}</option>`).join("")}
        </select>
      </div>

      <div class="nox-setting-group">
        <span class="nox-setting-label" id="nox-sm-theme-lbl">🎨 المظهر (داكن / أبيض)</span>
        <div class="nox-theme-grid">
          ${Object.keys(THEMES).map(k => `
            <button type="button" class="nox-theme-pill" data-theme="${k}">
              <span>${THEMES[k].icon}</span>
              <span>${THEMES[k].label.ar}</span>
            </button>
          `).join("")}
        </div>
      </div>

      <div class="nox-setting-group">
        <label class="nox-setting-label" id="nox-sm-admin-lbl" for="nox-admin-pin-input">🔐 وضع الأدمن (أوامري الخاصة)</label>
        <div class="nox-admin-row">
          <input id="nox-admin-pin-input" type="password" placeholder="أدخل رمز الأدمن..." autocomplete="off" />
          <button id="nox-admin-toggle-btn" type="button">تفعيل</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const actions = document.querySelector(".topbar .actions");
  if (actions) {
    const gearBtn = document.createElement("button");
    gearBtn.id = "nox-settings-btn";
    gearBtn.type = "button";
    gearBtn.className = "btn-outline";
    gearBtn.textContent = "⚙️";
    gearBtn.style.cssText = "padding:7px 11px;font-size:15px;";
    gearBtn.addEventListener("click", () => backdrop.classList.add("open"));
    actions.insertBefore(gearBtn, actions.firstChild);
  }

  backdrop.addEventListener("click", e => {
    if (e.target === backdrop) backdrop.classList.remove("open");
  });
  document.getElementById("nox-sm-close").addEventListener("click", () => backdrop.classList.remove("open"));

  const langSelect = document.getElementById("nox-lang-select");
  langSelect.value = currentLang;
  langSelect.addEventListener("change", () => {
    applyLang(langSelect.value);
    showToast(LANGS[langSelect.value].name);
  });

  backdrop.querySelectorAll(".nox-theme-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      applyTheme(pill.dataset.theme);
      showToast(THEMES[pill.dataset.theme].icon + " " + THEMES[pill.dataset.theme].label.ar);
    });
  });

  const adminPinInput = document.getElementById("nox-admin-pin-input");
  const adminToggleBtn = document.getElementById("nox-admin-toggle-btn");
  adminToggleBtn.addEventListener("click", () => {
    const d = LANGS[currentLang] || LANGS.ar;
    if (isAdmin) {
      applyAdmin(false);
      adminToggleBtn.textContent = d.unlock;
      adminPinInput.value = "";
      showToast(d.adminOff);
      return;
    }
    if (adminPinInput.value.trim() === ADMIN_PIN) {
      applyAdmin(true);
      adminToggleBtn.textContent = d.lock;
      adminPinInput.value = "";
      showToast(d.adminOn);
    } else {
      showToast(d.adminWrong);
    }
  });

  // Hide the native commands modal cleanly unless explicitly opened
  function hideNativeCmdsModal() {
    document.querySelectorAll("div, section").forEach(el => {
      if (el.closest(".nox-settings-backdrop") || el.classList.contains("nox-settings-backdrop")) return;
      const h = el.querySelector(":scope > .modal-head, :scope > div > h2, :scope > div > h3, :scope > h2, :scope > h3");
      if (!h) return;
      if ((h.textContent || "").trim() === "أوامري الخاصة") {
        const box = el.classList.contains("modal") && el.parentElement && el.parentElement.classList.contains("modal-backdrop")
          ? el.parentElement
          : el;
        if (!box.classList.contains("open") && box.style.display === "") {
          box.setAttribute("hidden", "");
        }
      }
    });
  }
  hideNativeCmdsModal();

  /* -------------------------------------------------------------------
   * 5) Tuck Attachment Buttons inside the "+" Popover Menu
   * ------------------------------------------------------------------- */
  function setupAttachPopover() {
    const allBtns = Array.from(document.querySelectorAll("button"));
    const plusBtn = allBtns.find(b => b.textContent.trim() === "+");
    const attachBtns = allBtns.filter(b =>
      /تصوير بالكاميرا|إرفاق صورة|إرفاق ملف|إرفاق مجلد/.test(b.textContent)
    );
    if (!plusBtn || attachBtns.length === 0) return;

    const menu = attachBtns[0].parentElement;
    if (!menu || menu.dataset.noxPopoverReady === "1") return;
    menu.dataset.noxPopoverReady = "1";
    menu.classList.add("nox-attach-popover");
    menu.removeAttribute("hidden");
    menu.classList.remove("open");

    plusBtn.addEventListener("click", e => {
      e.stopPropagation();
      menu.classList.toggle("open");
    });

    attachBtns.forEach(b => {
      b.addEventListener("click", () => {
        setTimeout(() => menu.classList.remove("open"), 120);
      });
    });

    document.addEventListener("click", e => {
      if (!menu.contains(e.target) && e.target !== plusBtn) {
        menu.classList.remove("open");
      }
    });
  }
  setupAttachPopover();

  /* -------------------------------------------------------------------
   * 6) Voice Recording Vibration + Animated Sound Waveform
   * ------------------------------------------------------------------- */
  const wave = document.createElement("div");
  wave.id = "nox-voice-wave";
  wave.innerHTML = `
    <div class="nox-wave-bars">
      <span></span><span></span><span></span><span></span><span></span>
    </div>
    <span class="nox-wave-text">${LANGS[currentLang].listening}</span>
  `;
  document.body.appendChild(wave);

  let recording = false;
  function setRecording(on) {
    recording = on;
    wave.classList.toggle("active", on);
    if (micBtn) micBtn.classList.toggle("nox-mic-recording", on);
    if (on && navigator.vibrate) {
      try { navigator.vibrate([45, 30, 45]); } catch (e) {}
    }
  }

  const micBtn = Array.from(document.querySelectorAll("button")).find(
    b => b.id === "mic-btn" || /🎤|🎙/.test(b.textContent) || /صوت|voice|mic/i.test(b.title || b.getAttribute("aria-label") || "")
  );
  if (micBtn) {
    micBtn.addEventListener("click", () => {
      setRecording(!recording);
    });
  }

  // Auto-stop wave when user clicks send or types
  const form = document.querySelector("form#chat-form, .composer");
  if (form) {
    form.addEventListener("submit", () => setRecording(false));
  }

  /* -------------------------------------------------------------------
   * 7) Live Status Dot, Mouse Spotlight, Particles & Ripples
   * ------------------------------------------------------------------- */
  const brand = document.querySelector(".topbar .brand");
  if (brand && !brand.querySelector(".nox-status-dot")) {
    const dot = document.createElement("span");
    dot.className = "nox-status-dot";
    dot.title = "NOX AI";
    brand.appendChild(dot);
  }

  if (window.matchMedia("(pointer: fine)").matches) {
    const spot = document.createElement("div");
    spot.id = "nox-spotlight";
    spot.style.opacity = "0";
    document.body.appendChild(spot);
    let ticking = false;
    window.addEventListener("pointermove", e => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        spot.style.left = e.clientX + "px";
        spot.style.top = e.clientY + "px";
        spot.style.opacity = "1";
        ticking = false;
      });
    }, { passive: true });
    window.addEventListener("pointerleave", () => { spot.style.opacity = "0"; });
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const canvas = document.createElement("canvas");
    canvas.id = "nox-fx-canvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0;
    function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
    resize();
    window.addEventListener("resize", resize);
    const COUNT = Math.min(34, Math.max(16, Math.floor(window.innerWidth / 42)));
    const pts = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      c: Math.random() > 0.5 ? "124,92,255" : "34,211,238"
    }));
    function draw() {
      if (!document.hidden) {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.c}, 0.5)`;
          ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  document.addEventListener("click", e => {
    const target = e.target.closest("button, .chip");
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const rip = document.createElement("span");
    rip.className = "nox-ripple";
    rip.style.width = rip.style.height = size + "px";
    rip.style.left = (e.clientX - rect.left - size / 2) + "px";
    rip.style.top = (e.clientY - rect.top - size / 2) + "px";
    target.appendChild(rip);
    setTimeout(() => rip.remove(), 600);
  });

  const scrollBtn = document.createElement("button");
  scrollBtn.id = "nox-scroll-top";
  scrollBtn.type = "button";
  scrollBtn.textContent = "↓";
  document.body.appendChild(scrollBtn);
  window.addEventListener("scroll", () => {
    const dist = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
    scrollBtn.classList.toggle("visible", dist > 260);
  }, { passive: true });
  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
  });

  // Initial apply
  applyTheme(currentTheme);
  applyAdmin(isAdmin);
  applyLang(currentLang);
})();