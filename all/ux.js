/* Shared screen fixes for the three lomdas (kitchen, bar, hosting).
   From the CEO's page-by-page scan for Arnon, 19.12.2026 ("האתר של הלומדה לא טוב, תעבור דף דף").
   - Card counter "3 מתוך 9" next to the progress segments (א13).
   - A short card gets bigger text, so it does not float in an empty screen (א1).
   - A dish card shows "מה נכנס" and "איך מכינים" as two tabs under the video (א3).
   - A video that stopped shows a small replay sign (א5). */
(function(){
  var he = function(){ var l = (document.documentElement.lang || 'he').slice(0,2); return l === 'he' || l === ''; };

  /* the counter, written whenever the segments are redrawn */
  function counter(){
    var segs = document.getElementById('segs'); if(!segs) return;
    var row = segs.parentNode, c = row.querySelector('.cnt');
    if(!c){ c = document.createElement('span'); c.className = 'cnt'; c.setAttribute('aria-live','polite'); row.appendChild(c); }
    var all = segs.children.length, on = segs.querySelectorAll('.on').length;
    var stage = document.getElementById('stage'), end = stage && stage.querySelector('.card.end');
    if(!all || end){ c.textContent = ''; return; }
    c.textContent = he() ? on + ' מתוך ' + all : on + ' / ' + all;
  }

  /* a short text card: bigger type */
  function fit(){
    var stage = document.getElementById('stage'); if(!stage) return;
    var card = stage.querySelector('.card'); if(!card) return;
    card.classList.remove('short');
    if(card.querySelector('.opts,.pvid,video,img,.disc,.mapbox,.scene,.ex,.tabs')) return;
    if(card.offsetHeight && card.offsetHeight < window.innerHeight * 0.42) card.classList.add('short');
  }

  function onStage(){ counter(); fit(); }
  function watch(){
    var stage = document.getElementById('stage'), segs = document.getElementById('segs');
    if(!stage || !segs){ return; }
    new MutationObserver(onStage).observe(stage, {childList:true});
    new MutationObserver(counter).observe(segs, {childList:true, subtree:true, attributes:true});
    window.addEventListener('resize', fit);
    onStage();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();

  /* dish tabs: a = the ingredients table, b = the steps list. With only one of them, no tabs. */
  window.lomdaTabs = function(a, b, la, lb){
    if(!a || !b) return (a ? '<p class="sub">' + la + '</p>' + a : '') + (b ? '<p class="sub">' + lb + '</p>' + b : '');
    return '<div class="tabs" role="tablist"><button type="button" role="tab" data-tab="i" aria-selected="true">' + la + '</button><button type="button" role="tab" data-tab="h" aria-selected="false">' + lb + '</button></div>' +
      '<div class="tabp" role="tabpanel" data-tab="i">' + a + '</div><div class="tabp" role="tabpanel" data-tab="h" hidden>' + b + '</div>';
  };
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.tabs button[data-tab]'); if(!b) return;
    var card = b.closest('.card'), k = b.getAttribute('data-tab');
    card.querySelectorAll('.tabs button').forEach(function(x){ x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
    card.querySelectorAll('.tabp').forEach(function(p){ p.hidden = p.getAttribute('data-tab') !== k; });
  });

  /* replay sign: media events do not bubble, so listen while capturing */
  document.addEventListener('ended', function(e){ var w = e.target.closest && e.target.closest('.pvid'); if(w) w.classList.add('ended'); }, true);
  document.addEventListener('play', function(e){ var w = e.target.closest && e.target.closest('.pvid'); if(w) w.classList.remove('ended'); }, true);
})();
