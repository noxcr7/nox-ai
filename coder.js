// ===== محرك الخبير البرمجي لـ NOX AI (coder.js) =====
// يشمل: فاحص ومكتشف أخطاء الكود + موسوعة أكواد عملية + تحديات + اختبارات + خرائط تعلم
(function () {
  const SNIPPETS = [
  {
    "keys": [
      "بوت ديسكورد",
      "discord bot",
      "ديسكورد بايثون"
    ],
    "reply": "قالب بوت ديسكورد حقيقي بلغة Python (مكتبة discord.py):\n1) ثبّت المكتبة: pip install discord.py\n2) بدّل YOUR_TOKEN بتوكن بوتك الخاص (لا تشاركه مع أحد!).",
    "code": "import discord\nfrom discord.ext import commands\n\nintents = discord.Intents.default()\nintents.message_content = True\nbot = commands.Bot(command_prefix=\"!\", intents=intents)\n\n@bot.event\nasync def on_ready():\n    print(f\"البوت شغال باسم: {bot.user}\")\n\n@bot.command()\nasync def هلا(ctx):\n    await ctx.send(f\"هلا بيك يا {ctx.author.name}!\")\n\n@bot.command()\nasync def جمع(ctx, a: int, b: int):\n    await ctx.send(f\"الناتج: {a + b}\")\n\nbot.run(\"YOUR_TOKEN\")"
  },
  {
    "keys": [
      "حركة لاعب روبلوكس",
      "روبلوكس عملات",
      "leaderstats",
      "roblox script"
    ],
    "reply": "سكربت Roblox Studio (Lua) جاهز لصناعة عداد عملات ونقاط (leaderstats) يظهر بكل اللاعبين:",
    "code": "game.Players.PlayerAdded:Connect(function(player)\n    local leaderstats = Instance.new(\"Folder\")\n    leaderstats.Name = \"leaderstats\"\n    leaderstats.Parent = player\n\n    local coins = Instance.new(\"IntValue\")\n    coins.Name = \"Coins\"\n    coins.Value = 0\n    coins.Parent = leaderstats\nend)"
  },
  {
    "keys": [
      "حركة لاعب يونيتي",
      "unity movement",
      "سي شارب حركة",
      "unity c#"
    ],
    "reply": "سكربت Unity (C#) كامل لتحريك اللاعب بأسهم الكيبورد أو WASD:",
    "code": "using UnityEngine;\n\npublic class PlayerMove : MonoBehaviour\n{\n    public float speed = 6f;\n\n    void Update()\n    {\n        float x = Input.GetAxis(\"Horizontal\");\n        float z = Input.GetAxis(\"Vertical\");\n        Vector3 move = new Vector3(x, 0, z) * speed * Time.deltaTime;\n        transform.Translate(move, Space.World);\n    }\n}"
  },
  {
    "keys": [
      "قراءة ملف بايثون",
      "حفظ ملف بايثون",
      "python file"
    ],
    "reply": "أفضل طريقة لكتابة وقراءة الملفات في Python بأمان:",
    "code": "# كتابة نص إلى ملف\nwith open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"هلا بيك في NOX AI\\nالسطر الثاني\")\n\n# قراءة الملف\nwith open(\"notes.txt\", \"r\", encoding=\"utf-8\") as f:\n    content = f.read()\n    print(content)"
  },
  {
    "keys": [
      "حلقة بايثون",
      "for بايثون",
      "while بايثون",
      "python loop"
    ],
    "reply": "أمثلة واضحة للحلقات (Loops) في Python:",
    "code": "# حلقة for لطباعة الأرقام من 1 إلى 5\nfor i in range(1, 6):\n    print(\"رقم:\", i)\n\n# حلقة while\ncount = 3\nwhile count > 0:\n    print(\"عد تنازلي:\", count)\n    count -= 1"
  },
  {
    "keys": [
      "دالة بايثون",
      "function python",
      "def بايثون"
    ],
    "reply": "طريقة كتابة دالة (Function) نظيفة في Python:",
    "code": "def greet(name):\n    return f\"أهلاً يا {name}!\"\n\ndef calc_average(nums):\n    return sum(nums) / len(nums) if nums else 0\n\nprint(greet(\"أحمد\"))\nprint(\"المعدل:\", calc_average([80, 90, 100]))"
  },
  {
    "keys": [
      "قاموس بايثون",
      "dictionary python",
      "قائمة بايثون",
      "list python"
    ],
    "reply": "الفرق بين القائمة (List) والقاموس (Dictionary) في Python:",
    "code": "# قائمة (List)\ngames = [\"Minecraft\", \"PUBG\", \"Valorant\"]\ngames.append(\"Roblox\")\nprint(games[0])  # Minecraft\n\n# قاموس (Dictionary)\nuser = {\"name\": \"Ali\", \"age\": 20, \"role\": \"Owner\"}\nprint(user[\"name\"])  # Ali"
  },
  {
    "keys": [
      "api بايثون",
      "requests python",
      "جلب بيانات بايثون"
    ],
    "reply": "كيف تجلب بيانات من أي API مجاني في Python (pip install requests):",
    "code": "import requests\n\nurl = \"https://api.github.com/users/github\"\nres = requests.get(url, timeout=10)\n\nif res.status_code == 200:\n    data = res.json()\n    print(\"الاسم:\", data.get(\"name\"))\n    print(\"المتابعين:\", data.get(\"followers\"))\nelse:\n    print(\"خطأ:\", res.status_code)"
  },
  {
    "keys": [
      "كلاس بايثون",
      "oop python",
      "برمجة كائنية"
    ],
    "reply": "شرح عملي للبرمجة الكائنية (OOP / Class) في Python:",
    "code": "class Player:\n    def __init__(self, name, hp=100):\n        self.name = name\n        self.hp = hp\n\n    def take_damage(self, amount):\n        self.hp = max(0, self.hp - amount)\n        print(f\"{self.name} بقى عنده {self.hp} صحة\")\n\np1 = Player(\"NOX\")\np1.take_damage(25)"
  },
  {
    "keys": [
      "fetch js",
      "api js",
      "api جافاسكربت",
      "جلب بيانات js"
    ],
    "reply": "كيف تجلب بيانات من API في JavaScript باستخدام async / await:",
    "code": "async function getUser(username) {\n  try {\n    const res = await fetch(`https://api.github.com/users/${username}`);\n    if (!res.ok) throw new Error('المستخدم غير موجود');\n    const data = await res.json();\n    console.log('الاسم:', data.name, '| المستودعات:', data.public_repos);\n  } catch (err) {\n    console.error('خطأ:', err.message);\n  }\n}\n\ngetUser('noxcr7');"
  },
  {
    "keys": [
      "localstorage",
      "حفظ بيانات المتصفح",
      "تخزين محلي"
    ],
    "reply": "أفضل طريقة لحفظ واسترجاع البيانات في المتصفح (localStorage) بأمان:",
    "code": "function saveData(key, value) {\n  try {\n    localStorage.setItem(key, JSON.stringify(value));\n  } catch (e) {}\n}\n\nfunction loadData(key, fallback = null) {\n  try {\n    const raw = localStorage.getItem(key);\n    return raw ? JSON.parse(raw) : fallback;\n  } catch (e) { return fallback; }\n}\n\nsaveData('user', { name: 'NOX', score: 150 });\nconsole.log(loadData('user'));"
  },
  {
    "keys": [
      "css flex",
      "flexbox",
      "توسيط عنصر css",
      "ترتيب عناصر"
    ],
    "reply": "أشهر وأقوى طريقة لترتيب وتوسيط العناصر في CSS (Flexbox):",
    "code": ".center-box {\n  display: flex;\n  justify-content: center; /* توسيط أفقي */\n  align-items: center;     /* توسيط عمودي */\n  gap: 12px;\n  min-height: 100vh;\n}"
  },
  {
    "keys": [
      "css grid",
      "شبكة بطاقات",
      "تصميم متجاوب css"
    ],
    "reply": "كود CSS Grid ذكي يرتّب البطاقات تلقائياً على البيسي والموبايل بدون media query:",
    "code": ".cards-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 16px;\n  padding: 16px;\n}"
  },
  {
    "keys": [
      "sql crud",
      "اوامر sql",
      "استعلامات sql",
      "قواعد بيانات sql"
    ],
    "reply": "أهم 4 أوامر SQL (إنشاء، قراءة، تعديل، حذف):",
    "code": "-- إنشاء جدول\nCREATE TABLE users (id INT PRIMARY KEY, name TEXT, role TEXT);\n\n-- إضافة\nINSERT INTO users VALUES (1, 'Ali', 'Owner');\n\n-- قراءة\nSELECT * FROM users WHERE role = 'Owner';\n\n-- تعديل\nUPDATE users SET role = 'Admin' WHERE id = 1;\n\n-- حذف\nDELETE FROM users WHERE id = 1;"
  },
  {
    "keys": [
      "كود c++",
      "اساسيات c++",
      "بداية c++",
      "cpp"
    ],
    "reply": "هيكل برنامج C++ كامل مع جمع رقمين وحلقة:",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cout << \"ادخل رقمين: \";\n    cin >> a >> b;\n    cout << \"المجموع = \" << (a + b) << endl;\n    return 0;\n}"
  },
  {
    "keys": [
      "اوامر git",
      "git commands",
      "رفع مشروع github",
      "اوامر جيت"
    ],
    "reply": "أهم أوامر Git اللي يستخدمها كل مبرمج يومياً:",
    "code": "git init                 # إنشاء مستودع جديد\ngit status               # عرض الملفات المعدلة\ngit add .                # تجهيز كل الملفات للحفظ\ngit commit -m \"تحديث\"    # حفظ نسخة برسالة واضحة\ngit push origin main     # رفع التعديلات إلى GitHub\ngit pull origin main     # سحب آخر التعديلات"
  },
  {
    "keys": [
      "صوت js",
      "مؤثرات صوتية",
      "web audio"
    ],
    "reply": "كود JavaScript يصدر صوت «بيب» للعبة بدون أي ملفات صوت خارجية:",
    "code": "function playBeep(freq = 600, ms = 120) {\n  const ctx = new (window.AudioContext || window.webkitAudioContext)();\n  const osc = ctx.createOscillator();\n  const gain = ctx.createGain();\n  osc.frequency.value = freq;\n  osc.connect(gain);\n  gain.connect(ctx.destination);\n  osc.start();\n  setTimeout(() => { osc.stop(); ctx.close(); }, ms);\n}\n// playBeep(800, 100);"
  },
  {
    "keys": [
      "اساسيات regex",
      "تحقق ايميل",
      "regex email"
    ],
    "reply": "كود JavaScript للتحقق من صحة البريد الإلكتروني أو رقم الهاتف:",
    "code": "const isEmail = email => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);\nconst isPhone = phone => /^07\\d{9}$/.test(phone); // صيغة رقم عراقي\n\nconsole.log(isEmail('test@gmail.com')); // true\nconsole.log(isPhone('07701234567'));    // true"
  }
];
  const CHALLENGES = [
  [
    "مبتدئ",
    "اكتب دالة تجمع رقمين وترجع الناتج، وإذا كان الناتج أكبر من 100 تطبع «كبير»."
  ],
  [
    "مبتدئ",
    "اكتب حلقة تطبع فقط الأرقام الزوجية من 1 إلى 20."
  ],
  [
    "متوسط",
    "اكتب دالة تعكس أي كلمة (مثال: hello تصير olleh) بدون استخدام دالة reverse الجاهزة."
  ],
  [
    "متوسط",
    "اكتب دالة تستلم قائمة أرقام وترجع أكبر رقم وأصغر رقم فيها."
  ],
  [
    "متوسط",
    "اصنع عداد نقرات بسيط في HTML + JS يحفظ عدد النقرات حتى لو سوّيت Refresh للصفحة!"
  ],
  [
    "متقدم",
    "اكتب برنامج يتحقق إذا كانت الكلمة Palindrome (تُقرأ من اليمين واليسار بنفس الشكل، مثل radar)."
  ]
];
  const QUIZZES = [
  "اختبار برمجة 1:\nشنو يطبع هذا الكود في JavaScript؟\nconsole.log(typeof '123');\nالجواب: string (لأن الرقم محاط بعلامات تنصيص!).",
  "اختبار برمجة 2:\nشنو الفرق بين = و === في JavaScript؟\nالجواب: (=) لإسناد قيمة لمتغير، و (===) للمقارنة الدقيقة بالقيمة والنوع معاً.",
  "اختبار برمجة 3:\nفي HTML، شنو الفرق بين <div> و <span>؟\nالجواب: <div> عنصر Block ياخذ السطر كله، و <span> عنصر Inline ياخذ على قد المحتوى فقط.",
  "اختبار برمجة 4:\nفي Python، شنو يطبع print(len([10, 20, 30, 40]))؟\nالجواب: 4 (عدد عناصر القائمة)."
];
  const ROADMAPS = {
  "ويب": "خريطة تعلم تطوير المواقع (خطوة بخطوة):\n1. HTML — بناء هيكل الصفحة (أسبوع).\n2. CSS — الألوان والتصميم المتجاوب بـ Flexbox & Grid (أسبوعين).\n3. JavaScript — الحركة والتفاعل والأدوات (شهر).\n4. Git & GitHub — حفظ مشاريعك ونشرها مجاناً.\n5. React أو Next.js + قاعدة بيانات (Firebase / Supabase).",
  "بايثون": "خريطة تعلم Python (خطوة بخطوة):\n1. المتغيرات والأنواع والشروط (if/else).\n2. الحلقات (for/while) والقوائم والقواميس.\n3. الدوال (def) والملفات (open).\n4. البرمجة الكائنية (OOP/Classes).\n5. مشاريع عملية: بوت ديسكورد، أتمتة، مواقع (Flask/FastAPI)، أو ذكاء اصطناعي.",
  "العاب": "خريطة تعلم صناعة الألعاب:\n1. ألعاب متصفح سريعة: HTML Canvas + JavaScript.\n2. ألعاب Roblox: لغة Lua داخل Roblox Studio.\n3. ألعاب 2D/3D احترافية: محرك Unity (C#) أو Godot (GDScript).\n4. ألعاب ضخمة: محرك Unreal Engine (C++)."
};

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[إأآا]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .trim();
  }

  // ===== محلّل ومُكتشف الأخطاء البرمجية الحقيقي =====
  function analyzeCode(code) {
    const issues = [];
    const lines = code.split('\n');

    // فحص توازن الأقواس
    const pairs = [['{', '}', 'الأقواس المجعدة {}'], ['(', ')', 'الأقواس الدائرية ()'], ['[', ']', 'الأقواس المربعة []']];
    for (const [open, close, name] of pairs) {
      let o = 0, c = 0;
      for (const ch of code) { if (ch === open) o++; if (ch === close) c++; }
      if (o !== c) issues.push(`• عدم توازن في ${name}: عدد الفتح (${o}) ≠ عدد الإغلاق (${c}).`);
    }

    // أخطاء إملائية شائعة في JavaScript
    const jsTypos = [
      [/\bconsol\./g, 'كتبت consol. والصحيح console.'],
      [/\bdocumnt\./g, 'كتبت documnt. والصحيح document.'],
      [/getElementByID/g, 'كتبت getElementByID والصحيح getElementById (d صغيرة).'],
      [/\bfuncton\b/g, 'كتبت functon والصحيح function.'],
      [/\bretrun\b/g, 'كتبت retrun والصحيح return.'],
      [/\blength\(\)/g, 'length خاصية وليست دالة — احذف الأقواس ().'],
    ];
    for (const [re, msg] of jsTypos) {
      if (re.test(code)) issues.push('• خطأ شائع في JS: ' + msg);
    }

    // فحص Python بدون نقطتين :
    lines.forEach((ln, idx) => {
      const t = ln.trim();
      if (/^(def|class|if|elif|else|for|while)\b/.test(t) && !t.endsWith(':') && !t.includes('{') && !t.includes('(' + ') {')) {
        if (!t.includes(';')) {
          issues.push(`• سطر ${idx + 1}: يبدو كسطر Python ناقصه نقطتين (:) في النهاية.`);
        }
      }
    });

    // فحص وسوم HTML غير المغلقة
    ['div', 'script', 'style', 'button', 'form', 'section', 'table'].forEach(tag => {
      const openCount = (code.match(new RegExp('<' + tag + '\\b', 'gi')) || []).length;
      const closeCount = (code.match(new RegExp('</' + tag + '>', 'gi')) || []).length;
      if (openCount > closeCount) {
        issues.push(`• في HTML: وسم <${tag}> مفتوح (${openCount}) ومغلق (${closeCount}) فقط — تأكد من إغلاقه.`);
      }
    });

    const funcs = (code.match(/\b(function|def|class)\s+\w+/g) || []).length;
    const summary = `📊 تحليل الكود:
• عدد الأسطر: ${lines.length}
• عدد الدوال/الكلاسات المكتشفة: ${funcs}`;

    if (!issues.length) {
      return `${summary}

✅ ممتاز! لم أجد أخطاء هيكلية واضحة (الأقواس والوسوم والأخطاء الإملائية الشائعة سليمة).`;
    }
    return `${summary}

⚠️ الملاحظات والأخطاء المكتشفة:
${issues.join('\n')}`;
  }

  window.NOX_CODER = function (rawText) {
    const text = String(rawText || '').trim();
    const q = norm(text);
    if (!q) return null;

    // 1) فحص/تصحيح كود ملصق
    const fixMatch = text.match(/^(?:افحص|فحص|صحح|تصحيح|دقق)(?: الكود)?\s*:\s*([\s\S]+)$/);
    if (fixMatch && fixMatch[1].trim().length > 4) {
      return { text: analyzeCode(fixMatch[1].trim()) };
    }

    // 2) خرائط التعلم
    if (/(خريطة|خطة تعلم|شلون اتعلم|مسار)/.test(q)) {
      if (/(ويب|مواقع|frontend|فرونت)/.test(q)) return { text: ROADMAPS['ويب'] };
      if (/(بايثون|python)/.test(q)) return { text: ROADMAPS['بايثون'] };
      if (/(العاب|لعب|game|روبلوكس|يونيتي)/.test(q)) return { text: ROADMAPS['العاب'] };
    }

    // 3) تحدي برمجي / اختبار برمجة
    if (/(تحدي برمجي|مسألة برمجة|تمرين برمجي|اعطيني تحدي كود)/.test(q)) {
      const [lvl, task] = CHALLENGES[Math.floor(Math.random() * CHALLENGES.length)];
      return { text: `🔥 تحدي برمجي (المستوى: ${lvl}):
${task}

(إذا كتبت الحل، اكتب «افحص الكود:» ثم الصق حلك حتى أفحصه لك!)` };
    }
    if (/(اختبار برمجة|سؤال برمجة|كويز برمجة)/.test(q)) {
      const pick = QUIZZES[Math.floor(Math.random() * QUIZZES.length)];
      return { text: pick };
    }

    // 4) موسوعة الأكواد العملية
    for (const item of SNIPPETS) {
      if (item.keys.some(k => q.includes(norm(k)))) {
        return { text: item.reply, code: item.code };
      }
    }

    return null;
  };
})();