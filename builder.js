// ===== محرك البرمجة الذكي لـ NOX AI (builder.js) =====
// يقرأ طلب المستخدم بدقة (النوع، الاسم، اللون، الوضع داكن/فاتح) ويولّد كوداً كاملاً وحقيقياً
// + يضيف زر "▶ تشغيل" على كل بطاقة كود حتى تجرب اللعبة أو الموقع فوراً داخل نافذة منبثقة!

(function () {
  // ---------- CSS لنافذة التشغيل ----------
  const st = document.createElement('style');
  st.textContent = `
    .nox-run-btn {
      background: #16a34a !important;
      color: #fff !important;
      margin-left: 6px;
      padding: 4px 11px !important;
      font-size: 11.5px !important;
      border-radius: 999px !important;
    }
    .nox-run-btn:hover { background: #15803d !important; }
    .nox-runner-bg {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.8);
      z-index: 90;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 14px;
    }
    .nox-runner-bg.open { display: flex; }
    .nox-runner-box {
      width: min(920px, 100%);
      height: min(86vh, 720px);
      background: #131314;
      border: 1px solid #333537;
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .nox-runner-head {
      padding: 10px 14px;
      background: #1e1f20;
      border-bottom: 1px solid #333537;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 13px;
      color: #e3e3e3;
    }
    .nox-runner-box iframe {
      flex: 1;
      width: 100%;
      border: none;
      background: #fff;
    }
  `;
  document.head.appendChild(st);

  // ---------- نافذة التشغيل ----------
  const runnerBg = document.createElement('div');
  runnerBg.className = 'nox-runner-bg';
  runnerBg.innerHTML = `
    <div class="nox-runner-box">
      <div class="nox-runner-head">
        <strong>▶ تشغيل المشروع مباشرة — NOX AI</strong>
        <button type="button" id="nox-runner-close">إغلاق ×</button>
      </div>
      <iframe id="nox-runner-frame" sandbox="allow-scripts allow-forms allow-modals"></iframe>
    </div>
  `;
  document.body.appendChild(runnerBg);
  const runnerFrame = runnerBg.querySelector('#nox-runner-frame');

  function openRunner(code) {
    runnerFrame.srcdoc = code;
    runnerBg.classList.add('open');
  }
  function closeRunner() {
    runnerBg.classList.remove('open');
    runnerFrame.srcdoc = '';
  }
  runnerBg.querySelector('#nox-runner-close').addEventListener('click', closeRunner);
  runnerBg.addEventListener('click', e => { if (e.target === runnerBg) closeRunner(); });

  // إضافة زر "▶ تشغيل" تلقائياً لكل بطاقة كود HTML تظهر بالمحادثة
  function decorateCodeCards() {
    document.querySelectorAll('.code-card').forEach(card => {
      if (card.dataset.noxRunAdded) return;
      const pre = card.querySelector('pre');
      const head = card.querySelector('.code-card-head');
      if (!pre || !head) return;
      const code = pre.textContent || '';
      if (!/<html|<!doctype|<canvas|<button|<body/i.test(code)) return;

      card.dataset.noxRunAdded = '1';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nox-run-btn';
      btn.textContent = '▶ تشغيل';
      btn.addEventListener('click', () => openRunner(pre.textContent || ''));

      const copyBtn = head.querySelector('button');
      if (copyBtn) head.insertBefore(btn, copyBtn);
      else head.appendChild(btn);
    });
  }

  const chatLog = document.getElementById('chat-log');
  if (chatLog) {
    new MutationObserver(decorateCodeCards).observe(chatLog, { childList: true, subtree: true });
    decorateCodeCards();
  }

  // ---------- استخراج تفاصيل طلب المستخدم ----------
  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[إأآا]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .trim();
  }

  function extractColor(q) {
    const map = [
      [['احمر', 'قرمزي', 'red'], '#e11d48', 'الأحمر'],
      [['اخضر', 'زيتي', 'green'], '#16a34a', 'الأخضر'],
      [['ازرق', 'سماوي', 'blue'], '#2563eb', 'الأزرق'],
      [['بنفسجي', 'موف', 'purple'], '#7c3aed', 'البنفسجي'],
      [['برتقالي', 'ناري', 'orange'], '#ea580c', 'البرتقالي'],
      [['ذهبي', 'اصفر', 'gold', 'yellow'], '#d97706', 'الذهبي'],
      [['وردي', 'زهري', 'pink'], '#db2777', 'الوردي'],
      [['تركوازي', 'سماوي', 'cyan'], '#0891b2', 'السماوي'],
    ];
    for (const [words, hex, name] of map) {
      if (words.some(w => q.includes(w))) return { hex, name };
    }
    return { hex: '#6366f1', name: 'البنفسجي' };
  }

  function extractTheme(q) {
    if (q.includes('فاتح') || q.includes('ابيض') || q.includes('نهاري') || q.includes('light')) {
      return { bg: '#f8fafc', surface: '#ffffff', text: '#0f172a', muted: '#475569', border: '#e2e8f0', label: 'فاتح' };
    }
    return { bg: '#0b1020', surface: '#121a33', text: '#f1f5f9', muted: '#94a3b8', border: '#25325b', label: 'داكن' };
  }

  function extractTitle(raw, fallback) {
    const m = raw.match(/(?:اسمه|اسمها|باسم|بعنوان)\s+["'«]?([^"'»،.\n]{2,32})["'»]?/);
    if (m && m[1]) return m[1].trim();
    return fallback;
  }

  // ---------- قوالب الألعاب الحقيقية ----------
  function snakeGame(title, color, theme) {
    return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${title}</title>
<style>*{box-sizing:border-box;user-select:none}body{margin:0;background:${theme.bg};color:${theme.text};font-family:Tahoma,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:12px}
h2{margin:0 0 8px}.hud{margin-bottom:10px;font-weight:bold}canvas{background:#020617;border:3px solid ${color};border-radius:12px;max-width:100%}
.pad{display:grid;grid-template-columns:repeat(3,64px);gap:6px;margin-top:12px}.pad button{padding:12px;border:none;border-radius:10px;background:${color};color:#fff;font-size:18px;font-weight:bold;cursor:pointer}
.empty{visibility:hidden}</style></head><body>
<h2>${title}</h2><div class="hud">النقاط: <span id="sc">0</span></div>
<canvas id="c" width="300" height="300"></canvas>
<div class="pad"><button class="empty">.</button><button onclick="setDir(0,-1)">▲</button><button class="empty">.</button>
<button onclick="setDir(1,0)">▶</button><button onclick="reset()">↻</button><button onclick="setDir(-1,0)">◀</button>
<button class="empty">.</button><button onclick="setDir(0,1)">▼</button><button class="empty">.</button></div>
<script>
const c=document.getElementById('c'),x=c.getContext('2d'),g=20,n=15;
let snake,dir,food,sc,over;
function reset(){snake=[{x:7,y:7}];dir={x:1,y:0};sc=0;over=false;placeFood();document.getElementById('sc').textContent=sc;}
function placeFood(){food={x:Math.floor(Math.random()*n),y:Math.floor(Math.random()*n)};}
function setDir(dx,dy){if(dx===-dir.x&&dy===-dir.y)return;dir={x:dx,y:dy};}
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowUp')setDir(0,-1);
  if(e.key==='ArrowDown')setDir(0,1);
  if(e.key==='ArrowLeft')setDir(-1,0);
  if(e.key==='ArrowRight')setDir(1,0);
});
reset();
setInterval(()=>{
  if(over)return;
  const h={x:snake[0].x+dir.x,y:snake[0].y+dir.y};
  if(h.x<0||h.y<0||h.x>=n||h.y>=n||snake.some(s=>s.x===h.x&&s.y===h.y)){over=true;}
  else{
    snake.unshift(h);
    if(h.x===food.x&&h.y===food.y){sc++;document.getElementById('sc').textContent=sc;placeFood();}
    else snake.pop();
  }
  x.fillStyle='#020617';x.fillRect(0,0,300,300);
  x.fillStyle='#facc15';x.fillRect(food.x*g+2,food.y*g+2,g-4,g-4);
  snake.forEach((s,i)=>{x.fillStyle=i===0?'${color}':'#94a3b8';x.fillRect(s.x*g+1,s.y*g+1,g-2,g-2);});
  if(over){x.fillStyle='rgba(0,0,0,.7)';x.fillRect(0,0,300,300);x.fillStyle='#fff';x.font='bold 22px Tahoma';x.textAlign='center';x.fillText('انتهت اللعبة! نقاطك: '+sc,150,150);}
},140);
<\/script></body></html>`;
  }

  function racingGame(title, color, theme) {
    return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${title}</title>
<style>*{box-sizing:border-box;user-select:none}body{margin:0;background:${theme.bg};color:${theme.text};font-family:Tahoma,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:12px}
canvas{background:#1f2937;border:3px solid ${color};border-radius:14px;max-width:100%}.btns{display:flex;gap:12px;margin-top:12px}
button{background:${color};color:#fff;border:none;border-radius:10px;padding:12px 24px;font-size:16px;font-weight:bold;cursor:pointer}</style></head><body>
<h2 style="margin:0 0 6px">${title}</h2><div style="margin-bottom:8px;font-weight:bold">المسافة: <span id="sc">0</span> م</div>
<canvas id="c" width="300" height="420"></canvas>
<div class="btns"><button onclick="move(1)">يمين ▶</button><button onclick="reset()">إعادة</button><button onclick="move(-1)">◀ يسار</button></div>
<script>
const c=document.getElementById('c'),x=c.getContext('2d');
const lanes=[50,130,210];let lane=1,obs=[],sc=0,over=false,t=0;
function reset(){lane=1;obs=[];sc=0;over=false;t=0;document.getElementById('sc').textContent=0;}
function move(d){if(!over)lane=Math.max(0,Math.min(2,lane+d));}
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);});
function loop(){
  x.fillStyle='#1f2937';x.fillRect(0,0,300,420);
  x.fillStyle='#94a3b8';for(let y=(t*6)%40-40;y<420;y+=40){x.fillRect(100,y,4,22);x.fillRect(196,y,4,22);}
  if(!over){
    t++;if(t%42===0){obs.push({l:Math.floor(Math.random()*3),y:-60});}
    if(t%6===0){sc++;document.getElementById('sc').textContent=sc;}
    obs.forEach(o=>{o.y+=4.2+sc*0.015;if(o.l===lane&&o.y>285&&o.y<380)over=true;});
    obs=obs.filter(o=>o.y<450);
  }
  x.fillStyle='${color}';x.fillRect(lanes[lane],320,40,65);
  x.fillStyle='#e0f2fe';x.fillRect(lanes[lane]+6,330,28,16);
  obs.forEach(o=>{x.fillStyle='#ef4444';x.fillRect(lanes[o.l],o.y,40,60);});
  if(over){x.fillStyle='rgba(0,0,0,.75)';x.fillRect(0,0,300,420);x.fillStyle='#fff';x.font='bold 24px Tahoma';x.textAlign='center';x.fillText('حادث! المسافة: '+sc+' م',150,210);}
  requestAnimationFrame(loop);
}loop();
<\/script></body></html>`;
  }

  function xoGame(title, color, theme) {
    return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${title}</title>
<style>*{box-sizing:border-box}body{margin:0;background:${theme.bg};color:${theme.text};font-family:Tahoma,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:12px}
.board{display:grid;grid-template-columns:repeat(3,86px);gap:8px;margin:14px 0}
.cell{width:86px;height:86px;border-radius:14px;border:2px solid ${theme.border};background:${theme.surface};color:${color};font-size:38px;font-weight:bold;cursor:pointer}
button.rst{background:${color};color:#fff;border:none;border-radius:10px;padding:10px 24px;font-size:15px;font-weight:bold;cursor:pointer}</style></head><body>
<h2>${title}</h2><div id="st">دور اللاعب: X</div><div class="board" id="b"></div><button class="rst" onclick="reset()">إعادة اللعب</button>
<script>
const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let board,turn,done;
function reset(){board=Array(9).fill('');turn='X';done=false;draw();}
function draw(){
  const b=document.getElementById('b');b.innerHTML='';
  board.forEach((v,i)=>{const btn=document.createElement('button');btn.className='cell';btn.textContent=v;btn.onclick=()=>play(i);b.appendChild(btn);});
}
function play(i){
  if(done||board[i])return;board[i]=turn;
  const w=wins.find(([a,b,c])=>board[a]&&board[a]===board[b]&&board[a]===board[c]);
  if(w){done=true;document.getElementById('st').textContent='الفائز هو: '+turn+'!';}
  else if(board.every(Boolean)){done=true;document.getElementById('st').textContent='تعادل!';}
  else{turn=turn==='X'?'O':'X';document.getElementById('st').textContent='دور اللاعب: '+turn;}
  draw();
}reset();
<\/script></body></html>`;
  }

  function flappyGame(title, color, theme) {
    return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${title}</title>
<style>*{box-sizing:border-box;user-select:none}body{margin:0;background:${theme.bg};color:${theme.text};font-family:Tahoma,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:12px}
canvas{background:#0ea5e9;border:3px solid ${color};border-radius:14px;max-width:100%;cursor:pointer}
button{margin-top:10px;background:${color};color:#fff;border:none;border-radius:10px;padding:10px 22px;font-weight:bold;cursor:pointer}</style></head><body>
<h2 style="margin:0 0 6px">${title}</h2><div style="margin-bottom:8px">النقاط: <span id="sc">0</span></div>
<canvas id="c" width="320" height="420"></canvas>
<button onclick="reset()">إعادة</button>
<script>
const c=document.getElementById('c'),x=c.getContext('2d');
let y,vy,pipes,sc,over,t;
function reset(){y=180;vy=0;pipes=[];sc=0;over=false;t=0;document.getElementById('sc').textContent=0;}
function jump(){if(!over)vy=-7;else reset();}
c.addEventListener('pointerdown',jump);document.addEventListener('keydown',e=>{if(e.code==='Space'||e.key==='ArrowUp')jump();});
reset();
function loop(){
  x.fillStyle='#0284c7';x.fillRect(0,0,320,420);
  if(!over){
    t++;vy+=0.38;y+=vy;
    if(t%95===0){const top=50+Math.random()*180;pipes.push({x:320,top,pass:false});}
    pipes.forEach(p=>{
      p.x-=2.6;
      if(!p.pass&&p.x+44<70){p.pass=true;sc++;document.getElementById('sc').textContent=sc;}
      if(70+14>p.x&&70-14<p.x+44&&(y-14<p.top||y+14>p.top+125))over=true;
    });
    pipes=pipes.filter(p=>p.x>-60);
    if(y>410||y<10)over=true;
  }
  x.fillStyle='#16a34a';pipes.forEach(p=>{x.fillRect(p.x,0,44,p.top);x.fillRect(p.x,p.top+125,44,420);});
  x.beginPath();x.arc(70,y,14,0,Math.PI*2);x.fillStyle='#facc15';x.fill();
  if(over){x.fillStyle='rgba(0,0,0,.65)';x.fillRect(0,0,320,420);x.fillStyle='#fff';x.font='bold 22px Tahoma';x.textAlign='center';x.fillText('اضغط لإعادة اللعب — نقاطك: '+sc,160,210);}
  requestAnimationFrame(loop);
}loop();
<\/script></body></html>`;
  }

  function memoryGame(title, color, theme) {
    return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${title}</title>
<style>*{box-sizing:border-box}body{margin:0;background:${theme.bg};color:${theme.text};font-family:Tahoma,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:12px}
.g{display:grid;grid-template-columns:repeat(4,72px);gap:8px;margin:14px 0}
.k{height:72px;border-radius:12px;border:2px solid ${theme.border};background:${color};color:#fff;font-size:28px;cursor:pointer}
.k.open{background:${theme.surface};color:${theme.text}}
button.r{background:${color};color:#fff;border:none;border-radius:10px;padding:10px 22px;font-weight:bold;cursor:pointer}</style></head><body>
<h2>${title}</h2><div id="m">المحاولات: 0</div><div class="g" id="g"></div><button class="r" onclick="init()">إعادة</button>
<script>
const em=['🍎','🚀','⚽','🎮','⭐','🔥','💎','🎵'];let cards,pick=[],lock=false,tries=0;
function init(){
  cards=[...em,...em].sort(()=>Math.random()-0.5).map(v=>({v,open:false,done:false}));
  pick=[];lock=false;tries=0;document.getElementById('m').textContent='المحاولات: 0';render();
}
function render(){
  const g=document.getElementById('g');g.innerHTML='';
  cards.forEach((c,i)=>{
    const b=document.createElement('button');b.className='k'+(c.open||c.done?' open':'');
    b.textContent=c.open||c.done?c.v:'؟';b.onclick=()=>flip(i);g.appendChild(b);
  });
}
function flip(i){
  if(lock||cards[i].open||cards[i].done)return;cards[i].open=true;pick.push(i);render();
  if(pick.length===2){
    tries++;document.getElementById('m').textContent='المحاولات: '+tries;const[a,b]=pick;
    if(cards[a].v===cards[b].v){cards[a].done=cards[b].done=true;pick=[];}
    else{lock=true;setTimeout(()=>{cards[a].open=cards[b].open=false;pick=[];lock=false;render();},650);}
  }
}init();
<\/script></body></html>`;
  }

  function pongGame(title, color, theme) {
    return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${title}</title>
<style>*{box-sizing:border-box;user-select:none}body{margin:0;background:${theme.bg};color:${theme.text};font-family:Tahoma,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;padding:12px}
canvas{background:#020617;border:3px solid ${color};border-radius:12px;max-width:100%;touch-action:none}</style></head><body>
<h2 style="margin:0 0 6px">${title}</h2><div style="margin-bottom:8px">أنت: <span id="p">0</span> — الكمبيوتر: <span id="ai">0</span></div>
<canvas id="c" width="320" height="420"></canvas>
<script>
const c=document.getElementById('c'),x=c.getContext('2d');
let px=120,ax=120,bx=160,by=210,vx=3.2,vy=3.8,ps=0,as=0;
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();px=Math.max(0,Math.min(240,(e.clientX-r.left)*(320/r.width)-40));});
function resetBall(){bx=160;by=210;vy=-vy;}
function loop(){
  bx+=vx;by+=vy;
  if(bx<8||bx>312)vx=-vx;
  if(by>390&&bx>px&&bx<px+80)vy=-Math.abs(vy);
  if(by<30&&bx>ax&&bx<ax+80)vy=Math.abs(vy);
  ax+=(bx-40-ax)*0.08;ax=Math.max(0,Math.min(240,ax));
  if(by>420){as++;document.getElementById('ai').textContent=as;resetBall();}
  if(by<0){ps++;document.getElementById('p').textContent=ps;resetBall();}
  x.fillStyle='#020617';x.fillRect(0,0,320,420);
  x.fillStyle='${color}';x.fillRect(px,395,80,12);
  x.fillStyle='#e11d48';x.fillRect(ax,15,80,12);
  x.beginPath();x.arc(bx,by,8,0,Math.PI*2);x.fillStyle='#fff';x.fill();
  requestAnimationFrame(loop);
}loop();
<\/script></body></html>`;
  }

  // ---------- قوالب المواقع والأدوات المخصصة ----------
  function customSite(title, color, theme, kind) {
    const sections = {
      restaurant: [
        ['مشويات على الفحم', 'أطباق طازجة يومياً بخلطة خاصة.'],
        ['أطباق رئيسية', 'وصفات شرقية وعراقية أصيلة.'],
        ['مشروبات وحلويات', 'أحلى ختام لوجبتك.']
      ],
      store: [
        ['منتج مميز 1 — 25,000 د.ع', 'جودة عالية وتوصيل سريع.'],
        ['منتج مميز 2 — 35,000 د.ع', 'الأكثر مبيعاً هذا الأسبوع.'],
        ['منتج مميز 3 — 15,000 د.ع', 'عرض لفترة محدودة.']
      ],
      portfolio: [
        ['مشاريعي', 'مواقع وألعاب بنيتها من الصفر.'],
        ['مهاراتي', 'HTML / CSS / JavaScript / Python.'],
        ['تواصل معي', 'متاح للتعاون والمشاريع الجديدة.']
      ],
      business: [
        ['خدماتنا', 'حلول احترافية وسريعة تناسب عملك.'],
        ['لماذا نحن؟', 'جودة مضمونة ودعم متواصل.'],
        ['احجز استشارة', 'تواصل معنا اليوم لبدء مشروعك.']
      ]
    }[kind] || [
      ['القسم الأول', 'عدّل هذا النص ليعبّر عن مشروعك.'],
      ['القسم الثاني', 'أضف خدماتك أو مميزاتك هنا.'],
      ['القسم الثالث', 'جاهز للموبايل والبيسي.']
    ];

    const isStore = kind === 'store';
    return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${title}</title>
<style>*{box-sizing:border-box}body{margin:0;font-family:Tahoma,sans-serif;background:${theme.bg};color:${theme.text}}
header{background:${color};color:#fff;padding:52px 18px;text-align:center}
header h1{margin:0 0 8px;font-size:32px}header p{margin:0;opacity:.92}
.wrap{max-width:860px;margin:-24px auto 40px;padding:0 16px;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.card{background:${theme.surface};border:1px solid ${theme.border};border-radius:16px;padding:20px;box-shadow:0 8px 20px rgba(0,0,0,.08)}
.card h3{margin:0 0 8px;color:${color}}.card p{margin:0;color:${theme.muted};font-size:14px;line-height:1.6}
.btn{margin-top:14px;background:${color};color:#fff;border:none;border-radius:10px;padding:9px 16px;font-weight:bold;cursor:pointer}
.bar{background:${theme.surface};padding:12px 18px;border-bottom:1px solid ${theme.border};display:flex;justify-content:space-between;align-items:center}
</style></head><body>
${isStore ? `<div class="bar"><strong>${title}</strong><span>السلة: <b id="cart">0</b></span></div>` : ''}
<header><h1>${title}</h1><p>تم تصميمه خصيصاً حسب طلبك عبر NOX AI</p></header>
<main class="wrap">
${sections.map(([h, p]) => `<div class="card"><h3>${h}</h3><p>${p}</p>${isStore ? `<button class="btn" onclick="add()">+ أضف للسلة</button>` : ''}</div>`).join('')}
</main>
${isStore ? `<script>let c=0;function add(){c++;document.getElementById('cart').textContent=c;}<\/script>` : ''}
</body></html>`;
  }

  function loginTemplate(title, color, theme) {
    return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${title}</title>
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:${theme.bg};color:${theme.text};font-family:Tahoma,sans-serif;padding:16px}
form{width:100%;max-width:360px;background:${theme.surface};border:1px solid ${theme.border};border-radius:18px;padding:24px;display:grid;gap:12px}
h2{margin:0 0 4px;color:${color}}input{padding:11px 12px;border-radius:10px;border:1px solid ${theme.border};background:${theme.bg};color:${theme.text};outline:none}
button{padding:12px;border:none;border-radius:10px;background:${color};color:#fff;font-weight:bold;cursor:pointer;font-size:15px}
#m{font-size:13px;color:#16a34a;font-weight:bold}</style></head><body>
<form onsubmit="go(event)"><h2>${title}</h2>
<input id="e" type="email" placeholder="البريد الإلكتروني" required />
<input id="p" type="password" placeholder="كلمة المرور" required />
<button type="submit">دخول</button><div id="m"></div></form>
<script>function go(e){e.preventDefault();document.getElementById('m').textContent='تم تسجيل الدخول بنجاح لـ: '+document.getElementById('e').value;}<\/script>
</body></html>`;
  }

  function timerTemplate(title, color, theme) {
    return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>${title}</title>
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:${theme.bg};color:${theme.text};font-family:Tahoma,sans-serif;padding:16px}
.num{font-size:52px;font-weight:bold;color:${color};margin:16px 0;direction:ltr}
.btns{display:flex;gap:10px}button{background:${color};color:#fff;border:none;border-radius:10px;padding:12px 22px;font-size:15px;font-weight:bold;cursor:pointer}</style></head><body>
<h2>${title}</h2><div class="num" id="t">00:00</div>
<div class="btns"><button onclick="start()">ابدأ</button><button onclick="stop()">إيقاف</button><button onclick="reset()">تصفير</button></div>
<script>
let s=0,id=null;
function show(){const m=String(Math.floor(s/60)).padStart(2,'0'),sc=String(s%60).padStart(2,'0');document.getElementById('t').textContent=m+':'+sc;}
function start(){if(id)return;id=setInterval(()=>{s++;show();},1000);}
function stop(){clearInterval(id);id=null;}
function reset(){stop();s=0;show();}
<\/script></body></html>`;
  }

  // ---------- المحرك الرئيسي ----------
  window.NOX_BUILD = function (rawText) {
    const q = norm(rawText);
    const wantsBuild = /(اصنع|سوي|سولي|ابني|اعمل|اكتب|برمج|صمم|اريد)/.test(q);
    if (!wantsBuild) return null;

    const color = extractColor(q);
    const theme = extractTheme(q);

    // الألعاب المحددة
    if (/(ثعبان|دوده|سنيك|snake)/.test(q)) {
      const title = extractTitle(rawText, 'لعبة الثعبان');
      return { text: `تم! بنيت لك «${title}» باللون ${color.name} ووضع ${theme.label} — اضغط زر «▶ تشغيل» فوق الكود وجربها فوراً!`, code: snakeGame(title, color.hex, theme) };
    }
    if (/(سيار|سباق|car|racing)/.test(q)) {
      const title = extractTitle(rawText, 'لعبة سباق السيارات');
      return { text: `تم! بنيت لك «${title}» باللون ${color.name} ووضع ${theme.label} — اضغط «▶ تشغيل» فوق الكود!`, code: racingGame(title, color.hex, theme) };
    }
    if (/(اكس او|xo|tic tac toe|تيك تاك)/.test(q)) {
      const title = extractTitle(rawText, 'لعبة إكس أو (XO)');
      return { text: `تم! صنعت لك «${title}» جاهزة للعب لشخصين — اضغط «▶ تشغيل»!`, code: xoGame(title, color.hex, theme) };
    }
    if (/(قفز|فلابي|طير|flappy|نط)/.test(q)) {
      const title = extractTitle(rawText, 'لعبة الطير القافز');
      return { text: `تم! بنيت لك «${title}» باللون ${color.name} — اضغط «▶ تشغيل» وجرب تقفز باللمس أو Space!`, code: flappyGame(title, color.hex, theme) };
    }
    if (/(ذاكره|بطاقات|memory|تطابق)/.test(q)) {
      const title = extractTitle(rawText, 'لعبة الذاكرة');
      return { text: `تم! بنيت لك «${title}» باللون ${color.name} — اضغط «▶ تشغيل»!`, code: memoryGame(title, color.hex, theme) };
    }
    if (/(بنج|بينغ|كرة مضرب|pong)/.test(q)) {
      const title = extractTitle(rawText, 'لعبة Pong');
      return { text: `تم! بنيت لك «${title}» ضد الكمبيوتر — اضغط «▶ تشغيل» وحرك المضرب!`, code: pongGame(title, color.hex, theme) };
    }

    // الأدوات والمواقع المحددة
    if (/(تسجيل دخول|لوجن|login|دخول)/.test(q)) {
      const title = extractTitle(rawText, 'تسجيل الدخول');
      return { text: `تم! بنيت لك صفحة «${title}» باللون ${color.name} ووضع ${theme.label} — اضغط «▶ تشغيل»!`, code: loginTemplate(title, color.hex, theme) };
    }
    if (/(مؤقت|عداد|ساعه|تايمر|timer|stopwatch)/.test(q)) {
      const title = extractTitle(rawText, 'ساعة الإيقاف');
      return { text: `تم! صنعت لك «${title}» تشتغل فوراً — اضغط «▶ تشغيل»!`, code: timerTemplate(title, color.hex, theme) };
    }
    if (/(مطعم|مقهي|كافيه|اكل|كباب)/.test(q)) {
      const title = extractTitle(rawText, 'مطعمنا');
      return { text: `تم! بنيت لك موقع مطعم «${title}» باللون ${color.name} ووضع ${theme.label} — اضغط «▶ تشغيل»!`, code: customSite(title, color.hex, theme, 'restaurant') };
    }
    if (/(متجر|محل|بيع|تسوق|شوب|store)/.test(q)) {
      const title = extractTitle(rawText, 'متجرنا');
      return { text: `تم! بنيت لك متجر «${title}» مع عداد سلة شغال باللون ${color.name} — اضغط «▶ تشغيل»!`, code: customSite(title, color.hex, theme, 'store') };
    }
    if (/(شخصي|بورتفوليو|سيره|تعريفي)/.test(q)) {
      const title = extractTitle(rawText, 'موقعي الشخصي');
      return { text: `تم! بنيت لك موقع «${title}» باللون ${color.name} ووضع ${theme.label} — اضغط «▶ تشغيل»!`, code: customSite(title, color.hex, theme, 'portfolio') };
    }
    if (/(شركه|مكتب|خدمات)/.test(q)) {
      const title = extractTitle(rawText, 'شركتنا');
      return { text: `تم! بنيت لك موقع «${title}» باللون ${color.name} ووضع ${theme.label} — اضغط «▶ تشغيل»!`, code: customSite(title, color.hex, theme, 'business') };
    }
    if (/(موقع|صفحه)/.test(q)) {
      const title = extractTitle(rawText, 'موقعي الجديد');
      return { text: `تم! بنيت لك موقع «${title}» باللون ${color.name} ووضع ${theme.label} — اضغط «▶ تشغيل»!`, code: customSite(title, color.hex, theme, 'portfolio') };
    }

    return null;
  };
})();