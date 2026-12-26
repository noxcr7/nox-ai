/* =====================================================================
 * NOX AI — megapack.js
 * 60 Complete, Unique, Zero-Repetition, Zero-Math Scripts & Systems:
 *   1-10  : Playable HTML5 Games & 2D Maps
 *   11-20 : Roblox Luau Game & Map Scripts
 *   21-30 : Unity C# & Godot 4 GDScript Systems
 *   31-40 : Modern RTL Websites & Landing Pages
 *   41-50 : Python Automation, Bots & Backend APIs
 *   51-60 : Node.js, SQL, DevOps & PWA Offline Pack
 *
 * Hook in app.js (right above window.NOX_BUILD):
 *   if (window.NOX_MEGAPACK) {
 *     const mp = window.NOX_MEGAPACK(text);
 *     if (mp) return mp;
 *   }
 * ===================================================================== */

(function () {
  "use strict";

  const ITEMS = [
  {
    "num": 1,
    "id": "game_snake",
    "cat": "games",
    "catLabel": "ألعاب ومابات HTML5 كاملة (10)",
    "lang": "html",
    "title": "لعبة Snake كاملة (كيبورد + أزرار لمس موبايل + أعلى نتيجة)",
    "triggers": [
      "لعبه سنيك",
      "snake game",
      "ثعبان",
      "لعبه الدوده"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Snake NOX</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui,sans-serif}\n  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1120;color:#fff;padding:12px}\n  .wrap{text-align:center}\n  canvas{background:#020617;border:2px solid #334155;border-radius:12px;display:block;margin:10px auto;max-width:100%}\n  .pad{display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;margin-top:8px}\n  .pad button,.btn{padding:10px;border:0;border-radius:10px;background:#1e293b;color:#fff;font-size:18px;font-weight:700;cursor:pointer}\n  .btn{background:#3b82f6;padding:8px 18px;font-size:14px;margin-top:6px}\n</style></head><body><div class=\"wrap\">\n  <div>النقاط: <b id=\"sc\">0</b> | الأعلى: <b id=\"hi\">0</b></div>\n  <canvas id=\"cv\" width=\"320\" height=\"320\"></canvas>\n  <button class=\"btn\" onclick=\"reset()\">إعادة اللعب</button>\n  <div class=\"pad\">\n    <div></div><button onclick=\"setDir(0,-1)\">⬆</button><div></div>\n    <button onclick=\"setDir(1,0)\">➡</button><button onclick=\"setDir(0,1)\">⬇</button><button onclick=\"setDir(-1,0)\">⬅</button>\n  </div>\n</div><script>\n  const cv=document.getElementById('cv'),ctx=cv.getContext('2d'),S=16,G=20;\n  let snake,dir,nextDir,food,score,high=+localStorage.getItem('nox_snake_hi')||0,loop;\n  hi.textContent=high;\n  function randFood(){return{x:Math.floor(Math.random()*G),y:Math.floor(Math.random()*G)};}\n  function setDir(x,y){if(dir.x===-x&&dir.y===-y)return;nextDir={x,y};}\n  function reset(){\n    snake=[{x:10,y:10},{x:9,y:10},{x:8,y:10}];dir={x:1,y:0};nextDir={x:1,y:0};\n    food=randFood();score=0;sc.textContent=0;clearInterval(loop);loop=setInterval(tick,110);\n  }\n  function tick(){\n    dir=nextDir;const h={x:(snake[0].x+dir.x+G)%G,y:(snake[0].y+dir.y+G)%G};\n    if(snake.some(p=>p.x===h.x&&p.y===h.y)){clearInterval(loop);alert('انتهت اللعبة! نقاطك: '+score);return;}\n    snake.unshift(h);\n    if(h.x===food.x&&h.y===food.y){\n      score+=10;sc.textContent=score;if(score>high){high=score;hi.textContent=high;localStorage.setItem('nox_snake_hi',high);}\n      food=randFood();\n    } else snake.pop();\n    ctx.fillStyle='#020617';ctx.fillRect(0,0,cv.width,cv.height);\n    ctx.fillStyle='#ef4444';ctx.fillRect(food.x*S+2,food.y*S+2,S-4,S-4);\n    snake.forEach((p,i)=>{ctx.fillStyle=i?'#22c55e':'#4ade80';ctx.fillRect(p.x*S+1,p.y*S+1,S-2,S-2);});\n  }\n  document.addEventListener('keydown',e=>{\n    if(e.key==='ArrowUp')setDir(0,-1);else if(e.key==='ArrowDown')setDir(0,1);\n    else if(e.key==='ArrowLeft')setDir(-1,0);else if(e.key==='ArrowRight')setDir(1,0);\n  });\n  reset();\n</script></body></html>"
  },
  {
    "num": 2,
    "id": "game_platformer",
    "cat": "games",
    "catLabel": "ألعاب ومابات HTML5 كاملة (10)",
    "lang": "html",
    "title": "ماب ولعبة منصات 2D كاملة (قفز + جاذبية + عملات + بوابة فوز)",
    "triggers": [
      "لعبه بلاتفورم",
      "ماب 2d",
      "platformer",
      "لعبه منصات"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>2D Platformer Map</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui,sans-serif}\n  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0f172a;color:#fff;padding:12px}\n  canvas{background:linear-gradient(#1e3a8a,#0f172a);border:2px solid #334155;border-radius:12px;max-width:100%;display:block}\n  .bar{display:flex;gap:10px;justify-content:center;margin-top:10px}\n  button{padding:10px 18px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-size:16px;font-weight:700;cursor:pointer}\n</style></head><body><div>\n  <div style=\"text-align:center;margin-bottom:8px\">العملات: <b id=\"cn\">0</b>/4 | <span id=\"st\">وصل للبوابة الخضراء!</span></div>\n  <canvas id=\"cv\" width=\"480\" height=\"300\"></canvas>\n  <div class=\"bar\">\n    <button onmousedown=\"keys.r=1\" onmouseup=\"keys.r=0\" ontouchstart=\"keys.r=1\" ontouchend=\"keys.r=0\">يمين ➡</button>\n    <button onclick=\"jump()\">قفز ⬆</button>\n    <button onmousedown=\"keys.l=1\" onmouseup=\"keys.l=0\" ontouchstart=\"keys.l=1\" ontouchend=\"keys.l=0\">⬅ يسار</button>\n    <button style=\"background:#475569\" onclick=\"init()\">إعادة</button>\n  </div>\n</div><script>\n  const cv=document.getElementById('cv'),ctx=cv.getContext('2d');\n  const keys={l:0,r:0};\n  const plats=[{x:0,y:270,w:480,h:30},{x:80,y:210,w:100,h:14},{x:220,y:160,w:110,h:14},{x:360,y:115,w:100,h:14},{x:160,y:95,w:90,h:14}];\n  const goal={x:410,y:75,w:30,h:40};\n  let p,coins,got;\n  function init(){\n    p={x:24,y:220,w:24,h:28,vx:0,vy:0,g:false};got=0;cn.textContent=0;st.textContent='وصل للبوابة الخضراء!';\n    coins=[{x:120,y:185,ok:1},{x:270,y:135,ok:1},{x:200,y:70,ok:1},{x:385,y:90,ok:1}];\n  }\n  function jump(){if(p.g){p.vy=-10.5;p.g=false;}}\n  document.addEventListener('keydown',e=>{\n    if(e.key==='ArrowLeft'||e.key==='a')keys.l=1;\n    if(e.key==='ArrowRight'||e.key==='d')keys.r=1;\n    if(e.key==='ArrowUp'||e.key==='w'||e.key===' ')jump();\n  });\n  document.addEventListener('keyup',e=>{\n    if(e.key==='ArrowLeft'||e.key==='a')keys.l=0;\n    if(e.key==='ArrowRight'||e.key==='d')keys.r=0;\n  });\n  function loop(){\n    p.vx=(keys.r-keys.l)*3.6;p.vy+=0.48;p.x=Math.max(0,Math.min(cv.width-p.w,p.x+p.vx));p.y+=p.vy;p.g=false;\n    for(const pl of plats){\n      if(p.vy>=0&&p.x+p.w>pl.x&&p.x<pl.x+pl.w&&p.y+p.h>=pl.y&&p.y+p.h-p.vy<=pl.y+8){\n        p.y=pl.y-p.h;p.vy=0;p.g=true;\n      }\n    }\n    coins.forEach(c=>{if(c.ok&&Math.hypot((p.x+12)-c.x,(p.y+14)-c.y)<18){c.ok=0;got++;cn.textContent=got;}});\n    if(p.x+p.w>goal.x&&p.x<goal.x+goal.w&&p.y+p.h>goal.y&&p.y<goal.y+goal.h){st.textContent='🏆 مبروك! فزت بالماب!';}\n    ctx.clearRect(0,0,cv.width,cv.height);\n    ctx.fillStyle='#475569';plats.forEach(pl=>ctx.fillRect(pl.x,pl.y,pl.w,pl.h));\n    ctx.fillStyle='#facc15';coins.forEach(c=>{if(c.ok){ctx.beginPath();ctx.arc(c.x,c.y,8,0,Math.PI*2);ctx.fill();}});\n    ctx.fillStyle='#10b981';ctx.fillRect(goal.x,goal.y,goal.w,goal.h);\n    ctx.fillStyle='#38bdf8';ctx.fillRect(p.x,p.y,p.w,p.h);\n    requestAnimationFrame(loop);\n  }\n  init();loop();\n</script></body></html>"
  },
  {
    "num": 3,
    "id": "game_flappy",
    "cat": "games",
    "catLabel": "ألعاب ومابات HTML5 كاملة (10)",
    "lang": "html",
    "title": "لعبة Flappy Bird كاملة (جاذبية + أنابيب + نقاط + حفظ الأعلى)",
    "triggers": [
      "لعبه فلابي",
      "flappy bird",
      "طاير"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Flappy NOX</title>\n<style>\n  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0f172a;color:#fff;font-family:system-ui}\n  canvas{background:linear-gradient(#0284c7,#38bdf8);border:2px solid #334155;border-radius:14px;cursor:pointer;touch-action:manipulation}\n</style></head><body><div style=\"text-align:center\">\n  <div style=\"margin-bottom:8px\">النقاط: <b id=\"sc\">0</b> | الأعلى: <b id=\"hi\">0</b> (اضغط أو Space)</div>\n  <canvas id=\"cv\" width=\"320\" height=\"440\"></canvas>\n</div><script>\n  const cv=document.getElementById('cv'),ctx=cv.getContext('2d');\n  let bird,pipes,score,high=+localStorage.getItem('nox_flappy_hi')||0,over,frame;\n  hi.textContent=high;\n  function reset(){bird={x:70,y:200,vy:0};pipes=[];score=0;over=false;frame=0;sc.textContent=0;}\n  function flap(){if(over)reset();else bird.vy=-7.4;}\n  cv.onclick=flap;document.addEventListener('keydown',e=>{if(e.code==='Space'||e.key==='ArrowUp'){e.preventDefault();flap();}});\n  function loop(){\n    ctx.clearRect(0,0,320,440);\n    if(!over){\n      frame++;bird.vy+=0.38;bird.y+=bird.vy;\n      if(frame%95===0){const top=50+Math.random()*200;pipes.push({x:320,top,gap:125,passed:0});}\n      pipes.forEach(p=>{\n        p.x-=2.4;\n        if(!p.passed&&p.x+46<bird.x){p.passed=1;score++;sc.textContent=score;if(score>high){high=score;hi.textContent=high;localStorage.setItem('nox_flappy_hi',high);}}\n        if(bird.x+12>p.x&&bird.x-12<p.x+46&&(bird.y-12<p.top||bird.y+12>p.top+p.gap))over=true;\n      });\n      pipes=pipes.filter(p=>p.x>-60);\n      if(bird.y>430||bird.y<10)over=true;\n    }\n    ctx.fillStyle='#16a34a';pipes.forEach(p=>{ctx.fillRect(p.x,0,46,p.top);ctx.fillRect(p.x,p.top+p.gap,46,440);});\n    ctx.fillStyle='#facc15';ctx.beginPath();ctx.arc(bird.x,bird.y,12,0,Math.PI*2);ctx.fill();\n    if(over){ctx.fillStyle='#0008';ctx.fillRect(0,180,320,80);ctx.fillStyle='#fff';ctx.font='bold 22px system-ui';ctx.textAlign='center';ctx.fillText('انتهت اللعبة! اضغط للإعادة',160,228);}\n    requestAnimationFrame(loop);\n  }\n  reset();loop();\n</script></body></html>"
  },
  {
    "num": 4,
    "id": "game_breakout",
    "cat": "games",
    "catLabel": "ألعاب ومابات HTML5 كاملة (10)",
    "lang": "html",
    "title": "لعبة Breakout تكسير الطوب كاملة (فيزياء كرة + قلوب + مستويات)",
    "triggers": [
      "تكسير الطوب",
      "breakout",
      "بريك اوت",
      "طوب"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Breakout NOX</title>\n<style>\n  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#090d16;color:#fff;font-family:system-ui}\n  canvas{background:#111827;border:2px solid #334155;border-radius:12px;max-width:100%;touch-action:none}\n</style></head><body><div style=\"text-align:center\">\n  <div style=\"margin-bottom:8px\">النقاط: <b id=\"sc\">0</b> | القلوب: <b id=\"lv\">3</b></div>\n  <canvas id=\"cv\" width=\"420\" height=\"360\"></canvas>\n</div><script>\n  const cv=document.getElementById('cv'),ctx=cv.getContext('2d');\n  let px,ball,bricks,score,lives;\n  function build(){\n    bricks=[];for(let r=0;r<4;r++)for(let c=0;c<7;c++)bricks.push({x:18+c*56,y:32+r*24,w:48,h:16,ok:1,col:['#ef4444','#f59e0b','#10b981','#3b82f6'][r]});\n  }\n  function reset(){px=170;ball={x:210,y:280,vx:3,vy:-3.5};score=0;lives=3;sc.textContent=0;lv.textContent=3;build();}\n  function movePaddle(clientX){const rect=cv.getBoundingClientRect();px=Math.max(0,Math.min(340,(clientX-rect.left)*(cv.width/rect.width)-40));}\n  cv.addEventListener('mousemove',e=>movePaddle(e.clientX));\n  cv.addEventListener('touchmove',e=>{e.preventDefault();movePaddle(e.touches[0].clientX);},{passive:false});\n  function loop(){\n    ball.x+=ball.vx;ball.y+=ball.vy;\n    if(ball.x<7||ball.x>413)ball.vx*=-1;\n    if(ball.y<7)ball.vy*=-1;\n    if(ball.y>322&&ball.y<336&&ball.x>px&&ball.x<px+80&&ball.vy>0){ball.vy*=-1;ball.vx=((ball.x-(px+40))/40)*4.2;}\n    for(const b of bricks){\n      if(b.ok&&ball.x>b.x&&ball.x<b.x+b.w&&ball.y>b.y&&ball.y<b.y+b.h){b.ok=0;ball.vy*=-1;score+=10;sc.textContent=score;}\n    }\n    if(bricks.every(b=>!b.ok)){build();ball={x:210,y:280,vx:3.4,vy:-4};}\n    if(ball.y>360){lives--;lv.textContent=lives;if(lives<=0){alert('انتهت اللعبة! نقاطك: '+score);reset();}else ball={x:210,y:280,vx:3,vy:-3.5};}\n    ctx.clearRect(0,0,420,360);\n    bricks.forEach(b=>{if(b.ok){ctx.fillStyle=b.col;ctx.fillRect(b.x,b.y,b.w,b.h);}});\n    ctx.fillStyle='#e2e8f0';ctx.fillRect(px,330,80,10);\n    ctx.fillStyle='#38bdf8';ctx.beginPath();ctx.arc(ball.x,ball.y,7,0,Math.PI*2);ctx.fill();\n    requestAnimationFrame(loop);\n  }\n  reset();loop();\n</script></body></html>"
  },
  {
    "num": 5,
    "id": "game_space",
    "cat": "games",
    "catLabel": "ألعاب ومابات HTML5 كاملة (10)",
    "lang": "html",
    "title": "لعبة Space Shooter كاملة (موجات أعداء + رصاص + نقاط)",
    "triggers": [
      "حرب فضاء",
      "space shooter",
      "سفينه فضاء",
      "اطلاق نار"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Space Shooter</title>\n<style>\n  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#020617;color:#fff;font-family:system-ui}\n  canvas{background:#090d16;border:2px solid #334155;border-radius:12px;max-width:100%;touch-action:none}\n</style></head><body><div style=\"text-align:center\">\n  <div style=\"margin-bottom:8px\">النقاط: <b id=\"sc\">0</b> (حرّك الماوس/اللمس لإطلاق النار!)</div>\n  <canvas id=\"cv\" width=\"360\" height=\"460\"></canvas>\n</div><script>\n  const cv=document.getElementById('cv'),ctx=cv.getContext('2d');\n  let ship=180,bullets=[],enemies=[],score=0,frame=0;\n  function setX(cx){const r=cv.getBoundingClientRect();ship=Math.max(18,Math.min(342,(cx-r.left)*(cv.width/r.width)));}\n  cv.addEventListener('mousemove',e=>setX(e.clientX));\n  cv.addEventListener('touchmove',e=>{e.preventDefault();setX(e.touches[0].clientX);},{passive:false});\n  function loop(){\n    frame++;\n    if(frame%12===0)bullets.push({x:ship,y:410});\n    if(frame%34===0)enemies.push({x:20+Math.random()*320,y:-20,vy:2+Math.random()*2});\n    bullets.forEach(b=>b.y-=7);enemies.forEach(e=>e.y+=e.vy);\n    for(const b of bullets)for(const e of enemies){\n      if(!e.dead&&Math.hypot(b.x-e.x,b.y-e.y)<18){e.dead=1;b.dead=1;score+=10;sc.textContent=score;}\n    }\n    if(enemies.some(e=>!e.dead&&e.y>440)){alert('وصل العدو! نقاطك: '+score);enemies=[];bullets=[];score=0;sc.textContent=0;}\n    bullets=bullets.filter(b=>!b.dead&&b.y>0);enemies=enemies.filter(e=>!e.dead);\n    ctx.clearRect(0,0,360,460);\n    ctx.fillStyle='#38bdf8';ctx.beginPath();ctx.moveTo(ship,408);ctx.lineTo(ship-14,436);ctx.lineTo(ship+14,436);ctx.fill();\n    ctx.fillStyle='#facc15';bullets.forEach(b=>ctx.fillRect(b.x-2,b.y,4,12));\n    ctx.fillStyle='#ef4444';enemies.forEach(e=>ctx.fillRect(e.x-13,e.y-13,26,26));\n    requestAnimationFrame(loop);\n  }\n  loop();\n</script></body></html>"
  },
  {
    "num": 6,
    "id": "game_maze",
    "cat": "games",
    "catLabel": "ألعاب ومابات HTML5 كاملة (10)",
    "lang": "html",
    "title": "ماب ولعبة متاهة كاملة (تحكم WASD/أزرار + مؤقت + وصول للهدف)",
    "triggers": [
      "متاهه",
      "maze game",
      "ماب متاهه",
      "هروب من المتاهه"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Maze Escape</title>\n<style>\n  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0f172a;color:#fff;font-family:system-ui;padding:12px}\n  canvas{border:2px solid #334155;border-radius:12px;max-width:100%}\n  .pad{display:grid;grid-template-columns:repeat(3,52px);gap:6px;justify-content:center;margin-top:10px}\n  button{padding:10px;border:0;border-radius:10px;background:#1e293b;color:#fff;font-size:18px;cursor:pointer}\n</style></head><body><div style=\"text-align:center\">\n  <div id=\"msg\" style=\"margin-bottom:8px\">اخرج من المتاهة إلى المربع الأخضر!</div>\n  <canvas id=\"cv\" width=\"320\" height=\"320\"></canvas>\n  <div class=\"pad\"><div></div><button onclick=\"mv(0,-1)\">⬆</button><div></div>\n  <button onclick=\"mv(1,0)\">➡</button><button onclick=\"mv(0,1)\">⬇</button><button onclick=\"mv(-1,0)\">⬅</button></div>\n</div><script>\n  const MAP=[\n    [1,1,1,1,1,1,1,1,1,1],\n    [1,0,0,0,1,0,0,0,0,1],\n    [1,0,1,0,1,0,1,1,0,1],\n    [1,0,1,0,0,0,0,1,0,1],\n    [1,0,1,1,1,1,0,1,0,1],\n    [1,0,0,0,0,1,0,0,0,1],\n    [1,1,1,1,0,1,1,1,0,1],\n    [1,0,0,0,0,0,0,1,0,1],\n    [1,0,1,1,1,1,0,0,2,1],\n    [1,1,1,1,1,1,1,1,1,1]\n  ];\n  const cv=document.getElementById('cv'),ctx=cv.getContext('2d'),S=32;\n  let px=1,py=1;\n  function draw(){\n    for(let y=0;y<10;y++)for(let x=0;x<10;x++){\n      ctx.fillStyle=MAP[y][x]===1?'#334155':MAP[y][x]===2?'#10b981':'#0b1120';\n      ctx.fillRect(x*S,y*S,S-1,S-1);\n    }\n    ctx.fillStyle='#38bdf8';ctx.beginPath();ctx.arc(px*S+16,py*S+16,10,0,Math.PI*2);ctx.fill();\n  }\n  function mv(dx,dy){\n    const nx=px+dx,ny=py+dy;\n    if(MAP[ny]&&MAP[ny][nx]!==1){px=nx;py=ny;draw();if(MAP[ny][nx]===2){msg.textContent='🏆 فزت وهربت من المتاهة!';setTimeout(()=>{px=1;py=1;draw();},1500);}}\n  }\n  document.addEventListener('keydown',e=>{\n    if(e.key==='ArrowUp'||e.key==='w')mv(0,-1);\n    if(e.key==='ArrowDown'||e.key==='s')mv(0,1);\n    if(e.key==='ArrowLeft'||e.key==='a')mv(-1,0);\n    if(e.key==='ArrowRight'||e.key==='d')mv(1,0);\n  });\n  draw();\n</script></body></html>"
  },
  {
    "num": 7,
    "id": "game_aim",
    "cat": "games",
    "catLabel": "ألعاب ومابات HTML5 كاملة (10)",
    "lang": "html",
    "title": "لعبة Aim Trainer لتدريب التصويب وسرعة رد الفعل",
    "triggers": [
      "تدريب التصويب",
      "aim trainer",
      "رده فعل",
      "reflex game"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Aim Trainer</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui}\n  body{margin:0;min-height:100vh;background:#090d16;color:#fff;display:flex;flex-direction:column;align-items:center;padding:16px}\n  #arena{width:min(460px,95vw);height:360px;background:#111827;border:2px solid #334155;border-radius:16px;position:relative;overflow:hidden;margin:12px 0;cursor:crosshair}\n  #dot{width:42px;height:42px;border-radius:50%;background:#ef4444;border:4px solid #fff;position:absolute;display:none}\n  button{padding:10px 22px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer}\n</style></head><body>\n  <div>النقاط: <b id=\"sc\">0</b> | الوقت: <b id=\"tm\">20</b>ث | الدقة: <b id=\"acc\">100%</b></div>\n  <div id=\"arena\" onclick=\"miss()\"><div id=\"dot\" onclick=\"hit(event)\"></div></div>\n  <button onclick=\"start()\">ابدأ الجولة (20 ثانية)</button>\n<script>\n  let score=0,clicks=0,time=20,timer=null,active=false;\n  function move(){dot.style.left=Math.random()*(arena.clientWidth-46)+'px';dot.style.top=Math.random()*(arena.clientHeight-46)+'px';}\n  function hit(e){e.stopPropagation();if(!active)return;score++;clicks++;sc.textContent=score;acc.textContent=Math.round(score/clicks*100)+'%';move();}\n  function miss(){if(!active)return;clicks++;acc.textContent=Math.round(score/clicks*100)+'%';}\n  function start(){\n    clearInterval(timer);score=0;clicks=0;time=20;active=true;sc.textContent=0;tm.textContent=20;acc.textContent='100%';\n    dot.style.display='block';move();\n    timer=setInterval(()=>{time--;tm.textContent=time;if(time<=0){clearInterval(timer);active=false;dot.style.display='none';alert('انتهى الوقت! أهدافك: '+score+' | الدقة: '+acc.textContent);}},1000);\n  }\n</script></body></html>"
  },
  {
    "num": 8,
    "id": "game_dino",
    "cat": "games",
    "catLabel": "ألعاب ومابات HTML5 كاملة (10)",
    "lang": "html",
    "title": "لعبة Endless Runner (قفز فوق العقبات + تسارع + أعلى نتيجة)",
    "triggers": [
      "لعبه ديناصور",
      "dino runner",
      "جري وقفز",
      "endless runner"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Dino Runner</title>\n<style>\n  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0f172a;color:#fff;font-family:system-ui}\n  canvas{background:#1e293b;border:2px solid #334155;border-radius:12px;max-width:100%;cursor:pointer}\n</style></head><body><div style=\"text-align:center\">\n  <div style=\"margin-bottom:8px\">المسافة: <b id=\"sc\">0</b> | الأعلى: <b id=\"hi\">0</b> (اضغط أو Space)</div>\n  <canvas id=\"cv\" width=\"460\" height=\"200\"></canvas>\n</div><script>\n  const cv=document.getElementById('cv'),ctx=cv.getContext('2d');\n  let y=140,vy=0,obs=[],score=0,high=+localStorage.getItem('nox_dino_hi')||0,speed=5,frame=0;\n  hi.textContent=high;\n  function jump(){if(y>=140)vy=-11;}\n  cv.onclick=jump;document.addEventListener('keydown',e=>{if(e.code==='Space'||e.key==='ArrowUp'){e.preventDefault();jump();}});\n  function loop(){\n    frame++;score++;speed=5+Math.min(6,score/600);\n    if(score%10===0){sc.textContent=Math.floor(score/10);if(Math.floor(score/10)>high){high=Math.floor(score/10);hi.textContent=high;localStorage.setItem('nox_dino_hi',high);}}\n    vy+=0.62;y+=vy;if(y>140){y=140;vy=0;}\n    if(frame%(Math.max(55,95-Math.floor(speed*4)))===0)obs.push({x:460,w:20,h:34});\n    obs.forEach(o=>o.x-=speed);\n    if(obs.some(o=>o.x<68&&o.x+o.w>40&&y+30>170-o.h)){alert('اصطدمت! نتيجتك: '+sc.textContent);obs=[];score=0;speed=5;y=140;vy=0;}\n    obs=obs.filter(o=>o.x>-30);\n    ctx.clearRect(0,0,460,200);\n    ctx.fillStyle='#334155';ctx.fillRect(0,170,460,30);\n    ctx.fillStyle='#38bdf8';ctx.fillRect(40,y,28,30);\n    ctx.fillStyle='#ef4444';obs.forEach(o=>ctx.fillRect(o.x,170-o.h,o.w,o.h));\n    requestAnimationFrame(loop);\n  }\n  loop();\n</script></body></html>"
  },
  {
    "num": 9,
    "id": "game_catch",
    "cat": "games",
    "catLabel": "ألعاب ومابات HTML5 كاملة (10)",
    "lang": "html",
    "title": "لعبة التقاط النجوم (تسارع تلقائي + قلوب + نقاط)",
    "triggers": [
      "التقاط النجوم",
      "catch game",
      "لعبه جمع"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Catch Stars</title>\n<style>\n  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#090d16;color:#fff;font-family:system-ui}\n  canvas{background:#111827;border:2px solid #334155;border-radius:12px;max-width:100%;touch-action:none}\n</style></head><body><div style=\"text-align:center\">\n  <div style=\"margin-bottom:8px\">النقاط: <b id=\"sc\">0</b> | الفرص: <b id=\"lv\">5</b></div>\n  <canvas id=\"cv\" width=\"360\" height=\"420\"></canvas>\n</div><script>\n  const cv=document.getElementById('cv'),ctx=cv.getContext('2d');\n  let px=145,stars=[],score=0,lives=5,frame=0;\n  function move(cx){const r=cv.getBoundingClientRect();px=Math.max(0,Math.min(290,(cx-r.left)*(cv.width/r.width)-35));}\n  cv.addEventListener('mousemove',e=>move(e.clientX));\n  cv.addEventListener('touchmove',e=>{e.preventDefault();move(e.touches[0].clientX);},{passive:false});\n  function loop(){\n    frame++;if(frame%35===0)stars.push({x:20+Math.random()*320,y:0,vy:2.5+Math.random()*2});\n    stars.forEach(s=>{\n      s.y+=s.vy;\n      if(s.y>378&&s.y<402&&s.x>px&&s.x<px+70){s.got=1;score+=10;sc.textContent=score;}\n      else if(s.y>420){s.miss=1;lives--;lv.textContent=lives;if(lives<=0){alert('انتهت اللعبة! نقاطك: '+score);stars=[];score=0;lives=5;sc.textContent=0;lv.textContent=5;}}\n    });\n    stars=stars.filter(s=>!s.got&&!s.miss);\n    ctx.clearRect(0,0,360,420);\n    ctx.fillStyle='#3b82f6';ctx.fillRect(px,385,70,14);\n    ctx.fillStyle='#facc15';stars.forEach(s=>{ctx.beginPath();ctx.arc(s.x,s.y,9,0,Math.PI*2);ctx.fill();});\n    requestAnimationFrame(loop);\n  }\n  loop();\n</script></body></html>"
  },
  {
    "num": 10,
    "id": "game_memory",
    "cat": "games",
    "catLabel": "ألعاب ومابات HTML5 كاملة (10)",
    "lang": "html",
    "title": "لعبة تطابق بطاقات الذاكرة (عداد حركات + إعادة)",
    "triggers": [
      "لعبه ذاكره",
      "memory game",
      "تطابق البطاقات"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Memory Match</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui}\n  body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0f172a;color:#fff;padding:16px}\n  .g{display:grid;grid-template-columns:repeat(4,72px);gap:10px;margin:14px auto}\n  .c{width:72px;height:72px;border-radius:12px;background:#1e293b;border:1px solid #334155;display:grid;place-items:center;font-size:30px;cursor:pointer}\n  .c.open{background:#3b82f6}.c.done{background:#10b981;cursor:default}\n  button{padding:9px 18px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer}\n</style></head><body><div style=\"text-align:center\">\n  <div>الحركات: <b id=\"mv\">0</b> | الأزواج: <b id=\"pr\">0</b>/8</div>\n  <div class=\"g\" id=\"g\"></div>\n  <button onclick=\"init()\">إعادة اللعب</button>\n</div><script>\n  const ICONS=['🚀','🎮','⚡','🔥','💎','🎯','🤖','🏆'];\n  let deck=[],open=[],matched=0,moves=0,lock=false;\n  function init(){\n    deck=[...ICONS,...ICONS].sort(()=>Math.random()-0.5).map((v,i)=>({i,v,o:0,d:0}));\n    open=[];matched=0;moves=0;lock=false;mv.textContent=0;pr.textContent=0;draw();\n  }\n  function flip(idx){\n    const card=deck[idx];if(lock||card.o||card.d)return;\n    card.o=1;open.push(card);draw();\n    if(open.length===2){\n      moves++;mv.textContent=moves;\n      if(open[0].v===open[1].v){open[0].d=open[1].d=1;matched++;pr.textContent=matched;open=[];if(matched===8)setTimeout(()=>alert('فزت بـ '+moves+' حركة! 🏆'),200);}\n      else{lock=true;setTimeout(()=>{open[0].o=open[1].o=0;open=[];lock=false;draw();},650);}\n    }\n  }\n  function draw(){g.innerHTML=deck.map(c=>'<div class=\"c '+(c.d?'done':c.o?'open':'')+'\" onclick=\"flip('+c.i+')\">'+(c.o||c.d?c.v:'❓')+'</div>').join('');}\n  init();\n</script></body></html>"
  },
  {
    "num": 11,
    "id": "rbx_obby",
    "cat": "roblox",
    "catLabel": "سكربتات مابات Roblox Luau (10)",
    "lang": "lua",
    "title": "نظام ماب Obby كامل (مراحل + Checkpoints + حفظ DataStore)",
    "triggers": [
      "سكربت اوبي",
      "obby system",
      "ماب اوبي",
      "مراحل روبلوكس"
    ],
    "code": "-- ServerScriptService/ObbyManager.lua\nlocal Players = game:GetService(\"Players\")\nlocal DSS = game:GetService(\"DataStoreService\")\nlocal store = DSS:GetDataStore(\"ObbyStages_v1\")\nlocal checkpoints = workspace:WaitForChild(\"Checkpoints\") -- سمّي كل بارت برقم المرحلة: 1, 2, 3...\n\nPlayers.PlayerAdded:Connect(function(player)\n    local ls = Instance.new(\"Folder\", player)\n    ls.Name = \"leaderstats\"\n    local stage = Instance.new(\"IntValue\", ls)\n    stage.Name = \"Stage\"\n    stage.Value = 1\n\n    local ok, saved = pcall(function() return store:GetAsync(player.UserId) end)\n    if ok and saved then stage.Value = saved end\n\n    player.CharacterAdded:Connect(function(char)\n        task.wait(0.1)\n        local cp = checkpoints:FindFirstChild(tostring(stage.Value))\n        local hrp = char:FindFirstChild(\"HumanoidRootPart\")\n        if cp and hrp then hrp.CFrame = cp.CFrame + Vector3.new(0, 4, 0) end\n    end)\nend)\n\nPlayers.PlayerRemoving:Connect(function(player)\n    local stage = player:FindFirstChild(\"leaderstats\") and player.leaderstats:FindFirstChild(\"Stage\")\n    if stage then pcall(function() store:SetAsync(player.UserId, stage.Value) end) end\nend)\n\nfor _, cp in ipairs(checkpoints:GetChildren()) do\n    local num = tonumber(cp.Name)\n    if num then\n        cp.Touched:Connect(function(hit)\n            local player = Players:GetPlayerFromCharacter(hit.Parent)\n            if player and player.leaderstats.Stage.Value == num - 1 then\n                player.leaderstats.Stage.Value = num\n            end\n        end)\n    end\nend"
  },
  {
    "num": 12,
    "id": "rbx_tycoon",
    "cat": "roblox",
    "catLabel": "سكربتات مابات Roblox Luau (10)",
    "lang": "lua",
    "title": "نظام Tycoon Dropper وCollector لبيع الأجزاء وزيادة الفلوس",
    "triggers": [
      "تايكون روبلوكس",
      "tycoon dropper",
      "نظام تايكون"
    ],
    "code": "-- Script داخل نموذج الـ Tycoon\nlocal ServerStorage = game:GetService(\"ServerStorage\")\nlocal dropperSpawn = script.Parent.DropperSpawn\nlocal collector = script.Parent.Collector\nlocal ownerName = script.Parent:WaitForChild(\"Owner\") -- StringValue\n\n-- إنتاج القطع كل ثانيتين\ntask.spawn(function()\n    while task.wait(2) do\n        local part = Instance.new(\"Part\")\n        part.Size = Vector3.new(1.5, 1.5, 1.5)\n        part.BrickColor = BrickColor.new(\"Bright yellow\")\n        part.Position = dropperSpawn.Position\n        local val = Instance.new(\"IntValue\", part)\n        val.Name = \"CashValue\"\n        val.Value = 25\n        part.Parent = workspace\n        game:GetService(\"Debris\"):AddItem(part, 15)\n    end\nend)\n\n-- بيع القطعة عند وصولها للـ Collector\ncollector.Touched:Connect(function(hit)\n    local val = hit:FindFirstChild(\"CashValue\")\n    if not val then return end\n    local player = game.Players:FindFirstChild(ownerName.Value)\n    if player and player:FindFirstChild(\"leaderstats\") then\n        player.leaderstats.Cash.Value += val.Value\n    end\n    hit:Destroy()\nend)"
  },
  {
    "num": 13,
    "id": "rbx_keydoor",
    "cat": "roblox",
    "catLabel": "سكربتات مابات Roblox Luau (10)",
    "lang": "lua",
    "title": "باب أمني يُفتح بـ Keycard مع أنيميشن TweenService",
    "triggers": [
      "باب بمفتاح روبلوكس",
      "keycard door",
      "باب روبلوكس"
    ],
    "code": "-- ضع السكربت داخل جزء الباب (Door) مع TargetCFrame للفتح\nlocal TweenService = game:GetService(\"TweenService\")\nlocal door = script.Parent\nlocal closedCF = door.CFrame\nlocal openCF = closedCF + Vector3.new(0, door.Size.Y, 0)\nlocal REQUIRED_TOOL = \"Keycard\"\nlocal busy = false\n\ndoor.Touched:Connect(function(hit)\n    if busy then return end\n    local char = hit.Parent\n    if not char then return end\n    local player = game.Players:GetPlayerFromCharacter(char)\n    if not player then return end\n\n    local hasKey = char:FindFirstChild(REQUIRED_TOOL) or player.Backpack:FindFirstChild(REQUIRED_TOOL)\n    if not hasKey then return end\n\n    busy = true\n    TweenService:Create(door, TweenInfo.new(0.6), { CFrame = openCF }):Play()\n    task.wait(3)\n    TweenService:Create(door, TweenInfo.new(0.6), { CFrame = closedCF }):Play()\n    task.wait(0.7)\n    busy = false\nend)"
  },
  {
    "num": 14,
    "id": "rbx_zombie_ai",
    "cat": "roblox",
    "catLabel": "سكربتات مابات Roblox Luau (10)",
    "lang": "lua",
    "title": "ذكاء اصطناعي لعدو/زومبي يطارد أقرب لاعب ويهاجم مع Cooldown",
    "triggers": [
      "زومبي روبلوكس",
      "enemy ai roblox",
      "وحش يلحق اللاعب"
    ],
    "code": "-- ضعه داخل نموذج الزومبي (NPC)\nlocal npc = script.Parent\nlocal hum = npc:WaitForChild(\"Humanoid\")\nlocal hrp = npc:WaitForChild(\"HumanoidRootPart\")\nlocal AGGRO_RANGE = 45\nlocal ATTACK_RANGE = 4.5\nlocal DAMAGE = 15\nlocal lastHit = 0\n\nlocal function findNearest()\n    local best, bestDist = nil, AGGRO_RANGE\n    for _, p in ipairs(game.Players:GetPlayers()) do\n        local c = p.Character\n        local thrp = c and c:FindFirstChild(\"HumanoidRootPart\")\n        local thum = c and c:FindFirstChildOfClass(\"Humanoid\")\n        if thrp and thum and thum.Health > 0 then\n            local d = (thrp.Position - hrp.Position).Magnitude\n            if d < bestDist then bestDist = d; best = c end\n        end\n    end\n    return best, bestDist\nend\n\nwhile task.wait(0.25) do\n    local target, dist = findNearest()\n    if target then\n        hum:MoveTo(target.HumanoidRootPart.Position)\n        if dist <= ATTACK_RANGE and tick() - lastHit >= 1.2 then\n            lastHit = tick()\n            target:FindFirstChildOfClass(\"Humanoid\"):TakeDamage(DAMAGE)\n        end\n    end\nend"
  },
  {
    "num": 15,
    "id": "rbx_sword",
    "cat": "roblox",
    "catLabel": "سكربتات مابات Roblox Luau (10)",
    "lang": "lua",
    "title": "سكربت سيف/قتال مع Damage وCooldown ومنع الضرب المتكرر",
    "triggers": [
      "سيف روبلوكس",
      "sword tool",
      "نظام قتال روبلوكس"
    ],
    "code": "-- ضعه داخل Tool يحتوي على Handle\nlocal tool = script.Parent\nlocal handle = tool:WaitForChild(\"Handle\")\nlocal DAMAGE = 25\nlocal attacking = false\nlocal hitDebounce = {}\n\ntool.Activated:Connect(function()\n    if attacking then return end\n    attacking = true\n    hitDebounce = {}\n    task.wait(0.55)\n    attacking = false\nend)\n\nhandle.Touched:Connect(function(hit)\n    if not attacking then return end\n    local model = hit.Parent\n    if model == tool.Parent then return end\n    local hum = model:FindFirstChildOfClass(\"Humanoid\")\n    if hum and not hitDebounce[hum] then\n        hitDebounce[hum] = true\n        hum:TakeDamage(DAMAGE)\n    end\nend)"
  },
  {
    "num": 16,
    "id": "rbx_sprint",
    "cat": "roblox",
    "catLabel": "سكربتات مابات Roblox Luau (10)",
    "lang": "lua",
    "title": "LocalScript للجري بـ LeftShift مع نظام Stamina وتجدد تلقائي",
    "triggers": [
      "جري وستامينا روبلوكس",
      "sprint stamina",
      "ستامينا روبلوكس"
    ],
    "code": "-- StarterCharacterScripts/SprintClient.lua (LocalScript)\nlocal UIS = game:GetService(\"UserInputService\")\nlocal RunService = game:GetService(\"RunService\")\nlocal player = game.Players.LocalPlayer\nlocal char = script.Parent\nlocal hum = char:WaitForChild(\"Humanoid\")\n\nlocal WALK_SPEED, SPRINT_SPEED = 16, 28\nlocal stamina = 100\nlocal sprinting = false\n\nUIS.InputBegan:Connect(function(input, gp)\n    if not gp and input.KeyCode == Enum.KeyCode.LeftShift then sprinting = true end\nend)\nUIS.InputEnded:Connect(function(input)\n    if input.KeyCode == Enum.KeyCode.LeftShift then sprinting = false end\nend)\n\nRunService.Heartbeat:Connect(function(dt)\n    if sprinting and stamina > 0 and hum.MoveDirection.Magnitude > 0 then\n        hum.WalkSpeed = SPRINT_SPEED\n        stamina = math.max(0, stamina - 25 * dt)\n    else\n        hum.WalkSpeed = WALK_SPEED\n        stamina = math.min(100, stamina + 15 * dt)\n    end\nend)"
  },
  {
    "num": 17,
    "id": "rbx_admin_msg",
    "cat": "roblox",
    "catLabel": "سكربتات مابات Roblox Luau (10)",
    "lang": "lua",
    "title": "نظام إعلانات Admin آمن بالـ UserId فقط في Roblox",
    "triggers": [
      "رساله ادمن روبلوكس",
      "admin announce",
      "اوامر ادمن روبلوكس"
    ],
    "code": "-- ServerScriptService/AdminAnnounce.lua\nlocal Players = game:GetService(\"Players\")\nlocal ReplicatedStorage = game:GetService(\"ReplicatedStorage\")\nlocal ADMINS = { [123456789] = true } -- ضع UserId الخاص بك هنا\n\nlocal ev = ReplicatedStorage:FindFirstChild(\"Announcement\") or Instance.new(\"RemoteEvent\", ReplicatedStorage)\nev.Name = \"Announcement\"\n\nPlayers.PlayerAdded:Connect(function(player)\n    player.Chatted:Connect(function(msg)\n        if not ADMINS[player.UserId] then return end\n        if msg:sub(1, 5) == \"!ann \" then\n            local text = msg:sub(6)\n            ev:FireAllClients(player.DisplayName, text)\n        end\n    end)\nend)"
  },
  {
    "num": 18,
    "id": "rbx_map_vote",
    "cat": "roblox",
    "catLabel": "سكربتات مابات Roblox Luau (10)",
    "lang": "lua",
    "title": "نظام اختيار/تحميل ماب عشوائي من ServerStorage",
    "triggers": [
      "تصويت ماب روبلوكس",
      "map voting",
      "تغيير ماب"
    ],
    "code": "-- ServerScriptService/MapLoader.lua\nlocal ServerStorage = game:GetService(\"ServerStorage\")\nlocal mapsFolder = ServerStorage:WaitForChild(\"Maps\")\nlocal currentMap = nil\n\nlocal function loadRandomMap()\n    if currentMap then currentMap:Destroy() end\n    local list = mapsFolder:GetChildren()\n    if #list == 0 then return nil end\n    local chosen = list[math.random(1, #list)]\n    currentMap = chosen:Clone()\n    currentMap.Parent = workspace\n    print(\"🗺️ تم تحميل الماب: \" .. chosen.Name)\n    return currentMap\nend\n\nwhile true do\n    loadRandomMap()\n    task.wait(90) -- مدة الجولة بالثواني\nend"
  },
  {
    "num": 19,
    "id": "rbx_weather",
    "cat": "roblox",
    "catLabel": "سكربتات مابات Roblox Luau (10)",
    "lang": "lua",
    "title": "نظام تغيير الجو (صباح / غروب / ليل / ضباب) في Roblox",
    "triggers": [
      "طقس روبلوكس",
      "atmosphere roblox",
      "ضباب ليل"
    ],
    "code": "-- ServerScriptService/WeatherController.lua\nlocal Lighting = game:GetService(\"Lighting\")\nlocal TweenService = game:GetService(\"TweenService\")\n\nlocal PRESETS = {\n    Sunny = { ClockTime = 14, FogEnd = 1000, Brightness = 2.5 },\n    Sunset = { ClockTime = 17.8, FogEnd = 650, Brightness = 1.6 },\n    Night = { ClockTime = 1, FogEnd = 350, Brightness = 0.6 },\n    Foggy = { ClockTime = 7.5, FogEnd = 120, Brightness = 1.2 }\n}\n\nlocal function setWeather(name)\n    local p = PRESETS[name]\n    if not p then return end\n    TweenService:Create(Lighting, TweenInfo.new(3), p):Play()\nend\n\nlocal order = { \"Sunny\", \"Sunset\", \"Night\", \"Foggy\" }\nwhile true do\n    for _, w in ipairs(order) do\n        setWeather(w)\n        task.wait(45)\n    end\nend"
  },
  {
    "num": 20,
    "id": "rbx_shop_gui",
    "cat": "roblox",
    "catLabel": "سكربتات مابات Roblox Luau (10)",
    "lang": "lua",
    "title": "نظام شراء وإعطاء Tool آمن من ServerStorage بعد التحقق من الرصيد",
    "triggers": [
      "متجر gui روبلوكس",
      "shop remote roblox",
      "شراء اداه روبلوكس"
    ],
    "code": "-- ServerScriptService/ToolShop.lua\nlocal ReplicatedStorage = game:GetService(\"ReplicatedStorage\")\nlocal ServerStorage = game:GetService(\"ServerStorage\")\nlocal buyTool = ReplicatedStorage:WaitForChild(\"BuyTool\")\nlocal toolsFolder = ServerStorage:WaitForChild(\"ShopTools\")\n\nlocal PRICES = {\n    SpeedCoil = 150,\n    GravityCoil = 250,\n    LaserGun = 500\n}\n\nbuyTool.OnServerEvent:Connect(function(player, toolName)\n    local price = PRICES[toolName]\n    if not price then return end\n    local coins = player.leaderstats and player.leaderstats:FindFirstChild(\"Coins\")\n    if not coins or coins.Value < price then return end\n    local template = toolsFolder:FindFirstChild(toolName)\n    if not template then return end\n    if player.Backpack:FindFirstChild(toolName) then return end\n\n    coins.Value -= price\n    template:Clone().Parent = player.Backpack\nend)"
  },
  {
    "num": 21,
    "id": "unity_pool",
    "cat": "engines",
    "catLabel": "Unity C# و Godot 4 GDScript (10)",
    "lang": "csharp",
    "title": "Unity C#: نظام Object Pooler احترافي للطلقات والأعداء",
    "triggers": [
      "unity pool",
      "يونيتي بول",
      "object pooler",
      "تكرار طلقات يونيتي"
    ],
    "code": "using System.Collections.Generic;\nusing UnityEngine;\n\npublic class ObjectPooler : MonoBehaviour\n{\n    [System.Serializable]\n    public class Pool\n    {\n        public string tag;\n        public GameObject prefab;\n        public int size = 20;\n    }\n\n    public static ObjectPooler Instance;\n    public List<Pool> pools = new List<Pool>();\n    private Dictionary<string, Queue<GameObject>> poolDict;\n\n    void Awake()\n    {\n        if (Instance != null && Instance != this) { Destroy(gameObject); return; }\n        Instance = this;\n        poolDict = new Dictionary<string, Queue<GameObject>>();\n\n        foreach (var pool in pools)\n        {\n            var queue = new Queue<GameObject>();\n            for (int i = 0; i < pool.size; i++)\n            {\n                var obj = Instantiate(pool.prefab, transform);\n                obj.SetActive(false);\n                queue.Enqueue(obj);\n            }\n            poolDict.Add(pool.tag, queue);\n        }\n    }\n\n    public GameObject Spawn(string tag, Vector3 pos, Quaternion rot)\n    {\n        if (!poolDict.ContainsKey(tag)) return null;\n        var queue = poolDict[tag];\n        var obj = queue.Count > 0 ? queue.Dequeue() : null;\n        if (obj == null) return null;\n\n        obj.transform.SetPositionAndRotation(pos, rot);\n        obj.SetActive(true);\n        return obj;\n    }\n\n    public void Despawn(string tag, GameObject obj)\n    {\n        if (!poolDict.ContainsKey(tag)) { Destroy(obj); return; }\n        obj.SetActive(false);\n        poolDict[tag].Enqueue(obj);\n    }\n}"
  },
  {
    "num": 22,
    "id": "unity_save",
    "cat": "engines",
    "catLabel": "Unity C# و Godot 4 GDScript (10)",
    "lang": "csharp",
    "title": "Unity C#: نظام حفظ وتحميل بيانات اللاعب بصيغة JSON",
    "triggers": [
      "unity save",
      "حفظ يونيتي",
      "save load json unity",
      "نظام حفظ يونيتي"
    ],
    "code": "using System.IO;\nusing UnityEngine;\n\n[System.Serializable]\npublic class PlayerSaveData\n{\n    public int level = 1;\n    public int coins = 0;\n    public float health = 100f;\n    public float posX, posY, posZ;\n    public string lastScene = \"Level1\";\n}\n\npublic static class SaveSystem\n{\n    private static string FilePath => Path.Combine(Application.persistentDataPath, \"nox_save.json\");\n\n    public static void Save(PlayerSaveData data)\n    {\n        string json = JsonUtility.ToJson(data, true);\n        File.WriteAllText(FilePath, json);\n        Debug.Log(\"Saved to: \" + FilePath);\n    }\n\n    public static PlayerSaveData Load()\n    {\n        if (!File.Exists(FilePath))\n            return new PlayerSaveData();\n\n        string json = File.ReadAllText(FilePath);\n        return JsonUtility.FromJson<PlayerSaveData>(json) ?? new PlayerSaveData();\n    }\n\n    public static void DeleteSave()\n    {\n        if (File.Exists(FilePath)) File.Delete(FilePath);\n    }\n}"
  },
  {
    "num": 23,
    "id": "unity_enemy_ai",
    "cat": "engines",
    "catLabel": "Unity C# و Godot 4 GDScript (10)",
    "lang": "csharp",
    "title": "Unity C#: ذكاء اصطناعي للعدو (دورية + مطاردة + هجوم)",
    "triggers": [
      "unity enemy",
      "ذكاء عدو يونيتي",
      "enemy patrol chase",
      "عدو يونيتي"
    ],
    "code": "using UnityEngine;\nusing UnityEngine.AI;\n\n[RequireComponent(typeof(NavMeshAgent))]\npublic class EnemyAI : MonoBehaviour\n{\n    public Transform player;\n    public Transform[] patrolPoints;\n    public float detectRange = 12f;\n    public float attackRange = 2.2f;\n    public float attackCooldown = 1.2f;\n    public int damage = 15;\n\n    private NavMeshAgent agent;\n    private int patrolIdx;\n    private float nextAttackTime;\n\n    void Awake() => agent = GetComponent<NavMeshAgent>();\n\n    void Update()\n    {\n        if (player == null) return;\n        float dist = Vector3.Distance(transform.position, player.position);\n\n        if (dist <= attackRange)\n        {\n            agent.SetDestination(transform.position);\n            transform.LookAt(new Vector3(player.position.x, transform.position.y, player.position.z));\n            if (Time.time >= nextAttackTime)\n            {\n                nextAttackTime = Time.time + attackCooldown;\n                Debug.Log($\"Enemy attacks player for {damage} damage!\");\n            }\n        }\n        else if (dist <= detectRange)\n        {\n            agent.SetDestination(player.position);\n        }\n        else if (patrolPoints.Length > 0)\n        {\n            if (!agent.pathPending && agent.remainingDistance < 0.6f)\n            {\n                agent.SetDestination(patrolPoints[patrolIdx].position);\n                patrolIdx = (patrolIdx + 1) % patrolPoints.Length;\n            }\n        }\n    }\n}"
  },
  {
    "num": 24,
    "id": "unity_healthbar",
    "cat": "engines",
    "catLabel": "Unity C# و Godot 4 GDScript (10)",
    "lang": "csharp",
    "title": "Unity C#: شريط دم عائم فوق العدو يتبع الكاميرا",
    "triggers": [
      "unity health bar",
      "شريط دم يونيتي",
      "floating health bar"
    ],
    "code": "using UnityEngine;\nusing UnityEngine.UI;\n\npublic class FloatingHealthBar : MonoBehaviour\n{\n    public Slider slider;\n    public Image fillImage;\n    public Gradient colorGradient;\n    public float maxHealth = 100f;\n    public float currentHealth = 100f;\n    public Vector3 offset = new Vector3(0, 2.2f, 0);\n\n    private Camera cam;\n\n    void Start()\n    {\n        cam = Camera.main;\n        UpdateBar();\n    }\n\n    void LateUpdate()\n    {\n        if (cam == null) return;\n        transform.position = transform.parent.position + offset;\n        transform.rotation = Quaternion.LookRotation(transform.position - cam.transform.position);\n    }\n\n    public void TakeDamage(float amount)\n    {\n        currentHealth = Mathf.Clamp(currentHealth - amount, 0f, maxHealth);\n        UpdateBar();\n        if (currentHealth <= 0f) Destroy(transform.parent.gameObject);\n    }\n\n    void UpdateBar()\n    {\n        float ratio = maxHealth > 0 ? currentHealth / maxHealth : 0f;\n        if (slider != null) slider.value = ratio;\n        if (fillImage != null) fillImage.color = colorGradient.Evaluate(ratio);\n    }\n}"
  },
  {
    "num": 25,
    "id": "unity_inventory",
    "cat": "engines",
    "catLabel": "Unity C# و Godot 4 GDScript (10)",
    "lang": "csharp",
    "title": "Unity C#: نظام حقيبة (Inventory) مع تكديس العناصر",
    "triggers": [
      "unity inventory",
      "حقيبه يونيتي",
      "انفنتوري يونيتي"
    ],
    "code": "using System.Collections.Generic;\nusing UnityEngine;\n\n[System.Serializable]\npublic class InvItem\n{\n    public string id;\n    public string displayName;\n    public int quantity;\n    public int maxStack = 99;\n}\n\npublic class InventoryManager : MonoBehaviour\n{\n    public int maxSlots = 16;\n    public List<InvItem> items = new List<InvItem>();\n    public System.Action OnInventoryChanged;\n\n    public bool AddItem(string id, string name, int amount = 1, int maxStack = 99)\n    {\n        var existing = items.Find(i => i.id == id && i.quantity < i.maxStack);\n        if (existing != null)\n        {\n            int add = Mathf.Min(amount, existing.maxStack - existing.quantity);\n            existing.quantity += add;\n            amount -= add;\n        }\n\n        while (amount > 0)\n        {\n            if (items.Count >= maxSlots) return false;\n            int chunk = Mathf.Min(amount, maxStack);\n            items.Add(new InvItem { id = id, displayName = name, quantity = chunk, maxStack = maxStack });\n            amount -= chunk;\n        }\n\n        OnInventoryChanged?.Invoke();\n        return true;\n    }\n\n    public bool RemoveItem(string id, int amount = 1)\n    {\n        var existing = items.Find(i => i.id == id);\n        if (existing == null || existing.quantity < amount) return false;\n        existing.quantity -= amount;\n        if (existing.quantity <= 0) items.Remove(existing);\n        OnInventoryChanged?.Invoke();\n        return true;\n    }\n}"
  },
  {
    "num": 26,
    "id": "unity_pause",
    "cat": "engines",
    "catLabel": "Unity C# و Godot 4 GDScript (10)",
    "lang": "csharp",
    "title": "Unity C#: قائمة Pause وإعدادات الصوت والحساسية",
    "triggers": [
      "unity pause",
      "ايقاف موقت يونيتي",
      "settings menu unity"
    ],
    "code": "using UnityEngine;\nusing UnityEngine.UI;\nusing UnityEngine.SceneManagement;\n\npublic class PauseSettingsMenu : MonoBehaviour\n{\n    public GameObject pausePanel;\n    public Slider volumeSlider;\n    public Slider sensSlider;\n    public bool isPaused;\n\n    void Start()\n    {\n        float vol = PlayerPrefs.GetFloat(\"nox_vol\", 0.8f);\n        float sens = PlayerPrefs.GetFloat(\"nox_sens\", 2.0f);\n        AudioListener.volume = vol;\n        if (volumeSlider) { volumeSlider.value = vol; volumeSlider.onValueChanged.AddListener(SetVolume); }\n        if (sensSlider) { sensSlider.value = sens; sensSlider.onValueChanged.AddListener(SetSensitivity); }\n        SetPaused(false);\n    }\n\n    void Update()\n    {\n        if (Input.GetKeyDown(KeyCode.Escape)) SetPaused(!isPaused);\n    }\n\n    public void SetPaused(bool state)\n    {\n        isPaused = state;\n        if (pausePanel) pausePanel.SetActive(state);\n        Time.timeScale = state ? 0f : 1f;\n        Cursor.lockState = state ? CursorLockMode.None : CursorLockMode.Locked;\n        Cursor.visible = state;\n    }\n\n    public void SetVolume(float v) { AudioListener.volume = v; PlayerPrefs.SetFloat(\"nox_vol\", v); }\n    public void SetSensitivity(float s) { PlayerPrefs.SetFloat(\"nox_sens\", s); }\n    public void RestartLevel() { Time.timeScale = 1f; SceneManager.LoadScene(SceneManager.GetActiveScene().buildIndex); }\n    public void QuitGame() { Application.Quit(); }\n}"
  },
  {
    "num": 27,
    "id": "godot_move",
    "cat": "engines",
    "catLabel": "Unity C# و Godot 4 GDScript (10)",
    "lang": "gdscript",
    "title": "Godot 4 GDScript: حركة Top-Down مع Dash و Cooldown",
    "triggers": [
      "godot movement",
      "حركه جودوت",
      "godot dash",
      "جودوت 4"
    ],
    "code": "extends CharacterBody2D\n\n@export var speed: float = 240.0\n@export var dash_speed: float = 680.0\n@export var dash_time: float = 0.14\n@export var dash_cooldown: float = 0.8\n\nvar _dash_timer: float = 0.0\nvar _cd_timer: float = 0.0\nvar _dash_dir: Vector2 = Vector2.RIGHT\n\nfunc _physics_process(delta: float) -> void:\n\t_cd_timer = max(0.0, _cd_timer - delta)\n\tvar input_dir := Input.get_vector(\"ui_left\", \"ui_right\", \"ui_up\", \"ui_down\")\n\n\tif input_dir != Vector2.ZERO:\n\t\t_dash_dir = input_dir.normalized()\n\n\tif Input.is_action_just_pressed(\"ui_accept\") and _cd_timer <= 0.0 and _dash_timer <= 0.0:\n\t\t_dash_timer = dash_time\n\t\t_cd_timer = dash_cooldown\n\n\tif _dash_timer > 0.0:\n\t\t_dash_timer -= delta\n\t\tvelocity = _dash_dir * dash_speed\n\telse:\n\t\tvelocity = input_dir * speed\n\n\tmove_and_slide()"
  },
  {
    "num": 28,
    "id": "godot_enemy",
    "cat": "engines",
    "catLabel": "Unity C# و Godot 4 GDScript (10)",
    "lang": "gdscript",
    "title": "Godot 4 GDScript: عدو يطارد اللاعب مع Hit Flash و Knockback",
    "triggers": [
      "godot enemy",
      "عدو جودوت",
      "godot hit flash"
    ],
    "code": "extends CharacterBody2D\n\n@export var speed: float = 120.0\n@export var max_hp: int = 60\n@export var target: Node2D\n\nvar hp: int\nvar knockback: Vector2 = Vector2.ZERO\n\nfunc _ready() -> void:\n\thp = max_hp\n\nfunc _physics_process(delta: float) -> void:\n\tif knockback.length() > 8.0:\n\t\tvelocity = knockback\n\t\tknockback = knockback.lerp(Vector2.ZERO, 10.0 * delta)\n\telif target != null:\n\t\tvar dir := (target.global_position - global_position).normalized()\n\t\tvelocity = dir * speed\n\telse:\n\t\tvelocity = Vector2.ZERO\n\tmove_and_slide()\n\nfunc take_damage(amount: int, from_pos: Vector2) -> void:\n\thp -= amount\n\tknockback = (global_position - from_pos).normalized() * 280.0\n\tmodulate = Color(1, 0.3, 0.3)\n\tawait get_tree().create_timer(0.1).timeout\n\tmodulate = Color(1, 1, 1)\n\tif hp <= 0:\n\t\tqueue_free()"
  },
  {
    "num": 29,
    "id": "godot_dialog",
    "cat": "engines",
    "catLabel": "Unity C# و Godot 4 GDScript (10)",
    "lang": "gdscript",
    "title": "Godot 4 GDScript: نظام حوار NPC مع تأثير الكتابة الحرفية",
    "triggers": [
      "godot dialog",
      "حوار جودوت",
      "typewriter godot"
    ],
    "code": "extends Control\n\n@export var label: RichTextLabel\n@export var chars_per_sec: float = 35.0\n\nvar lines: Array[String] = []\nvar index: int = 0\nvar typing: bool = false\n\nfunc start_dialog(new_lines: Array[String]) -> void:\n\tlines = new_lines\n\tindex = 0\n\tvisible = true\n\t_show_line()\n\nfunc _show_line() -> void:\n\tif index >= lines.size():\n\t\tvisible = false\n\t\treturn\n\tlabel.text = lines[index]\n\tlabel.visible_characters = 0\n\ttyping = true\n\tvar total := lines[index].length()\n\tvar step := 1.0 / chars_per_sec\n\tfor i in range(1, total + 1):\n\t\tif not typing:\n\t\t\tbreak\n\t\tlabel.visible_characters = i\n\t\tawait get_tree().create_timer(step).timeout\n\tlabel.visible_characters = -1\n\ttyping = false\n\nfunc _unhandled_input(event: InputEvent) -> void:\n\tif visible and event.is_action_pressed(\"ui_accept\"):\n\t\tif typing:\n\t\t\ttyping = false\n\t\telse:\n\t\t\tindex += 1\n\t\t\t_show_line()"
  },
  {
    "num": 30,
    "id": "godot_save",
    "cat": "engines",
    "catLabel": "Unity C# و Godot 4 GDScript (10)",
    "lang": "gdscript",
    "title": "Godot 4 GDScript: حفظ وتحميل التقدم بصيغة JSON",
    "triggers": [
      "godot save",
      "حفظ جودوت",
      "save json godot"
    ],
    "code": "extends Node\n\nconst SAVE_PATH := \"user://nox_save.json\"\n\nfunc save_game(data: Dictionary) -> void:\n\tvar file := FileAccess.open(SAVE_PATH, FileAccess.WRITE)\n\tif file == null:\n\t\tpush_error(\"Cannot open save file for writing\")\n\t\treturn\n\tfile.store_string(JSON.stringify(data, \"\\t\"))\n\tfile.close()\n\nfunc load_game() -> Dictionary:\n\tif not FileAccess.file_exists(SAVE_PATH):\n\t\treturn {\"level\": 1, \"coins\": 0, \"hp\": 100}\n\tvar file := FileAccess.open(SAVE_PATH, FileAccess.READ)\n\tvar text := file.get_as_text()\n\tfile.close()\n\tvar parsed = JSON.parse_string(text)\n\treturn parsed if typeof(parsed) == TYPE_DICTIONARY else {}"
  },
  {
    "num": 31,
    "id": "web_portfolio",
    "cat": "websites",
    "catLabel": "قوالب مواقع RTL كاملة (10)",
    "lang": "html",
    "title": "موقع بورتفوليو مبرمج متكامل (مشاريع + فلتر + تواصل)",
    "triggers": [
      "موقع بورتفوليو",
      "معرض اعمال",
      "portfolio template"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>بورتفوليو مبرمج</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui,sans-serif;margin:0}\n  body{background:#0b1120;color:#e2e8f0;padding:24px;max-width:1000px;margin:auto}\n  .hero{padding:36px 24px;border-radius:18px;background:linear-gradient(135deg,#1e293b,#0f172a);border:1px solid #334155;margin-bottom:20px}\n  .hero h1{font-size:28px;margin-bottom:8px;color:#fff}\n  .filters{display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap}\n  .filters button{padding:8px 16px;border-radius:999px;border:1px solid #334155;background:#1e293b;color:#cbd5e1;cursor:pointer}\n  .filters button.active{background:#3b82f6;border-color:#3b82f6;color:#fff}\n  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}\n  .card{background:#111827;border:1px solid #1f2937;border-radius:14px;padding:18px}\n  .tag{display:inline-block;font-size:12px;background:#1e3a8a;color:#93c5fd;padding:3px 9px;border-radius:6px;margin-top:8px}\n</style></head><body>\n  <section class=\"hero\">\n    <h1>مرحباً، أنا مطور ويب وألعاب</h1>\n    <p>أبني مواقع سريعة، بوتات بايثون، ومابات ألعاب متكاملة.</p>\n  </section>\n  <div class=\"filters\">\n    <button class=\"active\" onclick=\"filter('all',this)\">الكل</button>\n    <button onclick=\"filter('web',this)\">مواقع</button>\n    <button onclick=\"filter('game',this)\">ألعاب</button>\n    <button onclick=\"filter('bot',this)\">بوتات</button>\n  </div>\n  <div class=\"grid\" id=\"grid\"></div>\n<script>\n  const projects=[\n    {t:'متجر إلكتروني RTL',c:'web',d:'سلة مشتريات + فلتر منتجات + دفع تجريبي'},\n    {t:'ماب Obby روبلوكس',c:'game',d:'25 مرحلة مع Checkpoints وحفظ تلقائي'},\n    {t:'بوت تيكت ديسكورد',c:'bot',d:'أزرار فتح وإغلاق التذاكر مع حفظ السجل'},\n    {t:'لوحة تحكم SaaS',c:'web',d:'إحصائيات حية وجداول قابلة للفرز'}\n  ];\n  function filter(cat,btn){\n    document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('active'));\n    if(btn)btn.classList.add('active');\n    const list=cat==='all'?projects:projects.filter(p=>p.c===cat);\n    grid.innerHTML=list.map(p=>`<div class=\"card\"><h3>${p.t}</h3><p style=\"margin-top:6px;color:#94a3b8\">${p.d}</p><span class=\"tag\">${p.c}</span></div>`).join('');\n  }\n  filter('all');\n</script></body></html>"
  },
  {
    "num": 32,
    "id": "web_restaurant",
    "cat": "websites",
    "catLabel": "قوالب مواقع RTL كاملة (10)",
    "lang": "html",
    "title": "موقع مطعم / كافيه عراقي (منيو + سلة طلب + ملخص)",
    "triggers": [
      "موقع مطعم",
      "منيو مطعم",
      "restaurant menu cart"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>منيو المطعم</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui,sans-serif;margin:0}\n  body{background:#0f172a;color:#fff;padding:18px;max-width:960px;margin:auto}\n  header{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}\n  .cart-btn{background:#f97316;border:0;color:#fff;padding:10px 16px;border-radius:10px;font-weight:700;cursor:pointer}\n  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}\n  .item{background:#1e293b;border-radius:14px;padding:16px;border:1px solid #334155}\n  .price{color:#fb923c;font-weight:700;margin:8px 0}\n  .item button{width:100%;padding:8px;border:0;border-radius:8px;background:#3b82f6;color:#fff;cursor:pointer}\n  #modal{position:fixed;inset:0;background:rgba(0,0,0,.7);display:none;place-items:center;padding:16px}\n  .box{background:#1e293b;padding:20px;border-radius:14px;width:100%;max-width:380px}\n</style></head><body>\n  <header><h2>مطعم بغداد</h2><button class=\"cart-btn\" onclick=\"openCart()\">السلة (<span id=\"cnt\">0</span>)</button></header>\n  <div class=\"grid\" id=\"menu\"></div>\n  <div id=\"modal\"><div class=\"box\"><h3>طلبك</h3><div id=\"cartList\" style=\"margin:12px 0\"></div><b id=\"tot\"></b><div style=\"margin-top:14px;display:flex;gap:8px\"><button class=\"cart-btn\" style=\"flex:1\" onclick=\"alert('تم إرسال الطلب!');cart=[];renderCart();modal.style.display='none'\">تأكيد الطلب</button><button onclick=\"modal.style.display='none'\" style=\"padding:10px;border-radius:10px;border:0;background:#475569;color:#fff\">إغلاق</button></div></div></div>\n<script>\n  const items=[\n    {id:1,n:'كباب عراقي (نفر)',p:12000},{id:2,n:'شاورما دجاج',p:3500},\n    {id:3,n:'بيتزا بيبروني',p:10000},{id:4,n:'مسكوف (صغير)',p:18000},\n    {id:5,n:'عصير برتقال فريش',p:2500},{id:6,n:'كنافة بالقشطة',p:5000}\n  ];\n  let cart=[];\n  menu.innerHTML=items.map(i=>`<div class=\"item\"><h4>${i.n}</h4><div class=\"price\">${i.p.toLocaleString()} د.ع</div><button onclick=\"add(${i.id})\">+ إضافة للسلة</button></div>`).join('');\n  function add(id){const it=items.find(x=>x.id===id);cart.push(it);renderCart();}\n  function renderCart(){cnt.textContent=cart.length;tot.textContent='المجموع: '+cart.reduce((s,i)=>s+i.p,0).toLocaleString()+' د.ع';cartList.innerHTML=cart.map((c,i)=>`<div style=\"display:flex;justify-content:space-between;padding:4px 0\"><span>${c.n}</span><button onclick=\"cart.splice(${i},1);renderCart()\" style=\"background:none;border:0;color:#f87171;cursor:pointer\">حذف</button></div>`).join('')||'السلة فارغة';}\n  function openCart(){renderCart();modal.style.display='grid';}\n</script></body></html>"
  },
  {
    "num": 33,
    "id": "web_gaming_store",
    "cat": "websites",
    "catLabel": "قوالب مواقع RTL كاملة (10)",
    "lang": "html",
    "title": "موقع متجر ألعاب وبطاقات رقمية (فلتر + سلة)",
    "triggers": [
      "متجر العاب",
      "gaming store",
      "موقع شحن العاب"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>متجر الألعاب الرقمي</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui,sans-serif;margin:0}\n  body{background:#09090b;color:#f4f4f5;padding:18px;max-width:1000px;margin:auto}\n  .bar{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}\n  input,select{background:#18181b;color:#fff;border:1px solid #27272a;border-radius:10px;padding:10px}\n  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}\n  .card{background:#18181b;border:1px solid #27272a;border-radius:14px;padding:16px}\n  .badge{font-size:11px;background:#7c3aed;padding:2px 8px;border-radius:6px}\n  .btn{margin-top:10px;width:100%;padding:9px;border:0;border-radius:9px;background:#8b5cf6;color:#fff;font-weight:700;cursor:pointer}\n</style></head><body>\n  <h2>NOX Store — شحن وبطاقات الألعاب</h2>\n  <div class=\"bar\">\n    <input id=\"q\" placeholder=\"ابحث عن لعبة أو بطاقة...\" oninput=\"draw()\" style=\"flex:1\">\n    <select id=\"cat\" onchange=\"draw()\"><option value=\"all\">الكل</option><option value=\"roblox\">Roblox</option><option value=\"psn\">PlayStation</option><option value=\"steam\">Steam</option></select>\n    <div style=\"padding:10px;background:#27272a;border-radius:10px\">السلة: <b id=\"cCount\">0</b> ($<span id=\"cSum\">0</span>)</div>\n  </div>\n  <div class=\"grid\" id=\"grid\"></div>\n<script>\n  const data=[\n    {n:'800 Robux Gift Card',c:'roblox',p:10},{n:'2000 Robux Gift Card',c:'roblox',p:25},\n    {n:'PSN Card $20 US',c:'psn',p:20},{n:'PSN Card $50 US',c:'psn',p:50},\n    {n:'Steam Wallet $10',c:'steam',p:10},{n:'Steam Wallet $25',c:'steam',p:25}\n  ];\n  let total=0,count=0;\n  function draw(){\n    const s=q.value.toLowerCase(),f=cat.value;\n    grid.innerHTML=data.filter(x=>(f==='all'||x.c===f)&&x.n.toLowerCase().includes(s)).map(x=>`<div class=\"card\"><span class=\"badge\">${x.c}</span><h4 style=\"margin:8px 0\">${x.n}</h4><b>$${x.p}</b><button class=\"btn\" onclick=\"count++;total+=${x.p};cCount.textContent=count;cSum.textContent=total\">شراء فوري</button></div>`).join('');\n  }\n  draw();\n</script></body></html>"
  },
  {
    "num": 34,
    "id": "web_saas",
    "cat": "websites",
    "catLabel": "قوالب مواقع RTL كاملة (10)",
    "lang": "html",
    "title": "صفحة هبوط SaaS (ميزات + تبديل شهري/سنوي + آراء)",
    "triggers": [
      "صفحه saas",
      "موقع شركه تقنيه",
      "saas landing"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>NOX Cloud SaaS</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui,sans-serif;margin:0}\n  body{background:#020617;color:#e2e8f0;padding:24px;max-width:980px;margin:auto;text-align:center}\n  .toggle{display:inline-flex;background:#1e293b;border-radius:999px;padding:4px;margin:18px 0}\n  .toggle button{border:0;background:none;color:#94a3b8;padding:8px 18px;border-radius:999px;cursor:pointer;font-weight:700}\n  .toggle button.on{background:#3b82f6;color:#fff}\n  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;text-align:right}\n  .plan{background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:22px}\n  .plan.hot{border-color:#3b82f6;box-shadow:0 0 0 1px #3b82f6}\n  .price{font-size:32px;font-weight:800;margin:12px 0;color:#fff}\n  ul{padding-right:18px;color:#94a3b8;line-height:1.9;margin-bottom:16px}\n  .cta{width:100%;padding:11px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer}\n</style></head><body>\n  <h1 style=\"font-size:32px\">ارفع سرعة فريقك مع NOX Cloud</h1>\n  <div class=\"toggle\">\n    <button id=\"bm\" class=\"on\" onclick=\"setMode('m')\">شهري</button>\n    <button id=\"by\" onclick=\"setMode('y')\">سنوي (خصم 20%)</button>\n  </div>\n  <div class=\"grid\" id=\"plans\"></div>\n<script>\n  const tiers=[\n    {n:'أساسي',m:0,y:0,f:['3 مشاريع','دعم مجتمعي','1 GB تخزين'],hot:0},\n    {n:'برو',m:15,y:12,f:['مشاريع غير محدودة','تحليلات متقدمة','50 GB تخزين'],hot:1},\n    {n:'شركات',m:49,y:39,f:['فرق متعددة','دعم 24/7','تخزين مفتوح'],hot:0}\n  ];\n  function setMode(mode){\n    bm.classList.toggle('on',mode==='m');by.classList.toggle('on',mode==='y');\n    plans.innerHTML=tiers.map(t=>`<div class=\"plan ${t.hot?'hot':''}\"><h3>${t.n}</h3><div class=\"price\">$${t[mode]}<small style=\"font-size:14px;color:#64748b\">/شهر</small></div><ul>${t.f.map(x=>`<li>${x}</li>`).join('')}</ul><button class=\"cta\">ابدأ الآن</button></div>`).join('');\n  }\n  setMode('m');\n</script></body></html>"
  },
  {
    "num": 35,
    "id": "web_linkbio",
    "cat": "websites",
    "catLabel": "قوالب مواقع RTL كاملة (10)",
    "lang": "html",
    "title": "صفحة Link-in-Bio حديثة (نسخ الرابط + تبديل ثيم)",
    "triggers": [
      "صفحه روابط",
      "link in bio",
      "بايو روابط"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>روابطي</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui,sans-serif;margin:0}\n  body{min-height:100vh;display:grid;place-items:center;background:#0f172a;color:#fff;padding:20px;transition:.25s}\n  body.light{background:#f1f5f9;color:#0f172a}\n  .card{width:100%;max-width:380px;text-align:center}\n  .av{width:84px;height:84px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#8b5cf6);margin:0 auto 12px;display:grid;place-items:center;font-size:32px;font-weight:800;color:#fff}\n  a.lnk{display:block;padding:14px;margin:10px 0;border-radius:12px;background:#1e293b;color:#fff;text-decoration:none;font-weight:600;border:1px solid #334155}\n  body.light a.lnk{background:#fff;color:#0f172a;border-color:#cbd5e1}\n  button{padding:8px 14px;border-radius:999px;border:0;background:#3b82f6;color:#fff;cursor:pointer;margin-top:8px}\n</style></head><body><div class=\"card\">\n  <div class=\"av\">N</div>\n  <h2>NOX Developer</h2>\n  <p style=\"opacity:.75;margin:6px 0 18px\">مطور ويب • روبلوكس • بايثون</p>\n  <a class=\"lnk\" href=\"https://github.com/noxcr7\" target=\"_blank\">GitHub — مشاريعي</a>\n  <a class=\"lnk\" href=\"#\" onclick=\"navigator.clipboard?.writeText(location.href);alert('تم نسخ الرابط!')\">نسخ رابط الصفحة</a>\n  <a class=\"lnk\" href=\"mailto:hello@example.com\">تواصل عبر الإيميل</a>\n  <button onclick=\"document.body.classList.toggle('light')\">تبديل الثيم</button>\n</div></body></html>"
  },
  {
    "num": 36,
    "id": "web_helpcenter",
    "cat": "websites",
    "catLabel": "قوالب مواقع RTL كاملة (10)",
    "lang": "html",
    "title": "مركز مساعدة FAQ مع بحث فوري و Accordion",
    "triggers": [
      "مركز مساعده",
      "صفحه اسيله شايعه",
      "faq search"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>الأسئلة الشائعة</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui,sans-serif;margin:0}\n  body{background:#0b1120;color:#e2e8f0;padding:24px;max-width:720px;margin:auto}\n  input{width:100%;padding:12px 16px;border-radius:12px;border:1px solid #334155;background:#1e293b;color:#fff;margin:14px 0}\n  details{background:#111827;border:1px solid #1f2937;border-radius:12px;padding:14px;margin-bottom:10px}\n  summary{cursor:pointer;font-weight:700;color:#fff}\n  p{margin-top:8px;color:#94a3b8;line-height:1.7}\n</style></head><body>\n  <h2>كيف يمكننا مساعدتك؟</h2>\n  <input id=\"q\" placeholder=\"ابحث عن سؤال...\" oninput=\"draw()\">\n  <div id=\"list\"></div>\n<script>\n  const faqs=[\n    {q:'كيف أرفع موقعي على GitHub Pages؟',a:'ارفع ملفات المشروع لمستودع Public ثم فعّل Pages من Settings على فرع main.'},\n    {q:'كيف أربط ملف JS جديد في HTML؟',a:'أضف وسم script src=\"file.js\" قبل نهاية body.'},\n    {q:'ليش التحديثات ما تظهر بالموقع؟',a:'جرب Hard Refresh عبر Ctrl+Shift+R أو انتظر دقيقة بعد Commit.'},\n    {q:'كيف أعمل نسخة احتياطية من الكود؟',a:'استخدم Git أو حمل المستودع بصيغة ZIP من زر Code.'}\n  ];\n  function draw(){\n    const s=q.value.trim();\n    list.innerHTML=faqs.filter(f=>f.q.includes(s)||f.a.includes(s)).map(f=>`<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')||'<p>لا توجد نتائج مطابقة.</p>';\n  }\n  draw();\n</script></body></html>"
  },
  {
    "num": 37,
    "id": "web_blog",
    "cat": "websites",
    "catLabel": "قوالب مواقع RTL كاملة (10)",
    "lang": "html",
    "title": "مدونة / موقع أخبار مع فلتر تصنيفات ونافذة قراءة",
    "triggers": [
      "موقع مدونه",
      "قالب اخبار",
      "blog template rtl"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>مدونة NOX التقنية</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui,sans-serif;margin:0}\n  body{background:#0f172a;color:#e2e8f0;padding:22px;max-width:920px;margin:auto}\n  .tabs{display:flex;gap:8px;margin:14px 0;flex-wrap:wrap}\n  .tabs button{padding:7px 14px;border:1px solid #334155;background:#1e293b;color:#cbd5e1;border-radius:8px;cursor:pointer}\n  .post{background:#1e293b;border-radius:14px;padding:18px;margin-bottom:12px;cursor:pointer;border:1px solid #334155}\n  #reader{position:fixed;inset:0;background:rgba(0,0,0,.78);display:none;place-items:center;padding:16px}\n  .box{background:#1e293b;padding:22px;border-radius:14px;max-width:600px;width:100%}\n</style></head><body>\n  <h2>مدونة NOX التقنية</h2>\n  <div class=\"tabs\"><button onclick=\"render('all')\">الكل</button><button onclick=\"render('برمجة')\">برمجة</button><button onclick=\"render('ألعاب')\">ألعاب</button></div>\n  <div id=\"feed\"></div>\n  <div id=\"reader\"><div class=\"box\"><h3 id=\"rt\"></h3><p id=\"rb\" style=\"margin:12px 0;line-height:1.8;color:#cbd5e1\"></p><button onclick=\"reader.style.display='none'\" style=\"padding:8px 16px;border:0;border-radius:8px;background:#3b82f6;color:#fff\">إغلاق</button></div></div>\n<script>\n  const posts=[\n    {t:'أفضل طرق تنظيم ملفات JS',c:'برمجة',b:'تقسيم الكود إلى ملفات مستقلة يجعل الصيانة والتطوير أسرع بكثير.'},\n    {t:'تصميم مابات جذابة في روبلوكس',c:'ألعاب',b:'استخدم إضاءة متدرجة ونقاط حفظ قريبة حتى يستمتع اللاعب بدون إحباط.'}\n  ];\n  function render(cat){\n    feed.innerHTML=posts.filter(p=>cat==='all'||p.c===cat).map((p,i)=>`<div class=\"post\" onclick=\"openPost(${i})\"><small style=\"color:#60a5fa\">${p.c}</small><h3>${p.t}</h3><p style=\"margin-top:6px;color:#94a3b8\">${p.b}</p></div>`).join('');\n  }\n  function openPost(i){rt.textContent=posts[i].t;rb.textContent=posts[i].b;reader.style.display='grid';}\n  render('all');\n</script></body></html>"
  },
  {
    "num": 38,
    "id": "web_event",
    "cat": "websites",
    "catLabel": "قوالب مواقع RTL كاملة (10)",
    "lang": "html",
    "title": "صفحة حدث مع عداد تنازلي حي ونموذج تسجيل وتذكرة",
    "triggers": [
      "صفحه حدث",
      "عداد تنازلي موقع",
      "event countdown"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>هاكاثون البرمجة</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui,sans-serif;margin:0}\n  body{min-height:100vh;display:grid;place-items:center;background:#09090b;color:#fff;padding:18px}\n  .box{background:#18181b;border:1px solid #27272a;border-radius:16px;padding:24px;max-width:440px;width:100%;text-align:center}\n  .timer{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:18px 0}\n  .timer div{background:#27272a;border-radius:10px;padding:10px}\n  .timer b{font-size:22px;display:block;color:#38bdf8}\n  input{width:100%;padding:11px;border-radius:10px;border:1px solid #3f3f46;background:#09090b;color:#fff;margin-bottom:10px}\n  button{width:100%;padding:12px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer}\n</style></head><body><div class=\"box\">\n  <h2>هاكاثون NOX 2027</h2>\n  <div class=\"timer\">\n    <div><b id=\"d\">0</b>يوم</div><div><b id=\"h\">0</b>ساعة</div><div><b id=\"m\">0</b>دقيقة</div><div><b id=\"s\">0</b>ثانية</div>\n  </div>\n  <input id=\"nm\" placeholder=\"الاسم الكامل\">\n  <input id=\"em\" placeholder=\"البريد الإلكتروني\">\n  <button onclick=\"reg()\">احجز تذكرتك مجاناً</button>\n  <div id=\"tk\" style=\"margin-top:12px;color:#4ade80\"></div>\n</div><script>\n  const target=Date.now()+14*86400*1000;\n  setInterval(()=>{\n    const diff=Math.max(0,target-Date.now());\n    d.textContent=Math.floor(diff/86400000);\n    h.textContent=Math.floor((diff/3600000)%24);\n    m.textContent=Math.floor((diff/60000)%60);\n    s.textContent=Math.floor((diff/1000)%60);\n  },500);\n  function reg(){if(!nm.value||!em.value)return;tk.textContent='تم الحجز! رقم التذكرة: NOX-'+Math.floor(1000+Math.random()*9000);}\n</script></body></html>"
  },
  {
    "num": 39,
    "id": "web_course",
    "cat": "websites",
    "catLabel": "قوالب مواقع RTL كاملة (10)",
    "lang": "html",
    "title": "منصة كورسات مع قائمة دروس وحفظ التقدم في localStorage",
    "triggers": [
      "منصه كورسات",
      "صفحه دروس",
      "course hub"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>منصة الكورسات</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui,sans-serif;margin:0}\n  body{background:#0b1120;color:#fff;padding:20px;max-width:860px;margin:auto}\n  .bar{height:10px;background:#1e293b;border-radius:999px;overflow:hidden;margin:10px 0 18px}\n  .fill{height:100%;background:#22c55e;transition:.25s}\n  .lesson{display:flex;align-items:center;gap:12px;background:#111827;border:1px solid #1f2937;padding:14px;border-radius:12px;margin-bottom:10px}\n</style></head><body>\n  <h2>دورة JavaScript من الصفر</h2>\n  <div>التقدم: <b id=\"pct\">0%</b></div>\n  <div class=\"bar\"><div class=\"fill\" id=\"fill\" style=\"width:0\"></div></div>\n  <div id=\"list\"></div>\n<script>\n  const lessons=['1. المتغيرات والأنواع','2. الشروط والحلقات','3. الدوال و Arrow Functions','4. التعامل مع DOM','5. Fetch API و JSON','6. بناء مشروع نهائي'];\n  let done=JSON.parse(localStorage.getItem('nox_course_done')||'[]');\n  function draw(){\n    list.innerHTML=lessons.map((l,i)=>`<label class=\"lesson\"><input type=\"checkbox\" ${done.includes(i)?'checked':''} onchange=\"toggle(${i})\"><span>${l}</span></label>`).join('');\n    const p=Math.round(done.length/lessons.length*100);pct.textContent=p+'%';fill.style.width=p+'%';\n  }\n  function toggle(i){done=done.includes(i)?done.filter(x=>x!==i):[...done,i];localStorage.setItem('nox_course_done',JSON.stringify(done));draw();}\n  draw();\n</script></body></html>"
  },
  {
    "num": 40,
    "id": "web_team",
    "cat": "websites",
    "catLabel": "قوالب مواقع RTL كاملة (10)",
    "lang": "html",
    "title": "دليل فريق عمل مع بحث فوري وفلتر حسب الدور",
    "triggers": [
      "صفحه فريق",
      "team directory",
      "دليل موظفين"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>فريق العمل</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui,sans-serif;margin:0}\n  body{background:#0f172a;color:#fff;padding:22px;max-width:960px;margin:auto}\n  .bar{display:flex;gap:10px;margin:14px 0}\n  input,select{padding:10px;border-radius:10px;border:1px solid #334155;background:#1e293b;color:#fff}\n  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}\n  .card{background:#1e293b;border-radius:14px;padding:16px;text-align:center}\n  .role{color:#38bdf8;font-size:13px;margin-top:4px}\n</style></head><body>\n  <h2>فريق NOX</h2>\n  <div class=\"bar\"><input id=\"q\" placeholder=\"ابحث بالاسم...\" oninput=\"draw()\" style=\"flex:1\"><select id=\"r\" onchange=\"draw()\"><option value=\"all\">كل الأدوار</option><option value=\"Dev\">Dev</option><option value=\"Design\">Design</option><option value=\"PM\">PM</option></select></div>\n  <div class=\"grid\" id=\"grid\"></div>\n<script>\n  const members=[\n    {n:'علي حسين',r:'Dev',e:'Frontend & Games'},{n:'سارة كريم',r:'Design',e:'UI/UX'},\n    {n:'محمد جاسم',r:'Dev',e:'Backend & SQL'},{n:'نور الهدى',r:'PM',e:'Product Lead'}\n  ];\n  function draw(){\n    const s=q.value.trim(),f=r.value;\n    grid.innerHTML=members.filter(m=>(f==='all'||m.r===f)&&m.n.includes(s)).map(m=>`<div class=\"card\"><h4>${m.n}</h4><div class=\"role\">${m.r}</div><p style=\"margin-top:6px;color:#94a3b8\">${m.e}</p></div>`).join('');\n  }\n  draw();\n</script></body></html>"
  },
  {
    "num": 41,
    "id": "py_flask_blog",
    "cat": "python",
    "catLabel": "بايثون أتمتة وبوتات و API (10)",
    "lang": "python",
    "title": "Python Flask: REST API لمدونة مع SQLite (CRUD كامل)",
    "triggers": [
      "flask blog",
      "سيرفر فلاسك",
      "api مدونه بايثون"
    ],
    "code": "from flask import Flask, request, jsonify\nimport sqlite3\n\napp = Flask(__name__)\nDB = \"blog.db\"\n\ndef db():\n    conn = sqlite3.connect(DB)\n    conn.row_factory = sqlite3.Row\n    return conn\n\ndef init_db():\n    with db() as c:\n        c.execute(\"CREATE TABLE IF NOT EXISTS posts (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, body TEXT NOT NULL, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)\")\n\n@app.get(\"/posts\")\ndef list_posts():\n    with db() as c:\n        rows = c.execute(\"SELECT * FROM posts ORDER BY id DESC\").fetchall()\n    return jsonify([dict(r) for r in rows])\n\n@app.post(\"/posts\")\ndef create_post():\n    data = request.get_json(force=True)\n    title, body = data.get(\"title\", \"\").strip(), data.get(\"body\", \"\").strip()\n    if not title or not body:\n        return jsonify({\"error\": \"title and body required\"}), 400\n    with db() as c:\n        cur = c.execute(\"INSERT INTO posts (title, body) VALUES (?, ?)\", (title, body))\n    return jsonify({\"id\": cur.lastrowid, \"title\": title, \"body\": body}), 201\n\n@app.delete(\"/posts/<int:pid>\")\ndef delete_post(pid):\n    with db() as c:\n        c.execute(\"DELETE FROM posts WHERE id = ?\", (pid,))\n    return jsonify({\"deleted\": pid})\n\nif __name__ == \"__main__\":\n    init_db()\n    app.run(debug=True, port=5000)"
  },
  {
    "num": 42,
    "id": "py_fastapi_todo",
    "cat": "python",
    "catLabel": "بايثون أتمتة وبوتات و API (10)",
    "lang": "python",
    "title": "Python FastAPI: API مهام (Todo) مع SQLite و Pydantic",
    "triggers": [
      "fastapi todo",
      "سيرفر مهام fastapi",
      "api مهام"
    ],
    "code": "from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel\nimport sqlite3\n\napp = FastAPI(title=\"NOX Todo API\")\nDB = \"todos.db\"\n\nclass TodoIn(BaseModel):\n    title: str\n    done: bool = False\n\ndef get_conn():\n    conn = sqlite3.connect(DB)\n    conn.row_factory = sqlite3.Row\n    return conn\n\nwith get_conn() as c:\n    c.execute(\"CREATE TABLE IF NOT EXISTS todos (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, done INTEGER DEFAULT 0)\")\n\n@app.get(\"/todos\")\ndef list_todos():\n    with get_conn() as c:\n        return [dict(r) for r in c.execute(\"SELECT * FROM todos ORDER BY id DESC\").fetchall()]\n\n@app.post(\"/todos\", status_code=201)\ndef add_todo(item: TodoIn):\n    with get_conn() as c:\n        cur = c.execute(\"INSERT INTO todos (title, done) VALUES (?, ?)\", (item.title, int(item.done)))\n        return {\"id\": cur.lastrowid, **item.model_dump()}\n\n@app.patch(\"/todos/{tid}\")\ndef toggle_todo(tid: int):\n    with get_conn() as c:\n        row = c.execute(\"SELECT done FROM todos WHERE id = ?\", (tid,)).fetchone()\n        if not row:\n            raise HTTPException(404, \"Todo not found\")\n        new_val = 0 if row[\"done\"] else 1\n        c.execute(\"UPDATE todos SET done = ? WHERE id = ?\", (new_val, tid))\n        return {\"id\": tid, \"done\": bool(new_val)}"
  },
  {
    "num": 43,
    "id": "py_img_webp",
    "cat": "python",
    "catLabel": "بايثون أتمتة وبوتات و API (10)",
    "lang": "python",
    "title": "Python: ضغط وتحويل مجموعة صور إلى WebP تلقائياً",
    "triggers": [
      "ضغط صور بايثون",
      "تحويل webp",
      "image optimizer"
    ],
    "code": "from pathlib import Path\nfrom PIL import Image\n\ndef optimize_folder(src_dir: str, out_dir: str = \"optimized\", max_width: int = 1280, quality: int = 82):\n    src = Path(src_dir)\n    out = Path(out_dir)\n    out.mkdir(parents=True, exist_ok=True)\n    exts = {\".png\", \".jpg\", \".jpeg\", \".bmp\"}\n\n    for img_path in src.iterdir():\n        if img_path.suffix.lower() not in exts:\n            continue\n        with Image.open(img_path) as im:\n            im = im.convert(\"RGB\")\n            if im.width > max_width:\n                ratio = max_width / im.width\n                im = im.resize((max_width, int(im.height * ratio)), Image.LANCZOS)\n            dest = out / f\"{img_path.stem}.webp\"\n            im.save(dest, \"WEBP\", quality=quality, method=6)\n            print(f\"OK: {img_path.name} -> {dest.name}\")\n\nif __name__ == \"__main__\":\n    optimize_folder(\"./images\")"
  },
  {
    "num": 44,
    "id": "py_pdf_tool",
    "cat": "python",
    "catLabel": "بايثون أتمتة وبوتات و API (10)",
    "lang": "python",
    "title": "Python: دمج ملفات PDF واستخراج النصوص (pypdf)",
    "triggers": [
      "دمج pdf بايثون",
      "استخراج نص pdf",
      "pdf tool python"
    ],
    "code": "from pathlib import Path\nfrom pypdf import PdfReader, PdfWriter\n\ndef merge_pdfs(paths: list[str], output: str = \"merged.pdf\"):\n    writer = PdfWriter()\n    for p in paths:\n        reader = PdfReader(p)\n        for page in reader.pages:\n            writer.add_page(page)\n    with open(output, \"wb\") as f:\n        writer.write(f)\n    print(f\"Merged {len(paths)} PDFs -> {output}\")\n\ndef extract_text(pdf_path: str, txt_out: str = \"extracted.txt\"):\n    reader = PdfReader(pdf_path)\n    text = \"\\n\\n\".join(f\"--- Page {i+1} ---\\n{p.extract_text() or ''}\" for i, p in enumerate(reader.pages))\n    Path(txt_out).write_text(text, encoding=\"utf-8\")\n    print(f\"Extracted {len(reader.pages)} pages -> {txt_out}\")\n\nif __name__ == \"__main__\":\n    # merge_pdfs([\"a.pdf\", \"b.pdf\"])\n    extract_text(\"sample.pdf\")"
  },
  {
    "num": 45,
    "id": "py_backup_zip",
    "cat": "python",
    "catLabel": "بايثون أتمتة وبوتات و API (10)",
    "lang": "python",
    "title": "Python: نسخ احتياطي تلقائي بصيغة ZIP مع حذف النسخ القديمة",
    "triggers": [
      "نسخ احتياطي بايثون",
      "zip backup",
      "باك اب تلقايي"
    ],
    "code": "import shutil\nfrom datetime import datetime\nfrom pathlib import Path\n\ndef create_backup(src_folder: str, backup_dir: str = \"backups\", keep: int = 7):\n    out = Path(backup_dir)\n    out.mkdir(parents=True, exist_ok=True)\n    stamp = datetime.now().strftime(\"%Y%m%d_%H%M%S\")\n    archive_base = out / f\"backup_{Path(src_folder).name}_{stamp}\"\n    zip_path = shutil.make_archive(str(archive_base), \"zip\", src_folder)\n    print(\"Created:\", zip_path)\n\n    zips = sorted(out.glob(\"backup_*.zip\"), key=lambda p: p.stat().st_mtime, reverse=True)\n    for old in zips[keep:]:\n        old.unlink()\n        print(\"Removed old backup:\", old.name)\n\nif __name__ == \"__main__\":\n    create_backup(\"./my_project\")"
  },
  {
    "num": 46,
    "id": "py_uptime",
    "cat": "python",
    "catLabel": "بايثون أتمتة وبوتات و API (10)",
    "lang": "python",
    "title": "Python: مراقبة حالة المواقع وسرعة الاستجابة",
    "triggers": [
      "مراقبه موقع",
      "uptime monitor",
      "فحص رابط بايثون"
    ],
    "code": "import time, urllib.request, urllib.error\n\nURLS = [\"https://noxcr7.github.io/nox-ai/\", \"https://github.com\"]\n\ndef check_url(url: str, timeout: int = 8):\n    start = time.perf_counter()\n    try:\n        req = urllib.request.Request(url, headers={\"User-Agent\": \"NOX-Monitor/1.0\"})\n        with urllib.request.urlopen(req, timeout=timeout) as resp:\n            ms = round((time.perf_counter() - start) * 1000)\n            return resp.status, ms\n    except urllib.error.HTTPError as e:\n        return e.code, round((time.perf_counter() - start) * 1000)\n    except Exception:\n        return 0, round((time.perf_counter() - start) * 1000)\n\nif __name__ == \"__main__\":\n    while True:\n        for u in URLS:\n            code, ms = check_url(u)\n            status = \"UP\" if 200 <= code < 400 else \"DOWN\"\n            print(f\"[{status}] {code} | {ms}ms | {u}\")\n        time.sleep(60)"
  },
  {
    "num": 47,
    "id": "py_watcher",
    "cat": "python",
    "catLabel": "بايثون أتمتة وبوتات و API (10)",
    "lang": "python",
    "title": "Python: مراقب مجلد يكتشف الملفات الجديدة وينظمها تلقائياً",
    "triggers": [
      "مراقبه مجلد",
      "folder watcher",
      "مراقب ملفات بايثون"
    ],
    "code": "import time, shutil\nfrom pathlib import Path\n\nEXT_MAP = {\n    \".png\": \"Images\", \".jpg\": \"Images\", \".webp\": \"Images\",\n    \".pdf\": \"Docs\", \".docx\": \"Docs\", \".txt\": \"Docs\",\n    \".zip\": \"Archives\", \".rar\": \"Archives\",\n    \".py\": \"Code\", \".js\": \"Code\", \".html\": \"Code\",\n}\n\ndef watch_and_sort(target_dir: str, interval: float = 2.0):\n    root = Path(target_dir)\n    print(\"Watching:\", root.resolve())\n    while True:\n        for item in root.iterdir():\n            if item.is_file() and item.suffix.lower() in EXT_MAP:\n                dest_dir = root / EXT_MAP[item.suffix.lower()]\n                dest_dir.mkdir(exist_ok=True)\n                shutil.move(str(item), str(dest_dir / item.name))\n                print(f\"Moved {item.name} -> {dest_dir.name}/\")\n        time.sleep(interval)\n\nif __name__ == \"__main__\":\n    watch_and_sort(\"./Downloads\")"
  },
  {
    "num": 48,
    "id": "py_dc_ticket",
    "cat": "python",
    "catLabel": "بايثون أتمتة وبوتات و API (10)",
    "lang": "python",
    "title": "Python discord.py: بوت تذاكر دعم فني بأزرار فتح وإغلاق",
    "triggers": [
      "بوت تيكت ديسكورد",
      "discord ticket bot"
    ],
    "code": "import discord\nfrom discord.ext import commands\n\nintents = discord.Intents.default()\nintents.message_content = True\nbot = commands.Bot(command_prefix=\"!\", intents=intents)\n\nclass CloseView(discord.ui.View):\n    def __init__(self):\n        super().__init__(timeout=None)\n\n    @discord.ui.button(label=\"إغلاق التذكرة\", style=discord.ButtonStyle.danger, custom_id=\"close_tk\")\n    async def close(self, interaction: discord.Interaction, button: discord.ui.Button):\n        await interaction.response.send_message(\"سيتم حذف التذكرة خلال 3 ثوان...\")\n        await interaction.channel.delete()\n\nclass TicketView(discord.ui.View):\n    def __init__(self):\n        super().__init__(timeout=None)\n\n    @discord.ui.button(label=\"فتح تذكرة دعم\", style=discord.ButtonStyle.primary, custom_id=\"open_tk\")\n    async def open_ticket(self, interaction: discord.Interaction, button: discord.ui.Button):\n        guild = interaction.guild\n        overwrites = {\n            guild.default_role: discord.PermissionOverwrite(view_channel=False),\n            interaction.user: discord.PermissionOverwrite(view_channel=True, send_messages=True),\n        }\n        ch = await guild.create_text_channel(f\"ticket-{interaction.user.name}\", overwrites=overwrites)\n        await ch.send(f\"أهلاً {interaction.user.mention}! اكتب مشكلتك هنا.\", view=CloseView())\n        await interaction.response.send_message(f\"تم فتح تذكرتك: {ch.mention}\", ephemeral=True)\n\n@bot.command()\n@commands.has_permissions(administrator=True)\nasync def setup_ticket(ctx):\n    await ctx.send(\"اضغط الزر بالأسفل لفتح تذكرة دعم فني:\", view=TicketView())\n\n# bot.run(\"YOUR_TOKEN\")"
  },
  {
    "num": 49,
    "id": "py_dc_mod",
    "cat": "python",
    "catLabel": "بايثون أتمتة وبوتات و API (10)",
    "lang": "python",
    "title": "Python discord.py: بوت إشراف (Kick / Ban / Purge / Warn)",
    "triggers": [
      "بوت مودريشن ديسكورد",
      "discord mod bot",
      "بوت اشراف"
    ],
    "code": "import discord\nfrom discord.ext import commands\n\nintents = discord.Intents.default()\nintents.message_content = True\nbot = commands.Bot(command_prefix=\"!\", intents=intents)\nwarns = {}\n\n@bot.command()\n@commands.has_permissions(manage_messages=True)\nasync def purge(ctx, amount: int = 10):\n    deleted = await ctx.channel.purge(limit=min(amount, 100) + 1)\n    await ctx.send(f\"تم حذف {len(deleted)-1} رسالة.\", delete_after=4)\n\n@bot.command()\n@commands.has_permissions(kick_members=True)\nasync def kick(ctx, member: discord.Member, *, reason: str = \"بدون سبب\"):\n    await member.kick(reason=reason)\n    await ctx.send(f\"تم طرد {member.mention} | السبب: {reason}\")\n\n@bot.command()\n@commands.has_permissions(ban_members=True)\nasync def ban(ctx, member: discord.Member, *, reason: str = \"بدون سبب\"):\n    await member.ban(reason=reason)\n    await ctx.send(f\"تم حظر {member.mention} | السبب: {reason}\")\n\n@bot.command()\n@commands.has_permissions(kick_members=True)\nasync def warn(ctx, member: discord.Member, *, reason: str = \"مخالفة\"):\n    warns.setdefault(member.id, []).append(reason)\n    await ctx.send(f\"تحذير #{len(warns[member.id])} لـ {member.mention}: {reason}\")\n\n# bot.run(\"YOUR_TOKEN\")"
  },
  {
    "num": 50,
    "id": "py_tg_shop",
    "cat": "python",
    "catLabel": "بايثون أتمتة وبوتات و API (10)",
    "lang": "python",
    "title": "Python Telegram Bot: بوت متجر بأزرار Inline وسلة طلب",
    "triggers": [
      "بوت متجر تليجرام",
      "telegram shop bot"
    ],
    "code": "from telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup\nfrom telegram.ext import Application, CommandHandler, CallbackQueryHandler, ContextTypes\n\nPRODUCTS = {\"p1\": (\"Robux 800\", 10), \"p2\": (\"PSN $20\", 20), \"p3\": (\"Steam $10\", 10)}\nCARTS = {}\n\nasync def start(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    kb = [[InlineKeyboardButton(f\"{name} - ${price}\", callback_data=f\"add:{pid}\")] for pid, (name, price) in PRODUCTS.items()]\n    kb.append([InlineKeyboardButton(\"عرض السلة\", callback_data=\"cart\")])\n    await update.message.reply_text(\"أهلاً بك في المتجر! اختر المنتج:\", reply_markup=InlineKeyboardMarkup(kb))\n\nasync def on_button(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    q = update.callback_query\n    await q.answer()\n    uid = q.from_user.id\n    if q.data.startswith(\"add:\"):\n        pid = q.data.split(\":\")[1]\n        CARTS.setdefault(uid, []).append(PRODUCTS[pid])\n        await q.edit_message_text(f\"تمت إضافة {PRODUCTS[pid][0]} للسلة.\")\n    elif q.data == \"cart\":\n        items = CARTS.get(uid, [])\n        if not items:\n            await q.edit_message_text(\"سلتك فارغة.\")\n            return\n        total = sum(p for _, p in items)\n        lines = \"\\n\".join(f\"- {n} (${p})\" for n, p in items)\n        await q.edit_message_text(f\"سلتك:\\n{lines}\\n\\nالمجموع: ${total}\")\n\n# app = Application.builder().token(\"YOUR_TOKEN\").build()\n# app.add_handler(CommandHandler(\"start\", start))\n# app.add_handler(CallbackQueryHandler(on_button))\n# app.run_polling()"
  },
  {
    "num": 51,
    "id": "node_express_api",
    "cat": "backend",
    "catLabel": "Node.js / SQL / DevOps / PWA (10)",
    "lang": "js",
    "title": "Node.js Express: REST API مع Rate Limit وتحقق ومعالجة أخطاء",
    "triggers": [
      "express api",
      "سيرفر نود",
      "node rest api"
    ],
    "code": "const express = require('express');\nconst app = express();\napp.use(express.json());\n\nconst hits = new Map();\nfunction rateLimit(maxReq = 60, windowMs = 60_000) {\n  return (req, res, next) => {\n    const key = req.ip;\n    const now = Date.now();\n    const rec = hits.get(key) || { count: 0, reset: now + windowMs };\n    if (now > rec.reset) { rec.count = 0; rec.reset = now + windowMs; }\n    rec.count++;\n    hits.set(key, rec);\n    if (rec.count > maxReq) return res.status(429).json({ error: 'Too many requests' });\n    next();\n  };\n}\n\napp.use('/api', rateLimit(60));\nconst items = [];\n\napp.get('/api/items', (req, res) => res.json(items));\napp.post('/api/items', (req, res) => {\n  const name = (req.body.name || '').trim();\n  if (name.length < 2) return res.status(400).json({ error: 'name must be >= 2 chars' });\n  const item = { id: items.length + 1, name, createdAt: new Date().toISOString() };\n  items.push(item);\n  res.status(201).json(item);\n});\n\napp.use((err, req, res, next) => {\n  console.error(err);\n  res.status(500).json({ error: 'Internal server error' });\n});\n\napp.listen(3000, () => console.log('API running on :3000'));"
  },
  {
    "num": 52,
    "id": "node_jwt_mw",
    "cat": "backend",
    "catLabel": "Node.js / SQL / DevOps / PWA (10)",
    "lang": "js",
    "title": "Node.js: Middleware للتحقق من JWT Access + Refresh Token",
    "triggers": [
      "jwt middleware",
      "توثيق jwt",
      "refresh token node"
    ],
    "code": "const jwt = require('jsonwebtoken');\nconst ACCESS_SECRET = process.env.JWT_ACCESS || 'change-me-access';\nconst REFRESH_SECRET = process.env.JWT_REFRESH || 'change-me-refresh';\n\nfunction issueTokens(user) {\n  const payload = { sub: user.id, role: user.role };\n  return {\n    accessToken: jwt.sign(payload, ACCESS_SECRET, { expiresIn: '15m' }),\n    refreshToken: jwt.sign(payload, REFRESH_SECRET, { expiresIn: '7d' }),\n  };\n}\n\nfunction requireAuth(req, res, next) {\n  const header = req.headers.authorization || '';\n  const token = header.startsWith('Bearer ') ? header.slice(7) : null;\n  if (!token) return res.status(401).json({ error: 'Missing token' });\n  try {\n    req.user = jwt.verify(token, ACCESS_SECRET);\n    next();\n  } catch {\n    res.status(401).json({ error: 'Invalid or expired token' });\n  }\n}\n\nfunction requireRole(...roles) {\n  return (req, res, next) => {\n    if (!req.user || !roles.includes(req.user.role))\n      return res.status(403).json({ error: 'Forbidden' });\n    next();\n  };\n}\n\nmodule.exports = { issueTokens, requireAuth, requireRole };"
  },
  {
    "num": 53,
    "id": "sql_social",
    "cat": "backend",
    "catLabel": "Node.js / SQL / DevOps / PWA (10)",
    "lang": "sql",
    "title": "SQL: مخطط قاعدة بيانات تطبيق تواصل اجتماعي + استعلام Feed",
    "triggers": [
      "sql social",
      "قاعده بيانات تواصل",
      "social media schema"
    ],
    "code": "CREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  username VARCHAR(40) UNIQUE NOT NULL,\n  bio TEXT DEFAULT '',\n  created_at TIMESTAMPTZ DEFAULT NOW()\n);\n\nCREATE TABLE follows (\n  follower_id INT REFERENCES users(id) ON DELETE CASCADE,\n  following_id INT REFERENCES users(id) ON DELETE CASCADE,\n  PRIMARY KEY (follower_id, following_id)\n);\n\nCREATE TABLE posts (\n  id SERIAL PRIMARY KEY,\n  user_id INT REFERENCES users(id) ON DELETE CASCADE,\n  content TEXT NOT NULL,\n  created_at TIMESTAMPTZ DEFAULT NOW()\n);\n\nCREATE TABLE likes (\n  user_id INT REFERENCES users(id) ON DELETE CASCADE,\n  post_id INT REFERENCES posts(id) ON DELETE CASCADE,\n  PRIMARY KEY (user_id, post_id)\n);\n\nCREATE INDEX idx_posts_user_time ON posts(user_id, created_at DESC);\n\n-- Feed query for user :uid\nSELECT p.id, u.username, p.content, p.created_at,\n       COUNT(l.user_id) AS like_count\nFROM posts p\nJOIN users u ON u.id = p.user_id\nJOIN follows f ON f.following_id = p.user_id AND f.follower_id = 1\nLEFT JOIN likes l ON l.post_id = p.id\nGROUP BY p.id, u.username\nORDER BY p.created_at DESC\nLIMIT 20;"
  },
  {
    "num": 54,
    "id": "sql_booking",
    "cat": "backend",
    "catLabel": "Node.js / SQL / DevOps / PWA (10)",
    "lang": "sql",
    "title": "SQL: مخطط حجوزات يمنع الحجز المزدوج (Double Booking)",
    "triggers": [
      "sql booking",
      "قاعده بيانات حجوزات",
      "منع الحجز المزدوج"
    ],
    "code": "CREATE TABLE rooms (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(80) NOT NULL,\n  capacity INT NOT NULL CHECK (capacity > 0)\n);\n\nCREATE TABLE bookings (\n  id SERIAL PRIMARY KEY,\n  room_id INT NOT NULL REFERENCES rooms(id),\n  user_name VARCHAR(100) NOT NULL,\n  start_time TIMESTAMPTZ NOT NULL,\n  end_time TIMESTAMPTZ NOT NULL,\n  status VARCHAR(20) DEFAULT 'confirmed',\n  CHECK (end_time > start_time)\n);\n\n-- Overlap check before inserting a new booking\nSELECT COUNT(*) AS conflicts\nFROM bookings\nWHERE room_id = 1\n  AND status = 'confirmed'\n  AND start_time < '2026-12-27 14:00:00+03'\n  AND end_time > '2026-12-27 12:00:00+03';"
  },
  {
    "num": 55,
    "id": "node_csv_json",
    "cat": "backend",
    "catLabel": "Node.js / SQL / DevOps / PWA (10)",
    "lang": "js",
    "title": "Node.js CLI: تحويل ملفات CSV إلى JSON والعكس",
    "triggers": [
      "csv to json node",
      "تحويل csv json نود"
    ],
    "code": "const fs = require('fs');\n\nfunction csvToJson(csvText) {\n  const [head, ...rows] = csvText.trim().split(/\\r?\\n/);\n  const keys = head.split(',').map(k => k.trim());\n  return rows.map(line => {\n    const vals = line.split(',').map(v => v.trim());\n    return Object.fromEntries(keys.map((k, i) => [k, vals[i] ?? '']));\n  });\n}\n\nfunction jsonToCsv(arr) {\n  if (!arr.length) return '';\n  const keys = Object.keys(arr[0]);\n  const lines = [keys.join(',')];\n  for (const row of arr) lines.push(keys.map(k => String(row[k] ?? '').replace(/,/g, ' ')).join(','));\n  return lines.join('\\n');\n}\n\n// Usage: node tool.js input.csv output.json\nconst [, , src, dst] = process.argv;\nif (src && dst) {\n  const raw = fs.readFileSync(src, 'utf8');\n  const out = src.endsWith('.csv') ? JSON.stringify(csvToJson(raw), null, 2) : jsonToCsv(JSON.parse(raw));\n  fs.writeFileSync(dst, out, 'utf8');\n  console.log('Converted:', src, '->', dst);\n}"
  },
  {
    "num": 56,
    "id": "node_renamer",
    "cat": "backend",
    "catLabel": "Node.js / SQL / DevOps / PWA (10)",
    "lang": "js",
    "title": "Node.js: إعادة تسمية ملفات مجلد دفعة واحدة (مع وضع Dry-Run)",
    "triggers": [
      "اعاده تسميه ملفات نود",
      "bulk rename node"
    ],
    "code": "const fs = require('fs');\nconst path = require('path');\n\nfunction bulkRename(dir, prefix = 'file_', dryRun = true) {\n  const files = fs.readdirSync(dir).filter(f => fs.statSync(path.join(dir, f)).isFile());\n  files.forEach((name, idx) => {\n    const ext = path.extname(name);\n    const next = `${prefix}${String(idx + 1).padStart(3, '0')}${ext}`;\n    console.log(`${dryRun ? '[DRY]' : '[OK]'} ${name} -> ${next}`);\n    if (!dryRun) fs.renameSync(path.join(dir, name), path.join(dir, next));\n  });\n}\n\nbulkRename('./assets', 'nox_', true);"
  },
  {
    "num": 57,
    "id": "pwa_sw",
    "cat": "backend",
    "catLabel": "Node.js / SQL / DevOps / PWA (10)",
    "lang": "js",
    "title": "PWA Service Worker: كاش أوفلاين لموقع NOX AI على GitHub Pages",
    "triggers": [
      "service worker",
      "تفعيل اوفلاين",
      "pwa sw.js"
    ],
    "code": "const CACHE_NAME = 'nox-ai-v1';\nconst ASSETS = [\n  './',\n  './index.html',\n  './style.css',\n  './app.js'\n];\n\nself.addEventListener('install', (event) => {\n  event.waitUntil(\n    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))\n  );\n  self.skipWaiting();\n});\n\nself.addEventListener('activate', (event) => {\n  event.waitUntil(\n    caches.keys().then((keys) =>\n      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))\n    )\n  );\n  self.clients.claim();\n});\n\nself.addEventListener('fetch', (event) => {\n  event.respondWith(\n    caches.match(event.request).then((cached) =>\n      cached || fetch(event.request).catch(() => caches.match('./index.html'))\n    )\n  );\n});"
  },
  {
    "num": 58,
    "id": "pwa_manifest",
    "cat": "backend",
    "catLabel": "Node.js / SQL / DevOps / PWA (10)",
    "lang": "json",
    "title": "PWA manifest.json + زر تثبيت NOX AI كتطبيق على الموبايل",
    "triggers": [
      "manifest.json",
      "تحويل موقع تطبيق",
      "pwa manifest"
    ],
    "code": "// manifest.json\n{\n  \"name\": \"مُبرمِج | NOX AI\",\n  \"short_name\": \"NOX AI\",\n  \"start_url\": \"./\",\n  \"display\": \"standalone\",\n  \"background_color\": \"#0b1120\",\n  \"theme_color\": \"#3b82f6\",\n  \"dir\": \"rtl\",\n  \"lang\": \"ar\",\n  \"icons\": [\n    { \"src\": \"icon-192.png\", \"sizes\": \"192x192\", \"type\": \"image/png\" },\n    { \"src\": \"icon-512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\" }\n  ]\n}\n\n// في app.js أو index.html لتسجيل Service Worker وزر التثبيت:\nif ('serviceWorker' in navigator) {\n  navigator.serviceWorker.register('./sw.js');\n}\nlet deferredPrompt;\nwindow.addEventListener('beforeinstallprompt', (e) => {\n  e.preventDefault();\n  deferredPrompt = e;\n});\n// عند الضغط على زر تثبيت: if (deferredPrompt) deferredPrompt.prompt();"
  },
  {
    "num": 59,
    "id": "devops_nginx",
    "cat": "backend",
    "catLabel": "Node.js / SQL / DevOps / PWA (10)",
    "lang": "nginx",
    "title": "DevOps: إعداد Nginx Reverse Proxy + هيدرات حماية SSL",
    "triggers": [
      "nginx config",
      "اعداد nginx",
      "reverse proxy"
    ],
    "code": "server {\n    listen 80;\n    server_name example.com www.example.com;\n    return 301 https://$host$request_uri;\n}\n\nserver {\n    listen 443 ssl http2;\n    server_name example.com www.example.com;\n\n    ssl_certificate     /etc/letsencrypt/live/example.com/fullchain.pem;\n    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;\n\n    add_header X-Frame-Options \"SAMEORIGIN\" always;\n    add_header X-Content-Type-Options \"nosniff\" always;\n    add_header Referrer-Policy \"strict-origin-when-cross-origin\" always;\n\n    location / {\n        proxy_pass http://127.0.0.1:3000;\n        proxy_http_version 1.1;\n        proxy_set_header Upgrade $http_upgrade;\n        proxy_set_header Connection \"upgrade\";\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n    }\n}"
  },
  {
    "num": 60,
    "id": "devops_docker",
    "cat": "backend",
    "catLabel": "Node.js / SQL / DevOps / PWA (10)",
    "lang": "yaml",
    "title": "DevOps: Docker Compose متكامل (Node API + PostgreSQL + Redis)",
    "triggers": [
      "docker compose",
      "دوكر كومبوز",
      "api postgres redis"
    ],
    "code": "services:\n  api:\n    build: .\n    ports:\n      - \"3000:3000\"\n    environment:\n      - DATABASE_URL=postgres://nox:secret@db:5432/noxdb\n      - REDIS_URL=redis://redis:6379\n    depends_on:\n      - db\n      - redis\n    restart: unless-stopped\n\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_USER: nox\n      POSTGRES_PASSWORD: secret\n      POSTGRES_DB: noxdb\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n    restart: unless-stopped\n\n  redis:\n    image: redis:7-alpine\n    restart: unless-stopped\n\nvolumes:\n  pgdata:"
  }
];

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ئ/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ى/g, "ي")
      .replace(/\s+/g, " ")
      .trim();
  }

  function formatItem(it) {
    const lines = [
      "#" + it.num + " — " + it.title,
      "التصنيف: " + it.catLabel + " | اللغة: " + it.lang,
      "```" + it.lang,
      it.code,
      "```",
      "اوامر مشابهة: " + it.triggers.slice(0, 3).join(" • ")
    ];
    return lines.join("\n");
  }

  function listCategory(catKey, heading) {
    const list = catKey ? ITEMS.filter(function (x) { return x.cat === catKey; }) : ITEMS;
    const lines = [heading + " (" + list.length + "):"];
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      lines.push("ميجاباك #" + it.num + " — " + it.title);
    }
    lines.push("");
    lines.push("لفتح أي سكربت اكتب رقمه مثل: ميجاباك #1 أو اكتب اسمه مباشرة.");
    return lines.join("\n");
  }

  function matchScore(query, it) {
    let score = 0;
    for (let i = 0; i < it.triggers.length; i++) {
      const tr = it.triggers[i];
      if (query === tr) return 1000;
      if (query.indexOf(tr) !== -1) {
        score = Math.max(score, 100 + tr.length);
      }
    }
    if (query.indexOf(it.id.replace(/_/g, " ")) !== -1) {
      score = Math.max(score, 120);
    }
    return score;
  }

  window.NOX_MEGAPACK_COUNT = ITEMS.length;

  window.NOX_MEGAPACK = function (rawText) {
    const q = norm(rawText);
    if (!q) return null;

    // 1. Direct index lookup: ميجاباك #1 .. #60
    const numMatch = q.match(/^(?:ميجاباك|megapack|mp)\s*#?\s*(\d{1,2})$/);
    if (numMatch) {
      const n = parseInt(numMatch[1], 10);
      const found = ITEMS.find(function (x) { return x.num === n; });
      if (found) return formatItem(found);
      return "الرقم غير موجود. المتاح من #1 إلى #" + ITEMS.length + ".";
    }

    // 2. Category / full index commands (normalized Arabic)
    if (/^(?:اوامر ميجاباك|قايمه ميجاباك|ميجاباك|megapack|mp list)$/.test(q)) {
      return listCategory(null, "قائمة NOX MegaPack الكاملة");
    }
    if (/^(?:اوامر العاب|العاب ميجاباك|العاب html|قايمه الالعاب)$/.test(q)) {
      return listCategory("games", "ألعاب ومابات HTML5 الكاملة");
    }
    if (/^(?:اوامر روبلوكس ماب|اوامر روبلوكس|سكربتات روبلوكس|مابات روبلوكس)$/.test(q)) {
      return listCategory("roblox", "سكربتات ومابات Roblox Luau");
    }
    if (/^(?:اوامر يونيتي جودوت|اوامر يونيتي|اوامر جودوت|محركات العاب)$/.test(q)) {
      return listCategory("engines", "سكربتات Unity C# و Godot 4");
    }
    if (/^(?:اوامر مواقع|قوالب مواقع|مواقع جاهزه)$/.test(q)) {
      return listCategory("websites", "قوالب مواقع RTL متكاملة");
    }
    if (/^(?:اوامر بايثون بوت|سكربتات بايثون|بوتات بايثون)$/.test(q)) {
      return listCategory("python", "بايثون أتمتة وبوتات و API");
    }
    if (/^(?:اوامر سيرفر pwa|اوامر سيرفر|اوامر دوكر|اوامر pwa|اوامر sql)$/.test(q)) {
      return listCategory("backend", "Node.js / SQL / DevOps / PWA");
    }

    // 3. Direct trigger match across all 60 scripts
    let best = null;
    let bestScore = 0;
    for (let i = 0; i < ITEMS.length; i++) {
      const s = matchScore(q, ITEMS[i]);
      if (s > bestScore) {
        bestScore = s;
        best = ITEMS[i];
      }
    }

    if (best && bestScore >= 100) {
      return formatItem(best);
    }

    return null;
  };
})();