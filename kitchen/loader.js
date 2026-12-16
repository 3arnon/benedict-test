/* Loading screen: "good morning" + a cartoon chef who flips an egg every 2 seconds (images made in Gemini, 16.12.2026).
   chefLoader(el, opts) draws it into el. opts: {lang, lineEl, lines}. Returns a stop() function. */
(function(){
  const base=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
  const IMG=base+'img/';
  const css=`
.cl{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 0 20px;user-select:none}
.cl-hi{font:900 54px/1 Rubik,system-ui;letter-spacing:-1px;margin:0;display:flex;gap:2px;direction:rtl}
.cl-hi span{display:inline-block;background:linear-gradient(180deg,#ffd23f 0%,#ff8a00 55%,#e8590c 100%);-webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 3px 0 #fff) drop-shadow(0 8px 14px rgba(232,89,12,.35));animation:clHop 2s cubic-bezier(.3,1.4,.5,1) infinite}
.cl-hi span.sp{width:.28em}
@keyframes clHop{0%,12%{transform:translateY(0)}20%{transform:translateY(-12px) rotate(-4deg)}30%{transform:translateY(0)}100%{transform:translateY(0)}}
.cl-st{position:relative;width:260px;height:310px;margin-top:64px}
.cl-sun{position:absolute;left:50%;top:46%;width:300px;height:300px;margin:-150px 0 0 -150px;border-radius:50%;
  background:radial-gradient(circle,rgba(255,214,80,.75) 0%,rgba(255,170,40,.35) 40%,rgba(255,170,40,0) 70%);animation:clGlow 2s ease-in-out infinite}
@keyframes clGlow{0%,100%{transform:scale(.92)}50%{transform:scale(1.05)}}
.cl-st img{position:absolute;left:0;top:0;width:260px;height:auto;pointer-events:none}
.cl-arm{transform-origin:141px 147px;animation:clArm 2s cubic-bezier(.4,0,.2,1) infinite}
@keyframes clArm{0%{transform:rotate(0)}10%{transform:rotate(7deg)}18%{transform:rotate(-16deg)}30%{transform:rotate(-2deg)}70%{transform:rotate(0)}76%{transform:rotate(5deg)}84%{transform:rotate(0)}100%{transform:rotate(0)}}
.cl-egg{left:192px!important;top:108px!important;width:66px!important;transform-origin:50% 60%;animation:clEgg 2s cubic-bezier(.3,0,.4,1) infinite}
@keyframes clEgg{
  0%{transform:translate(0,0) rotateX(0) rotate(0)}
  10%{transform:translate(1px,5px) rotateX(0) rotate(4deg)}
  18%{transform:translate(-4px,-30px) rotateX(70deg) rotate(-10deg)}
  44%{transform:translate(-12px,-118px) rotateX(200deg) rotate(-25deg) scale(1.08)}
  70%{transform:translate(-2px,-8px) rotateX(340deg) rotate(-4deg)}
  76%{transform:translate(0,4px) rotateX(360deg) scale(1.12,.82)}
  84%{transform:translate(0,0) rotateX(360deg) scale(.96,1.05)}
  92%,100%{transform:translate(0,0) rotateX(360deg) scale(1)}}
.cl-pf{position:absolute;left:186px;top:96px;width:80px;height:30px;pointer-events:none}
.cl-pf i{position:absolute;bottom:0;width:7px;height:7px;border-radius:50%;background:#fff;opacity:0;box-shadow:0 0 6px rgba(255,255,255,.9);animation:clPuff 2s ease-out infinite}
.cl-pf i:nth-child(1){left:10px}.cl-pf i:nth-child(2){left:36px;animation-delay:.05s}.cl-pf i:nth-child(3){left:62px;animation-delay:.1s}
@keyframes clPuff{0%,74%{opacity:0;transform:translateY(0) scale(.6)}78%{opacity:.95}92%{opacity:0;transform:translateY(-22px) scale(1.6)}100%{opacity:0}}
.cl-ln{font:800 19px/1.35 Rubik,system-ui;color:#2b2f36;background:#fff;border-radius:999px;padding:10px 20px;box-shadow:0 10px 24px rgba(0,0,0,.14);
  min-height:46px;max-width:330px;text-align:center;transition:opacity .25s,transform .25s}
.cl-ln.out{opacity:0;transform:translateY(6px)}
@media (prefers-reduced-motion:reduce){.cl *{animation:none!important}}`;
  function addCss(){if(document.getElementById('cl-css'))return;const s=document.createElement('style');s.id='cl-css';s.textContent=css;document.head.appendChild(s);}
  const HI={he:'בוקר טוב!',en:'Good morning!',ar:'صباح الخير!',th:'อรุณสวัสดิ์!',sw:'Habari za asubuhi!',ti:'ከመይ ሓዲርኩም!'};
  const LINES={
    he:['השף מחמם את המחבת…','מקפיצים ביצה, מקפיצים את הידע','יס שף! עוד שנייה מתחילים','מסדרים מיז אן פלאס…','רגע, השף מחפש את המלקחיים…','הפס דולק, הסכינים מושחזות','ביצה אחת באוויר, שיעור אחד בדרך'],
    en:['The chef is heating the pan…','Flip an egg, flip some knowledge','Yes chef! Almost there','Setting up the mise en place…','Hold on, the chef lost his tongs…','The line is hot, knives are sharp']};
  window.chefLoader=function(el,o){
    o=o||{};addCss();const lang=o.lang||'he';const hi=HI[lang]||HI.en;
    const letters=[...hi].map((ch,i)=>'<span'+(ch===' '?' class="sp"':'')+' style="animation-delay:'+(i*0.06).toFixed(2)+'s">'+(ch===' '?'&nbsp;':ch)+'</span>').join('');
    el.innerHTML='<div class="cl"><h1 class="cl-hi" dir="'+(lang==='he'||lang==='ar'?'rtl':'ltr')+'">'+letters+'</h1>'+
      '<div class="cl-st"><div class="cl-sun"></div><img alt="" src="'+IMG+'chef_body.webp"><img class="cl-arm" alt="" src="'+IMG+'chef_arm.webp">'+
      '<img class="cl-egg" alt="" src="'+IMG+'chef_egg.webp"><div class="cl-pf"><i></i><i></i><i></i></div></div>'+
      (o.lineEl?'':'<div class="cl-ln"></div>')+'</div>';
    if(o.lineEl){o.lineEl.classList.add('cl-ln');el.querySelector('.cl').appendChild(o.lineEl);}
    const ln=o.lineEl||el.querySelector('.cl-ln');
    const lines=(o.lines||[]).concat(LINES[lang]||[]);
    let i=0;if(!o.lineEl||!ln.textContent.trim())ln.textContent=lines[0]||'';
    const t=lines.length>1?setInterval(()=>{if(!document.body.contains(ln)){clearInterval(t);return;}ln.classList.add('out');
      setTimeout(()=>{i=(i+1)%lines.length;ln.textContent=lines[i];ln.classList.remove('out');},250);},2000):0;
    return ()=>clearInterval(t);
  };
})();
