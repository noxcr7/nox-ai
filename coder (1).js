// ===== محرك الخبير البرمجي الموسّع لـ NOX AI (coder.js v2) =====
// أكثر من 50 كود عملي جاهز عبر 10 لغات وتقنيات + فاحص أخطاء ذكي + تحديات + اختبارات + خرائط تعلم
(function () {
  const SNIPPETS = [
  {
    "keys": [
      "قالب html كامل",
      "بداية html",
      "هيكل html",
      "html starter"
    ],
    "reply": "قالب HTML5 كامل ونظيف يدعم العربية (RTL) ويتجاوب مع الموبايل والبيسي:",
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <title>مشروعي الجديد</title>\n</head>\n<body>\n  <header><h1>أهلاً بك</h1></header>\n  <main><p>محتوى الصفحة هنا.</p></main>\n  <footer><small>© 2026</small></footer>\n</body>\n</html>"
  },
  {
    "keys": [
      "نموذج html",
      "form html",
      "فورم تواصل"
    ],
    "reply": "نموذج تواصل HTML كامل مع تحقق أساسي من الإدخال:",
    "code": "<form id=\"contact-form\">\n  <input type=\"text\" placeholder=\"الاسم الكامل\" required />\n  <input type=\"email\" placeholder=\"البريد الإلكتروني\" required />\n  <textarea rows=\"4\" placeholder=\"رسالتك...\" required></textarea>\n  <button type=\"submit\">إرسال</button>\n</form>"
  },
  {
    "keys": [
      "جدول html",
      "table html"
    ],
    "reply": "مثال جدول HTML منظم مع رأس وجسم:",
    "code": "<table border=\"1\" cellpadding=\"8\">\n  <thead>\n    <tr><th>الاسم</th><th>الرتبة</th><th>النقاط</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>أحمد</td><td>مطور</td><td>120</td></tr>\n    <tr><td>سارة</td><td>مصممة</td><td>150</td></tr>\n  </tbody>\n</table>"
  },
  {
    "keys": [
      "نافذة منبثقة",
      "modal html",
      "popup"
    ],
    "reply": "نافذة منبثقة (Modal) احترافية بـ HTML + JS بدون alert:",
    "code": "<button onclick=\"m.style.display='flex'\">افتح النافذة</button>\n<div id=\"m\" style=\"display:none;position:fixed;inset:0;background:rgba(0,0,0,.6);align-items:center;justify-content:center;\">\n  <div style=\"background:#1e1f20;color:#fff;padding:24px;border-radius:14px;min-width:260px;\">\n    <h3>عنوان النافذة</h3>\n    <p>محتوى الرسالة هنا.</p>\n    <button onclick=\"m.style.display='none'\">إغلاق</button>\n  </div>\n</div>"
  },
  {
    "keys": [
      "شريط تنقل",
      "navbar",
      "هيدر"
    ],
    "reply": "شريط علوي (Navbar) أنيق ومتجاوب:",
    "code": "<header style=\"display:flex;justify-content:space-between;align-items:center;padding:12px 20px;background:#111827;color:#fff;\">\n  <strong>موقعي</strong>\n  <nav style=\"display:flex;gap:16px;\">\n    <a href=\"#home\" style=\"color:#fff;text-decoration:none;\">الرئيسية</a>\n    <a href=\"#about\" style=\"color:#fff;text-decoration:none;\">عنّا</a>\n    <a href=\"#contact\" style=\"color:#fff;text-decoration:none;\">تواصل</a>\n  </nav>\n</header>"
  },
  {
    "keys": [
      "صوت فيديو html",
      "video html",
      "audio html"
    ],
    "reply": "تشغيل فيديو وصوت مباشرة داخل صفحة HTML:",
    "code": "<video controls width=\"100%\" style=\"max-width:500px;border-radius:12px;\">\n  <source src=\"video.mp4\" type=\"video/mp4\" />\n</video>\n\n<audio controls>\n  <source src=\"sound.mp3\" type=\"audio/mpeg\" />\n</audio>"
  },
  {
    "keys": [
      "css flex",
      "flexbox",
      "توسيط عنصر"
    ],
    "reply": "CSS Flexbox — توسيط وترتيب العناصر بسهولة:",
    "code": ".center {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 12px;\n  min-height: 100vh;\n}"
  },
  {
    "keys": [
      "css grid",
      "شبكة بطاقات",
      "متجاوب css"
    ],
    "reply": "CSS Grid ذكي يتكيّف مع شاشة الموبايل والبيسي تلقائياً:",
    "code": ".grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));\n  gap: 16px;\n}"
  },
  {
    "keys": [
      "تأثير زجاجي",
      "glassmorphism",
      "بلور css"
    ],
    "reply": "تصميم بطاقة زجاجية شفافة عصرية (Glassmorphism):",
    "code": ".glass {\n  background: rgba(255, 255, 255, 0.08);\n  backdrop-filter: blur(14px);\n  -webkit-backdrop-filter: blur(14px);\n  border: 1px solid rgba(255, 255, 255, 0.18);\n  border-radius: 18px;\n  padding: 20px;\n}"
  },
  {
    "keys": [
      "انيميشن css",
      "حركة css",
      "keyframes"
    ],
    "reply": "أنيميشن CSS ناعم لتحريك العناصر أو نبضها:",
    "code": "@keyframes float {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-10px); }\n}\n.floating {\n  animation: float 2.4s ease-in-out infinite;\n}"
  },
  {
    "keys": [
      "متغيرات css",
      "css variables",
      "ثيم داكن css"
    ],
    "reply": "تنظيم ألوان موقعك بمتغيرات CSS لتغيير الثيم بسطر واحد:",
    "code": ":root {\n  --bg: #0f172a;\n  --surface: #1e293b;\n  --accent: #6366f1;\n  --text: #f8fafc;\n}\nbody {\n  background: var(--bg);\n  color: var(--text);\n}"
  },
  {
    "keys": [
      "ميديا كويري",
      "media query",
      "تصميم موبايل css"
    ],
    "reply": "قواعد CSS Media Query لتخصيص الموبايل والبيسي:",
    "code": "/* تصميم البيسي */\n.box { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }\n\n/* تصميم الموبايل */\n@media (max-width: 768px) {\n  .box { grid-template-columns: 1fr; }\n}"
  },
  {
    "keys": [
      "زر متدرج",
      "gradient button",
      "تدرج لوني css"
    ],
    "reply": "زر عصري بتدرج لوني وحركة لطيفة عند التمرير:",
    "code": ".btn {\n  background: linear-gradient(135deg, #6366f1, #a855f7);\n  color: #fff;\n  border: none;\n  border-radius: 12px;\n  padding: 12px 24px;\n  font-weight: bold;\n  cursor: pointer;\n  transition: transform 0.15s, box-shadow 0.15s;\n}\n.btn:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);\n}"
  },
  {
    "keys": [
      "fetch js",
      "api js",
      "api جافاسكربت",
      "get js"
    ],
    "reply": "جلب بيانات (GET) من أي API باستخدام async / await:",
    "code": "async function loadUser(name) {\n  try {\n    const res = await fetch(`https://api.github.com/users/${name}`);\n    if (!res.ok) throw new Error('فشل الطلب: ' + res.status);\n    const data = await res.json();\n    console.log(data.name, data.public_repos);\n  } catch (err) {\n    console.error('خطأ:', err.message);\n  }\n}\nloadUser('noxcr7');"
  },
  {
    "keys": [
      "post js",
      "ارسال بيانات api",
      "fetch post"
    ],
    "reply": "إرسال بيانات JSON (POST) إلى سيرفر أو API بـ JavaScript:",
    "code": "async function sendData(payload) {\n  const res = await fetch('https://example.com/api/save', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify(payload)\n  });\n  return await res.json();\n}"
  },
  {
    "keys": [
      "مصفوفات js",
      "map filter reduce",
      "arrays js"
    ],
    "reply": "أقوى 3 دوال للمصفوفات في JavaScript (map, filter, reduce):",
    "code": "const nums = [1, 2, 3, 4, 5, 6];\n\nconst doubled = nums.map(n => n * 2);           // [2,4,6,8,10,12]\nconst evens   = nums.filter(n => n % 2 === 0);  // [2,4,6]\nconst sum     = nums.reduce((a, b) => a + b, 0);// 21\n\nconsole.log({ doubled, evens, sum });"
  },
  {
    "keys": [
      "localstorage",
      "حفظ بيانات المتصفح",
      "تخزين محلي"
    ],
    "reply": "حفظ وقراءة بيانات بأمان في المتصفح (localStorage):",
    "code": "const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };\nconst load = (k, fb = null) => {\n  try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; }\n  catch (e) { return fb; }\n};\n\nsave('profile', { name: 'NOX', level: 5 });\nconsole.log(load('profile'));"
  },
  {
    "keys": [
      "نسخ للحافظة",
      "clipboard js",
      "زر نسخ"
    ],
    "reply": "دالة نسخ نص للحافظة (تشتغل على البيسي والموبايل مع fallback):",
    "code": "async function copyText(text) {\n  try {\n    await navigator.clipboard.writeText(text);\n  } catch (e) {\n    const t = document.createElement('textarea');\n    t.value = text;\n    document.body.appendChild(t);\n    t.select();\n    document.execCommand('copy');\n    t.remove();\n  }\n}"
  },
  {
    "keys": [
      "debounce",
      "بحث سريع js",
      "تأخير البحث"
    ],
    "reply": "دالة Debounce احترافية لتسريع البحث وعدم إرسال طلب مع كل حرف:",
    "code": "function debounce(fn, wait = 300) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), wait);\n  };\n}\n\ninput.addEventListener('input', debounce(e => {\n  console.log('نبحث عن:', e.target.value);\n}, 300));"
  },
  {
    "keys": [
      "canvas loop",
      "حلقة لعبة",
      "requestanimationframe"
    ],
    "reply": "أساس أي لعبة 2D في المتصفح (Game Loop بـ 60 FPS):",
    "code": "const canvas = document.getElementById('game');\nconst ctx = canvas.getContext('2d');\nlet x = 50, speed = 2;\n\nfunction loop() {\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n  x += speed;\n  if (x > canvas.width - 40 || x < 0) speed = -speed;\n  ctx.fillStyle = '#6366f1';\n  ctx.fillRect(x, 100, 40, 40);\n  requestAnimationFrame(loop);\n}\nloop();"
  },
  {
    "keys": [
      "صوت js",
      "مؤثرات صوتية",
      "web audio"
    ],
    "reply": "إصدار مؤثر صوتي للعبة بـ Web Audio API بدون ملفات صوت:",
    "code": "function beep(freq = 620, ms = 110) {\n  const ctx = new (window.AudioContext || window.webkitAudioContext)();\n  const osc = ctx.createOscillator();\n  osc.frequency.value = freq;\n  osc.connect(ctx.destination);\n  osc.start();\n  setTimeout(() => { osc.stop(); ctx.close(); }, ms);\n}"
  },
  {
    "keys": [
      "regex",
      "تحقق ايميل",
      "تحقق رقم عراقي"
    ],
    "reply": "Regex للتحقق من البريد الإلكتروني أو رقم الموبايل العراقي:",
    "code": "const isEmail = s => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(s);\nconst isIraqPhone = s => /^07[3-9]\\d{8}$/.test(s);\n\nconsole.log(isEmail('nox@gmail.com'));   // true\nconsole.log(isIraqPhone('07701234567')); // true"
  },
  {
    "keys": [
      "ضد الاختراق",
      "xss",
      "حماية innerhtml"
    ],
    "reply": "نصيحة أمان ذهبية في JS: لا تحط نص المستخدم داخل innerHTML!",
    "code": "// ❌ خطر (يسمح بحقن كود XSS):\n// el.innerHTML = userInput;\n\n// ✅ آمن 100%:\nel.textContent = userInput;"
  },
  {
    "keys": [
      "وضع داكن js",
      "dark mode toggle"
    ],
    "reply": "تبديل الوضع الداكن/الفاتح وحفظه تلقائياً:",
    "code": "const btn = document.getElementById('themeBtn');\nbtn.addEventListener('click', () => {\n  document.body.classList.toggle('light');\n  localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');\n});"
  },
  {
    "keys": [
      "معاملات الرابط",
      "urlsearchparams",
      "query params"
    ],
    "reply": "قراءة القيم من رابط الصفحة (مثل ?user=ali&page=2):",
    "code": "const params = new URLSearchParams(window.location.search);\nconst user = params.get('user') || 'زائر';\nconsole.log('أهلاً يا:', user);"
  },
  {
    "keys": [
      "بوت ديسكورد",
      "discord bot",
      "ديسكورد بايثون"
    ],
    "reply": "بوت ديسكورد كامل بلغة Python (pip install discord.py):",
    "code": "import discord\nfrom discord.ext import commands\n\nintents = discord.Intents.default()\nintents.message_content = True\nbot = commands.Bot(command_prefix=\"!\", intents=intents)\n\n@bot.event\nasync def on_ready():\n    print(f\"شغال باسم: {bot.user}\")\n\n@bot.command()\nasync def هلا(ctx):\n    await ctx.send(f\"هلا يا {ctx.author.name}!\")\n\n@bot.command()\nasync def جمع(ctx, a: int, b: int):\n    await ctx.send(f\"الناتج: {a + b}\")\n\nbot.run(\"YOUR_TOKEN_HERE\")"
  },
  {
    "keys": [
      "بوت تيليجرام",
      "telegram bot",
      "تيليجرام بايثون"
    ],
    "reply": "بوت تيليجرام بسيط وسريع بلغة Python (pip install python-telegram-bot):",
    "code": "from telegram import Update\nfrom telegram.ext import Application, CommandHandler, ContextTypes\n\nasync def start(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    await update.message.reply_text(\"أهلاً بك في بوتي!\")\n\napp = Application.builder().token(\"YOUR_BOT_TOKEN\").build()\napp.add_handler(CommandHandler(\"start\", start))\napp.run_polling()"
  },
  {
    "keys": [
      "سيرفر بايثون",
      "flask",
      "موقع بايثون"
    ],
    "reply": "بناء سيرفر ويب / API بسيط بـ Python Flask (pip install flask):",
    "code": "from flask import Flask, jsonify\n\napp = Flask(__name__)\n\n@app.route(\"/\")\ndef home():\n    return \"أهلاً بك في سيرفر NOX AI!\"\n\n@app.route(\"/api/info\")\ndef info():\n    return jsonify({\"app\": \"NOX AI\", \"status\": \"online\"})\n\nif __name__ == \"__main__\":\n    app.run(debug=True, port=5000)"
  },
  {
    "keys": [
      "sqlite بايثون",
      "قاعدة بيانات بايثون"
    ],
    "reply": "إنشاء قاعدة بيانات SQLite حقيقية في Python بدون أي تثبيت:",
    "code": "import sqlite3\n\nconn = sqlite3.connect(\"users.db\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT, role TEXT)\")\ncur.execute(\"INSERT INTO users (name, role) VALUES (?, ?)\", (\"Ali\", \"Owner\"))\nconn.commit()\n\nfor row in cur.execute(\"SELECT * FROM users\"):\n    print(row)\nconn.close()"
  },
  {
    "keys": [
      "قراءة ملف بايثون",
      "حفظ ملف بايثون",
      "python file"
    ],
    "reply": "قراءة وكتابة ملفات نصية UTF-8 في Python:",
    "code": "with open(\"data.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"سطر أول\\nسطر ثاني\")\n\nwith open(\"data.txt\", \"r\", encoding=\"utf-8\") as f:\n    print(f.read())"
  },
  {
    "keys": [
      "json بايثون",
      "python json"
    ],
    "reply": "حفظ وقراءة بيانات JSON في Python:",
    "code": "import json\n\ndata = {\"name\": \"NOX\", \"skills\": [\"Python\", \"JS\"]}\nwith open(\"info.json\", \"w\", encoding=\"utf-8\") as f:\n    json.dump(data, f, ensure_ascii=False, indent=2)\n\nwith open(\"info.json\", \"r\", encoding=\"utf-8\") as f:\n    loaded = json.load(f)\n    print(loaded[\"name\"])"
  },
  {
    "keys": [
      "كلاس بايثون",
      "oop python",
      "برمجة كائنية"
    ],
    "reply": "البرمجة الكائنية (OOP / Class) في Python بمثال لعبة:",
    "code": "class Hero:\n    def __init__(self, name, hp=100):\n        self.name = name\n        self.hp = hp\n\n    def hit(self, dmg):\n        self.hp = max(0, self.hp - dmg)\n        print(f\"{self.name}: {self.hp} HP\")\n\nh = Hero(\"NOX\")\nh.hit(30)"
  },
  {
    "keys": [
      "api بايثون",
      "requests python"
    ],
    "reply": "جلب بيانات JSON من API في Python (pip install requests):",
    "code": "import requests\n\nr = requests.get(\"https://api.github.com/users/github\", timeout=10)\nif r.ok:\n    print(r.json()[\"name\"])"
  },
  {
    "keys": [
      "حلقة بايثون",
      "python loop",
      "for بايثون"
    ],
    "reply": "الحلقات (for و while) في Python:",
    "code": "for i in range(1, 6):\n    print(\"رقم:\", i)\n\nn = 3\nwhile n > 0:\n    print(\"عد:\", n)\n    n -= 1"
  },
  {
    "keys": [
      "معالجة اخطاء بايثون",
      "try except python"
    ],
    "reply": "حماية برنامج Python من الانهيار باستخدام try / except:",
    "code": "try:\n    x = int(input(\"ادخل رقماً: \"))\n    print(\"المضاعف:\", x * 2)\nexcept ValueError:\n    print(\"الرجاء إدخال رقم صحيح فقط!\")"
  },
  {
    "keys": [
      "باسورد بايثون",
      "password generator python"
    ],
    "reply": "مولّد كلمات سر قوية وآمنة في Python (مكتبة secrets):",
    "code": "import secrets, string\n\nalphabet = string.ascii_letters + string.digits + \"!@#$%&*\"\npassword = \"\".join(secrets.choice(alphabet) for _ in range(16))\nprint(\"كلمة السر:\", password)"
  },
  {
    "keys": [
      "روبلوكس عملات",
      "leaderstats",
      "roblox coins"
    ],
    "reply": "Roblox Lua: إنشاء عداد عملات (leaderstats) لكل لاعب يدخل السيرفر:",
    "code": "game.Players.PlayerAdded:Connect(function(player)\n    local stats = Instance.new(\"Folder\")\n    stats.Name = \"leaderstats\"\n    stats.Parent = player\n\n    local coins = Instance.new(\"IntValue\")\n    coins.Name = \"Coins\"\n    coins.Value = 0\n    coins.Parent = stats\nend)"
  },
  {
    "keys": [
      "روبلوكس لمس",
      "kill brick",
      "roblox damage"
    ],
    "reply": "Roblox Lua: مكعب يقتل أو يضر اللاعب عند لمسه (Kill Brick):",
    "code": "local part = script.Parent\npart.Touched:Connect(function(hit)\n    local humanoid = hit.Parent:FindFirstChild(\"Humanoid\")\n    if humanoid then\n        humanoid.Health = 0\n    end\nend)"
  },
  {
    "keys": [
      "روبلوكس سرعة",
      "speed pad",
      "roblox speed"
    ],
    "reply": "Roblox Lua: منصة تزيد سرعة اللاعب عند الوقوف عليها:",
    "code": "script.Parent.Touched:Connect(function(hit)\n    local hum = hit.Parent:FindFirstChild(\"Humanoid\")\n    if hum then\n        hum.WalkSpeed = 35\n    end\nend)"
  },
  {
    "keys": [
      "روبلوكس تيليبورت",
      "teleport roblox"
    ],
    "reply": "Roblox Lua: نقل اللاعب (Teleport) إلى نقطة ثانية عند اللمس:",
    "code": "local target = workspace.DestinationPart\nscript.Parent.Touched:Connect(function(hit)\n    local root = hit.Parent:FindFirstChild(\"HumanoidRootPart\")\n    if root then\n        root.CFrame = target.CFrame + Vector3.new(0, 3, 0)\n    end\nend)"
  },
  {
    "keys": [
      "روبلوكس حفظ",
      "datastore roblox"
    ],
    "reply": "Roblox Lua: حفظ نقاط اللاعب تلقائياً (DataStoreService):",
    "code": "local DSS = game:GetService(\"DataStoreService\")\nlocal store = DSS:GetDataStore(\"CoinsData\")\n\ngame.Players.PlayerAdded:Connect(function(p)\n    local ok, val = pcall(function() return store:GetAsync(p.UserId) end)\n    local ls = Instance.new(\"Folder\", p); ls.Name = \"leaderstats\"\n    local c = Instance.new(\"IntValue\", ls); c.Name = \"Coins\"; c.Value = (ok and val) or 0\nend)\n\ngame.Players.PlayerRemoving:Connect(function(p)\n    pcall(function() store:SetAsync(p.UserId, p.leaderstats.Coins.Value) end)\nend)"
  },
  {
    "keys": [
      "يونيتي حركة",
      "unity movement",
      "unity c#"
    ],
    "reply": "Unity C#: سكربت حركة اللاعب بالكيبورد أو الأسهم:",
    "code": "using UnityEngine;\n\npublic class PlayerMove : MonoBehaviour\n{\n    public float speed = 6f;\n    void Update()\n    {\n        float x = Input.GetAxis(\"Horizontal\");\n        float z = Input.GetAxis(\"Vertical\");\n        transform.Translate(new Vector3(x, 0, z) * speed * Time.deltaTime, Space.World);\n    }\n}"
  },
  {
    "keys": [
      "يونيتي قفز",
      "unity jump"
    ],
    "reply": "Unity C#: قفز اللاعب باستخدام Rigidbody:",
    "code": "using UnityEngine;\n\npublic class PlayerJump : MonoBehaviour\n{\n    public float jumpForce = 6f;\n    Rigidbody rb;\n    void Start() { rb = GetComponent<Rigidbody>(); }\n    void Update()\n    {\n        if (Input.GetKeyDown(KeyCode.Space))\n            rb.AddForce(Vector3.up * jumpForce, ForceMode.Impulse);\n    }\n}"
  },
  {
    "keys": [
      "يونيتي صحة",
      "unity health",
      "unity damage"
    ],
    "reply": "Unity C#: نظام صحة وضرر جاهز للاعب أو العدو:",
    "code": "using UnityEngine;\n\npublic class Health : MonoBehaviour\n{\n    public int hp = 100;\n    public void TakeDamage(int amount)\n    {\n        hp -= amount;\n        if (hp <= 0) Destroy(gameObject);\n    }\n}"
  },
  {
    "keys": [
      "كود c++",
      "بداية c++",
      "cpp"
    ],
    "reply": "أساسيات C++: إدخال رقمين وطباعة المجموع:",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cout << \"ادخل رقمين: \";\n    cin >> a >> b;\n    cout << \"المجموع = \" << (a + b) << endl;\n    return 0;\n}"
  },
  {
    "keys": [
      "vector c++",
      "مصفوفة ديناميكية c++"
    ],
    "reply": "استخدام Vector وحلقة for الحديثة في C++:",
    "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {10, 20, 30};\n    nums.push_back(40);\n    for (int n : nums) cout << n << \" \";\n    return 0;\n}"
  },
  {
    "keys": [
      "اوامر sql",
      "sql crud",
      "استعلامات sql"
    ],
    "reply": "أهم أوامر SQL الأساسية (CRUD):",
    "code": "CREATE TABLE users (id INT PRIMARY KEY, name TEXT, role TEXT);\nINSERT INTO users VALUES (1, 'Ali', 'Owner');\nSELECT * FROM users WHERE role = 'Owner';\nUPDATE users SET role = 'Admin' WHERE id = 1;\nDELETE FROM users WHERE id = 1;"
  },
  {
    "keys": [
      "sql join",
      "ربط جدولين sql"
    ],
    "reply": "ربط جدولين باستخدام INNER JOIN في SQL:",
    "code": "SELECT users.name, orders.total\nFROM users\nINNER JOIN orders ON users.id = orders.user_id\nORDER BY orders.total DESC;"
  },
  {
    "keys": [
      "اوامر git",
      "git commands",
      "اوامر جيت"
    ],
    "reply": "أهم أوامر Git اليومية لحفظ ورفع مشاريعك على GitHub:",
    "code": "git init\ngit status\ngit add .\ngit commit -m \"تحديث جديد\"\ngit push origin main\ngit pull origin main"
  },
  {
    "keys": [
      "فروع git",
      "git branch",
      "دمج git"
    ],
    "reply": "العمل بالفروع (Branches) في Git بأمان بدون تخريب الكود الأصلي:",
    "code": "git checkout -b new-feature   # إنشاء فرع جديد والانتقال إليه\ngit add .\ngit commit -m \"ميزة جديدة\"\ngit checkout main             # العودة للرئيسي\ngit merge new-feature         # دمج الميزة بالرئيسي"
  },
  {
    "keys": [
      "اوامر لينكس",
      "linux commands",
      "ترمينال"
    ],
    "reply": "أهم أوامر Linux / Terminal الأساسية:",
    "code": "pwd          # عرض المجلد الحالي\nls -la       # عرض جميع الملفات\ncd folder    # الدخول لمجلد\nmkdir test   # إنشاء مجلد جديد\nrm file.txt  # حذف ملف\ncat file.txt # قراءة محتوى ملف"
  },
  {
    "keys": [
      "اوامر cmd",
      "windows cmd"
    ],
    "reply": "أهم أوامر موجه الأوامر (CMD) على ويندوز:",
    "code": "dir          :: عرض الملفات\ncd folder    :: الدخول لمجلد\nmkdir test   :: إنشاء مجلد\ncls          :: مسح الشاشة\nipconfig     :: عرض عنوان الشبكة\npython --version :: فحص نسخة بايثون"
  }
];
  const CHALLENGES = [
  [
    "مبتدئ",
    "اكتب دالة تجمع رقمين وترجع الناتج، وإذا أكبر من 100 تطبع «كبير»."
  ],
  [
    "مبتدئ",
    "اكتب حلقة تطبع فقط الأرقام الزوجية من 1 إلى 20."
  ],
  [
    "مبتدئ",
    "اكتب برنامج يطلب اسم المستخدم ويطبع ترحيب باسمه."
  ],
  [
    "مبتدئ",
    "احسب مجموع الأرقام من 1 إلى 100 باستخدام حلقة."
  ],
  [
    "متوسط",
    "اكتب دالة تعكس أي نص بدون استخدام reverse الجاهزة."
  ],
  [
    "متوسط",
    "اكتب دالة ترجع أكبر رقم وأصغر رقم داخل أي قائمة."
  ],
  [
    "متوسط",
    "اصنع عداد نقرات بـ HTML+JS يحفظ الرقم في localStorage."
  ],
  [
    "متوسط",
    "اكتب كود يتحقق إذا الكلمة Palindrome (مثل radar أو level)."
  ],
  [
    "متوسط",
    "اكتب دالة تحسب كم مرة تكرر كل حرف داخل كلمة."
  ],
  [
    "متقدم",
    "ابنِ نظام بحث فوري داخل قائمة منتجات مع Debounce."
  ],
  [
    "متقدم",
    "اكتب برنامج FizzBuzz من 1 إلى 50 (قابل القسمة على 3 Fizz وعلى 5 Buzz وعليهما معاً FizzBuzz)."
  ],
  [
    "متقدم",
    "اصنع مؤقت Pomodoro (25 دقيقة عمل + 5 دقائق راحة) بواجهة أنيقة."
  ]
];
  const QUIZZES = [
  "اختبار JS:\nشنو يطبع console.log(typeof '123')؟\nالجواب: string (لأن الرقم داخل علامات تنصيص).",
  "اختبار JS:\nشنو الفرق بين = و == و === ؟\nالجواب: = للإسناد، == يقارن القيمة فقط، === يقارن القيمة والنوع معاً (الأدق).",
  "اختبار JS:\nشنو يطبع [1,2,3].map(x => x * 2)؟\nالجواب: [2, 4, 6].",
  "اختبار HTML:\nشنو الفرق بين <div> و <span>؟\nالجواب: <div> يأخذ عرض السطر كامل (Block)، و <span> يأخذ قد النص فقط (Inline).",
  "اختبار CSS:\nأي خاصية تستخدمها لتدوير زوايا البطاقة؟\nالجواب: border-radius.",
  "اختبار Python:\nشنو يطبع print(len([10, 20, 30, 40]))؟\nالجواب: 4.",
  "اختبار Python:\nشنو نوع البيانات {}؟\nالجواب: dict (قاموس فارغ).",
  "اختبار Git:\nأي أمر يرفع تعديلاتك إلى GitHub؟\nالجواب: git push origin main.",
  "اختبار SQL:\nأي أمر يُستخدم لجلب البيانات من جدول؟\nالجواب: SELECT.",
  "اختبار أمان:\nليش نفضّل textContent على innerHTML عند عرض نص المستخدم؟\nالجواب: لمنع ثغرة XSS (حقن كود خبيث داخل الصفحة)."
];
  const ROADMAPS = {
  "ويب": "خريطة احتراف تطوير الويب:\n1. HTML5 (أسبوع): الهيكل والنماذج والجداول.\n2. CSS3 (أسبوعين): Flexbox، Grid، المتغيرات، والتجاوب مع الموبايل.\n3. JavaScript (شهر): المتغيرات، الدوال، المصفوفات، DOM، fetch API، localStorage.\n4. Git & GitHub: حفظ المشاريع والنشر المجاني.\n5. React / Next.js + قاعدة بيانات حقيقية (Firebase أو Supabase).",
  "بايثون": "خريطة احتراف Python:\n1. الأساسيات (أسبوعين): متغيرات، شروط، حلقات، دوال.\n2. البيانات (أسبوعين): Lists، Dicts، Sets، والملفات وJSON.\n3. البرمجة الكائنية OOP + try/except.\n4. مشاريع حقيقية: بوت ديسكورد/تيليجرام، Flask API، SQLite، أتمتة.\n5. التخصص: الذكاء الاصطناعي أو تحليل البيانات أو الويب.",
  "العاب": "خريطة احتراف صناعة الألعاب:\n1. ألعاب ويب خفيفة: HTML Canvas + JavaScript.\n2. ألعاب Roblox: لغة Lua داخل Roblox Studio + DataStore.\n3. ألعاب 2D/3D: محرك Unity (C#) أو Godot (GDScript).\n4. ألعاب ضخمة: Unreal Engine (C++).",
  "امن": "خريطة أساسيات الأمن السيبراني:\n1. أساسيات الشبكات (IP, DNS, HTTP/HTTPS).\n2. نظام Linux وأوامر الترمينال.\n3. أساسيات Python وJavaScript.\n4. حماية المواقع (OWASP Top 10: XSS, SQL Injection, CSRF).\n5. التدريب العملي على منصات قانونية مثل TryHackMe."
};

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[إأآا]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[؟?!.,،;:]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function detectLang(code) {
    if (/<html|<!doctype|<div|<button|<script/i.test(code)) return 'HTML / Web';
    if (/\bdef\s+\w+\(|\bimport\s+\w+|print\(/.test(code)) return 'Python';
    if (/#include\s*</.test(code)) return 'C++';
    if (/using UnityEngine|public class /.test(code)) return 'C# (Unity)';
    if (/game\.Players|Instance\.new/.test(code)) return 'Lua (Roblox)';
    if (/\b(SELECT|INSERT|UPDATE|DELETE|CREATE TABLE)\b/i.test(code)) return 'SQL';
    if (/\b(function|const|let|document\.|console\.)/.test(code)) return 'JavaScript';
    if (/[{].*:[\s\S]*;[\s\S]*[}]/.test(code)) return 'CSS';
    return 'كود عام';
  }

  function analyzeCode(code) {
    const issues = [];
    const lines = code.split('\n');
    const lang = detectLang(code);

    // توازن الأقواس
    const pairs = [['{', '}', 'الأقواس {}'], ['(', ')', 'الأقواس ()'], ['[', ']', 'الأقواس []']];
    for (const [oCh, cCh, name] of pairs) {
      let o = 0, c = 0;
      for (const ch of code) { if (ch === oCh) o++; if (ch === cCh) c++; }
      if (o !== c) issues.push(`• عدم توازن في ${name}: فتح (${o}) ≠ إغلاق (${c}).`);
    }

    // أخطاء وممارسات JS
    const jsChecks = [
      [/\bconsol\./g, 'خطأ إملائي: consol. ← الصحيح console.'],
      [/\bdocumnt\./g, 'خطأ إملائي: documnt. ← الصحيح document.'],
      [/getElementByID/g, 'getElementByID ← الصحيح getElementById (d صغيرة).'],
      [/\bfuncton\b/g, 'functon ← الصحيح function.'],
      [/\bretrun\b/g, 'retrun ← الصحيح return.'],
      [/\.length\(\)/g, 'length خاصية وليست دالة — احذف ().'],
      [/\beval\(/g, 'تحذير أمني: تجنب استخدام eval() قدر الإمكان.'],
      [/\binnerHTML\s*=/g, 'ملاحظة أمان: تأكد أنك لا تضع نص مستخدم غير منظّف داخل innerHTML (الأأمن textContent).'],
    ];
    for (const [re, msg] of jsChecks) {
      if (re.test(code)) issues.push('• ' + msg);
    }

    // فحص Python
    if (lang === 'Python') {
      lines.forEach((ln, idx) => {
        const t = ln.trim();
        if (/^(def|class|if|elif|else|for|while|try|except|finally)\b/.test(t) && !t.endsWith(':') && !t.startsWith('#')) {
          issues.push(`• سطر ${idx + 1}: ناقصه نقطتين (:) في نهاية جملة Python.`);
        }
      });
      if (/\t/.test(code) && /^  +\S/m.test(code)) {
        issues.push('• تحذير: يوجد خلط بين Tab والمسافات في المسافات البادئة (Indentation).');
      }
    }

    // فحص وسوم HTML
    if (lang === 'HTML / Web') {
      ['div', 'script', 'style', 'button', 'form', 'section', 'table', 'ul', 'ol', 'header', 'main', 'footer'].forEach(tag => {
        const o = (code.match(new RegExp('<' + tag + '\\b', 'gi')) || []).length;
        const c = (code.match(new RegExp('</' + tag + '>', 'gi')) || []).length;
        if (o > c) issues.push(`• HTML: وسم <${tag}> مفتوح (${o}) ومغلق (${c}) — تأكد من إغلاقه.`);
      });
    }

    const funcs = (code.match(/\b(function|def|class)\s+\w+/g) || []).length;
    const head = `📊 تحليل الكود (${lang}):\n• الأسطر: ${lines.length} | الأحرف: ${code.length} | الدوال/الكلاسات: ${funcs}`;
    if (!issues.length) {
      return `${head}\n\n✅ ممتاز! الكود نظيف وخالٍ من الأخطاء الهيكلية والأخطاء الشائعة.`;
    }
    return `${head}\n\n⚠️ الملاحظات المكتشفة (${issues.length}):\n${issues.join('\n')}`;
  }

  window.NOX_CODER = function (rawText) {
    const text = String(rawText || '').trim();
    const q = norm(text);
    if (!q) return null;

    // 1) فحص الكود
    const fix = text.match(/^(?:افحص|فحص|صحح|تصحيح|دقق|راجع)(?: الكود)?\s*:\s*([\s\S]+)$/);
    if (fix && fix[1].trim().length > 3) {
      return { text: analyzeCode(fix[1].trim()) };
    }

    // 2) خرائط التعلم
    if (/(خريطه|خطه تعلم|مسار تعلم|مسار)/.test(q)) {
      if (/(ويب|مواقع|frontend|فرونت)/.test(q)) return { text: ROADMAPS['ويب'] };
      if (/(بايثون|python)/.test(q)) return { text: ROADMAPS['بايثون'] };
      if (/(العاب|لعب|game|روبلوكس|يونيتي)/.test(q)) return { text: ROADMAPS['العاب'] };
      if (/(امن|سيبراني|هكر|حمايه)/.test(q)) return { text: ROADMAPS['امن'] };
    }

    // 3) تحدي / اختبار برمجي
    if (/(تحدي برمجي|مساله برمجه|تمرين برمجي|تحدي كود)/.test(q)) {
      const [lvl, task] = CHALLENGES[Math.floor(Math.random() * CHALLENGES.length)];
      return { text: `🔥 تحدي برمجي (${lvl}):\n${task}\n\n(بعد ما تحله اكتب «افحص الكود:» + حلك!)` };
    }
    if (/(اختبار برمجه|سؤال برمجه|كويز برمجه)/.test(q)) {
      return { text: QUIZZES[Math.floor(Math.random() * QUIZZES.length)] };
    }

    // 4) بحث ذكي بالأفضل تطابقاً في موسوعة الأكواد
    let best = null;
    let bestScore = 0;
    for (const item of SNIPPETS) {
      for (const k of item.keys) {
        const nk = norm(k);
        if (q === nk) return { text: item.reply, code: item.code };
        if (q.includes(nk) && nk.length > bestScore) {
          bestScore = nk.length;
          best = item;
        }
      }
    }
    if (best) return { text: best.reply, code: best.code };

    // 5) قائمة كل الأكواد المتوفرة
    if (/(قائمه الاكواد|موسوعه الاكواد|الاكواد الجاهزه|شنو عندك اكواد)/.test(q)) {
      return {
        text: 'موسوعة coder.js v2 تضم ' + SNIPPETS.length + ' كوداً جاهزاً في:\n• HTML5 (قالب، نموذج، جدول، نافذة، شريط، فيديو)\n• CSS3 (Flexbox، Grid، Glass، أنيميشن، متغيرات، Media Query)\n• JavaScript (fetch GET/POST، map/filter/reduce، localStorage، Debounce، Canvas، Web Audio، Regex، XSS)\n• Python (بوت ديسكورد، بوت تيليجرام، Flask، SQLite، ملفات، JSON، OOP، باسورد، try/except)\n• Roblox Lua (leaderstats، Kill Brick، Speed، Teleport، DataStore)\n• Unity C# (حركة، قفز، صحة)\n• C++ و SQL و Git و Linux و CMD\n• بالإضافة إلى: «افحص الكود:» + «تحدي برمجي» + «اختبار برمجة» + «خريطة تعلم»!'
      };
    }

    return null;
  };
})();