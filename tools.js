// ===== أدوات وذاكرة NOX AI الذكية (tools.js) =====
// يشمل: الذاكرة الشخصية + أمر تعلّم: + مولد باسوردات + مؤقت حي + محوّل وحدات + عداد كلمات + عملة/رقم عشوائي
(function () {
  const MEM_KEY = 'nox_ai_memory_v1';
  const LEARN_KEY = 'nox_ai_learned_v1';

  function load(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function save(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  let mem = load(MEM_KEY, { name: '', notes: [] });
  let learned = load(LEARN_KEY, []);

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[إأآا]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .trim();
  }

  function showLiveTimer(totalSec, label) {
    const chatLog = document.getElementById('chat-log');
    if (!chatLog) return;
    setTimeout(() => {
      const box = document.createElement('div');
      box.className = 'msg bot';
      box.style.cssText = 'background:#1e1f20;border:1px solid #7c6ff6;border-radius:14px;padding:12px 16px;display:inline-flex;align-items:center;gap:12px;max-width:fit-content;';
      let left = totalSec;
      const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
      box.innerHTML = `<span>⏱️ ${label}:</span><strong style="font-size:20px;color:#a5b4fc;direction:ltr">${fmt(left)}</strong>`;
      chatLog.appendChild(box);
      const tEl = box.querySelector('strong');
      const id = setInterval(() => {
        left--;
        if (left <= 0) {
          clearInterval(id);
          tEl.textContent = 'انتهى الوقت!';
          tEl.style.color = '#22c55e';
        } else {
          tEl.textContent = fmt(left);
        }
      }, 1000);
    }, 900);
  }

  window.NOX_TOOLS = function (rawText) {
    const text = String(rawText || '').trim();
    const q = norm(text);
    if (!q) return null;

    // 1) أمر التعلّم المباشر: تعلم: السؤال = الجواب
    const learnMatch = text.match(/^(?:تعلم|تعلّم)\s*:\s*([^=]+)=\s*(.+)$/);
    if (learnMatch) {
      const key = learnMatch[1].trim();
      const val = learnMatch[2].trim();
      if (key && val) {
        learned = learned.filter(x => norm(x.k) !== norm(key));
        learned.unshift({ k: key, v: val });
        save(LEARN_KEY, learned);
        return { text: `تم! تعلّمت منك الآن:\nإذا سألتني «${key}» راح أجاوبك: «${val}»` };
      }
    }

    // فحص ما تعلّمه المستخدم
    const hit = learned.find(x => q.includes(norm(x.k)));
    if (hit) {
      return { text: hit.v };
    }

    // 2) الذاكرة الشخصية: حفظ الاسم والملاحظات
    const nameMatch = text.match(/(?:اسمي|انا اسمي|أناديني|ناديني)\s+([^\s،.,!؟?]{2,20})/);
    if (nameMatch && !q.startsWith('شنو') && !q.startsWith('ما') && !q.startsWith('ايش')) {
      mem.name = nameMatch[1].trim();
      save(MEM_KEY, mem);
      return { text: `تشرفنا يا ${mem.name}! حفظت اسمك بذاكرتي وراح أتذكرك دايماً.` };
    }
    if (/(شنو اسمي|ما اسمي|ايش اسمي|تعرف اسمي|تتذكر اسمي)/.test(q)) {
      return { text: mem.name ? `أكيد أتذكرك! اسمك ${mem.name}.` : 'ما قلت لي اسمك بعد! اكتب: «اسمي ...» وراح أحفظه.' };
    }

    const saveNote = text.match(/^(?:احفظ|تذكر|تذكّر)\s*:\s*(.+)$/);
    if (saveNote) {
      const note = saveNote[1].trim();
      mem.notes.push(note);
      mem.notes = mem.notes.slice(-30);
      save(MEM_KEY, mem);
      return { text: `حفظتها بذاكرتي: «${note}»` };
    }

    if (/(شنو تتذكر|ماذا تتذكر|ذاكرتي|ملاحظاتي)/.test(q)) {
      if (!mem.name && !mem.notes.length) return { text: 'ذاكرتي فارغة حالياً — تقدر تقول «اسمي ...» أو «احفظ: ...».' };
      const lines = [];
      if (mem.name) lines.push(`• اسمك: ${mem.name}`);
      mem.notes.forEach(n => lines.push(`• ${n}`));
      return { text: `هذا اللي أتذكره عنك:\n${lines.join('\n')}` };
    }

    if (/(انسى كل شي|امسح الذاكرة|مسح الذاكرة)/.test(q)) {
      mem = { name: '', notes: [] };
      save(MEM_KEY, mem);
      return { text: 'مسحت ذاكرتي الشخصية بالكامل!' };
    }

    // 3) مولد باسوردات قوية
    if (/(باسورد|كلمة سر|كلمة مرور)/.test(q) && /(اصنع|سوي|ولد|ولّد|اعطيني|قوي|جديد|عشوائي)/.test(q)) {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';
      let pw = '';
      for (let i = 0; i < 16; i++) pw += chars[Math.floor(Math.random() * chars.length)];
      return { text: 'جهزت لك كلمة سر قوية عشوائية (16 حرف ورمز):', code: pw };
    }

    // 4) مؤقت حي داخل المحادثة
    const tm = q.match(/(?:مؤقت|تايمر|timer)\s+(\d+)\s*(ثانية|ثواني|ث|دقيقة|دقائق|د)?/);
    if (tm) {
      const num = parseInt(tm[1], 10);
      const unit = tm[2] || 'ثانية';
      const isMin = unit.startsWith('د');
      const sec = Math.min(3600, num * (isMin ? 60 : 1));
      if (sec > 0) {
        showLiveTimer(sec, isMin ? `${num} دقيقة` : `${num} ثانية`);
        return { text: `شغّلت لك المؤقت (${isMin ? num + ' دقيقة' : num + ' ثانية'})! راح يبدأ العد بالأسفل مباشرة.` };
      }
    }

    // 5) محول وحدات سريع
    const conv = q.match(/(?:حول|حوّل)\s+(\d+(?:\.\d+)?)\s*(كم|كيلومتر|متر|م|سم|كغ|كيلو|غرام|جم|ساعة|ساعات|دقيقة|دقائق|ميجا|جيجا)\s+(?:الى|ل|إلى)\s*(كم|كيلومتر|متر|م|سم|كغ|كيلو|غرام|جم|ساعة|ساعات|دقيقة|دقائق|ميجا|جيجا)/);
    if (conv) {
      const val = parseFloat(conv[1]);
      const from = conv[2], to = conv[3];
      const rules = [
        [['كم', 'كيلومتر'], ['متر', 'م'], v => v * 1000, 'متر'],
        [['متر', 'م'], ['كم', 'كيلومتر'], v => v / 1000, 'كم'],
        [['متر', 'م'], ['سم'], v => v * 100, 'سم'],
        [['سم'], ['متر', 'م'], v => v / 100, 'متر'],
        [['كغ', 'كيلو'], ['غرام', 'جم'], v => v * 1000, 'غرام'],
        [['غرام', 'جم'], ['كغ', 'كيلو'], v => v / 1000, 'كغ'],
        [['ساعة', 'ساعات'], ['دقيقة', 'دقائق'], v => v * 60, 'دقيقة'],
        [['دقيقة', 'دقائق'], ['ساعة', 'ساعات'], v => v / 60, 'ساعة'],
        [['جيجا'], ['ميجا'], v => v * 1024, 'ميجا'],
        [['ميجا'], ['جيجا'], v => v / 1024, 'جيجا'],
      ];
      const r = rules.find(([f, t]) => f.includes(from) && t.includes(to));
      if (r) {
        const out = Number(r[2](val).toFixed(4));
        return { text: `النتيجة: ${val} ${from} = ${out} ${r[3]}` };
      }
    }

    // 6) عملة / رقم عشوائي / عداد كلمات
    if (/(ارمي عملة|رمي عملة|صورة لو كتابة|عملة عشوائية)/.test(q)) {
      const face = Math.random() < 0.5 ? 'صورة 🪙' : 'كتابة 🪙';
      return { text: `رميت العملة والنتيجة هي: **${face}**` };
    }
    const rnd = q.match(/رقم عشوائي.*?(\d+).*?(?:الى|إلى|-)\s*(\d+)/);
    if (rnd) {
      let a = parseInt(rnd[1], 10), b = parseInt(rnd[2], 10);
      if (a > b) [a, b] = [b, a];
      const res = Math.floor(Math.random() * (b - a + 1)) + a;
      return { text: `الرقم العشوائي بين ${a} و ${b} هو: ${res}` };
    }
    const cnt = text.match(/^(?:كم كلمة في|عدد كلمات|احصي)\s*:\s*([\s\S]+)$/);
    if (cnt) {
      const body = cnt[1].trim();
      const words = body ? body.split(/\s+/).length : 0;
      const chars = body.length;
      return { text: `تحليل النص:\n• عدد الكلمات: ${words}\n• عدد الأحرف: ${chars}` };
    }

    return null;
  };
})();