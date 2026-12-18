/* Loading screen in the Benedict brand: the bordeaux Benedict leaf (as on benedict.co.il today) over the brown BENEDICT wordmark,
   with a light that passes over them (Arnon chose option B, 18.12.2026; it replaces the cartoon chef).
   chefLoader(el, opts) draws it into el. opts: {lang, lineEl, lines, only}. Returns a stop() function.
   The name stays chefLoader so every page that calls it keeps working. */
(function(){
  const base=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'');
  const IMG=base+'img/';
  const css=`
.cl{display:flex;flex-direction:column;align-items:center;padding:10px 0 20px;user-select:none}
.cl-lf{position:relative;width:150px;height:114px;overflow:hidden;background:linear-gradient(180deg,#8E242A,#5E121A);
  -webkit-mask:url(${IMG}b-leaf.png) center/contain no-repeat;mask:url(${IMG}b-leaf.png) center/contain no-repeat}
.cl-wm{position:relative;width:260px;height:41px;margin-top:22px;overflow:hidden;background:#694224;
  -webkit-mask:url(${IMG}b-wordmark.png) center/contain no-repeat;mask:url(${IMG}b-wordmark.png) center/contain no-repeat}
.cl-lf::after,.cl-wm::after{content:"";position:absolute;top:-20%;bottom:-20%;left:0;width:40%;transform:translateX(-200%) skewX(-20deg);
  background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.9),rgba(255,255,255,0));animation:clSw 2.8s ease-in-out infinite}
.cl-wm::after{background:linear-gradient(90deg,rgba(248,189,21,0),rgba(248,200,80,.9),rgba(248,189,21,0));animation-delay:.35s}
@keyframes clSw{0%{transform:translateX(-200%) skewX(-20deg)}55%,100%{transform:translateX(380%) skewX(-20deg)}}
.cl-rule{width:120px;height:1px;background:#D20F17;opacity:.55;margin:18px 0 14px}
.cl-ln{font:500 16px/1.4 Assistant,system-ui;color:#694224;min-height:24px;max-width:320px;text-align:center;transition:opacity .25s,transform .25s}
.cl-ln.out{opacity:0;transform:translateY(4px)}
@media (prefers-reduced-motion:reduce){.cl *,.cl *::after{animation:none!important}}`;
  function addCss(){if(document.getElementById('cl-css'))return;const s=document.createElement('style');s.id='cl-css';s.textContent=css;document.head.appendChild(s);}
  const LINES={
    he:['מחממים את המחבת…','מקפיצים ביצה, מקפיצים את הידע','יס שף! עוד שנייה מתחילים','מסדרים מיז אן פלאס…','הפס דולק, הסכינים מושחזות','ביצה אחת באוויר, שיעור אחד בדרך'],
    en:['Heating the pan…','Flip an egg, flip some knowledge','Yes chef! Almost there','Setting up the mise en place…','The line is hot, knives are sharp']};
  window.chefLoader=function(el,o){
    o=o||{};addCss();const lang=o.lang||'he';
    el.innerHTML='<div class="cl" role="img" aria-label="Benedict"><div class="cl-lf"></div><div class="cl-wm"></div><div class="cl-rule"></div>'+
      (o.lineEl?'':'<div class="cl-ln"></div>')+'</div>';
    if(o.lineEl){o.lineEl.classList.add('cl-ln');el.querySelector('.cl').appendChild(o.lineEl);}
    const ln=o.lineEl||el.querySelector('.cl-ln');
    const lines=(o.lines||[]).concat(o.only?[]:(LINES[lang]||[]));
    let i=0;if(!o.lineEl||!ln.textContent.trim())ln.textContent=lines[0]||'';
    const t=lines.length>1?setInterval(()=>{if(!document.body.contains(ln)){clearInterval(t);return;}ln.classList.add('out');
      setTimeout(()=>{i=(i+1)%lines.length;ln.textContent=lines[i];ln.classList.remove('out');},250);},2000):0;
    return ()=>clearInterval(t);
  };
})();
