/* The new cocktail menu, from 6.1.2027, 08:00 (Arnon, 28.12.2026): a festive window with confetti at the entrance to the waiters', bar and
   hosts' lomdas, one button to the "what changed" page, and a permanent tile on the lomda's home screen.
   The window opens once per phone, until 31.1.2027. The tile stays. */
(function(){
  'use strict';
  var KEY='bzNewCocktails2027', LAST=new Date(2027,1,1), HUES=['#FF5C8A','#FFC21A','#B9D64C','#F08A2E','#7B3F22','#FDF8DF'];
  var base=(document.currentScript&&document.currentScript.src||'').replace(/pop\.js.*$/,'');
  function still(){return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);}
  function seen(){try{return !!localStorage.getItem(KEY);}catch(e){return !!window[KEY];}}
  function mark(){window[KEY]=1;try{localStorage.setItem(KEY,'1');}catch(e){}}

  /* paper strips, citrus wheels and leaves, thrown from given points of the screen */
  function confetti(points,z){
    if(still()||document.hidden)return;
    var c=document.createElement('canvas'),x=c.getContext('2d'),W=innerWidth,H=innerHeight,d=Math.min(2,window.devicePixelRatio||1),P=[],t0=null,last=0;
    c.width=W*d;c.height=H*d;c.setAttribute('aria-hidden','true');c.className='bz-conf';
    c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:'+(z||99);
    document.body.appendChild(c);x.scale(d,d);
    points.forEach(function(p){for(var i=0;i<70;i++){
      var a=(p.a+(Math.random()-.5)*p.w)*Math.PI/180,v=(.55+Math.random()*.75)*Math.min(1150,H*1.25);
      P.push({x:p.x*W,y:p.y*H,vx:Math.cos(a)*v,vy:-Math.sin(a)*v,r:Math.random()*6.3,w:(Math.random()-.5)*11,s:6+Math.random()*7,k:i%7===0?2:i%9===0?1:0,c:HUES[i%HUES.length],f:Math.random()*6.3,t:p.t||0});
    }});
    function draw(p,t){
      x.save();x.translate(p.x,p.y);x.rotate(p.r);
      if(p.k===2){var r=p.s*1.25;x.fillStyle='#F08A2E';x.beginPath();x.arc(0,0,r,0,7);x.fill();x.fillStyle='#FFE9A8';x.beginPath();x.arc(0,0,r*.84,0,7);x.fill();x.fillStyle='#FFB02E';for(var i=0;i<6;i++){x.beginPath();x.moveTo(0,0);x.arc(0,0,r*.72,i*1.047+.08,i*1.047+.96);x.closePath();x.fill();}}
      else if(p.k===1){x.fillStyle='#4E9A3B';x.beginPath();x.moveTo(-p.s*1.3,0);x.quadraticCurveTo(0,-p.s,p.s*1.3,0);x.quadraticCurveTo(0,p.s,-p.s*1.3,0);x.fill();}
      else{x.scale(1,Math.cos(p.f+t*9));x.fillStyle=p.c;x.fillRect(-p.s*.75,-p.s*.4,p.s*1.5,p.s*.8);}
      x.restore();
    }
    function step(now){
      if(t0===null){t0=now;last=now;}
      var t=(now-t0)/1000,dt=Math.min(.04,(now-last)/1000);last=now;x.clearRect(0,0,W,H);
      x.globalAlpha=Math.max(0,Math.min(1,(4.2-t)/.8));
      P.forEach(function(p){if(t<p.t)return;p.vx*=Math.pow(.32,dt);p.vy=p.vy*Math.pow(.32,dt)+620*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.w*dt;if(p.y<H+30)draw(p,t);});
      if(t<4.2)requestAnimationFrame(step);else c.remove();
    }
    requestAnimationFrame(step);
  }
  window.bzConfetti=confetti;

  if(typeof window.home!=='function'||!document.getElementById('s-home'))return;   /* only on a lomda's own page */

  var css=document.createElement('style');
  css.textContent=
  '#bzn{position:fixed;inset:0;z-index:900;display:grid;place-items:center;padding:18px;background:rgba(40,12,24,.66);overflow:auto;direction:rtl}'+
  '#bzn .bx{position:relative;width:100%;max-width:372px;border-radius:30px;background:#FFC21A;color:#3A1020;text-align:center;overflow:hidden;box-shadow:0 26px 70px rgba(20,0,10,.5);font-family:Assistant,Heebo,system-ui,sans-serif}'+
  '#bzn .up{position:relative;padding:16px 14px 34px;background:#FF5C8A;overflow:hidden;display:flex;flex-wrap:wrap;justify-content:center;gap:8px}'+
  '#bzn .up::after{content:"";position:absolute;inset:auto -12% -98px;height:120px;border-radius:50%;background:#FFC21A}'+
  '#bzn .up i{position:relative;box-sizing:border-box;width:30%;aspect-ratio:1;border-radius:50%;background-size:cover;border:4px solid #FFF6DC;z-index:1}#bzn .up i:first-child{margin-right:16%}#bzn .up i:nth-child(2){margin-left:16%}'+
  '#bzn .tx{position:relative;z-index:2;padding:4px 22px 22px}'+
  '#bzn h2{margin:0;font-weight:800;font-size:38px;line-height:1;letter-spacing:-.8px;color:#3A1020;text-wrap:balance}'+
  '#bzn p{margin:12px auto 0;max-width:290px;font-size:18px;line-height:1.4;font-weight:600;color:#3A1020}'+
  '#bzn .ok{display:block;width:100%;margin-top:18px;min-height:56px;border:0;border-radius:99px;background:#3A1020;color:#FFF6DC;font:800 20px Assistant,Heebo,sans-serif;cursor:pointer}'+
  '#bzn .no{display:inline-block;margin-top:6px;min-height:44px;padding:0 18px;border:0;background:none;color:#3A1020;font:700 16px Assistant,Heebo,sans-serif;text-decoration:underline;text-underline-offset:4px;cursor:pointer}'+
  '#bzn .xx{position:absolute;top:12px;left:12px;z-index:3;width:44px;height:44px;border:0;border-radius:50%;background:#FFF6DC;color:#3A1020;display:grid;place-items:center;cursor:pointer}'+
  '#bzn button:focus-visible,.bzt:focus-visible{outline:3px solid #3A1020;outline-offset:3px;box-shadow:0 0 0 3px #fff}'+
  '@keyframes bznIn{0%{transform:scale(.72) rotate(-4deg);opacity:0}60%{transform:scale(1.04) rotate(1deg);opacity:1}100%{transform:none}}'+
  '@keyframes bznD{0%{transform:translateY(190px) rotate(40deg)}100%{transform:none}}'+
  '#bzn .bx{animation:bznIn .5s cubic-bezier(.2,.8,.2,1) both}#bzn .up i{animation:bznD .7s cubic-bezier(.2,1.3,.4,1) both}'+
  '@media (max-height:620px){#bzn .up{padding:10px 52px 30px}}'+
  '@media (prefers-reduced-motion:reduce){#bzn .bx,#bzn .up i{animation:none!important}}'+
  '.bzt{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;margin:14px 0;padding:12px 16px;border:0;border-radius:22px;background:#FF5C8A;color:#3A1020;text-align:right;text-decoration:none;font-family:Assistant,Heebo,sans-serif;box-shadow:0 8px 22px rgba(120,10,50,.18);cursor:pointer}'+
  '.bzt .ph{flex:none;display:flex}.bzt .ph i{width:54px;height:54px;border-radius:50%;background-size:cover;border:3px solid #FFF6DC;margin-inline-start:4px}.bzt .ph i:first-child{margin-inline-start:0}'+
  '.bzt b{display:block;font-size:19px;line-height:1.15;font-weight:800;color:#3A1020}.bzt small{display:block;margin-top:3px;font-size:15px;line-height:1.3;font-weight:600;color:#3A1020}';
  document.head.appendChild(css);
  var bg=function(n){return 'background-image:url('+base+n+'.webp)';};
  function go(){mark();try{sessionStorage.setItem('bzFrom','1');}catch(e){}location.href=base;}

  var box=null,back=null;
  function shut(){if(!box)return;mark();box.remove();box=null;document.querySelectorAll('.bz-conf').forEach(function(c){c.remove();});document.removeEventListener('keydown',keys,true);if(back&&back.focus&&document.contains(back))back.focus({preventScroll:true});}
  function keys(e){
    if(e.key==='Escape'){e.preventDefault();shut();return;}
    if(e.key!=='Tab')return;
    var b=[].slice.call(box.querySelectorAll('button')),i=b.indexOf(document.activeElement);
    e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus();
  }
  function open(){
    back=document.activeElement;box=document.createElement('div');box.id='bzn';
    var D=['passion','mango','pine','choco','apple'];
    box.innerHTML='<div class="bx" role="dialog" aria-modal="true" aria-labelledby="bzn-h"><button class="xx" aria-label="סגירה"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>'+
      '<div class="up" aria-hidden="true">'+D.map(function(d,i){return '<i style="animation-delay:'+(.12+i*.07)+'s;'+bg(d)+'"></i>';}).join('')+'</div>'+
      '<div class="tx"><h2 id="bzn-h">יש תפריט קוקטיילים חדש!</h2><p>'+(new Date()<new Date(2027,0,6,8)?'חמישה קוקטיילים חדשים עולים לתפריט ב-6.1.2027. בואו להכיר אותם לפני האורחים.':'חמישה קוקטיילים חדשים כבר בתפריט. בואו להכיר אותם.')+'</p>'+
      '<button class="ok">לראות מה התחלף</button><button class="no">אחר כך</button></div></div>';
    document.body.appendChild(box);
    box.querySelector('.ok').onclick=go;box.querySelector('.no').onclick=shut;box.querySelector('.xx').onclick=shut;
    box.onclick=function(e){if(e.target===box)shut();};
    document.addEventListener('keydown',keys,true);box.querySelector('.ok').focus({preventScroll:true});
    setTimeout(function(){if(box)confetti([{x:.02,y:.72,a:62,w:46},{x:.98,y:.72,a:118,w:46},{x:.5,y:.4,a:90,w:150,t:.5}],901);},260);
  }

  /* wait for the opening scene to end, and only while the home screen itself is showing */
  var timer=null;
  function later(n){
    clearTimeout(timer);if(seen()||box||n<=0||new Date()>=LAST)return;
    timer=setTimeout(function(){
      var h=document.getElementById('s-home');
      if(!h.classList.contains('on'))return;
      if(document.getElementById('splash')||document.hidden){later(n-1);return;}
      open();
    },n===80?500:300);
  }
  function tile(){
    var h=document.getElementById('home'),at=h.querySelector('.grid,ol.chs');if(!at||h.querySelector('.bzt'))return;
    var a=document.createElement('button');a.className='bzt';
    a.innerHTML='<span class="ph" aria-hidden="true"><i style="'+bg('mango')+'"></i><i style="'+bg('choco')+'"></i></span><span><b>הקוקטיילים החדשים</b><small>מה התחלף בתפריט מ-6.1.2027</small></span>';
    a.onclick=go;at.parentNode.insertBefore(a,at);
  }
  var old=window.home;
  window.home=function(){var r=old.apply(this,arguments);try{tile();later(80);}catch(e){}return r;};
  addEventListener('visibilitychange',function(){if(!document.hidden&&document.querySelector('.bzt'))later(80);});
})();
