/* "One site" (Arnon, 17.12.2026): who came from the main dashboard gets a strip back to it, in the same tab.
   The main dashboard saves its own address in this tab's sessionStorage. Managers and trainees who open
   their own links never visit it, so they never see the strip. */
(function(){
  var u; try{ u = sessionStorage.getItem('bzAll'); }catch(e){}
  if(!u || u.indexOf(location.origin) !== 0) return;
  var s = document.createElement('style');
  s.textContent = '#bzAllBar{display:flex;align-items:center;justify-content:center;gap:8px;padding:9px 14px;background:#1f2430;color:#fff;font:700 15px/1.2 system-ui,-apple-system,"Segoe UI",Arial,sans-serif;text-decoration:none;direction:rtl;position:relative;z-index:9999}#bzAllBar:active{opacity:.85}#bzAllBar span{color:#f5b301}';
  document.head.appendChild(s);
  var a = document.createElement('a');
  a.id = 'bzAllBar'; a.href = u; a.textContent = 'חזרה לדשבורד הראשי ';
  var e = document.createElement('span'); e.textContent = '🐣'; a.appendChild(e);
  document.body.insertBefore(a, document.body.firstChild);
})();
