/* Going up by the Benedict logo (Arnon, 19.12.2026). This replaces the "back to the main dashboard" strip from 17.12.2026.
   "לא צריך שיהיה חזרה לדשבורד ראשי, לחיצה על הסמל של בנדיקט תעשה את זה"
   - In a lomda, away from its home screen: the logo goes back to the lomda's home.
   - On the lomda's home: a trainee stays there. A manager who came from their department's board goes back to that board.
   - On a department board: a senior manager who came from the main dashboard goes back to it.
   The main dashboard saves its own address, and each board's address, in this tab's sessionStorage.
   Trainees who open their own link never visit those pages, so for them the logo leads nowhere higher. */
(function(){
  function get(k){ try{ return sessionStorage.getItem(k); }catch(e){ return null; } }
  function put(k,v){ try{ sessionStorage.setItem(k,v); }catch(e){} }
  function same(u){ return u && u.indexOf(location.origin) === 0; }
  var parts = location.pathname.split('/').filter(Boolean);
  var isBoard = parts[parts.length-1] === 'board' || parts[parts.length-2] === 'board';
  var bi = parts.lastIndexOf('board');
  var sec = isBoard ? parts[bi-1] : parts[parts.length-1] === 'index.html' ? parts[parts.length-2] : parts[parts.length-1];
  if(isBoard) put('bzBoard:'+sec, location.href);

  /* Where is the logo now? Boards and the hosting lomda draw it as an element; the bar and kitchen lomdas draw it with CSS at the top of the home screen. */
  function logoBox(){
    var el = document.querySelector('.screen.on .b-top, .screen.on .logo') || (!document.querySelector('.screen') && document.querySelector('.b-top, .logo'));
    if(el){ var r = el.getBoundingClientRect(); if(r.width) return r; }
    var home = document.getElementById('home'), s = document.getElementById('s-home');
    if(!home || !s || !s.classList.contains('on')) return null;
    var top = home.querySelector(':scope > .top') || home, r2 = top.getBoundingClientRect(), cx = r2.left + r2.width/2;
    return { left: cx-70, right: cx+70, top: r2.top, bottom: r2.top+66 };
  }
  function inBox(e,r){ return r && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; }
  function curView(){ try{ return view; }catch(e){ return ''; } }

  document.addEventListener('click', function(e){
    if(e.target.closest && e.target.closest('a,button,select,input')) return;
    var r = logoBox(); if(!inBox(e,r)) return;
    if(isBoard){ var a = get('bzAll'); if(same(a)){ location.href = a; } return; }
    var v = curView();
    if(v && v !== 'home' && typeof home === 'function'){ home(); return; }
    var b = get('bzBoard:'+sec); if(same(b)) location.href = b;
  });

  /* A pointer cursor over the logo, only where it leads somewhere. */
  document.addEventListener('mousemove', function(e){
    var r = logoBox(), on = inBox(e,r) && (isBoard ? same(get('bzAll')) : (curView() && curView() !== 'home') || same(get('bzBoard:'+sec)));
    document.documentElement.style.cursor = on ? 'pointer' : '';
  });
})();
