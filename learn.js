/* The learning engine shared by the four lomdas (Arnon, 25.12.2026: "תיישם את כל המסקנות").
   Loaded after a page's own script. It wraps that page's open / draw / quiz / finish / endCard, so a page without this file works as before.
   What it adds: a question every two or three cards, new question kinds built only from the cards the trainee just read (order, match, what do we say, which photo),
   a round on the mistakes, the place inside a chapter kept on the phone, an end card with Bitzi, and a certificate.
   It never invents content, and progress saved before it stays as it is. The server gets the same record as before: the chapter's own questions only. */
(function(){
if(typeof window.draw!=='function'||typeof window.quiz!=='function')return;
const B=(document.body.dataset.brand||'').split(' '),W=B.includes('waiter')?'waiter':B.includes('kitchen')?'kitchen':B.includes('host')?'host':'bar';
const lang=()=>typeof LANG==='undefined'?'he':LANG;
const STR={
he:{slow:'עדיין מנסים להתחבר. עוד רגע…',q:(i,n)=>'שאלה '+i+' מתוך '+n,re:(i,n)=>'חוזרים על מה שהתפספס · '+i+' מתוך '+n,order:'מסדרים לפי הסדר',orderP:'לוחצים על השלבים לפי הסדר, מהראשון לאחרון.',match:'מתאימים זוגות',matchP:'לוחצים על פריט, ואז על מה ששייך לו.',pic:'מה רואים בתמונה?',benedict:'באיזו תמונה רואים אגז בנדיקט?',say:'מה אומרים?',
 good:'בדיוק!',bad:'כמעט. זה הסדר הנכון',badM:'כמעט. אלה הזוגות הנכונים',next:'הבא',fin:'לסיום הפרק',fix:'לתקן את הטעויות',learned:'מה למדת בפרק',resume:n=>'ממשיכים משלב '+n+'?',resumeP:'שמרנו לך את המקום שבו עצרת.',go:'ממשיכים',over:'מתחילים מההתחלה',
 done:'הפרק הושלם',perfect:'הפרק הושלם, בלי טעות!',score:(o,t)=>'ענית נכון על '+o+' מתוך '+t+' בפעם הראשונה.',fixed:'ואת הטעויות תיקנת.',near:'כמעט! נשאר לתקן',nearP:'עונים שוב רק על מה שהתפספס, והפרק מסתיים.',toNext:n=>'לפרק הבא: '+n,all:'לכל הפרקים',parts:'לכל החלקים',cert:'לתעודה שלך',
 certH:'תעודת סיום',certP:'על סיום כל הפרקים הפתוחים ב',certF:'מראים את התעודה למנהל המשמרת. את ההתלמדות במשמרת מאשר המנהל.',close:'סגירה',bz:['יפה! ככה לומדים.','כל הכבוד, עוד צעד קדימה.','איזה יופי. ממשיכים?'],bzA:'סיימת הכול. גאווה!'},
en:{slow:'Still connecting. One more moment…',q:(i,n)=>'Question '+i+' of '+n,re:(i,n)=>'Going back to what you missed · '+i+' of '+n,order:'Put the steps in order',orderP:'Tap the steps in order, from first to last.',match:'Match the pairs',matchP:'Tap an item, then tap what belongs to it.',pic:'What is in the photo?',benedict:'Which photo shows eggs Benedict?',say:'What do we say?',
 good:'Exactly!',bad:'Almost. This is the right order',badM:'Almost. These are the right pairs',next:'Next',fin:'Finish chapter',fix:'Fix the mistakes',learned:'What you learned',resume:n=>'Continue from step '+n+'?',resumeP:'We kept your place.',go:'Continue',over:'Start again',
 done:'Chapter done',perfect:'Chapter done, no mistakes!',score:(o,t)=>'You got '+o+' of '+t+' right the first time.',fixed:'And you fixed the mistakes.',near:'Almost! A few left to fix',nearP:'Answer only what you missed, and the chapter is done.',toNext:n=>'Next chapter: '+n,all:'All chapters',cert:'Your certificate',
 certH:'Certificate',certP:'For finishing all the open chapters of ',certF:'Show it to the shift manager. The manager approves your training on shift.',close:'Close',bz:['Nice! That is how we learn.','Well done, one more step.','Great. Shall we go on?'],bzA:'You finished everything. Well done!'},
ar:{slow:'ما زلنا نحاول الاتصال. لحظة أخرى…',q:(i,n)=>'سؤال '+i+' من '+n,re:(i,n)=>'نعود إلى ما أخطأت فيه · '+i+' من '+n,order:'رتّب الخطوات',orderP:'اضغط على الخطوات بالترتيب، من الأولى إلى الأخيرة.',match:'طابق الأزواج',matchP:'اضغط على عنصر، ثم على ما يناسبه.',pic:'ماذا ترى في الصورة؟',benedict:'في أي صورة يظهر إيجز بنديكت؟',say:'ماذا نقول؟',
 good:'بالضبط!',bad:'تقريبًا. هذا هو الترتيب الصحيح',badM:'تقريبًا. هذه هي الأزواج الصحيحة',next:'التالي',fin:'إنهاء الفصل',fix:'تصحيح الأخطاء',learned:'ماذا تعلمت',resume:n=>'هل نكمل من الخطوة '+n+'؟',resumeP:'حفظنا لك المكان الذي توقفت فيه.',go:'نكمل',over:'من البداية',
 done:'انتهى الفصل',perfect:'انتهى الفصل بدون أخطاء!',score:(o,t)=>'أجبت بشكل صحيح على '+o+' من '+t+' من المرة الأولى.',fixed:'وصحّحت الأخطاء.',near:'اقتربت! بقي القليل للتصحيح',nearP:'أجب فقط على ما أخطأت فيه، وينتهي الفصل.',toNext:n=>'الفصل التالي: '+n,all:'كل الفصول',cert:'شهادتك',
 certH:'شهادة إتمام',certP:'لإتمام كل الفصول المفتوحة في ',certF:'أرِ الشهادة لمدير الوردية. المدير هو من يوافق على التدريب في الوردية.',close:'إغلاق',bz:['جميل! هكذا نتعلم.','أحسنت، خطوة أخرى إلى الأمام.','رائع. نكمل؟'],bzA:'أنهيت كل شيء. أحسنت!'},
th:{slow:'ยังเชื่อมต่ออยู่ รออีกสักครู่…',q:(i,n)=>'คำถาม '+i+' จาก '+n,re:(i,n)=>'ทบทวนข้อที่พลาด · '+i+' จาก '+n,order:'เรียงลำดับขั้นตอน',orderP:'แตะขั้นตอนตามลำดับ จากแรกไปสุดท้าย',match:'จับคู่',matchP:'แตะหนึ่งรายการ แล้วแตะสิ่งที่คู่กัน',pic:'ในรูปคืออะไร',benedict:'รูปไหนคือเอ้กเบเนดิกต์',say:'เราพูดว่าอะไร',
 good:'ถูกต้อง!',bad:'เกือบแล้ว นี่คือลำดับที่ถูกต้อง',badM:'เกือบแล้ว นี่คือคู่ที่ถูกต้อง',next:'ถัดไป',fin:'จบบทนี้',fix:'แก้ข้อที่ผิด',learned:'สิ่งที่ได้เรียน',resume:n=>'ทำต่อจากขั้นที่ '+n+' ไหม',resumeP:'เราเก็บตำแหน่งที่คุณหยุดไว้ให้แล้ว',go:'ทำต่อ',over:'เริ่มใหม่',
 done:'จบบทแล้ว',perfect:'จบบทแล้ว ไม่มีผิดเลย!',score:(o,t)=>'ตอบถูกครั้งแรก '+o+' จาก '+t+' ข้อ',fixed:'และแก้ข้อที่ผิดแล้ว',near:'เกือบแล้ว! เหลือแก้อีกนิด',nearP:'ตอบเฉพาะข้อที่พลาด แล้วจะจบบท',toNext:n=>'บทถัดไป: '+n,all:'ทุกบท',cert:'ใบรับรองของคุณ',
 certH:'ใบรับรอง',certP:'สำหรับการเรียนจบทุกบทที่เปิดอยู่ใน',certF:'แสดงให้ผู้จัดการกะดู ผู้จัดการเป็นผู้อนุมัติการฝึกในกะ',close:'ปิด',bz:['เยี่ยม! เรียนแบบนี้แหละ','เก่งมาก ก้าวไปอีกขั้น','ดีมาก ไปต่อไหม'],bzA:'เรียนจบทั้งหมดแล้ว เก่งมาก!'},
sw:{slow:'Bado tunaunganisha. Subiri kidogo…',q:(i,n)=>'Swali '+i+' kati ya '+n,re:(i,n)=>'Tunarudia ulichokosea · '+i+' kati ya '+n,order:'Panga hatua kwa mpangilio',orderP:'Gusa hatua kwa mpangilio, kuanzia ya kwanza hadi ya mwisho.',match:'Linganisha jozi',matchP:'Gusa kitu kimoja, kisha gusa kinacholingana nacho.',pic:'Picha inaonyesha nini?',benedict:'Picha ipi inaonyesha eggs Benedict?',say:'Tunasema nini?',
 good:'Sawa kabisa!',bad:'Karibu. Huu ndio mpangilio sahihi',badM:'Karibu. Hizi ndizo jozi sahihi',next:'Mbele',fin:'Maliza sura',fix:'Rekebisha makosa',learned:'Ulichojifunza',resume:n=>'Uendelee kutoka hatua ya '+n+'?',resumeP:'Tumehifadhi mahali ulipoishia.',go:'Endelea',over:'Anza upya',
 done:'Sura imekamilika',perfect:'Sura imekamilika, bila kosa!',score:(o,t)=>'Umepata sahihi '+o+' kati ya '+t+' mara ya kwanza.',fixed:'Na umerekebisha makosa.',near:'Karibu! Bado machache ya kurekebisha',nearP:'Jibu tu ulichokosea, na sura itakamilika.',toNext:n=>'Sura inayofuata: '+n,all:'Sura zote',cert:'Cheti chako',
 certH:'Cheti',certP:'Kwa kumaliza sura zote zilizo wazi za ',certF:'Mwonyeshe meneja wa zamu. Meneja ndiye anayeidhinisha mafunzo ya zamu.',close:'Funga',bz:['Vizuri! Hivi ndivyo tunavyojifunza.','Hongera, hatua moja zaidi.','Safi. Tuendelee?'],bzA:'Umemaliza yote. Hongera!'},
ti:{slow:'ገና ንራኸብ ኣለና። ቁሩብ ተጸበ…',q:(i,n)=>'ሕቶ '+i+' ካብ '+n,re:(i,n)=>'ናብ ዝሰሓትካዮ ንምለስ · '+i+' ካብ '+n,order:'ስጉምታት ብቕደም ተኸተል ስርዕ',orderP:'ንስጉምታት ብቕደም ተኸተል ጠውቕ፡ ካብ ቀዳማይ ክሳብ መወዳእታ።',match:'መዛምድቲ ኣራኽብ',matchP:'ሓደ ጠውቕ፡ ድሕሪኡ ነቲ ምስኡ ዝኸይድ ጠውቕ።',pic:'ኣብ ስእሊ እንታይ ትርኢ?',benedict:'ኣየናይ ስእሊ እዩ ኤግስ ቤነዲክት ዘርኢ?',say:'እንታይ ንብል?',
 good:'ልክዕ!',bad:'ቀሪብካ። ቅኑዕ ቅደም ተኸተል እዚ እዩ',badM:'ቀሪብካ። ቅኑዓት መዛምድቲ እዚኦም እዮም',next:'ንቕድሚት',fin:'ምዕራፍ ወድእ',fix:'ጌጋታት ኣርም',learned:'እንታይ ተማሂርካ',resume:n=>'ካብ ስጉምቲ '+n+' ንቐጽል?',resumeP:'ዝቖምካሉ ቦታ ዓቂብናልካ ኣለና።',go:'ቀጽል',over:'ካብ መጀመርታ',
 done:'ምዕራፍ ተዛዚሙ',perfect:'ምዕራፍ ተዛዚሙ፡ ብዘይ ጌጋ!',score:(o,t)=>'ኣብ ቀዳማይ ግዜ '+o+' ካብ '+t+' ቅኑዕ መሊስካ።',fixed:'ጌጋታትካ እውን ኣሪምካዮም።',near:'ቀሪብካ! ቁሩብ ንምእራም ተሪፉ',nearP:'ነቲ ዝሰሓትካዮ ጥራይ መልስ፡ ምዕራፍ ይውዳእ።',toNext:n=>'ዝቕጽል ምዕራፍ: '+n,all:'ኩሎም ምዕራፋት',cert:'ምስክር ወረቐትካ',
 certH:'ምስክር ወረቐት',certP:'ኩሎም ክፉታት ምዕራፋት ስለ ዝወዳእካ፡ ',certF:'ንኣመሓዳሪ ፈረቓ ኣርእዮ። ንስልጠና ኣብ ፈረቓ ዘጽድቕ ኣመሓዳሪ እዩ።',close:'ዕጸው',bz:['ጽቡቕ! ከምኡ ኢና ንመሃር።','ጽቡቕ ጌርካ፡ ሓደ ስጉምቲ ንቕድሚት።','ብጣዕሚ ጽቡቕ። ንቐጽል?'],bzA:'ኩሉ ወዲእካ። ጽቡቕ ጌርካ!'}};
const TITLE={waiter:'לומדת המלצרים',bar:'לומדת הבר',host:'לומדת המארחות',kitchen:{he:'לומדת המטבח',en:'the kitchen lomda',ar:'تعليم المطبخ',th:'บทเรียนครัว',sw:'mafunzo ya jikoni',ti:'ትምህርቲ ክሽነ'}};
const X=()=>STR[lang()]||STR.he,H=v=>v==null?'':typeof v==='string'?v:(v.he||''),e_=s=>esc(String(s));

/* ---------- questions made from the cards. Which card gives which question is chosen by hand; dishes are chosen by the rules below ---------- */
/* only for the local preview: what the server's dated_ does. ?on=2027-01-03 shows the day after the switch */
window.dated=function(o,day){if(Array.isArray(o))return o.map(v=>dated(v,day)).filter(v=>v!==undefined);if(o&&typeof o==='object'){if(o.till)return day<=o.till?dated(o.a,day):o.b===undefined?undefined:dated(o.b,day);const r={};for(const k in o){const v=dated(o[k],day);if(v!==undefined)r[k]=v;}return r;}return o;};
const PLAN={
 waiter:{w1:[['order',5]],w2:[['order',4]],w3:[['order',1],['match',4]],w4:[['order',5]],w6:[['order',1]],w7:[['order',2]],w8:[['order',2]],w9:[['match',1]]},
 bar:{b1:[['match',4]],h2:[['match',1]],h3:[['match',1]],x2:[['match',1]],x5:[['order',1]]},
 host:{c1:[['say',2]],c2:[['match',2]],c5:[['order',2]],c7:[['match',1]],d1:[['match',3]],d3:[['match',3]],d4:[['match',1]]},
 kitchen:{k1:[['benedict',1]],k1b:[['say',5],['match',3]],k2:[['match',3]],h5:[['order',1]]}}[W];
/* dishes whose sources still disagree, or whose photo does not match the text: no question is built from them until the managers answer */
const HOLD=/אבוקדו|קיסר|יווני|סטייק|קורנביף|אמריקנו|שוקו|מימוזה|אסטרייה|טובורג|שקמה|דף עזר|מאצ'ה|הפתיחים|מוחיטו|פסיפלורה|מרגריטה אננס|תפוח-קרמל/;
/* photos that look alike are never offered against each other */
const ALIKE=[/בורגר|המבורגר|קריספי/,/סלט|ירקות/,/בייגל|לחמים|פרצל/,/בוקר/,/פילי/,/קפה קר|שוקו קר|אמריקנו קר|פראפה|מאצ'ה/,/שוקו|קורטדו|אמריקנו/,/אגז בנדיקט/,/פנקייק/,/ספריץ|מרגריטה|גריבלדי|איסט|קלובר|מרטיני|קולר|פיז|מימוזה/];
const alike=(a,b)=>ALIKE.some(r=>r.test(a)&&r.test(b));
function rnd(seed){let h=2166136261;for(const ch of seed){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return()=>{h=Math.imul(h^(h>>>15),2246822507)^Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return (h>>>0)/4294967296;};}
const mix=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function photo(k){
  if(k.t!=='dish')return '';const n=H(k.n);
  if(W==='bar'){if(typeof PVID!=='undefined'&&PVID[n])return 'img/s/'+PVID[n]+'1.webp';return /^[a-z_]+$/.test(k.img||'')?'img/d/'+k.img+'.webp':'';}
  if(W==='kitchen'){const v=kv(k);return v?'img/v/'+v+'1.webp':/^[a-z_]+$/.test(k.img||'')?'img/d/'+k.img+'.webp':'';}
  return '';
}
const LG=['he','en','ar','th','sw','ti'],each=v=>typeof v==='string'?[v]:LG.map(l=>v[l]).filter(Boolean);
function cut(v){ /* "name: what it is" in every language the text has */
  const one=s=>{const m=String(s).match(/^([^:：]{1,34})[:：]\s*(.+)$/);return m?[m[1].trim(),m[2].trim().replace(/[.。]$/,'')]:null;};
  if(typeof v==='string')return one(v);
  const a={},b={};for(const l of LG){if(!v[l])continue;const m=one(v[l]);if(!m)return null;a[l]=m[0];b[l]=m[1];}
  return [a,b];
}
const short=(v,n)=>each(v).every(s=>s.length<=n);
function uniq(p){const l=new Set(),r=new Set();return p.filter(x=>{const a=H(x[0]),b=H(x[1]);if(!a||!b||l.has(a)||r.has(b))return false;l.add(a);r.add(b);return true;});}
function make(kind,k,at,r){
  if(!k)return null;
  if(kind==='order'){let it=k.items||k.steps||[];if(it.length>7)it=it.slice(0,5);if(it.length<3||new Set(it.map(H)).size<it.length)return null;return {x:'order',h:k.h||k.n,it:it,q:k.h||k.n,o:it,a:0,after:at};}
  if(kind==='match'){
    let p=k.t==='dish'?(k.ing||[]).filter(z=>/\d/.test(H(z[1]))&&short(z[0],40)).map(z=>[z[0],z[1]]):(k.items||[]).map(z=>cut(z[1])).filter(z=>z&&short(z[1],64));
    p=mix(uniq(p),r).slice(0,4);if(p.length<3)return null;return {x:'match',h:k.h||k.n,p:p,q:k.h||k.n,o:p,a:0,after:at};}
  if(kind==='say'){if(!(k.yes||[]).length||!(k.no||[]).length)return null;const o=[k.yes[0]].concat(k.no);return {x:'say',q:/[?؟]\s*$/.test(H(k.h))?k.h:X().say+' '+H(k.h),o:o,a:0,why:k.p||'',after:at};}
  if(kind==='benedict')return {x:'photos',q:'benedict',o:['ben_salmon','shakshuka','brunch_burger','french_toast'],a:0,why:k.p,after:at};
  return null;
}
/* the line after a photo question: the dish and the first things in it, from its own card */
function sign(k){
  const g=(k.ing||[]).slice(0,3).map(z=>z[0]),f=l=>{const t=v=>typeof v==='string'?v:v[l]||v.he||'';return t(k.n)+(g.length?': '+g.map(t).join(', '):'');};
  if(typeof k.n==='string')return f('he');const o={};LG.forEach(l=>{if(k.n[l])o[l]=f(l);});return o;
}
function extras(c){
  const r=rnd(W+c.id),out=[];
  (PLAN[c.id]||[]).forEach(z=>{const q=make(z[0],c.cards[z[1]],z[1],r);if(q)out.push(q);});
  const D=c.cards.map((k,i)=>[k,i]).filter(z=>z[0].t==='dish'&&!z[0].old&&!HOLD.test(H(z[0].n)));
  if(out.length<2&&D.length){
    const u=typeof UNIT!=='undefined'&&UNIT&&S.content.units.find(z=>z.id===UNIT),pool=(u?u.chapters:[c]).flatMap(z=>z.cards).filter(k=>photo(k)&&!k.old&&!HOLD.test(H(k.n)));
    const pic=mix(D.filter(z=>photo(z[0])),r)[0];
    if(pic){const n=H(pic[0].n),seen=[n],o=mix(pool,r).filter(k=>{const m=H(k.n);if(seen.includes(m)||(alike(n,m)&&!/פנקייק/.test(n)))return false;seen.push(m);return true;}).slice(0,3);
      if(o.length>=2)out.push({x:'pic',src:photo(pic[0]),q:'pic',o:[pic[0].n].concat(o.map(k=>k.n)),a:0,why:sign(pic[0]),after:pic[1]});}
    for(const z of mix(D,r)){if(out.length>=2)break;
      const st=z[0].steps||[],ord=st.length>=3&&st.length<=5&&st.every(s=>short(s,110));
      const q=(ord&&r()<.5?make('order',z[0],z[1],r):null)||make('match',z[0],z[1],r)||(ord?make('order',z[0],z[1],r):null);
      if(q)out.push(q);}
  }
  return out.slice(0,2);
}

/* ---------- where each question goes: after the card that teaches it, one question every two or three cards ---------- */
const STOP=new Set('של את על עם זה זו לא כן גם או אם מה מי איך כמה לפי כל אחרי לפני הוא היא הם יש אין רק עוד בין עד אל כי ואז ואת הכי שלנו שלכם אורח אורחת'.split(' '));
const words=s=>(String(s).replace(/["'׳״]/g,'').match(/[א-תa-zA-Z]{2,}|\d+/g)||[]).filter(w=>!STOP.has(w)).map(w=>w.length>4?w.replace(/^[והבלמשכ]/,'').slice(0,5):w);
const text=o=>o==null?'':typeof o==='string'?o:Array.isArray(o)?o.map(text).join(' '):typeof o==='object'?('he' in o?o.he:Object.keys(o).filter(k=>!/^(img|vid|th|e|t|src|note|a|sets|mode|color)$/.test(k)).map(k=>text(o[k])).join(' ')):'';
const AFTER={}; /* corrections made by eye: 'lomda/chapter' -> card number for each of the chapter's own questions */
function afterOf(c){
  const fix=AFTER[W+'/'+c.id];if(fix)return fix;
  const C=c.cards.map(k=>new Set(words(text(k)))),df={};C.forEach(s=>s.forEach(w=>df[w]=(df[w]||0)+1));
  return c.quiz.map(q=>{
    const w=new Map();const add=(s,k)=>words(text(s)).forEach(x=>w.set(x,Math.max(w.get(x)||0,k)));
    add(q.q,1);add(q.why,1.2);add(q.zoom||q.pics?'':q.o[q.a],2);
    let best=C.length-1,top=0;C.forEach((s,i)=>{let v=0;w.forEach((k,x)=>{if(s.has(x))v+=k/df[x];});if(v>=top&&v>0){top=v;best=i;}});return best;});
}
function plan(c){
  const nc=c.cards.length,af=afterOf(c),Q=c.quiz.map((q,i)=>Object.assign({},q,{base:i,after:af[i]})).concat(extras(c));
  let left=Q.slice().sort((a,b)=>a.after-b.after||(a.base??99)-(b.base??99)),seq=[],quiz=[],since=0;
  const put=q=>{left.splice(left.indexOf(q),1);seq.push({k:'q',n:quiz.length});quiz.push(q);since=0;};
  for(let i=0;i<nc;i++){
    seq.push({k:'c',n:i});since++;
    if(i===nc-1)break;
    const ready=left.filter(q=>q.after<=i),keep=c.quiz.length>=4?2:1;
    if(since>=2&&ready.length&&left.length>keep){
      /* never two of the special kinds in a row, when there is a choice */
      const last=quiz[quiz.length-1],pick=ready.find(q=>!(last&&last.x&&q.x))||ready[0];put(pick);
    }
  }
  while(left.length)put(left[0]);
  return {seq,quiz};
}

/* ---------- a chapter being read ---------- */
const sig=c=>c.cards.length+'.'+c.quiz.length+'.'+text(c.cards).length+'.'+text(c.quiz).length;
function prep(){
  const c=cur.c,p=plan(c);
  cur.src=c;cur.c=Object.assign({},c,{quiz:p.quiz});cur.seq=p.seq;cur.p=0;cur.own=p.quiz.length;
  cur.order=p.quiz.map(q=>shuffled(q.o.length));cur.ans=p.quiz.map(()=>null);cur.re=[];cur.sent=false;
  cur.order.forEach((o,i)=>{const q=p.quiz[i];if(q.x==='order'&&o.length>1&&o.every((v,j)=>v===j))o.reverse();});
}
function addRe(list){list.forEach(n=>{cur.seq.push({k:'q',n:cur.c.quiz.length});cur.c.quiz.push(Object.assign({},cur.c.quiz[n],{re:n}));cur.order.push(shuffled(cur.order[n].length));cur.ans.push(null);cur.re.push(n);});}
const okNow=n=>(cur.ans[n]&&cur.ans[n].ok)||cur.c.quiz.some((q,i)=>q.re===n&&cur.ans[i]&&cur.ans[i].ok);
const own=()=>[...Array(cur.own).keys()];
const wrong=()=>own().filter(n=>!okNow(n));
const first=()=>own().filter(n=>cur.ans[n]&&cur.ans[n].ok).length;
/* two out of three, also in a chapter that has only two questions of its own (Arnon, 25.12.2026) */
const need=t=>Math.max(1,Math.ceil(t*2/3));
const passed=()=>own().filter(okNow).length>=need(cur.own);

const KEYP=c=>(typeof UNIT!=='undefined'&&UNIT?UNIT+'/':'')+c.id;
function keep(){
  if(!cur||!cur.seq)return;const st=store(),k=KEYP(cur.src);st.pos=st.pos||{};
  if(cur.p<=0||cur.p>=cur.seq.length)delete st.pos[k];else st.pos[k]={g:sig(cur.src),p:cur.p,o:cur.order,a:cur.ans,re:cur.re};
  save(st);
}
const open0=open,draw0=draw,quiz0=quiz,wireQuiz0=wireQuiz,card0=card,finish0=finish,home0=home;
window.open=function(ci,quizOnly,inHub){
  open0(ci,false,inHub);
  const st=store(),s=st.pos&&st.pos[KEYP(cur.src)];
  if(s&&s.g===sig(cur.src)&&s.o.length===cur.own+s.re.length&&s.p<cur.seq.length+s.re.length){
    const me=cur;
    modal('🐣',X().resume(s.p+1),X().resumeP,[[X().go,()=>{if(cur!==me)return;addRe(s.re);cur.order=s.o;cur.ans=s.a;cur.p=s.p;draw();}],[X().over,()=>{const t=store();if(t.pos)delete t.pos[KEYP(me.src)];save(t);},1]]);
  }
};
/* a second tap that lands on a screen that has just changed is ignored: it skipped a card, or answered a question nobody read */
let quiet=0;const hush=()=>{quiet=performance.now()+400;};
window.addEventListener('click',e=>{if(e.isTrusted&&performance.now()<quiet){e.stopImmediatePropagation();e.preventDefault();}},true);
/* the phone's own back closes an open window together with the chapter under it */
window.addEventListener('popstate',()=>document.querySelectorAll('.modal,.lxcert').forEach(m=>m.remove()),true);
setTimeout(()=>{const l=$('s-load');if(l&&l.classList.contains('on')){const p=document.createElement('p');p.setAttribute('role','status');p.textContent=X().slow;l.querySelector('.center').appendChild(p);}},8000);
window.draw=function(){
  hush();
  if(!cur.seq)prep();
  const s=cur.seq[cur.p],nc=cur.c.cards.length;cur.tmp=null;cur.sel=null;
  cur.i=!s?nc+cur.c.quiz.length:s.k==='c'?s.n:nc+s.n;
  draw0();
  $('segs').innerHTML=cur.seq.map((_,k)=>'<i class="'+(k<=cur.p?'on':'')+'"></i>').join('');
  $('prev').disabled=cur.p===0;nav();
};
function nav(){
  const s=cur.seq[cur.p];if(!s)return;
  const last=cur.p===cur.seq.length-1,done=s.k==='c'||!!cur.ans[s.n];
  $('next').disabled=!done;
  const more=last&&done&&!cur.re.length&&wrong().length;
  $('next').textContent=last&&done?(more?X().fix:X().fin):X().next;
}
$('next').onclick=()=>{
  if(!cur||!cur.seq||cur.p>=cur.seq.length)return;
  if(cur.p===cur.seq.length-1&&!cur.re.length){const w=wrong();if(w.length)addRe(w);}
  cur.p++;if(cur.p===cur.seq.length)finish();draw();if(cur)keep();
};
$('prev').onclick=()=>{if(cur&&cur.p>0){cur.p--;draw();keep();}};

window.card=function(k,i){
  let h=card0(k,i);
  /* the trainee's own name in the sample sentence, instead of a made-up one */
  if(k.t==='say'&&W==='waiter'&&S.name&&!S.demo)h=h.replace(/אני נועה/g,'אני '+e_(String(S.name).split(' ')[0]));
  return h;
};

/* ---------- the question card ---------- */
function kick(qi){
  const q=cur.c.quiz[qi];if(q.re==null)return X().q(cur.seq.slice(0,cur.seq.findIndex(s=>s.k==='q'&&s.n===qi)+1).filter(s=>s.k==='q').length,cur.own);
  return X().re(cur.re.indexOf(q.re)+1,cur.re.length);
}
const mk=W==='bar'||W==='waiter'?'m2':'m',box=W==='host'?'card glass quiz':'card';
const why=(a,b,t)=>'<div class="why" role="status"><b>'+e_(a?X().good:b)+'</b>'+(t?tx(t):'')+'</div>';
window.quiz=function(qi){
  const q=cur.c.quiz[qi],a=cur.ans[qi],ord=cur.order[qi],K='<span class="kicker">'+e_(kick(qi))+'</span>';
  if(q.x==='order'){
    const pk=a?a.pick:(cur.tmp=cur.tmp||[]);
    let h='<div class="'+box+' lx">'+K+'<h2>'+e_(X().order)+'</h2><p class="lxp"><b>'+tx(q.h)+'</b> '+e_(X().orderP)+'</p><div class="opts'+(a?' lock':'')+'" id="opts">';
    (a?q.it.map((_,i)=>i):ord).forEach(o=>{const at=pk.indexOf(o);h+='<button class="opt'+(a?(a.ok||at===o?' ok':' no'):at>=0?' lxs':'')+'" data-o="'+o+'"'+(a?' disabled':'')+'><span class="'+mk+'">'+(a?o+1:at>=0?at+1:'')+'</span><span>'+tx(q.it[o])+'</span></button>';});
    return h+'</div>'+(a?why(a.ok,X().bad):'')+'</div>';
  }
  if(q.x==='match'){
    const pk=a?a.pick:(cur.tmp=cur.tmp||{}),R=ord;
    let h='<div class="'+box+' lx">'+K+'<h2>'+e_(X().match)+'</h2><p class="lxp"><b>'+tx(q.h)+'</b> '+e_(X().matchP)+'</p><div class="opts lxm'+(a?' lock':'')+'" id="opts">';
    if(a)q.p.forEach((p,i)=>{h+='<div class="opt lxr '+(pk[i]===i?'ok':'no')+'"><b>'+tx(p[0])+'</b><span>'+tx(p[1])+'</span></div>';});
    else{h+='<div>'+q.p.map((p,i)=>'<button class="opt'+(cur.sel===i?' lxs':'')+(pk[i]!=null?' lxd':'')+'" data-l="'+i+'">'+(pk[i]!=null?'<span class="'+mk+'">'+(i+1)+'</span>':'')+'<span>'+tx(p[0])+'</span></button>').join('')+'</div><div>'+
      R.map(j=>{const l=Object.keys(pk).find(z=>pk[z]===j);return '<button class="opt'+(l!=null?' lxd':'')+'" data-r="'+j+'">'+(l!=null?'<span class="'+mk+'">'+(+l+1)+'</span>':'')+'<span>'+tx(q.p[j][1])+'</span></button>';}).join('')+'</div>';}
    return h+'</div>'+(a?why(a.ok,X().badM):'')+'</div>';
  }
  if(q.x==='photos'){
    return '<div class="'+box+' lx">'+K+'<h2>'+e_(X().benedict)+'</h2><div class="opts lxg'+(a?' lock':'')+'" id="opts">'+ord.map((o,n)=>'<button class="opt'+(a?(o===q.a?' ok':o===a.pick?' no':''):'')+'" data-o="'+o+'"><img alt="'+(n+1)+'" src="img/d/'+q.o[o]+'.webp"></button>').join('')+'</div>'+(a?why(a.ok,U().almost,q.why):'')+'</div>';
  }
  let h;
  if(q.x==='pic'){const real=q.q;q.q=X().pic;h=quiz0(qi);q.q=real;h=h.replace('</h2>','</h2><img class="lxi" alt="" src="'+q.src+'">');}
  else h=quiz0(qi);
  return h.replace(/<span class="kicker">.*?<\/span>/,K).replace('<div class="why">','<div class="why" role="status">');
};
window.wireQuiz=function(qi){
  const q=cur.c.quiz[qi];if(cur.ans[qi]){nav();return;}
  const again=()=>{$('stage').innerHTML=quiz(qi);wireQuiz(qi);},set=a=>{cur.ans[qi]=a;cur.tmp=null;cur.sel=null;$('stage').innerHTML=quiz(qi);nav();keep();};
  if(q.x==='order'){$('opts').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const o=+b.dataset.o,t=cur.tmp,at=t.indexOf(o);if(at>=0)t.splice(at,1);else t.push(o);
    if(t.length===q.it.length)set({pick:t,ok:t.every((v,i)=>v===i||H(q.it[v])===H(q.it[i]))});else again();});return;}
  if(q.x==='match'){
    $('opts').querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const i=+b.dataset.l;if(cur.tmp[i]!=null)delete cur.tmp[i];cur.sel=i;again();});
    $('opts').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const j=+b.dataset.r,t=cur.tmp,old=Object.keys(t).find(z=>t[z]===j);if(cur.sel==null){if(old!=null){delete t[old];again();}return;}
      if(old!=null)delete t[old];t[cur.sel]=j;const f=q.p.findIndex((_,i)=>t[i]==null);cur.sel=f>=0?f:null;
      if(f<0)set({pick:Object.assign({},t),ok:q.p.every((_,i)=>t[i]===i)});else again();});
    if(cur.sel==null){const f=q.p.findIndex((_,i)=>cur.tmp[i]==null);if(f>=0){cur.sel=f;const b=$('opts').querySelector('[data-l="'+f+'"]');if(b)b.classList.add('lxs');}}
    return;}
  $('opts').querySelectorAll('.opt').forEach(b=>b.onclick=()=>set({pick:+b.dataset.o,ok:+b.dataset.o===q.a}));
};

/* ---------- the end of a chapter ---------- */
window.finish=function(){
  if(cur.sent)return;
  const B0=own().filter(n=>cur.c.quiz[n].base!=null),good=passed(),id=cur.c.id,tot=B0.length;
  const f=B0.filter(n=>cur.ans[n]&&cur.ans[n].ok).length,ok=Math.max(f,good&&first()<need(cur.own)?B0.filter(okNow).length:0);
  const mine={c:cur.c,ans:cur.ans};
  if(good&&!S.done[id])S.done[id]=[ok,tot];
  cur.c=Object.assign({},cur.src);cur.ans=[...Array(tot).keys()].map(i=>({ok:i<ok}));
  if(good)finish0();else if(typeof markDay==='function')markDay();
  cur.c=mine.c;cur.ans=mine.ans;cur.sent=good;
};
const CHICK='<svg class="lxc" viewBox="0 0 120 116" aria-hidden="true"><path d="M60 14c20 0 33 17 33 38 0 22-14 36-33 36S27 74 27 52c0-21 13-38 33-38z" fill="#F8BD15"/><path d="M55 14c-3-6 0-11 5-12 0 4 2 6 6 6-1 4-4 6-6 6z" fill="#F8BD15"/><circle cx="48" cy="44" r="4" fill="#462000"/><circle cx="72" cy="44" r="4" fill="#462000"/><circle cx="49.4" cy="42.6" r="1.2" fill="#fff"/><circle cx="73.4" cy="42.6" r="1.2" fill="#fff"/><path d="M53 51h14l-7 8z" fill="#D9701A"/><circle cx="40" cy="54" r="4.5" fill="#F3545B" opacity=".45"/><circle cx="80" cy="54" r="4.5" fill="#F3545B" opacity=".45"/><path d="M20 66l10 8 10-9 10 9 10-9 10 9 10-9 10 9 10-8c0 27-16 46-40 46S20 93 20 66z" fill="#FFFDF4" stroke="#75401C" stroke-width="2.5" stroke-linejoin="round"/></svg>';
function openList(){ /* every chapter that is open to this trainee */
  const C=S.content;return C.chapters.concat(...(C.units||[]).filter(u=>S.units&&S.units[u.id]==='open'&&!u.draft).map(u=>u.chapters||[]));}
const allDone=()=>{const a=openList();return a.length>0&&a.every(c=>S.done[c.id]);};
const LISTN=()=>cur.list||LIST();
function go(){const ch=LISTN(),n=ch.findIndex((c,i)=>i>cur.ci&&!S.done[c.id]);return n>=0?n:ch.findIndex(c=>!S.done[c.id]);}
window.endCard=function(){
  const o=first(),t=cur.own,disc='<div class="disc" aria-hidden="true">'+o+'/'+t+'</div>',cls=W==='host'?'card glass end':'card end';
  if(!passed())return '<div class="'+cls+' lxe">'+disc+'<h2>'+e_(X().near)+'</h2><p class="p">'+e_(X().score(o,t))+' '+e_(X().nearP)+'</p><div class="col"><button class="btn" id="e-again">'+e_(X().fix)+'</button><button class="btn ghost" id="e-home">'+e_(cur.hub&&X().parts||X().all)+'</button></div></div>';
  const n=go(),ch=LISTN(),all=!cur.hub&&allDone(),L3=cur.src.cards.filter(k=>k.t!=='hero'&&k.t!=='build'&&(k.h||k.n)).map(k=>k.h||k.n),pick=L3.length<=3?L3:[L3[0],L3[Math.floor(L3.length/2)],L3[L3.length-1]];
  return '<div class="'+cls+' lxe"><div class="lxt">'+CHICK+disc+'</div><h2>'+e_(o===t?X().perfect:X().done)+'</h2><p class="lxz">'+e_(all?X().bzA:X().bz[cur.ci%3])+'</p><p class="p">'+e_(X().score(o,t))+(o<t&&!wrong().length?' '+e_(X().fixed):'')+'</p>'+
    '<div class="lxl"><b>'+e_(X().learned)+'</b><ul>'+pick.map(z=>'<li>'+tx(z)+'</li>').join('')+'</ul></div><div class="col">'+
    (all?'<button class="btn" id="e-cert">'+e_(X().cert)+'</button>':n>=0?'<button class="btn" id="e-next">'+e_(X().toNext(typeof L==='function'?L(ch[n].n):ch[n].n))+'</button>':'')+
    '<button class="btn'+(all||n>=0?' ghost':'')+'" id="e-home">'+e_(cur.hub&&X().parts||X().all)+'</button></div></div>';
};
window.wireEnd=function(){
  const n=go(),hb=cur.hub;
  if($('e-next'))$('e-next').onclick=()=>open(n,false,hb);
  if($('e-again'))$('e-again').onclick=()=>{const w=wrong();cur.p=cur.seq.length;cur.re=[];addRe(w);draw();};
  if($('e-cert'))$('e-cert').onclick=cert;
  $('e-home').onclick=leave;
};

/* ---------- the certificate: only that the open chapters were read. The manager decides about the training itself ---------- */
function cert(){
  const st=store(),n=openList().length;if(!st.cert||st.cert.n!==n){st.cert={n:n,d:new Date().toLocaleDateString('en-GB',{timeZone:'Asia/Jerusalem'}).replace(/\//g,'.')};save(st);}
  const m=document.createElement('div');m.className='lxcert';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('data-noswipe','');
  m.innerHTML='<div class="in"><span class="lg" dir="ltr">BENEDICT</span>'+CHICK+'<h2>'+e_(X().certH)+'</h2><p class="nm">'+e_(S.name)+'</p><p>'+e_(X().certP)+tx(TITLE[W])+'</p><p class="dt" dir="ltr">'+e_(st.cert.d)+'</p><p class="ft">'+e_(X().certF)+'</p><button class="btn" type="button">'+e_(X().close)+'</button></div>';
  const shut=()=>{m.remove();document.removeEventListener('keydown',k);},k=e=>{if(e.key==='Escape')shut();};document.addEventListener('keydown',k);
  m.querySelector('button').onclick=shut;document.body.appendChild(m);m.querySelector('button').focus();
}
window.home=function(){
  home0();if(!allDone())return;
  const f=$('home').querySelector('.stuck')||$('home').querySelector('.foot');if(!f)return;
  const b=document.createElement('button');b.className='btn lxb';b.type='button';b.textContent=X().cert;b.onclick=cert;f.parentNode.insertBefore(b,f);
};
window.LX={plan,extras,passed,allDone,cert};

const css=document.createElement('style');css.textContent=`
.lxp{margin:0 0 12px;font:500 15px/1.45 var(--b-font);opacity:.85}.lxp b{display:block;font-weight:700}
.lx .opt.lxs{outline:2.5px solid var(--b-yellow);outline-offset:-1px}.lx .opt.lxd{opacity:.72}
.lx .opt .m,.lx .opt .m2{min-width:28px}
.lxm{display:grid!important;grid-template-columns:1fr 1.25fr;gap:10px;align-items:start}.lxm>div:not(.opt){display:grid;gap:8px}.lxm .opt{width:100%;min-height:52px;padding:8px 10px;font-size:15px;line-height:1.25;gap:8px;margin:0;overflow-wrap:anywhere}
.lxm.lock{grid-template-columns:1fr}.lxr{display:flex;justify-content:space-between;align-items:center;border-radius:14px}.lxr b{font-weight:700;max-width:45%}.lxr span{text-align:end}
.lxg{display:grid!important;grid-template-columns:1fr 1fr;gap:10px}.lxg .opt{padding:6px;margin:0;justify-content:center}.lxg img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px;display:block}
.lxi{display:block;width:100%;max-height:210px;object-fit:cover;border-radius:16px;margin:4px 0 14px;background:#fff6e8}
.lxt{display:flex;align-items:center;justify-content:center;gap:16px}.lxt .disc{margin:8px 0!important}.lxc{width:104px;height:auto;flex:none}
.lxz{font:700 17px/1.4 var(--b-font);margin:6px 0 2px}.lxl{text-align:start;margin:14px 0 4px;padding:12px 16px;border-radius:16px;background:rgba(248,189,21,.14)}.lxl b{font:700 14px var(--b-font)}.lxl ul{margin:6px 0 0;padding-inline-start:18px;font:500 15px/1.5 var(--b-font)}
.lxb{display:block;margin:22px auto 0}
.lxcert{position:fixed;inset:0;z-index:90;background:rgba(70,32,0,.72);display:grid;place-items:center;padding:18px;overflow:auto}
.lxcert .in{background:var(--b-paper);color:var(--b-deep);max-width:360px;width:100%;border-radius:22px;padding:26px 22px;text-align:center;box-shadow:inset 0 0 0 7px var(--b-paper),inset 0 0 0 9px var(--b-yellow);font:500 16px/1.5 var(--b-font)}
.lxcert .lg{font:400 24px var(--b-display);letter-spacing:.12em;color:var(--b-brown);display:block;margin-bottom:10px}.lxcert h2{font:800 28px/1.1 var(--b-font);color:var(--b-red);margin:8px 0}.lxcert .nm{font:800 26px/1.2 var(--b-font);margin:0 0 6px}.lxcert p{margin:4px 0}.lxcert .dt{font-weight:700}.lxcert .ft{font-size:14px;color:var(--b-brown);margin:12px 0 16px}
@media(prefers-reduced-motion:no-preference){.lxe .lxc,.lxcert .lxc{animation:lxh .7s cubic-bezier(.3,1.5,.5,1) both}@keyframes lxh{from{transform:translateY(18px) scale(.8);opacity:0}}}
`;document.head.appendChild(css);
})();
