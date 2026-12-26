/* =====================================================================
 * NOX AI — fx.js (ALL-IN-ONE: Full CSS + Settings + 10 Languages + Admin Lock + +Menu + Voice FX)
 * ملف مستقل 100% — يضيف كل التعديلات بدون تعديل app.js أو plugins.js
 *
 * التركيب في index.html (قبل </body>):
 *   <script src="fx.js"></script>
 * ===================================================================== */

(function () {
  "use strict";

  /* -------------------------------------------------------------------
   * 0) Inject Full Modern UI CSS directly (guaranteed load, 1 single file!)
   * ------------------------------------------------------------------- */
  const NOX_CSS_ID = "nox-ui-v3-style";
  if (!document.getElementById(NOX_CSS_ID)) {
    const st = document.createElement("style");
    st.id = NOX_CSS_ID;
    st.textContent = `/* =====================================================================
 * NOX AI — style.css (Modern Animated Glass UI v2.1)
 * 100% متوافق مع index.html / app.js / sidebar.js / plugins.js / fx.js
 * بدون أي مكتبات خارجية أو CDN
 * ===================================================================== */

:root {
  --bg: #07080d;
  --surface: rgba(18, 21, 33, 0.80);
  --surface-solid: #121521;
  --surface-2: rgba(28, 33, 52, 0.88);
  --border: rgba(148, 163, 255, 0.16);
  --border-strong: rgba(148, 163, 255, 0.34);
  --text: #eef1ff;
  --muted: #98a2c4;
  --accent: #7c5cff;
  --accent-2: #22d3ee;
  --accent-3: #f472b6;
  --danger: #ef4444;
  --user-bubble: linear-gradient(135deg, #252b48 0%, #2f2358 100%);
  --glow: 0 0 28px rgba(124, 92, 255, 0.35);
  --shadow-lg: 0 20px 60px rgba(0, 0, 0, 0.5);
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}

/* ---------- CRITICAL: Honor HTML hidden attribute everywhere ---------- */
[hidden] {
  display: none !important;
}

/* ---------- Reset & Base ---------- */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html,
body {
  height: 100%;
  font-family: "Cairo", "Tajawal", "Segoe UI", system-ui, -apple-system, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

body {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  position: relative;
}

/* ---------- Animated Aurora Background ---------- */
body::before,
body::after {
  content: "";
  position: fixed;
  inset: -25%;
  z-index: -2;
  pointer-events: none;
  filter: blur(85px);
  opacity: 0.42;
  animation: noxAurora 20s ease-in-out infinite alternate;
}

body::before {
  background:
    radial-gradient(circle at 18% 22%, rgba(124, 92, 255, 0.55) 0%, transparent 42%),
    radial-gradient(circle at 82% 28%, rgba(34, 211, 238, 0.40) 0%, transparent 40%),
    radial-gradient(circle at 52% 82%, rgba(244, 114, 182, 0.25) 0%, transparent 45%);
}

body::after {
  background:
    radial-gradient(circle at 75% 78%, rgba(99, 102, 241, 0.32) 0%, transparent 38%),
    radial-gradient(circle at 22% 72%, rgba(16, 185, 129, 0.22) 0%, transparent 38%);
  animation-duration: 28s;
  animation-direction: alternate-reverse;
  opacity: 0.3;
}

@keyframes noxAurora {
  0%   { transform: translate3d(0, 0, 0) scale(1) rotate(0deg); }
  50%  { transform: translate3d(-3%, 2.5%, 0) scale(1.06) rotate(4deg); }
  100% { transform: translate3d(3%, -2%, 0) scale(1.03) rotate(-3deg); }
}

/* Light theme soft background */
:root[data-theme="light"] body::before,
:root[data-theme="light"] body::after {
  opacity: 0.22;
}

/* ---------- Custom Slim Scrollbar ---------- */
::-webkit-scrollbar {
  width: 7px;
  height: 7px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 255, 0.28);
  border-radius: 999px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(148, 163, 255, 0.5);
}

/* ---------- Top Navigation Bar ---------- */
.topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 22px;
  background: rgba(10, 12, 22, 0.7);
  backdrop-filter: blur(22px) saturate(160%);
  -webkit-backdrop-filter: blur(22px) saturate(160%);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);
}

:root[data-theme="light"] .topbar {
  background: rgba(255, 255, 255, 0.78);
}

.topbar .brand {
  display: flex;
  align-items: center;
  gap: 11px;
  font-weight: 800;
  font-size: 18px;
  letter-spacing: 0.6px;
  user-select: none;
}

.topbar .brand .logo {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-weight: 900;
  font-size: 19px;
  color: #fff;
  background: linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%);
  box-shadow: 0 0 22px rgba(124, 92, 255, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.4);
  animation: noxLogoFloat 4s ease-in-out infinite;
  overflow: hidden;
}

.topbar .brand .logo::after {
  content: "";
  position: absolute;
  inset: -40%;
  background: linear-gradient(120deg, transparent 35%, rgba(255, 255, 255, 0.45) 50%, transparent 65%);
  transform: translateX(-100%);
  animation: noxShine 5.5s ease-in-out infinite;
}

@keyframes noxLogoFloat {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-2.5px); }
}

@keyframes noxShine {
  0%, 72%  { transform: translateX(-120%) rotate(18deg); }
  100%     { transform: translateX(120%) rotate(18deg); }
}

.topbar .brand span {
  background: linear-gradient(90deg, var(--text) 0%, #c4b5fd 50%, #67e8f9 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: noxGradientText 7s linear infinite;
}

:root[data-theme="light"] .topbar .brand span {
  background: linear-gradient(90deg, #1e1b4b 0%, #4f46e5 55%, #0891b2 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

@keyframes noxGradientText {
  to { background-position: 200% center; }
}

.topbar .actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

/* ---------- Buttons ---------- */
button {
  position: relative;
  font-family: inherit;
  cursor: pointer;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 8px 15px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--text);
  background: var(--surface-2);
  backdrop-filter: blur(12px);
  transition: transform 0.22s var(--ease), border-color 0.22s var(--ease), box-shadow 0.25s var(--ease), background 0.22s var(--ease);
  overflow: hidden;
}

button:hover {
  transform: translateY(-1.5px);
  border-color: var(--border-strong);
  box-shadow: 0 8px 22px rgba(124, 92, 255, 0.22);
}

button:active {
  transform: translateY(0) scale(0.97);
}

#new-chat-btn {
  background: linear-gradient(135deg, var(--accent) 0%, #5b6cf9 100%);
  border-color: rgba(255, 255, 255, 0.18);
  color: #fff;
  box-shadow: 0 6px 20px rgba(124, 92, 255, 0.35);
}

#new-chat-btn:hover {
  box-shadow: 0 10px 28px rgba(124, 92, 255, 0.55);
}

.btn-outline {
  background: rgba(255, 255, 255, 0.05);
  border-color: var(--border);
  color: var(--text);
}

.btn-outline:hover {
  background: rgba(124, 92, 255, 0.14);
  border-color: var(--accent);
}

/* ---------- Admin-Only Custom Commands Button ---------- */
#open-cmds-btn {
  display: none !important;
}

body.nox-admin #open-cmds-btn {
  display: inline-flex !important;
  align-items: center;
  gap: 6px;
}

/* ---------- Main Chat Wrapper ---------- */
.chat-wrapper {
  flex: 1;
  width: 100%;
  max-width: 940px;
  margin: 0 auto;
  padding: 20px 18px 140px;
  display: flex;
  flex-direction: column;
  position: relative;
}

/* ---------- Welcome Screen ---------- */
.welcome {
  text-align: center;
  margin: auto 0;
  padding: 36px 16px 20px;
  animation: noxFadeUp 0.75s var(--ease) both;
}

.welcome h1 {
  font-size: clamp(2rem, 5vw, 3.25rem);
  font-weight: 900;
  line-height: 1.25;
  margin-bottom: 12px;
  background: linear-gradient(120deg, #ffffff 0%, #a78bfa 35%, #38bdf8 70%, #f472b6 100%);
  background-size: 260% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: noxGradientText 8s linear infinite;
}

:root[data-theme="light"] .welcome h1 {
  background: linear-gradient(120deg, #1e1b4b 0%, #4f46e5 40%, #0891b2 80%, #db2777 100%);
  background-size: 260% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.welcome p {
  font-size: 15.5px;
  color: var(--muted);
  max-width: 600px;
  margin: 0 auto 28px;
  line-height: 1.8;
}

/* ---------- Interactive Suggestion Chips ---------- */
.suggestions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
  max-width: 780px;
  margin: 0 auto;
}

.chip {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 15px 16px;
  border-radius: var(--radius-md);
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--text);
  font-size: 13.8px;
  font-weight: 600;
  backdrop-filter: blur(16px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  transition: transform 0.28s var(--ease), border-color 0.28s var(--ease), box-shadow 0.3s var(--ease), background 0.28s var(--ease);
  overflow: hidden;
  animation: noxFadeUp 0.6s var(--ease) both;
}

.chip::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(120deg, transparent 20%, rgba(124, 92, 255, 0.22) 50%, transparent 80%);
  transform: translateX(120%);
  transition: transform 0.65s var(--ease);
}

.chip:hover {
  transform: translateY(-4px) scale(1.015);
  border-color: var(--accent);
  box-shadow: 0 14px 34px rgba(124, 92, 255, 0.25);
}

.chip:hover::before {
  transform: translateX(-120%);
}

/* ---------- Chat Log & Messages ---------- */
#chat-log,
.chat-log {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.msg {
  position: relative;
  padding: 15px 19px;
  border-radius: var(--radius-md);
  line-height: 1.85;
  font-size: 14.8px;
  word-wrap: break-word;
  animation: noxMsgIn 0.38s var(--ease) both;
}

@keyframes noxMsgIn {
  from { opacity: 0; transform: translateY(14px) scale(0.985); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes noxFadeUp {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}

.msg.user {
  align-self: flex-start;
  max-width: min(82%, 680px);
  background: var(--user-bubble);
  border: 1px solid rgba(167, 139, 250, 0.35);
  border-bottom-right-radius: 6px;
  box-shadow: 0 10px 28px rgba(76, 29, 149, 0.22);
  color: #fff;
}

.msg.bot {
  align-self: stretch;
  background: var(--surface);
  border: 1px solid var(--border);
  border-bottom-left-radius: 6px;
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.22);
}

.msg.bot::before {
  content: "";
  position: absolute;
  top: 0;
  right: 18px;
  left: 18px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(124, 92, 255, 0.55), rgba(34, 211, 238, 0.55), transparent);
}

.bot-text {
  white-space: pre-wrap;
}

/* ---------- Code Blocks ---------- */
pre,
code {
  font-family: "JetBrains Mono", "Fira Code", "Cascadia Code", Consolas, monospace;
}

pre {
  direction: ltr;
  text-align: left;
  background: #0a0d17 !important;
  border: 1px solid rgba(148, 163, 255, 0.22);
  border-radius: 14px;
  padding: 16px 18px;
  margin: 12px 0;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.65;
  color: #e2e8ff;
  box-shadow: inset 0 2px 14px rgba(0, 0, 0, 0.45);
}

:not(pre) > code {
  direction: ltr;
  unicode-bidi: isolate;
  background: rgba(124, 92, 255, 0.16);
  border: 1px solid rgba(124, 92, 255, 0.3);
  color: #c4b5fd;
  padding: 2px 7px;
  border-radius: 7px;
  font-size: 0.9em;
}

/* ---------- Floating Input Bar / Composer ---------- */
.composer,
.input-bar,
.chat-input-bar,
form#chat-form {
  position: fixed;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  width: min(920px, calc(100% - 24px));
  z-index: 35;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius-lg);
  background: var(--surface);
  backdrop-filter: blur(24px) saturate(160%);
  -webkit-backdrop-filter: blur(24px) saturate(160%);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-lg), 0 0 0 1px rgba(255, 255, 255, 0.03);
  transition: border-color 0.25s var(--ease), box-shadow 0.25s var(--ease);
}

.composer:focus-within,
.input-bar:focus-within,
.chat-input-bar:focus-within,
form#chat-form:focus-within {
  border-color: var(--accent);
  box-shadow: var(--shadow-lg), 0 0 0 3px rgba(124, 92, 255, 0.22), 0 0 30px rgba(34, 211, 238, 0.14);
}

.composer input,
.composer textarea,
.input-bar input,
.input-bar textarea,
.chat-input-bar input,
form#chat-form input,
form#chat-form textarea {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text);
  font-family: inherit;
  font-size: 15px;
  line-height: 1.5;
  padding: 8px 10px;
  resize: none;
}

.composer input::placeholder,
.composer textarea::placeholder,
form#chat-form input::placeholder,
form#chat-form textarea::placeholder {
  color: var(--muted);
}

#send-btn,
button[type="submit"] {
  background: linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%);
  color: #fff;
  border: none;
  border-radius: 14px;
  padding: 10px 20px;
  font-weight: 700;
  box-shadow: 0 6px 20px rgba(124, 92, 255, 0.4);
}

/* ---------- Attachment Menu Popover (inside + button) ---------- */
.attach-menu,
.nox-attach-popover {
  position: fixed !important;
  bottom: 84px;
  right: max(16px, calc(50% - 455px));
  z-index: 60 !important;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 210px;
  padding: 10px;
  border-radius: 18px;
  background: rgba(16, 19, 32, 0.94);
  border: 1px solid var(--border-strong);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: var(--shadow-lg), 0 0 24px rgba(124, 92, 255, 0.22);
  opacity: 0;
  transform: translateY(10px) scale(0.95);
  pointer-events: none;
  transition: opacity 0.2s var(--ease), transform 0.25s var(--ease);
}

:root[dir="ltr"] .attach-menu,
:root[dir="ltr"] .nox-attach-popover {
  right: auto;
  left: max(16px, calc(50% - 455px));
}

:root[data-theme="light"] .attach-menu,
:root[data-theme="light"] .nox-attach-popover {
  background: rgba(255, 255, 255, 0.96);
}

.attach-menu.open,
.nox-attach-popover.open {
  opacity: 1;
  transform: translateY(0) scale(1);
  pointer-events: auto;
}

.attach-menu button,
.nox-attach-popover button {
  width: 100%;
  justify-content: flex-start;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid transparent;
  font-size: 13.5px;
}

.attach-menu button:hover,
.nox-attach-popover button:hover {
  background: rgba(124, 92, 255, 0.16);
  border-color: var(--accent);
}

/* ---------- Voice Recording Waveform & Pulse ---------- */
.nox-mic-recording {
  background: linear-gradient(135deg, #ef4444, #f43f5e) !important;
  color: #fff !important;
  border-color: rgba(255, 255, 255, 0.4) !important;
  animation: noxMicPulse 1.1s ease-in-out infinite !important;
}

@keyframes noxMicPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.65); transform: scale(1); }
  50%      { box-shadow: 0 0 0 12px rgba(239, 68, 68, 0); transform: scale(1.07); }
}

#nox-voice-wave {
  position: fixed;
  bottom: 86px;
  left: 50%;
  transform: translate(-50%, 14px) scale(0.92);
  z-index: 65;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px;
  border-radius: 999px;
  background: rgba(24, 14, 24, 0.94);
  border: 1px solid rgba(239, 68, 68, 0.55);
  backdrop-filter: blur(18px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), 0 0 24px rgba(239, 68, 68, 0.35);
  color: #fecaca;
  font-size: 13.5px;
  font-weight: 700;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.22s ease, transform 0.25s var(--ease);
}

#nox-voice-wave.active {
  opacity: 1;
  transform: translate(-50%, 0) scale(1);
}

.nox-wave-bars {
  display: flex;
  align-items: center;
  gap: 3px;
  height: 20px;
}

.nox-wave-bars span {
  display: block;
  width: 3.5px;
  height: 6px;
  border-radius: 999px;
  background: linear-gradient(to top, #ef4444, #f472b6, #38bdf8);
  animation: noxWaveBar 0.85s ease-in-out infinite;
}

.nox-wave-bars span:nth-child(2) { animation-delay: 0.12s; }
.nox-wave-bars span:nth-child(3) { animation-delay: 0.24s; }
.nox-wave-bars span:nth-child(4) { animation-delay: 0.36s; }
.nox-wave-bars span:nth-child(5) { animation-delay: 0.48s; }

@keyframes noxWaveBar {
  0%, 100% { height: 6px; opacity: 0.65; }
  50%      { height: 20px; opacity: 1; }
}

/* ---------- Modals (Properly layered ABOVE input bar!) ---------- */
.modal-backdrop,
.nox-settings-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(5, 7, 14, 0.74);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  z-index: 100 !important;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modal-backdrop.open,
.nox-settings-backdrop.open {
  display: flex !important;
  animation: noxFadeIn 0.22s ease both;
}

@keyframes noxFadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

.modal,
.nox-settings-card {
  width: min(560px, 100%);
  max-height: 86vh;
  overflow-y: auto;
  background: rgba(16, 19, 32, 0.96);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
  padding: 24px;
  color: var(--text);
  box-shadow: var(--shadow-lg), 0 0 40px rgba(124, 92, 255, 0.2);
  animation: noxMsgIn 0.3s var(--ease) both;
  z-index: 101;
}

:root[data-theme="light"] .modal,
:root[data-theme="light"] .nox-settings-card {
  background: rgba(255, 255, 255, 0.98);
}

.modal-head,
.nox-settings-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 14px;
  margin-bottom: 18px;
  border-bottom: 1px solid var(--border);
}

.modal input,
.modal textarea,
.modal select,
.nox-settings-card input,
.nox-settings-card select,
.field input,
.field textarea {
  width: 100%;
  background: rgba(8, 10, 18, 0.85) !important;
  border: 1px solid var(--border-strong) !important;
  border-radius: 12px !important;
  color: #eef1ff !important;
  padding: 10px 13px !important;
  font-family: inherit !important;
  font-size: 14px !important;
  outline: none !important;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

:root[data-theme="light"] .modal input,
:root[data-theme="light"] .modal textarea,
:root[data-theme="light"] .nox-settings-card input,
:root[data-theme="light"] .nox-settings-card select {
  background: #f3f5fc !important;
  color: #171c30 !important;
}

.modal input:focus,
.modal textarea:focus,
.nox-settings-card input:focus,
.nox-settings-card select:focus {
  border-color: var(--accent) !important;
  box-shadow: 0 0 0 3px rgba(124, 92, 255, 0.25) !important;
}

/* Settings sections */
.nox-setting-group {
  margin-bottom: 18px;
  padding: 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border);
}

.nox-setting-label {
  display: block;
  font-weight: 700;
  font-size: 14px;
  margin-bottom: 10px;
  color: var(--text);
}

.nox-theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(115px, 1fr));
  gap: 8px;
}

.nox-theme-pill {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 9px 10px;
  border-radius: 12px;
  font-size: 12.8px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.04);
}

.nox-theme-pill.active {
  border-color: var(--accent);
  background: linear-gradient(135deg, rgba(124, 92, 255, 0.28), rgba(34, 211, 238, 0.18));
  box-shadow: 0 0 16px rgba(124, 92, 255, 0.25);
}

.nox-admin-row {
  display: flex;
  gap: 8px;
  align-items: center;
}

.nox-admin-row input {
  flex: 1;
}

/* ---------- Hide native modal if not open (safety net) ---------- */
#cmds-modal:not(.open),
.cmds-modal:not(.open),
#commands-modal:not(.open) {
  display: none !important;
}

/* ---------- Toast Notification ---------- */
.toast,
#toast {
  position: fixed;
  top: 76px;
  left: 50%;
  transform: translate(-50%, -18px);
  z-index: 140;
  padding: 10px 20px;
  border-radius: 999px;
  background: rgba(18, 22, 38, 0.95);
  border: 1px solid rgba(124, 92, 255, 0.55);
  color: #fff;
  font-size: 13.5px;
  font-weight: 600;
  backdrop-filter: blur(16px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), 0 0 18px rgba(124, 92, 255, 0.28);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s var(--ease), transform 0.3s var(--ease);
}

.toast.show,
#toast.show {
  opacity: 1;
  transform: translate(-50%, 0);
}

/* ---------- FX Layer Helpers ---------- */
#nox-fx-canvas {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: 0.58;
}

#nox-spotlight {
  position: fixed;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  pointer-events: none;
  z-index: -1;
  background: radial-gradient(circle, rgba(124, 92, 255, 0.16) 0%, rgba(34, 211, 238, 0.06) 35%, transparent 70%);
  transform: translate(-50%, -50%);
  transition: opacity 0.4s ease;
}

.nox-status-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 10px #22c55e;
  animation: noxPulse 2s ease-in-out infinite;
  margin-right: 4px;
}

@keyframes noxPulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50%      { transform: scale(1.35); opacity: 0.55; }
}

.nox-ripple {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.38);
  transform: scale(0);
  animation: noxRippleAnim 0.55s ease-out forwards;
  pointer-events: none;
}

@keyframes noxRippleAnim {
  to { transform: scale(3.5); opacity: 0; }
}

#nox-scroll-top {
  position: fixed;
  bottom: 98px;
  left: 22px;
  z-index: 38;
  width: 42px;
  height: 42px;
  padding: 0;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 18px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.35);
  opacity: 0;
  transform: translateY(12px) scale(0.9);
  pointer-events: none;
  transition: opacity 0.25s var(--ease), transform 0.25s var(--ease);
}

#nox-scroll-top.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
  pointer-events: auto;
}

/* ---------- Mobile Polish ---------- */
@media (max-width: 640px) {
  .topbar { padding: 10px 14px; }
  .topbar .brand { font-size: 16px; }
  .topbar .brand .logo { width: 34px; height: 34px; font-size: 17px; }
  .chat-wrapper { padding: 14px 12px 128px; }
  .welcome { padding: 20px 6px 12px; }
  .suggestions { grid-template-columns: 1fr 1fr; gap: 9px; }
  .chip { padding: 12px 10px; font-size: 12.8px; }
  .msg { padding: 12px 14px; font-size: 14px; }
  .msg.user { max-width: 90%; }
  button { padding: 7px 11px; font-size: 12.5px; }
  #nox-spotlight { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Extra safety: hide stray native voice status until active */
.voice-status:not(.active):not(.show) { display: none !important; }
`;
    document.head.appendChild(st);
  }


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