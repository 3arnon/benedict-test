/* =====================================================================
   Benedict brand motion, shared by the trainee lomdas (kitchen, bar, host).
   Arnon approved the feel on 18.12.2026: "העיצוב נראה מעולה והתנועות נראות מעולות",
   with one fix: turning pages goes right to left in Hebrew, like a book.

   What it adds, without touching any page's own logic:
     1. Tiles and the big card lean toward the finger when pressed, then spring back.
     2. Chapter cards follow the finger. In Hebrew the next card is reached by pulling
        the card to the right (like turning a page in a Hebrew book); in LTR languages, to the left.
        Releasing past a quarter of the width presses the page's own Next / Previous button.
     3. A short vibration on an answer and at the end of a chapter (where the phone allows it).
     4. A progress ring on the big "next chapter" card.
     5. Clean drawn icons instead of the flame and lock emoji.
   Everything is skipped or made instant when the phone asks for reduced motion.
   ===================================================================== */
(function () {
  'use strict';
  var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function still() { return mq.matches; }
  function buzz(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
  function $(id) { return document.getElementById(id); }
  function rtlOf(el) { return getComputedStyle(el || document.body).direction === 'rtl'; }

  var FLAME = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="b-fl" d="M12 2c1 3.2 4.6 5.3 4.6 10.2A4.6 4.6 0 0 1 12 17c-2.6 0-4.6-2-4.6-4.6 0-2 1-3.3 2-4.4.3 1.6 1.2 2.6 2.4 2.9-.6-2.8.2-6.1.2-8.9z" fill="currentColor"/><path d="M6 20h12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity=".55"/></svg>';
  var LOCK = '<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="2.5" y="6" width="9" height="6.5" rx="1.6" fill="currentColor"/><path d="M4.6 6V4.4a2.4 2.4 0 0 1 4.8 0V6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';

  /* ---------- 5. icons ---------- */
  function iconize(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, hits = [];
    while ((n = w.nextNode())) if (/🔥|🔒/.test(n.nodeValue)) hits.push(n);
    hits.forEach(function (t) {
      var p = t.parentNode; if (!p || p.closest && p.closest('svg,script,style,textarea,input')) return;
      var parts = t.nodeValue.split(/(🔥|🔒)/), frag = document.createDocumentFragment();
      parts.forEach(function (s) {
        if (s === '🔥' || s === '🔒') {
          var i = document.createElement('span');
          i.className = 'b-ic ' + (s === '🔥' ? 'b-ic-flame' : 'b-ic-lock');
          i.setAttribute('aria-hidden', 'true'); i.innerHTML = s === '🔥' ? FLAME : LOCK;
          frag.appendChild(i);
        } else if (s) frag.appendChild(document.createTextNode(s.replace(/^\s+$/, ' ')));
      });
      p.replaceChild(frag, t);
    });
  }

  /* ---------- 4. progress ring on the big card ---------- */
  function ring(root) {
    var heroes = root.querySelectorAll ? root.querySelectorAll('.hero') : [];
    Array.prototype.forEach.call(heroes, function (h) {
      if (h.querySelector('.b-ring')) return;
      var bar = h.querySelector('.pb i'); if (!bar) return;
      var pct = parseFloat(bar.style.width) || 0, sm = h.querySelector('small'), label = Math.round(pct) + '%';
      var m = sm && /(\d+)\s*(?:מתוך|of|из|من|de|von)\s*(\d+)/.exec(sm.textContent);
      if (m) label = m[1] + '/' + m[2];
      var C = 251.3, el = document.createElement('span');
      el.className = 'b-ring'; el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<svg viewBox="0 0 92 92"><circle class="b-ring-bg" cx="46" cy="46" r="40"/><circle class="b-ring-fg" cx="46" cy="46" r="40" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '"/></svg><span class="b-ring-n">' + label + '</span>';
      h.appendChild(el); h.classList.add('b-has-ring');
      var fg = el.querySelector('.b-ring-fg'), to = (C * (1 - pct / 100)).toFixed(1);
      if (still()) fg.style.strokeDashoffset = to;
      else requestAnimationFrame(function () { setTimeout(function () { fg.style.strokeDashoffset = to; }, 120); });
    });
  }

  /* ---------- 1. press: lean toward the finger ---------- */
  var pressed = null;
  function release() { if (pressed) { pressed.classList.remove('b-press'); pressed.style.removeProperty('--b-rx'); pressed.style.removeProperty('--b-ry'); pressed = null; } }
  document.addEventListener('pointerdown', function (e) {
    if (still() || e.button > 0) return;
    var el = e.target.closest && e.target.closest('.t,button.hero,.ch,.l,.xm,.b-tile');
    if (!el || el.disabled) return;
    var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    var r0 = el.getBoundingClientRect(), k = r0.width > 240 ? 3 : 8;
    el.style.setProperty('--b-ry', (x * k).toFixed(1) + 'deg');
    el.style.setProperty('--b-rx', (-y * k).toFixed(1) + 'deg');
    el.classList.add('b-press'); pressed = el;
  }, { passive: true });
  ['pointerup', 'pointercancel', 'dragstart'].forEach(function (t) { document.addEventListener(t, release, { passive: true }); });
  document.addEventListener('pointermove', function (e) { if (pressed && !pressed.contains(document.elementFromPoint(e.clientX, e.clientY))) release(); }, { passive: true });

  /* ---------- 2. chapter cards follow the finger ---------- */
  function wireStage() {
    var stage = $('stage'), next = $('next'), prev = $('prev');
    if (!stage || !next || !prev || stage.dataset.bSwipe) return;
    stage.dataset.bSwipe = '1';
    var mark = function (d) { return function () { document.body.setAttribute('data-bdir', d); }; };
    next.addEventListener('click', mark('next'), true);
    prev.addEventListener('click', mark('prev'), true);
    var on = false, lock = null, sx = 0, sy = 0, dx = 0, card = null, rtl = true, pid = null;
    var area = stage.closest('section') || stage;   /* the whole screen takes the swipe, not only the card */
    function usable(b) { return b && !b.disabled && b.style.display !== 'none' && b.style.visibility !== 'hidden'; }
    area.addEventListener('pointerdown', function (e) {
      if (e.button > 0 || e.pointerType === 'mouse') return;   /* fingers only; a mouse keeps the buttons */
      var hit = e.target.closest('button,a,input,textarea,select,[data-noswipe]');
      if (hit && !(hit.tagName === 'BUTTON' && stage.contains(hit))) return;   /* a button inside the card (a dish photo with a video, a tab, an answer) takes both: a tap presses it, a sideways pull turns the card */
      card = stage.firstElementChild; if (!card) return;
      on = true; lock = null; sx = e.clientX; sy = e.clientY; dx = 0; rtl = rtlOf(stage); pid = e.pointerId;
    });
    area.addEventListener('pointermove', function (e) {
      if (!on || e.pointerId !== pid) return;
      var mx = e.clientX - sx, my = e.clientY - sy;
      if (lock === null && (Math.abs(mx) > 10 || Math.abs(my) > 10)) lock = Math.abs(mx) > Math.abs(my) * 1.2 ? 'x' : 'y';
      if (lock !== 'x') return;
      if (!area.hasPointerCapture(pid)) { try { area.setPointerCapture(pid); } catch (er) {} }
      dx = mx;
      var fwd = rtl ? dx > 0 : dx < 0, ok = fwd ? usable(next) : usable(prev);
      var shown = ok ? dx : dx / 4;                         /* resist when there is nowhere to go */
      if (!still()) { card.classList.add('b-drag'); card.style.transform = 'translateX(' + shown + 'px) rotate(' + (shown / 26).toFixed(2) + 'deg)'; }
    });
    function end() {
      if (!on) return; on = false;
      if (lock !== 'x' || !card) { lock = null; return; }
      var th = stage.offsetWidth * 0.22, fwd = rtl ? dx > 0 : dx < 0, btn = fwd ? next : prev;
      card.classList.remove('b-drag');
      if (Math.abs(dx) > th && usable(btn)) {
        buzz(8);
        if (still()) { btn.click(); return; }
        card.style.transform = 'translateX(' + (dx > 0 ? 115 : -115) + '%) rotate(' + (dx > 0 ? 9 : -9) + 'deg)';
        card.style.opacity = '0';
        setTimeout(function () { btn.click(); }, 170);
      } else {
        card.style.transform = '';
        if (Math.abs(dx) > th) { buzz([10, 40, 10]); card.classList.remove('b-no'); void card.offsetWidth; card.classList.add('b-no'); }
      }
      lock = null;
    }
    area.addEventListener('pointerup', end);
    area.addEventListener('pointercancel', end);
  }

  /* a small hint on the first card of a chapter, for the first few chapters only */
  var HINT_KEY = 'b-swipe-hint';
  function hint(stage) {
    var c = stage.firstElementChild, segs = $('segs');
    if (!c || c.querySelector('.b-hint') || !segs) return;
    var s = segs.children, first = s.length > 1 && s[0].classList.contains('on') && !s[1].classList.contains('on');
    if (!first || c.classList.contains('end') || c.querySelector('.opts')) return;
    var n = 0; try { n = +localStorage.getItem(HINT_KEY) || 0; } catch (e) {}
    if (n >= 3) return;
    try { localStorage.setItem(HINT_KEY, String(n + 1)); } catch (e) {}
    var rtl = rtlOf(stage), he = (document.documentElement.lang || '').indexOf('he') === 0 || rtl;
    var h = document.createElement('p'); h.className = 'b-hint';
    h.innerHTML = '<svg viewBox="0 0 34 18" aria-hidden="true"><path d="' + (rtl ? 'M4 9h24m-6-6 7 6-7 6' : 'M30 9H6m6-6L5 9l7 6') + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' +
      (rtl ? (he ? 'מושכים את הכרטיס ימינה, או לוחצים על הבא' : '') : 'Pull the card left, or tap Next') + '</span>';
    if (!h.querySelector('span').textContent) return;
    c.appendChild(h);
  }

  /* ---------- 3. answers and the end of a chapter ---------- */
  document.addEventListener('click', function (e) {
    var o = e.target.closest && e.target.closest('.opt');
    if (!o) return;
    setTimeout(function () {
      var box = document.querySelector('.opts'); if (!box) return;
      if (box.querySelector('.opt.no')) buzz([10, 40, 10]); else if (box.querySelector('.opt.ok')) buzz(14);
    }, 0);
  }, true);

  function onStage(stage) {
    var c = stage.firstElementChild; if (!c) return;
    c.style.transform = ''; c.style.opacity = '';
    if (c.classList.contains('end') && !c.dataset.bDone) { c.dataset.bDone = '1'; buzz([12, 60, 18]); }
    hint(stage);
  }

  /* ---------- watch the page render ---------- */
  var busy = false;
  function pass() {
    busy = true;
    try { iconize(document.body); ring(document.body); wireStage(); var st = $('stage'); if (st) onStage(st); } finally { busy = false; }
  }
  var queued = false;
  new MutationObserver(function () {
    if (busy || queued) return; queued = true;
    requestAnimationFrame(function () { queued = false; pass(); });
  }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pass); else pass();
})();
