/* Book tickets — webook (WBK) flow from the Nasr Club Benchmarking board (FigJam pDrp1xgLTIDjn9HLOjhBXQ, node 378:200),
   rebuilt in Al Nassr colours. Steps: bk (which team) → bks (seat map + quantity) → bkp (checkout) → bkok (confirmed). */
const BKCK='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const BKPT='<span class="bkpt" aria-hidden="true">'+I('star','','font-size:13px')+'</span>';
const BK=()=>S.bk||(S.bk={team:null,ok:false,how:true,sec:null,q:0,cart:null,pay:'apple',pts:false,agree:false,t0:0,zoom:1});
/* categories in Al Nassr colours; away block only for Al-Okhdood fans */
const BKC=()=>[
 {k:'vip',n:T('VIP','كبار الشخصيات'),p:250,c:'#FFDF00',ink:'#080D20'},
 {k:'c1',n:T('CAT 1','الفئة ١'),p:120,c:'#1746C7',ink:'#fff'},
 {k:'c2',n:T('CAT 2','الفئة ٢'),p:80,c:'#5279E8',ink:'#fff'},
 {k:'c3',n:T('CAT 3','الفئة ٣'),p:50,c:'#9BB0D9',ink:'#080D20'},
 {k:'aw',n:T('Away','الضيوف'),p:50,c:'#6B7894',ink:'#fff'}];
const bkCat=k=>BKC().find(c=>c.k===k);
/* sections around the pitch: [id, x, y, w, h, cat, soldOut] on a 340×300 map */
const BKS=[
 ['101',58,40,36,24,'c3'],['102',96,40,36,24,'c2'],['103',134,40,36,24,'c1'],['104',172,40,36,24,'c1'],['105',210,40,36,24,'c2',1],['106',248,40,36,24,'c3'],
 ['201',58,236,36,24,'c3'],['202',96,236,36,24,'c2'],['203',134,236,36,24,'vip'],['204',172,236,36,24,'vip'],['205',210,236,36,24,'c2'],['206',248,236,36,24,'c3',1],
 ['110',20,82,30,42,'c3'],['111',20,129,30,42,'c2'],['112',20,176,30,42,'c3'],
 ['210',290,82,30,42,'aw'],['211',290,129,30,42,'aw'],['212',290,176,30,42,'c3',1]];
const bkSec=id=>BKS.find(s=>s[0]===id);
const bkTot=()=>{const c=BK().cart;return c?bkCat(c.cat).p*c.q:0};
const bkPtsSar=()=>Math.min(typeof fbSar==='function'?fbSar(2350):94,bkTot());
const bkDue=()=>Math.max(0,bkTot()-(BK().pts?bkPtsSar():0));
const bkSar=v=>`SAR ${N(v)}`;

/* shared header: match · date · hold timer · close; 3-step progress */
function bkHd(step,timer){return `${sb()}<div class="bkhd"><div class="t"><b>${T('RSL 26/27 · Al Nassr vs Al-Okhdood','دوري روشن ٢٦/٢٧ · النصر ضد الأخدود')}</b><small>${T('Tue 23 Dec 2026 · 20:00 · Al-Awwal Park','الثلاثاء ٢٣ ديسمبر ٢٠٢٦ · ٨:٠٠ م · الأول بارك')}</small></div>
  ${timer?`<span class="bktm" title="${T('Seats held for you','المقاعد محجوزة لك')}"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16"/><circle class="p" cx="18" cy="18" r="16" data-bkring/></svg><b class="num" data-bkclk>10:00</b></span>`:''}
  <button class="icbtn tap" data-bkx aria-label="${T('Close','إغلاق')}">${I('close-circle','','font-size:22px')}</button></div>
  <div class="bkpr">${[1,2,3].map(i=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div>`}

/* 1 · which team do you support */
function bk(){const B=BK();
  const card=(k,crestHtml,name)=>`<button class="bkteam tap ${B.team===k?'on':''}" data-bkteam="${k}">${crestHtml}<b>${name}</b>${B.team===k?`<span class="ck">${I('check-circle','','font-size:20px')}</span>`:''}</button>`;
  return `<div class="bkw">${bkHd(1)}
  <div class="px bkb"><h2 class="bkh2">${T('Which team do you support?','أي فريق تشجّع؟')}</h2><p class="bksub">${T('We use this to seat you with your team’s fans.','نستخدم اختيارك عشان تجلس مع جماهير فريقك.')}</p>
   <div class="bkteams">${card('nas',crest(64),'Al Nassr')}${card('okh','<img src="img/al-okhdood.svg" width="64" height="64" alt="">','Al-Okhdood')}</div>
   <p class="bkwarn">${I('info-circle','','font-size:16px')}${T('You can’t change this later','ما تقدر تغيّر اختيارك بعدين')}</p>
   <label class="bkchk tap" data-bkok><span class="bx ${B.ok?'on':''}">${B.ok?BKCK:''}</span><span><b>${T('I understand','أفهم')}</b> ${T('that I can only book seats in my team’s sections.','إني أقدر أحجز بس في مدرجات فريقي.')}</span></label>
   ${B.team==='nas'?`<div class="bkperk">${I('crown','','font-size:16px')}<span>${T('Al Alami member · presale is open for you','عضو العالمي · الحجز المبكر مفتوح لك')}</span></div>`:''}
  </div>
  <div class="bkft"><button class="btn y full tap" data-bkgo="bks" ${B.team&&B.ok?'':'disabled'}>${T('Select tickets','اختر التذاكر')}</button></div></div>`}

/* 2 · seat map + quantity */
function bks(){const B=BK(),C=BKC(),aw=B.team==='okh';
  const ok=s=>!s[6]&&(aw?s[5]==='aw':s[5]!=='aw');
  const map=`<svg class="bkmap" viewBox="0 0 340 300" style="transform:scale(${B.zoom})" aria-label="${T('Al-Awwal Park seating map','خريطة مقاعد الأول بارك')}">
    <rect x="58" y="72" width="226" height="156" rx="6" class="pt"/>${Array.from({length:8},(_,i)=>i%2?'':`<rect x="${58+i*28.25}" y="72" width="28.25" height="156" class="mw"/>`).join('')}
    <g class="ln"><rect x="64" y="78" width="214" height="144" rx="2"/><line x1="171" y1="78" x2="171" y2="222"/><circle cx="171" cy="150" r="20"/><rect x="64" y="118" width="26" height="64"/><rect x="252" y="118" width="26" height="64"/></g>
    ${BKS.map(s=>{const c=bkCat(s[5]),can=ok(s),on=B.sec===s[0];return `<g class="sec ${can?'tap':'off'} ${on?'on':''}" ${can?`data-bksec="${s[0]}"`:''}><rect x="${s[1]}" y="${s[2]}" width="${s[3]}" height="${s[4]}" rx="4" fill="${c.c}" ${s[6]?'fill-opacity=".18"':''}/><text x="${s[1]+s[3]/2}" y="${s[2]+s[4]/2+3.5}" fill="${s[6]?'#6B7894':c.ink}">${s[0]}</text></g>`}).join('')}
  </svg>`;
  const pop=B.sec?(()=>{const s=bkSec(B.sec),c=bkCat(s[5]);return `<div class="bkpop"><div class="h"><b>${T('Section','قسم')} ${s[0]}</b><span class="num">${bkSar(c.p)}</span></div><div class="cat" style="--c:${c.c}">${c.n}${s[5]==='aw'?' · '+T('Away fans','جماهير الضيوف'):''}</div>
     <small>${T('Select quantity','اختر العدد')}</small><div class="qt"><button class="tap" data-bkq="-1" ${B.q<=0?'disabled':''}>${I('minus-circle','','font-size:22px')}</button><b class="num">${B.q}</b><button class="tap" data-bkq="1" ${B.q>=6?'disabled':''}>${I('add-circle','','font-size:22px')}</button></div>
     <div class="ac"><button class="btn o tap" data-bkcancel>${T('Cancel','إلغاء')}</button><button class="btn y tap" data-bkconf ${B.q?'':'disabled'}>${T('Confirm','تأكيد')}</button></div></div>`})():'';
  const how=B.how?`<div class="bkhow"><div class="h"><b>${T('How to select a seat','طريقة اختيار المقعد')}</b><button class="icbtn tap" data-bkhow aria-label="Close">${I('close-circle','','font-size:20px')}</button></div>
     ${[['magnifier-zoom-in',T('Zoom in or out to explore the seating map.','كبّر أو صغّر عشان تستكشف خريطة المقاعد.')],['move',T('Drag the map to move between sections.','اسحب الخريطة عشان تتنقل بين الأقسام.')],['cursor',T('Tap a section to choose your seats.','اضغط على القسم عشان تختار مقاعدك.')]].map(([i,t])=>`<div class="r">${I(i,'','font-size:22px')}<span>${t}</span></div>`).join('')}
     <button class="btn y full tap" data-bkhow>${T('Got it','تمام')}</button></div>`:'';
  return `<div class="bkw">${bkHd(2,1)}
  <div class="px bkb"><h2 class="bkh2 sm">${T('Select tickets','اختر التذاكر')}</h2>
   <div class="bkcats">${C.filter(c=>aw?c.k==='aw':c.k!=='aw').map(c=>`<span style="--c:${c.c}"><i></i>${c.n} · <b class="num">${N(c.p)}</b></span>`).join('')}</div>
   <div class="bkmapw"><small class="dz">${I('move','','font-size:14px')}${T('Drag to zoom','اسحب للتكبير')}</small><div class="mz">${map}</div>${pop}${how}
    <div class="zb"><button class="tap" data-bkzoom aria-label="Zoom">${I(B.zoom>1?'magnifier-zoom-out':'magnifier-zoom-in','','font-size:18px')}</button><button class="tap" data-bkhowon aria-label="Help">${I('info-circle','','font-size:18px')}</button></div></div>
   <p class="bkleg">${aw?T('Away fans sit in sections 210–211.','جماهير الضيوف في القسمين ٢١٠–٢١١.'):T('Faded sections are sold out.','الأقسام الباهتة نفدت.')}</p>
  </div>
  <div class="bkft bar2">${B.cart?`<div class="sum"><span>${B.cart.q} ${T(B.cart.q>1?'tickets':'ticket','تذاكر')} · ${T('Section','قسم')} ${B.cart.sec}</span><b class="num">${bkSar(bkTot())}</b></div>`:`<div class="sum mute"><span>${T('No tickets yet','ما اخترت تذاكر')}</span></div>`}
   <button class="btn y full tap" data-bkgo="bkp" ${B.cart?'':'disabled'}>${T('Next','التالي')}</button></div></div>`}

/* 3 · checkout */
function bkp(){const B=BK(),c=B.cart||{sec:'203',cat:'vip',q:2},cat=bkCat(c.cat),tot=bkTot(),due=bkDue(),sub=Math.round(due/1.15*100)/100,vat=Math.round((due-sub)*100)/100;
  const opt=(k,icon,t,s,tag)=>`<button class="bkpo tap ${B.pay===k?'on':''}" data-bkpay="${k}">${icon}<span><b>${t}</b>${s?`<small>${s}</small>`:''}</span>${tag?`<em>${tag}</em>`:''}<i class="rd"></i></button>`;
  return `<div class="bkw">${bkHd(3,1)}
  <div class="px bkb">
   <div class="bksumc"><span class="th" style="background-image:url('img/stadium-alawwal.jpg')"></span><span class="tx"><b>${c.q} ${T(c.q>1?'tickets':'ticket','تذاكر')} · ${cat.n}</b><small>${T('Section','قسم')} ${c.sec} · ${T('Gate B','البوابة B')}</small></span><b class="num">${bkSar(tot)}</b></div>
   <h3 class="bkh3">${T('Pay with','ادفع بـ')}</h3>
   <div class="bkcard">
    ${opt('sahl','<span class="bksahl" style="background-image:url(\'img/players-art/7.png\')"><img src="img/sahl-logo-white.png" alt=""></span>',T('Sahl Al Nassr Visa','بطاقة سهل النصر فيزا'),'•••• 4821',T('2× points','نقاط ×٢'))}
    ${opt('apple',`<span class="bkap">${I('apple','','font-size:15px')}Pay</span>`,'Apple Pay')}
    ${opt('card',`<span class="bkic">${I('card','','font-size:20px')}</span>`,T('Debit or credit card','بطاقة مدى أو ائتمانية'),'Visa · Mastercard · mada')}
   </div>
   <h3 class="bkh3">${T('Nassr Club','نادي النصر')}</h3>
   <div class="bkcard">
    <button class="bktg tap" data-bkpts><span class="bkic">${BKPT}</span><span><b>${T('Use my points','استخدم نقاطي')}</b><small>${T('2,350 points available · worth SAR 94','٢٬٣٥٠ نقطة متاحة · قيمتها ٩٤ ريال')}</small></span><i class="sw ${B.pts?'on':''}"></i></button>
    <div class="bktg"><span class="bkic">${I('ticket-sale','','font-size:20px')}</span><span><b>${T('Promo code','كود الخصم')}</b><small>${T('Add a promo code','أضف كود خصم')}</small></span><button class="btn o tap bksm">${T('Add','أضف')}</button></div>
   </div>
   <h3 class="bkh3">${T('Price details','تفاصيل السعر')}</h3>
   <div class="bkcard bkpd"><div><span>${T('Tickets','التذاكر')} (${c.q} × ${N(cat.p)})</span><span class="num">${bkSar(tot)}</span></div>
    ${B.pts?`<div class="g"><span>${T('Nassr Club points','نقاط نادي النصر')}</span><span class="num">− ${bkSar(bkPtsSar())}</span></div>`:''}
    <div><span>${T('Subtotal','المجموع الفرعي')}</span><span class="num">SAR ${sub.toFixed(2)}</span></div><div><span>${T('VAT 15%','ضريبة ١٥٪')}</span><span class="num">SAR ${vat.toFixed(2)}</span></div>
    <div class="tot"><span>${T('Total','الإجمالي')} <small>${T('VAT included','شامل الضريبة')}</small></span><b class="num">${bkSar(due)}</b></div></div>
   <label class="bkchk tap" data-bkagree><span class="bx ${B.agree?'on':''}">${B.agree?BKCK:''}</span><span>${T('I agree that reselling a ticket outside webook.com is not allowed. The account may be banned and the ticket cancelled with no refund.','أوافق إن إعادة بيع التذكرة خارج webook.com ممنوعة، وممكن يتوقف الحساب وتلغى التذكرة بدون استرداد.')}</span></label>
  </div>
  <div class="bkft"><button class="btn y full tap" data-bkbuy ${B.agree?'':'disabled'}>${B.pay==='apple'?`${T('Pay with','ادفع بـ')} ${I('apple','','font-size:17px')}Pay`:T(`Pay ${bkSar(due)}`,`ادفع ${N(due)} ريال`)}</button>
   <small class="bkterms">${T('By continuing you agree to the','بالمتابعة توافق على')} <u>${T('Terms and conditions','الشروط والأحكام')}</u> ${T('and','و')} <u>${T('Privacy policy','سياسة الخصوصية')}</u> · ${T('Powered by webook.com','بواسطة webook.com')}</small></div></div>`}

/* 4 · confirmed — matches Figma 8VeMZX5BI04JHErekFu40N node 16020:5793 (webook confirmation), in Nassr colours */
function bkok(){const B=BK(),c=B.cart||{sec:'203',cat:'vip',q:2},cat=bkCat(c.cat),seats=Array.from({length:c.q},(_,i)=>9+i),tot=bkTot(),due=bkDue(),sub=Math.round(due/1.15*100)/100,vat=Math.round((due-sub)*100)/100;
  const st=c.q>1?seats[0]+'–'+seats[seats.length-1]:seats[0];
  const sar=v=>`<span class="bkcur">SAR</span> ${typeof v==='number'&&v%1?v.toFixed(2):N(v)}`;
  return `<div class="bkw bkc"><div class="bkchd">${sb()}<div class="rw"><button class="bkcx tap" data-bkend="home" aria-label="${T('Close','إغلاق')}"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button><b class="ttl">${T('Booking confirmation','تأكيد الحجز')}</b><span class="sp"></span></div></div>
  <div class="px bkcb">
   <span class="bkcok">${BKCK.replace('width="14" height="14"','width="34" height="34"')}</span>
   <h2 class="bkch">${T('Your booking is confirmed','تم تأكيد حجزك')}</h2>
   <p class="bkcp">${T('A confirmation email with your booking details has been sent to sara@gmail.com','أرسلنا إيميل التأكيد مع تفاصيل الحجز إلى sara@gmail.com')}</p>
   <h3 class="bkch3">${T('Booking details','تفاصيل الحجز')}</h3>
   <p class="bkcp">${T('Order #WBK-9056-3318','الطلب #WBK-9056-3318')}</p>
   <div class="bkcc ${B.det?'open':''}">
    <div class="ev"><span class="th" style="background-image:url('img/stadium-alawwal.jpg')">${crest(26)}</span><span><b>${T('Al Nassr vs Al-Okhdood','النصر ضد الأخدود')}</b><small>${T('Roshn Saudi League · Round 14','دوري روشن · الجولة ١٤')}</small></span></div>
    <div class="kv"><small>${T('Date and time','التاريخ والوقت')}</small><span>${T('23 Dec 2026 | 20:00 · Al-Awwal Park','٢٣ ديسمبر ٢٠٢٦ | ٨:٠٠ م · الأول بارك')}</span></div>
    <small class="lbl">${T('Tickets','التذاكر')} (${c.q})</small>
    <div class="tl"><span class="q">${c.q} ×</span><span class="tg" style="--c:${cat.c};--k:${cat.ink}">${cat.n}</span><span class="nm">${T('Section','قسم')} ${c.sec}</span><span class="pr">${sar(tot)}</span></div>
    <div class="ex">
     <hr>
     <small class="lbl">${T('Seats','المقاعد')}</small>
     <div class="kl"><span>${T('Gate','البوابة')} B · ${T('Row','الصف')} F · ${T(c.q>1?'Seats':'Seat','المقاعد')} ${st}</span></div>
     <div class="kl"><span>${T('Subtotal','المجموع الفرعي')}</span><span>${sar(sub)}</span></div>
     <div class="kl"><span>${T('VAT 15%','ضريبة ١٥٪')}</span><span>${sar(vat)}</span></div>
     <div class="kl"><span>${T('Paid with','الدفع')}</span><span>${B.pay==='sahl'?T('Sahl Visa •••• 4821','سهل فيزا •••• ٤٨٢١'):B.pay==='apple'?'Apple Pay':T('Card','بطاقة')}</span></div>
    </div>
    <hr>
    <div class="ch">${B.pts?`<span class="on">${BKPT}${T('Nassr points','نقاط النصر')} <em>− ${sar(bkPtsSar())}</em></span>`:`<span>${BKPT}${T('Nassr points','نقاط النصر')}</span>`}<span>${T('Promo code','كود الخصم')}</span><span>${T('+200 at the gate','+٢٠٠ عند البوابة')}</span></div>
    <hr class="ds">
    <div class="tt"><span>${T('Total','الإجمالي')} <small>${T('Include VAT','شامل الضريبة')}</small></span><b>${sar(due)}</b></div>
    <button class="sd tap" data-bkdet>${B.det?T('Hide details','إخفاء التفاصيل'):T('Show details','عرض التفاصيل')} <svg class="bkcv" viewBox="0 0 24 24" width="14" height="14"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
   </div>
   <div class="bkcl">
    <button class="tap" data-bktoast="send"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13"/></svg><u>${T('Send tickets to friends','أرسل التذاكر لأصحابك')}</u></button>
    <button class="tap" data-bktoast="share"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="4.5" y="4.5" width="15" height="15" rx="1.5"/><path d="M8.5 9.5h7M8.5 13h7M8.5 16.5h4"/></svg><u>${T('Share booking details','شارك تفاصيل الحجز')}</u></button>
    <button class="tap" data-bktoast="cal"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="4.5" y="5.5" width="15" height="14" rx="1.5"/><path d="M4.5 9.5h15M8 3.5v3M16 3.5v3"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01M16 16.5h.01" stroke-width="2.2"/></svg><u>${T('Add to calendar','أضف للتقويم')}</u></button>
   </div>
  </div>
  <div class="bkft bkcf"><small>${T('By continuing you agree to the','بالمتابعة توافق على')} <u>${T('terms and conditions','الشروط والأحكام')}</u></small><button class="btn y full tap" data-bkend="tickets">${T('View tickets','عرض التذاكر')}</button></div></div>`}

Object.assign(R,{bk,bks,bkp,bkok});
function bkToast(m){let t=document.querySelector('#live .bktst');if(!t){t=document.createElement('div');t.className='bktst';document.querySelector('#live .scr').appendChild(t)}t.innerHTML=BKCK+m;t.classList.remove('on');void t.offsetWidth;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2200)}
const bkRefresh=()=>{const s=document.querySelector('#live .scroll');if(s){const y=s.scrollTop;s.innerHTML=R[S.screen]();s.scrollTop=y;bkClock()}};
function bkGo(k){hist.push(S.screen);S.screen=k;renderStudio();const s=document.querySelector('#live .scroll');if(s)s.scrollTop=0;bkClock()}
/* seat hold: 10 minutes from the seat step */
let bkT=null;function bkClock(){clearInterval(bkT);const B=BK();if(!B.t0)return;const tick=()=>{const el=document.querySelector('#live [data-bkclk]');if(!el)return clearInterval(bkT);
  const left=Math.max(0,600-Math.floor((Date.now()-B.t0)/1000));el.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;
  const r=document.querySelector('#live [data-bkring]');if(r)r.style.strokeDashoffset=(100.5*(1-left/600)).toFixed(1)};tick();bkT=setInterval(tick,1000)}
document.addEventListener('click',e=>{const q=s=>e.target.closest&&e.target.closest(s);
  /* entry: every "Buy tickets" button */
  const g=q('#live [data-go="bk"]');if(g){e.preventDefault();e.stopPropagation();S.bk=null;return bkGo('bk')}
  const t=q('#live [data-bkteam],#live [data-bkok],#live [data-bkgo],#live [data-bkx],#live [data-bksec],#live [data-bkq],#live [data-bkcancel],#live [data-bkconf],#live [data-bkhow],#live [data-bkhowon],#live [data-bkzoom],#live [data-bkpay],#live [data-bkpts],#live [data-bkagree],#live [data-bkbuy],#live [data-bkend],#live [data-bktoast],#live [data-bkdet]');
  if(!t)return;e.preventDefault();e.stopPropagation();const B=BK(),d=t.dataset;if(t.disabled)return;
  if(d.bkteam){if(B.team!==d.bkteam){B.team=d.bkteam;B.sec=null;B.cart=null;B.q=0}return bkRefresh()}
  if(d.bkok!=null){B.ok=!B.ok;return bkRefresh()}
  if(d.bkgo){if(d.bkgo==='bks'&&!B.t0)B.t0=Date.now();return bkGo(d.bkgo)}
  if(d.bkx!=null){clearInterval(bkT);while(['bk','bks','bkp'].includes(hist[hist.length-1]))hist.pop();S.screen=hist.pop()||'home';return renderStudio()}
  if(d.bksec){B.sec=d.bksec;B.q=B.cart&&B.cart.sec===d.bksec?B.cart.q:2;B.how=false;return bkRefresh()}
  if(d.bkq){B.q=Math.max(0,Math.min(6,B.q+ +d.bkq));return bkRefresh()}
  if(d.bkcancel!=null){B.sec=null;return bkRefresh()}
  if(d.bkconf!=null){const s=bkSec(B.sec);B.cart={sec:s[0],cat:s[5],q:B.q};B.sec=null;return bkRefresh()}
  if(d.bkhow!=null){B.how=false;return bkRefresh()}
  if(d.bkhowon!=null){B.how=true;B.sec=null;return bkRefresh()}
  if(d.bkzoom!=null){B.zoom=B.zoom>1?1:1.45;return bkRefresh()}
  if(d.bkpay){B.pay=d.bkpay;return bkRefresh()}
  if(d.bkpts!=null){B.pts=!B.pts;return bkRefresh()}
  if(d.bkagree!=null){B.agree=!B.agree;return bkRefresh()}
  if(d.bkbuy!=null){t.innerHTML=`<i class="spn"></i>${T('Paying…','جاري الدفع…')}`;t.disabled=true;clearInterval(bkT);return setTimeout(()=>{while(['bk','bks','bkp'].includes(hist[hist.length-1]))hist.pop();S.screen='bkok';renderStudio()},1200)}
  if(d.bkdet!=null){B.det=!B.det;return bkRefresh()}
  if(d.bktoast){const m={wallet:T('Added to Apple Wallet','أُضيفت إلى Apple Wallet'),cal:T('Added to your calendar','أُضيفت للتقويم'),send:T('Pick a friend from your contacts','اختر صديق من جهات الاتصال'),share:T('Share sheet opened','فتحنا المشاركة'),dir:T('Opening Maps…','نفتح الخرائط…')}[d.bktoast];return bkToast(m)}
  if(d.bkend){S.bk=null;S.screen=d.bkend;renderStudio();const s=document.querySelector('#live .scroll');if(s)s.scrollTop=0}
},true);
if(['bk','bks','bkp','bkok'].includes(S.screen))renderStudio();
/* confirmation header: show "Booking confirmation" once the big title scrolls under the bar */
document.addEventListener('scroll',e=>{const sc=e.target;if(!sc.classList||!sc.classList.contains('scroll'))return;const w=sc.querySelector(':scope>.bkc');if(!w)return;const h=w.querySelector('.bkch'),bar=w.querySelector('.bkchd');if(!h||!bar)return;
  w.classList.toggle('scd',h.getBoundingClientRect().bottom<bar.getBoundingClientRect().bottom+4)},true);
