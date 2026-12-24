/* =====================================================================
   MONTHLY FAN BENEFITS — complimentary monthly allowance inside Nassr Club
   Loaded after app.js: reuses S, T, I, CH, N, sb, back, crest, stripes, R, SCREENS, NOTES, hist, renderStudio.
   Screens: fb (overview) · fbd (benefit detail + redeem sheet) · fbtop (top up) · fbren (monthly renewal)
   Model: complimentary allowance resets on the 1st (yellow) · extras bought with money or points (blue),
          valid 90 days, used after the free ones and never reset by renewal.
   Partner names and marks are PLACEHOLDERS until the club confirms its partners.
   ===================================================================== */

const FBM_=[['December','ديسمبر'],['January','يناير'],['February','فبراير']],FBR_=[['1 Jan','١ يناير'],['1 Feb','١ فبراير'],['1 Mar','١ مارس']];
const fbM=m=>T(...FBM_[m]),fbR=m=>T(...FBR_[m]);
const FBD=[15,31,28]; /* days to renewal (today = 17 Dec) */
const FB=()=>S.fb||(S.fb={m:0,used:{cof:1,uber:1,stay:0,din:2,shop:1,mer:0,md:0},extra:{},sel:'cof',f:'all',
  tk:null,tp:1,tm:'pay',pts:2350,saved:64,rs:'show',last:null,renewed:0});

/* benefits — real Riyadh places (offers are illustrative until the club signs partners) */
const FBL=()=>[
 {k:'cof',off:T('Free','مجانًا'),cat:'food',p:T('Half Million','هاف مليون'),pm:'½M',qc:'HM',pc:'#1E1E1E',img:'img/partners/halfmillion.jpg',i:'cup-hot',t:T('2 free coffees','قهوتين مجانًا'),u:T('coffee','قهوة'),us:T('coffees','قهوة'),
  v:T('Any regular hot or iced drink','أي مشروب عادي حار أو بارد'),val:22,how:'qr',of:2,price:12,
  where:[[T('Half Million · Tahlia Street','هاف مليون · شارع التحلية'),'3.4 km',[24.7003,46.6820]],[T('Half Million · Boulevard City','هاف مليون · بوليفارد سيتي'),'11 km',[24.7686,46.6005]],[T('All Half Million branches in Riyadh','كل فروع هاف مليون بالرياض'),'']],
  cond:[T('One drink per visit','مشروب واحد لكل زيارة'),T('In-store only, not delivery apps','داخل الفرع فقط، مو تطبيقات التوصيل'),T('Extra shots and milk options are paid','الإضافات مدفوعة')],
  ok:T('Enjoy your coffee','بالعافية على قهوتك')},
 {k:'uber',off:T('25% off','خصم ٢٥٪'),ol:T('Open Uber','افتح أوبر'),oi:'map-point',cat:'ride',p:'Uber',pm:'Uber',pc:'#000000',logo:'img/partners/uber.svg',inv:1,i:'map-point',t:T('25% off 2 rides','خصم ٢٥٪ على مشوارين'),u:T('ride','مشوار'),us:T('rides','مشاوير'),
  v:T('Up to SAR 30 off each ride in Riyadh','حتى ٣٠ ريال خصم لكل مشوار بالرياض'),val:30,how:'code',code:'NASSR25RYD',of:2,price:10,
  where:[[T('Any Uber ride in Riyadh','أي مشوار أوبر بالرياض'),''],[T('Matchday drop-off · Al-Awwal Park','التوصيل يوم المباراة · الأول بارك'),'',[24.7225,46.6235]]],
  cond:[T('Add the code in the Uber app before you book','أضف الكود في تطبيق أوبر قبل الطلب'),T('UberX and Comfort only','UberX وComfort فقط'),T('One code per ride','كود واحد لكل مشوار')],
  ok:T('Code added to Uber','تمت إضافة الكود في أوبر')},
 {k:'stay',off:T('20% off','خصم ٢٠٪'),ol:T('Book your stay','احجز إقامتك'),oi:'calendar',cat:'stay',feat:1,p:T('Four Seasons Hotel Riyadh','فندق فورسيزونز الرياض'),pm:'FS',qc:'FS',pc:'#2A2620',logo:'img/partners/fourseasons-tree.svg',inv:1,img:'img/partners/kingdom-centre.jpg',i:'sun',t:T('20% off a weekend staycation','خصم ٢٠٪ على إقامة نهاية الأسبوع'),u:T('staycation','إقامة'),us:T('staycations','إقامات'),
  v:T('Best available rate, Thu–Sat, up to 2 nights','أفضل سعر متاح، الخميس–السبت، حتى ليلتين'),val:T('Up to SAR 600','حتى ٦٠٠ ريال'),how:'code',code:'FSNASSR20',of:1,price:60,
  where:[[T('Four Seasons Hotel Riyadh · Kingdom Centre','فورسيزونز الرياض · برج المملكة'),'7.9 km',[24.7114,46.6744]]],
  cond:[T('Book through the hotel website with your code','احجز من موقع الفندق بالكود'),T('Subject to availability','حسب التوفر'),T('Not valid during Riyadh Season peak dates','ما يشمل ذروة موسم الرياض')],
  ok:T('Staycation booked','تم حجز الإقامة')},
 {k:'din',off:T('30% off','خصم ٣٠٪'),cat:'food',p:T('Kudu','كودو'),pm:'K',qc:'KD',pc:'#14295C',logo:'img/partners/kudu-logo.svg',wm:'img/partners/kudu-wordmark-white.png',wmc:'img/partners/kudu-wordmark-color.png',img:'img/partners/kudu.jpg',i:'chef-hat',t:T('30% off 2 meals','خصم ٣٠٪ على وجبتين'),u:T('meal','وجبة'),us:T('meals','وجبات'),
  v:T('Any combo meal, dine-in or takeaway','أي وجبة كومبو، داخل المطعم أو سفري'),val:12,how:'qr',of:2,price:8,
  where:[[T('Kudu · Olaya Street','كودو · شارع العليا'),'2.6 km',[24.6935,46.6867]],[T('Kudu · King Fahd Road','كودو · طريق الملك فهد'),'4.1 km',[24.7300,46.6440]],[T('All Kudu branches in Riyadh','كل فروع كودو بالرياض'),'']],
  cond:[T('One meal per visit','وجبة وحدة لكل زيارة'),T('Not with other offers','ما ينضاف مع عروض ثانية')],
  ok:T('Enjoy your meal','بالعافية')},
 {k:'shop',off:T('SAR 50 off','خصم ٥٠ ريال'),cat:'shop',p:T('Granada Center','غرناطة سنتر'),pm:'GC',qc:'GC',pc:'#6E5536',img:'img/partners/granada.jpg',i:'bag-4',t:T('SAR 50 off shopping','خصم ٥٠ ريال على التسوق'),u:T('voucher','قسيمة'),us:T('vouchers','قسائم'),
  v:T('When you spend SAR 300 or more','عند الشراء بـ٣٠٠ ريال أو أكثر'),val:50,how:'qr',of:1,price:25,
  where:[[T('Granada Center · Eastern Ring Road','غرناطة سنتر · الطريق الدائري الشرقي'),'9.6 km',[24.7828,46.7262]],[T('Show at the customer service desk','اعرضه في مكتب خدمة العملاء'),'']],
  cond:[T('Participating stores only','المتاجر المشاركة فقط'),T('One voucher per receipt','قسيمة وحدة لكل فاتورة')],
  ok:T('Voucher applied','تم تطبيق القسيمة')},
 {k:'mer',off:T('20% off','خصم ٢٠٪'),ol:T('Open the store','افتح المتجر'),oi:'bag-4',cat:'shop',p:T('Al Nassr Store','متجر النصر'),pm:'',qc:'AN',pc:'#FFDF00',crest:1,img:'img/kit-home-front.jpg',i:'t-shirt',t:T('20% off official merchandise','خصم ٢٠٪ على المنتجات الرسمية'),u:T('discount','خصم'),us:T('discounts','خصومات'),
  v:T('One order, up to SAR 1,000','طلب واحد حتى ١٬٠٠٠ ريال'),val:T('20%','٢٠٪'),how:'code',code:'NSR20-K7Q4-MX',of:1,price:15,
  where:[[T('Official store online','المتجر الرسمي أونلاين'),''],[T('Club store · Al-Awwal Park','متجر النادي · الأول بارك'),'8.4 km',[24.7225,46.6235]]],
  cond:[T('Kits, training wear and accessories','الأطقم وملابس التدريب والإكسسوارات'),T('Not with other discount codes','ما ينضاف مع أكواد خصم ثانية'),T('Personalisation is paid in full','الطباعة مدفوعة بالكامل')],
  ok:T('Discount applied to your order','تم تطبيق الخصم على طلبك')},
 {k:'md',off:T('Free drink','مشروب مجاني'),cat:'match',p:T('Al-Awwal Park','الأول بارك'),pm:'AP',qc:'AP',pc:'#1746C7',img:'img/stadium-alawwal.jpg',i:'cup-paper',t:T('Matchday food & drink','أكل ومشروب يوم المباراة'),u:T('matchday treat','عرض يوم المباراة'),us:T('matchday treats','عروض يوم المباراة'),
  v:T('Free drink with any meal at the stadium','مشروب مجاني مع أي وجبة بالملعب'),val:15,how:'qr',of:2,price:15,match:1,
  where:[[T('All food kiosks · Al-Awwal Park','كل أكشاك الأكل · الأول بارك'),'',[24.7225,46.6235]],[T('Next home match · Tue 23 Dec','المباراة القادمة · الثلاثاء ٢٣ ديسمبر'),'']],
  cond:[T('Home matchdays only, from gates open','أيام المباريات على أرضنا فقط من فتح البوابات'),T('One per transaction','وحدة لكل عملية')],
  ok:T('Enjoy the match','استمتع بالمباراة')}];
const fbB=k=>FBL().find(b=>b.k===k)||FBL()[0];
const fbFree=k=>Math.max(0,fbB(k).of-(FB().used[k]||0));
const fbX=k=>FB().extra[k]||0;
const fbLeft=k=>fbFree(k)+fbX(k);
const fbSt=k=>fbLeft(k)===0?'out':(FB().used[k]||0)>0?'part':'new';
const fbTot=()=>FBL().reduce((a,b)=>a+b.of,0);
const fbFreeTot=()=>FBL().reduce((a,b)=>a+fbFree(b.k),0);
const fbXTot=()=>FBL().reduce((a,b)=>a+fbX(b.k),0);
const fbSegs=()=>{const f=fbFreeTot();return Array.from({length:fbTot()},(_,i)=>`<i class="${i<f?'on':''}"></i>`).join('')};
const fbUnit=(b,n)=>n===1?b.u:b.us;
const fbStL=s=>({new:T('Available','متاح'),part:T('Partly used','مستخدم جزئيًا'),out:T('Used up','مستخدم بالكامل')}[s]);
const fbVal=b=>typeof b.val==='number'?`SAR ${b.val}`:b.val;

/* partner mark (placeholder brand tile) */
/* partner photos: preload once at start; until a photo is ready its box shimmers (data-ld), then fades in */
const FBIMG=new Set();
const fbBg=src=>` data-fbimg="${src}"${FBIMG.has(src)?'':' data-ld'}`;
const fbLogo=(b,s=44)=>b.logo?`<span class="fblg im ${b.inv?'inv':''}" style="--s:${s}px;--pc:${b.pc}"><img src="${b.logo}" alt="${b.p}"></span>`:b.crest?`<span class="fblg cr" style="--s:${s}px;--pc:${b.pc}">${crest(Math.round(s*.66))}</span>`
  :`<span class="fblg" style="--s:${s}px;--pc:${b.pc}"><b>${b.pm}</b></span>`;
const fbThumb=b=>fbLogo(b,56); /* list rows: logo only, no photo (user 2026-12-20) */
/* allowance pips: yellow = complimentary left, hollow = used, blue = extra */
const fbPips=(k,big)=>{const b=fbB(k),u=FB().used[k]||0;if(b.of+fbX(k)<2)return '';/* a single pill says nothing the count doesn't */
  return `<span class="fbpp ${big?'big':''}">${Array.from({length:b.of},(_,i)=>`<i class="${i<b.of-u?'on':'used'}"></i>`).join('')}${Array.from({length:fbX(k)},()=>`<i class="x"></i>`).join('')}</span>`};
const fbLeftTx=k=>{const b=fbB(k),f=fbFree(k);return `${f} ${T('of','من')} ${b.of} ${T('left','متبقي')}`};

/* ---------------- entry points (Nassr Club hub + Rewards) ---------------- */
const fbPerks=()=>`<div class="px fbperk"><small>${I('crown','','font-size:14px')}${T('Always on with Al Alami','دائمًا مع العالمي')}</small><div>${[['ticket',T('Early tickets','تذاكر مبكرة')],['sale',T('10% off shop','خصم ١٠٪')],['hand-stars',T('Events','فعاليات')]].map(([i,l])=>`<span>${I(i,'','font-size:18px')}${l}</span>`).join('')}</div></div>`;
window.fbHub=function(){const m=FB().m,L=FBL(),ord=[...L.filter(b=>fbSt(b.k)!=='out'),...L.filter(b=>fbSt(b.k)==='out')];
  return `<div class="lysh"><div><h3>${T('Your rewards','مكافآتك')}</h3><small class="qmeta">${fbFreeTot()} ${T(`of ${fbTot()} free left · renews ${fbR(m)}`,`من ${fbTot()} مجانية · تتجدد ${fbR(m)}`)}</small></div><a class="tap lyar" aria-label="See all" data-go="fb">${CH('r',20)}</a></div>
  <div class="fbrail" data-kx="fbrail">${ord.map(b=>fbGc(b)).join('')}<button class="fbrall tap" data-go="fb">${CH('r',22)}<span>${T('See all','عرض الكل')}</span></button></div>`};
window.fbRewards=function(){const m=FB().m;
  return `<div class="lysh"><div><small>${T('Free every month · renews','مجانًا كل شهر · تتجدد')} ${fbR(m)}</small><h3>${T('Your rewards','مكافآتك')}</h3></div><a class="tap lyar" aria-label="See all" data-go="fb">${CH('r',20)}</a></div>
  <div class="px fbrw">${FBL().slice(0,3).map(b=>`<button class="tap ${fbSt(b.k)}" data-fbk="${b.k}" data-go="fbd">${b.img?`<span class="fbrp"${fbBg(b.img)} style="background-image:url('${b.img}')"></span>`:`<span class="fbrp lg" style="--pc:${b.pc}">${fbLogo(b,40)}</span>`}<span class="pl">${fbLogo(b,18)}${b.p}</span><b>${b.t}</b><small>${fbLeftTx(b.k)}</small>${fbPips(b.k)}</button>`).join('')}</div>
  <div class="lysh"><div><small>${T('Always on · no limits','دائمًا · بدون حد')}</small><h3>${T('Al Alami perks','مزايا العالمي')}</h3></div></div>
  <div class="px"><div class="fbsil">${[['ticket',T('Early ticket access','حجز مبكر للتذاكر'),T('Book 24 h before general sale','احجز قبل البيع العام بـ٢٤ ساعة')],['sale',T('10% off in the shop','خصم ١٠٪ بالمتجر'),T('Every order, all year','كل طلب، طول السنة')],['hand-stars',T('Exclusive events','فعاليات حصرية'),T('Members’ nights and open training','ليالي الأعضاء والتمارين المفتوحة')]].map(([i,t,d])=>`<div>${I(i,'','font-size:22px')}<span><b>${t}</b><small>${d}</small></span></div>`).join('')}
    <p>${T('Reach Najd Knight to add walk-out draws, meet the players and VIP upgrades.','وصّل لفارس نجد وتنضاف سحوبات النزول للملعب ومقابلة اللاعبين وترقيات VIP.')}</p></div></div>`};

/* ---------------- 2 · overview ---------------- */
function fbCard(b){const s=fbSt(b.k),x=fbX(b.k);
  return `<button class="fbc tap ${s}" data-fbk="${b.k}" data-go="fbd">
    ${fbThumb(b)}
    <span class="tx"><b>${b.t}</b><em>${b.v}</em>
      <span class="ft"><span class="lt">${fbLeftTx(b.k)}</span>${x?`<span class="fbx">+${x} ${T('extra','إضافي')}</span>`:''}${s==='out'?'':`<span class="fbst ${s}">${fbStL(s)}</span>`}</span></span>
    <span class="end">${s==='out'?`<span class="fbtu" data-fbk="${b.k}" data-go="fbtop">${I('add-circle','','font-size:15px')}${T('Top up','اشحن')}</span>`:CH('r',18)}</span>
  </button>`}
const FBC=()=>[['all',T('All','الكل'),'widget-4'],['food',T('Food & drink','أكل ومشروب'),'cup-hot'],['ride',T('Rides','مشاوير'),'map-point'],['stay',T('Stays','إقامات'),'sun'],['shop',T('Shopping','تسوق'),'bag-4'],['match',T('Matchday','يوم المباراة'),'cup-paper']];
/* featured: the highest-value perk gets the big photo card */
function fbFeat(b){const s=fbSt(b.k);
  return `<button class="fbft tap ${s}" data-fbk="${b.k}" data-go="fbd"><span class="ph"${fbBg(b.img)} style="background-image:url('${b.img}')"></span>
    <span class="tg">${I('star-shine','','font-size:13px')}${T('Featured this month','مميز هذا الشهر')}</span>
    <span class="bd"><span class="pl">${fbLogo(b,24)}${b.p}</span><b>${b.t}</b><small>${b.v}</small>
      <span class="ft"><span class="fbfv">${b.off}</span>${fbPips(b.k)}<span class="lt">${fbLeftTx(b.k)}</span></span></span></button>`}
/* medium photo card (2 per row) */
function fbGc(b){const s=fbSt(b.k),x=fbX(b.k);
  return `<button class="fbgc tap ${s}" data-fbk="${b.k}" data-go="fbd">
    <span class="ph ${b.img?'':'lg'}"${b.img?fbBg(b.img):''} style="${b.img?`background-image:url('${b.img}')`:`--pc:${b.pc}`}">${b.img?'':fbLogo(b,52)}${b.match?`<span class="nx">${T('Tue 23 Dec','الثلاثاء ٢٣ ديسمبر')}</span>`:''}</span>
    <span class="bd"><span class="pl">${fbLogo(b,18)}${b.p}</span><b>${b.t}</b>
      <span class="ft"><span class="lt">${fbLeftTx(b.k)}</span>${x?`<span class="fbx">+${x}</span>`:''}</span></span></button>`}
function fbList(){const F=FB(),c=F.f||'all',L=FBL().filter(b=>c==='all'||b.cat===c),
  out=L.filter(b=>fbSt(b.k)==='out'),av=L.filter(b=>fbSt(b.k)!=='out'),ft=c==='all'?av.find(b=>b.feat):null,rest=av.filter(b=>b!==ft);
  const left=FBL().filter(b=>fbFree(b.k)>0);
  return `${ft?fbFeat(ft):''}
  ${c==='all'&&left.length?`<div class="fbdue">${I('hourglass','','font-size:20px')}<span><b>${T(`Use before 31 ${['Dec','Jan','Feb'][F.m]}`,`استخدمها قبل نهاية ${fbM(F.m)}`)}</b><small>${T(`${fbFreeTot()} free benefits reset on ${fbR(F.m)}`,`${fbFreeTot()} ميزة مجانية تتجدد ${fbR(F.m)}`)}</small></span><span class="lg">${left.map(b=>fbLogo(b,24)).join('')}</span></div>`:''}
  ${rest.length?`<h6 class="fbgh">${T('Ready to use','جاهزة للاستخدام')}<span class="num">${av.length}</span></h6><div class="fbgrid">${rest.map(fbGc).join('')}</div>`:''}
  ${!av.length&&!out.length?`<p class="fbgn">${T('No benefits in this category yet.','ما فيه مزايا بهالفئة حاليًا.')}</p>`:''}
  ${out.length?`<h6 class="fbgh">${T('Used up this month','استُخدمت هذا الشهر')}<span class="num">${out.length}</span></h6><p class="fbgn">${T(`Still yours: they come back on ${fbR(F.m)}, or top up now.`,`ما راحت: ترجع ${fbR(F.m)} أو اشحنها الحين.`)}</p><div class="fbl">${out.map(fbCard).join('')}</div>`:''}`}
function fb(){const F=FB(),m=F.m,f=fbFreeTot(),tot=fbTot();
  return `${sb()}${back(T('Monthly benefits','مزايا الشهر'))}
  ${F.renewed?`<div class="px"><div class="fbnew">${I('gift','','font-size:20px')}<span><b>${T(`${fbM(m)} benefits are here`,`مزايا ${fbM(m)} وصلت`)}</b><small>${T(`${tot} free benefits renewed automatically.`,`${tot} ميزة مجانية تجددت تلقائيًا.`)}</small></span></div></div>`:''}
  <div class="px"><div class="card fbmo">
    <div class="r1"><b>${fbM(m)}</b><small>${I('refresh-circle','','font-size:14px')}${T(`Renews ${fbR(m)}`,`تتجدد ${fbR(m)}`)}</small></div>
    <div class="r2"><span><b class="num">${f}</b> ${T(`of ${tot} left`,`من ${tot} متبقية`)}</span>${F.saved?`<span class="sv">${T('Saved','وفّرت')} <b class="num">SAR ${F.saved}</b></span>`:''}</div>
    <div class="mbar"><i style="width:${tot?Math.round(f/tot*100):0}%"></i></div>
  </div></div>
  <div class="fbchips" data-kx="fbcats">${FBC().map(([k,l,i])=>{const n=k==='all'?FBL().length:FBL().filter(b=>b.cat===k).length;return n?`<button class="tap ${(FB().f||'all')===k?'on':''}" data-fbf="${k}">${I(i,'','font-size:16px')}${l}</button>`:''}).join('')}</div>
  <div class="px" id="fb-list">${fbList()}</div>
  <div class="px fbmore">
    <button class="fbrow tap" data-go="fbtop">${I('add-circle','','font-size:24px;color:var(--t3)')}<span><b>${T('Need more? Top up a benefit','تحتاج أكثر؟ اشحن ميزة')}</b><small>${T('Use your points · no need to wait','استخدم نقاطك · بدون انتظار')}</small></span>${CH('r',18)}</button>
    <button class="fbrow tap" data-go="fbren">${I('calendar-mark','','font-size:24px;color:var(--t3)')}<span><b>${T('How monthly renewal works','كيف يتجدد كل شهر')}</b><small>${T('Free vs extra benefits','المزايا المجانية والإضافية')}</small></span>${CH('r',18)}</button>
  </div>`}

/* ---------------- 3 · benefit detail ---------------- */
/* Where: only the nearest place up front; the rest behind 'See all' (no map) */
const fbKm=d=>parseFloat(d)||Infinity;
function fbWhere(b){const W=b.where.map((w,i)=>({t:w[0],d:w[1],i})),near=W.filter(w=>w.d).sort((x,y)=>fbKm(x.d)-fbKm(y.d))[0],rest=W.filter(w=>w!==near),open=FB().wAll;
  const row=(w,lbl)=>fbRow('map-point',`${lbl?`<small class="fbnr">${lbl}</small>`:''}<b>${w.t}</b>`,w.d?`<small class="num">${w.d}</small>`:'');
  return `<div class="card fbgl">${near?row(near,T('Nearest to you','الأقرب لك')):''}${(near&&!open?[]:rest).map(w=>row(w)).join('')}
    ${near&&rest.length?`<button class="fbwall tap" data-fbwall>${open?T('Show less','عرض أقل'):T(`See all locations (${W.length})`,`كل المواقع (${W.length})`)}${CH(open?'l':'r',14)}</button>`:''}</div>`}
/* one row pattern for every detail section: icon column · text · optional end */
const fbRow=(i,tx,end='')=>`<div class="fbr"><span class="ic">${I(i,'','font-size:24px')}</span><span class="tx">${tx}</span>${end}</div>`;
function fbd(){const F=FB(),b=fbB(F.sel),s=fbSt(b.k),x=fbX(b.k),m=F.m;
  return `${sb()}${back(T('Benefit','الميزة'))}
  <div class="px"><div class="fbdh ${b.img?'ph':''}" style="--pc:${b.pc}">${b.img?`<span class="fbph"${fbBg(b.img)} style="background-image:url('${b.img}')"></span>`:''}
    <div class="tp">${fbLogo(b,64)}<span class="inf"><small>${b.p}</small><span class="fbst ${s}">${fbStL(s)}</span></span></div>
    <h2>${b.t}</h2><p>${b.v}</p>
    <div class="fbvl"><span>${T('Discount','الخصم')}</span><b class="num">${b.off}</b></div>
  </div></div>

  <div class="px"><div class="card fbal">
    <div class="r1"><span><small class="lb">${T('This month','هذا الشهر')}</small><b>${fbLeftTx(b.k)}</b></span>${fbPips(b.k,1)}</div>
    ${x?`<div class="r2">${T(`${x} extra ${fbUnit(b,x)} from top-ups · valid until 17 Mar`,`${x} إضافية من الشحن · صالحة حتى ١٧ مارس`)}</div>`:''}
    <div class="r2">${s==='out'?T(`All used. Your ${b.of} free ${fbUnit(b,b.of)} come back on ${fbR(m)}.`,`استخدمتها كلها. ترجع ${fbR(m)}.`):T(`Valid until 31 ${['Dec','Jan','Feb'][m]} · 23:59. Renews on ${fbR(m)}, unused ones don’t roll over.`,`صالحة حتى آخر يوم في ${fbM(m)}. تتجدد ${fbR(m)} وغير المستخدمة ما تنتقل.`)}</div>
  </div></div>

  <div class="lysh"><div><h3>${T('How to use it','طريقة الاستخدام')}</h3></div></div>
  <div class="px"><div class="card fbgl">${(b.how==='qr'?[[ 'qr-code',T('Tap Redeem to show your QR code','اضغط استخدم ليظهر رمز QR')],['scanner',T(`${b.p} scans it at the counter`,`${b.p} يمسحه عند الكاشير`)],['check-circle',T('Your allowance updates once they confirm','رصيدك يتحدث بعد تأكيدهم')]]
    :[['copy',T('Tap Redeem to get your personal code','اضغط استخدم لتحصل على كودك')],['cart-large-2',T('Enter it at checkout','أدخله عند الدفع')],['check-circle',T('Your allowance updates once the order is confirmed','رصيدك يتحدث بعد تأكيد الطلب')]])    .map(([i,t])=>fbRow(i,`<b>${t}</b>`)).join('')}</div></div>

  <div class="lysh"><div><h3>${T('Where','وين')}</h3></div></div>
  <div class="px">${fbWhere(b)}</div>

  <div class="lysh"><div><h3>${T('Conditions','الشروط')}</h3></div></div>
  <div class="px"><div class="card fbgl"><ul class="fbul fbul2">${b.cond.map(c=>`<li>${c}</li>`).join('')}</ul></div></div>

  <div class="fbfoot">${s==='out'
    ?`<p>${I('refresh-circle','','font-size:16px')}${T(`Used up · renews ${fbR(m)}`,`مستخدمة · تتجدد ${fbR(m)}`)}</p><button class="btn y full tap" data-fbk="${b.k}" data-go="fbtop">${I('add-circle')}${T('Top up benefit','اشحن الميزة')}</button>`
    :`<button class="btn y full tap" data-fbredeem>${I(b.how==='qr'?'qr-code':'ticket-sale')}${T('Redeem benefit','استخدم الميزة')}</button>`}</div>`}

/* ---------------- 4 · redeem (QR or voucher code) ---------------- */
const FBQR=()=>{let s=7,o='';const r=()=>(s=(s*9301+49297)%233280)/233280,on=(x,y)=>(x<7&&y<7)||(x>17&&y<7)||(x<7&&y>17);
  for(let y=0;y<25;y++)for(let x=0;x<25;x++){if(on(x,y))continue;if(r()>.52)o+=`M${x} ${y}h1v1h-1z`}
  const f=(x,y)=>`M${x} ${y}h7v7h-7zM${x+1} ${y+1}v5h5v-5zM${x+2} ${y+2}h3v3h-3z`;
  return `<svg viewBox="-1 -1 27 27" shape-rendering="crispEdges"><path fill="#080D20" fill-rule="evenodd" d="${f(0,0)}${f(18,0)}${f(0,18)}${o}"/></svg>`};
/* redeem = bottom sheet over the benefit detail */
function fbRedeemHTML(){const F=FB(),b=fbB(F.sel),st=F.rs; /* show · wait · fail */
  return `<div class="fbrh">${fbLogo(b,40)}<span><small>${b.p}</small><b>${b.t}</b></span><button class="icbtn tap" data-fbx aria-label="Close">${I('close-circle','','font-size:22px')}</button></div>
  <div>${b.how==='qr'?`<div class="fbqr ${st}">
      <div class="q">${FBQR()}${st==='wait'?`<span class="ov"><i class="spn"></i>${T('Validating…','جاري التحقق…')}</span>`:''}</div>
      <b class="num cd">${b.qc} 4821 7730</b>
      <p>${T('Show this code at the counter','اعرض الرمز عند الكاشير')}</p>
      <span class="tm">${I('clock-circle','','font-size:15px')}${T('Refreshes in','يتجدد بعد')} <b class="num" data-fbclk>04:59</b></span>
    </div>`:`<div class="fbvc ${st}">
      <small class="lb">${T('Your personal code','كودك الشخصي')}</small>
      <b class="cd">${b.code}</b>
      <button class="btn o sm tap" data-fbcopy>${I('copy','','font-size:18px')}${T('Copy code','انسخ الكود')}</button>
      ${st==='wait'?`<span class="ov"><i class="spn"></i>${T('Confirming your order…','جاري تأكيد طلبك…')}</span>`:''}
    </div>`}</div>
  ${st==='fail'?`<div><div class="fbfail">${I('danger-circle','','font-size:22px')}<span><b>${T('Couldn’t validate','ما قدرنا نتحقق')}</b><small>${T(`Nothing was deducted. You still have ${fbFree(b.k)} of ${b.of} left.`,`ما انخصم شيء. لسا عندك ${fbFree(b.k)} من ${b.of}.`)}</small></span></div></div>`:''}
  <div><div class="fbwait">${st==='wait'?'<i class="spn"></i>':'<i class="pl"></i>'}<span><b>${st==='wait'?T('Validating with partner','جاري التحقق مع الشريك'):T(`Waiting for ${b.p}`,`بانتظار ${b.p}`)}</b>
    <small>${T(`Your allowance only changes after they confirm. Now: ${fbFree(b.k)} of ${b.of} free left${fbX(b.k)?` + ${fbX(b.k)} extra`:''}.`,`رصيدك ما يتغير إلا بعد تأكيدهم. الحين: ${fbFree(b.k)} من ${b.of}${fbX(b.k)?` + ${fbX(b.k)} إضافي`:''}.`)}</small></span></div></div>
  ${b.how==='code'?`<div><button class="btn b full tap" style="margin-top:12px">${I(b.oi||'global')}<span class="fbol">${b.ol||T(`Open ${b.p}`,`افتح ${b.p}`)}</span></button></div>`:''}
  <div class="fbsim"><small class="lb">${T('Prototype · simulate the partner','نموذج · محاكاة الشريك')}</small>
    <div><button class="tap" data-fbsim="ok" ${st==='wait'?'disabled':''}>${I('check-circle','','font-size:16px')}${b.how==='qr'?T('Partner scans','الشريك يمسح'):T('Order placed','تم الطلب')}</button>
    <button class="tap" data-fbsim="fail" ${st==='wait'?'disabled':''}>${I('danger-circle','','font-size:16px')}${T('Validation fails','فشل التحقق')}</button></div></div>`}

/* success overlay — allowance is deducted HERE, after validation */
function fbConfetti(n=34){return `<div class="cf">${Array.from({length:n},(_,i)=>`<i style="left:${(i*29)%100}%;background:${['#FFDF00','#fff','#5279E8','#FFDF00'][i%4]};animation-duration:${1.6+(i%5)*.35}s;animation-delay:${(i%7)*.08}s;transform:rotate(${i*37}deg)"></i>`).join('')}</div>`}
function fbOverlay(html,cls=''){const many=cls==='tu';const scr=document.querySelector('#live .scr');if(!scr)return;scr.querySelectorAll('.fbok').forEach(e=>e.remove());
  scr.insertAdjacentHTML('beforeend',`<div class="fbok ${cls}">${matchMedia('(prefers-reduced-motion: reduce)').matches?'':fbConfetti(many?70:34)}<div class="in">${html}</div></div>`);
  requestAnimationFrame(()=>scr.querySelector('.fbok').classList.add('on'))}
function fbRedeemed(){const F=FB(),b=fbB(F.sel),wasFree=fbFree(b.k)>0;
  if(wasFree)F.used[b.k]=(F.used[b.k]||0)+1;else F.extra[b.k]=Math.max(0,fbX(b.k)-1);
  F.saved+=typeof b.val==='number'?b.val:40;F.rs='show';
  const f=fbFree(b.k),out=fbLeft(b.k)===0;
  fbOverlay(`<span class="ring">${I('check-circle','','font-size:64px')}</span>
    <div class="pl">${fbLogo(b,28)}<span>${b.p}</span></div>
    <h2>${b.ok}!</h2>
    <p>${T(`Redeemed · ${b.how==='qr'?b.where[0][0]+' · ':''}12:04`,`تم الاستخدام · ١٢:٠٤`)}</p>
    <div class="bal"><small>${wasFree?T('Free this month','المجاني هذا الشهر'):T('Extra left','الإضافي المتبقي')}</small>
      <div class="bn2"><b class="num">${wasFree?f:fbX(b.k)}</b><span>${wasFree?T(`of ${b.of} left`,`من ${b.of} متبقي`):T('left','متبقي')}</span></div>
      <span class="fbpp big fbanim">${Array.from({length:b.of},(_,i)=>`<i class="${i<f?'on':'used'} ${wasFree&&i===f?'drop':''}"></i>`).join('')}${Array.from({length:fbX(b.k)},()=>'<i class="x"></i>').join('')}</span></div>
    <p class="sv">${I('wallet-money','','font-size:16px')}${T(`You’ve saved SAR ${F.saved} this month`,`وفّرت ${F.saved} ريال هذا الشهر`)}</p>
    ${out?`<p class="ou">${T(`That was your last one. It renews on ${fbR(F.m)}.`,`كانت آخر وحدة. تتجدد ${fbR(F.m)}.`)}</p>
      <button class="btn y full tap" data-fbdone="fbtop">${I('add-circle')}${T('Top up benefit','اشحن الميزة')}</button><button class="btn o full tap" data-fbdone="fb">${T('Back to my benefits','رجوع لمزاياي')}</button>`
      :`<button class="btn y full tap" data-fbdone="fb">${T('Done','تم')}</button>`}`)}

/* ---------------- 6 · top up (money or points) ---------------- */
const FBPK=[[1,1],[2,1.85],[5,4.2]];
const FBRATE=25; /* 25 pts = SAR 1, one rate everywhere */
const fbSar=p=>Math.round(p/FBRATE);
const fbCost=(b,i,mode)=>{const [n,f]=FBPK[i],sar=Math.round(b.price*f);return mode==='pay'?sar:sar*FBRATE};
const fbRateTx=()=>T(`${FBRATE} pts = SAR 1`,`${FBRATE} نقطة = ١ ريال`);
function fbtop(){const F=FB();F.tp=0;F.tm='pts'; /* points only: no one sells single discount uses for cash */ /* offer is fixed: one top-up = the benefit's defined offer, no pack choice */
  const k=F.tk||F.sel,b=fbB(k),pi=F.tp,mode=F.tm,[n]=FBPK[pi],c=fbCost(b,pi,mode),poor=mode==='pts'&&c>F.pts;
  return `${sb()}${back(T('Top up benefits','اشحن المزايا'))}
  <p class="px fbint fbtpi">${T('Add more without waiting for next month. Extras stay after renewal.','زِد بدون ما تنتظر الشهر الجاي. الإضافية تبقى بعد التجديد.')}</p>
  ${F.tfix?`<div class="px"><div class="card fbone">${fbLogo(b,40)}<span><b>${b.t}</b><small>${b.p} · ${fbSt(k)==='out'?T('Used up','مستخدمة'):fbLeftTx(k)}</small></span></div></div>`:`<h6 class="px fbstp">${T('Choose a benefit','اختر الميزة')}</h6>
  <div class="fbpick" data-kx="fbpick">${FBL().map(x=>`<button class="tap ${x.k===k?'on':''}" data-fbtk="${x.k}">${fbLogo(x,34)}<b>${x.t}</b><small>${fbSt(x.k)==='out'?`<em>${T('Used up','مستخدمة')}</em>`:fbLeftTx(x.k)}</small></button>`).join('')}</div>`}
  

  <div class="lysh fbtps"><div><h3>${T('Summary','الملخص')}</h3></div></div>
  <div class="px"><div class="card fbsum">
    <div><span>${T('Benefit','الميزة')}</span><b>${fbLogo(b,22)}${b.t}</b></div>
    <div><span>${T('You get','تحصل على')}</span><b class="hl">+${n} ${T('extra','إضافي')} ${fbUnit(b,n)}</b></div>
    <div><span>${T('New balance','الرصيد الجديد')}</span><b>${fbFree(k)} ${T('free','مجاني')} + <span class="xb">${fbX(k)+n} ${T('extra','إضافي')}</span></b></div>
    <div><span>${T('Expires','تنتهي')}</span><b>${T('17 Mar 2027 · 90 days','١٧ مارس ٢٠٢٧ · ٩٠ يوم')}</b></div>
    <div class="tot"><span>${T('Cost','التكلفة')}<small class="fbeq">${T(`You have ${N(F.pts)} pts · ${N(Math.max(0,F.pts-c))} left after`,`عندك ${N(F.pts)} نقطة · يبقى ${N(Math.max(0,F.pts-c))}`)}</small></span><b class="num">${mode==='pay'?`SAR ${c}`:`${N(c)} ${T('pts','نقطة')}`}</b></div>
    <p>${I('info-circle','','font-size:15px')}${T('Free monthly ones are always used first. Extras don’t reset on the 1st.','المجانية تُستخدم أولًا دائمًا. الإضافية ما تنمسح مع التجديد.')}</p>
  </div></div>
  <div class="fbfoot fbtpf">${poor?`<p class="er">${T(`You need ${N(c-F.pts)} more points. Earn them at matches and challenges.`,`تحتاج ${N(c-F.pts)} نقطة زيادة. اكسبها من المباريات والتحديات.`)}</p>`:''}
    <button class="btn y full tap" data-fbpay ${poor?'disabled':''}>${mode==='pay'?`${I('card')}${T(`Pay SAR ${c}`,`ادفع ${c} ريال`)}`:`${T(`Use ${N(c)} points`,`استخدم ${N(c)} نقطة`)}`}</button></div>`}

function fbSheet(html,cls=''){const scr=document.querySelector('#live .scr');if(!scr)return;scr.querySelectorAll('.fbsh,.fbsh-bg').forEach(e=>e.remove());
  scr.insertAdjacentHTML('beforeend',`<div class="fbsh-bg" data-fbx></div><div class="fbsh ${cls}"><div class="grab"></div>${html}</div>`);
  requestAnimationFrame(()=>scr.classList.add('fbsh-on'))}
function fbRdRefresh(){const sh=document.querySelector('#live .fbsh.rd');if(sh)sh.innerHTML='<div class="grab"></div>'+fbRedeemHTML()}
function fbSheetClose(){const scr=document.querySelector('#live .scr');if(!scr)return;scr.classList.remove('fbsh-on');setTimeout(()=>scr.querySelectorAll('.fbsh,.fbsh-bg').forEach(e=>e.remove()),380)}
function fbPayConfirm(){const F=FB(),k=F.tk||F.sel,b=fbB(k),[n]=FBPK[F.tp],c=fbCost(b,F.tp,F.tm);
  if(F.tm==='pay')return fbSheet(`<h3 class="fbsht">${T('Confirm payment','تأكيد الدفع')}</h3>
    <div class="fbpay"><div><span>${fbLogo(b,28)}${T(`+${n} ${fbUnit(b,n)} · ${b.p}`,`+${n} · ${b.p}`)}</span><b class="num">SAR ${c}</b></div>
    <div><span>${I('card','','font-size:20px')}${T('Mada debit ···· 4821','مدى ···· ٤٨٢١')}</span><a class="tap">${T('Change','تغيير')}</a></div>
    <div><span>${T('VAT included','شامل الضريبة')}</span><small>${T('Receipt sent to your email','الإيصال يوصل لإيميلك')}</small></div></div>
    <button class="btn y full tap" data-fbconf>${I('lock-keyhole')}${T(`Pay SAR ${c}`,`ادفع ${c} ريال`)}</button>
    <button class="btn o full tap" data-fbx style="margin-top:8px">${T('Cancel','إلغاء')}</button>`);
  fbSheet(`<h3 class="fbsht">${T('Use your points?','تستخدم نقاطك؟')}</h3>
    <div class="fbcf">
      <div class="it">${fbLogo(b,44)}<span><b>${T(`+${n} extra ${fbUnit(b,n)}`,`+${n} إضافي`)}</b><small>${b.p} · ${b.t}</small></span><em class="num">${N(c)} <i>${T('pts','نقطة')}</i></em></div>
      <div class="bl"><span>${T('Your points','نقاطك')}</span><b class="num">${N(F.pts)}</b>${CH('r',16)}<b class="num y">${N(F.pts-c)}</b></div>
    </div>
    <p class="fbshn">${I('crown','','font-size:15px')}${T('Spending points never lowers your level or rank.','صرف النقاط ما ينزّل مستواك ولا ترتيبك.')}</p>
    <button class="btn y full tap" data-fbconf>${T(`Use ${N(c)} points`,`استخدم ${N(c)} نقطة`)}</button>
    <button class="btn o full tap" data-fbx style="margin-top:8px">${T('Cancel','إلغاء')}</button>`)}
function fbPaid(){const F=FB(),k=F.tk||F.sel,b=fbB(k),[n]=FBPK[F.tp],c=fbCost(b,F.tp,F.tm);
  F.extra[k]=fbX(k)+n;if(F.tm==='pts')F.pts-=c;F.sel=k;fbSheetClose();
  setTimeout(()=>fbOverlay(`<div class="hd">
      <h2>${T('Topped up!','تم الشحن!')}</h2>
      <p>${T(`Your extra ${fbUnit(b,n)} is ready to use`,`الإضافية جاهزة للاستخدام`)}</p>
      <div class="cpn"><i class="csh" aria-hidden="true"></i><div class="cin">
        <div class="cf2 fr">
          <div class="mn">${b.wmc?`<img class="lg" src="${b.wmc}" alt="${b.p}">`:`<span class="lgr">${fbLogo(b,32)}<b>${b.p}</b></span>`}
            <b class="off">${b.off}</b><small>${b.v}</small></div>
          <div class="stub"><b class="num">+${n}</b><span>${fbUnit(b,n)}</span><small>${T('until 17 Mar','حتى ١٧ مارس')}</small></div>
        </div>
        <div class="cf2 bk" aria-hidden="true"><img src="img/al-nassr.svg" alt=""><span><small>${T('Nassr Club','نادي النصر')}</small><b>${T('Reward coupon','كوبون مكافأة')}</b></span></div>
      </div></div>
      <div class="rows">
        <div><span>${T('Ready to use','جاهزة للاستخدام')}</span><b>${fbLeft(k)} ${fbUnit(b,fbLeft(k))}</b></div>
        <div><span>${T('Your points','نقاطك')}</span><b><span class="num y">${N(F.pts)}</span><small>−${N(c)}</small></b></div>
      </div></div>
    <div class="ft"><button class="btn y full tap" data-fbdone="fbd" data-fbrd="1">${I(b.how==='qr'?'qr-code':'ticket-sale')}${T('Redeem now','استخدمها الحين')}</button><button class="btn o full tap" data-fbdone="fb">${T('Back to my benefits','رجوع لمزاياي')}</button></div>`,'tu'),300)}

/* ---------------- 7 · monthly renewal ---------------- */
function fbren(){const F=FB(),m=F.m,d=FBD[m],pct=Math.round((1-d/31)*100);
  return `${sb()}${back(T('Monthly renewal','التجديد الشهري'))}
  <div class="px"><div class="fbrnh">
    <div class="rg" style="--p:${pct}"><b class="num">${d}</b><small>${T('days','يوم')}</small></div>
    <span><small class="lb">${T('Next renewal','التجديد القادم')}</small><b>${fbR(m)} · 00:00</b><p>${T(`Your ${fbTot()} free benefits renew automatically. Nothing to do.`,`مزاياك الـ${fbTot()} المجانية تتجدد تلقائيًا. ما تسوي شيء.`)}</p></span>
  </div></div>

  <div class="lysh"><div><h3>${T('Every month','كل شهر')}</h3></div></div>
  <div class="px fbcy">${[
    ['gift',T(`1 ${['Dec','Jan','Feb'][m]}`,`١ ${fbM(m)}`),T(`${fbTot()} free benefits added`,`${fbTot()} ميزة مجانية`),'done'],
    ['star-shine',T('Today','اليوم'),T(`${fbFreeTot()} of ${fbTot()} left · use them any time`,`${fbFreeTot()} من ${fbTot()} متبقية`),'now'],
    ['hourglass',T(`31 ${['Dec','Jan','Feb'][m]}`,`نهاية ${fbM(m)}`),T('Unused free benefits expire','المجانية غير المستخدمة تنتهي'),''],
    ['refresh-circle',fbR(m),T(`${fbTot()} new free benefits · extras carry over`,`${fbTot()} ميزة جديدة · الإضافية تبقى`),'']]
    .map(([i,d1,t,c])=>`<div class="${c}"><span class="dt">${I(i,'','font-size:18px')}</span><span><b>${d1}</b><small>${t}</small></span></div>`).join('')}</div>

  <div class="lysh"><div><h3>${T('Free vs extra','مجاني وإضافي')}</h3></div></div>
  <div class="px fbvs">
    <div class="f"><span class="k"><i></i>${T('Free monthly','مجاني شهري')}</span><b>${T('Included with membership','ضمن العضوية')}</b>
      <ul><li>${T('Added on the 1st, every month','تنضاف أول كل شهر')}</li><li>${T('Always used first','تُستخدم أولًا')}</li><li>${T('Unused ones don’t roll over','غير المستخدمة ما تنتقل')}</li></ul></div>
    <div class="x"><span class="k"><i></i>${T('Extra','إضافي')}</span><b>${T('Bought with money or points','بالفلوس أو النقاط')}</b>
      <ul><li>${T('Valid 90 days','صالحة ٩٠ يوم')}</li><li>${T('Used after the free ones','بعد المجانية')}</li><li>${T('Stay after renewal','تبقى بعد التجديد')}</li></ul></div>
  </div>

  <div class="lysh"><div><h3>${T('Your balance','رصيدك')}</h3></div></div>
  <div class="px"><div class="card fbbt">${FBL().map(b=>`<div class="tap" data-fbk="${b.k}" data-go="fbd">${fbLogo(b,30)}<span class="nm">${b.t}</span>${fbPips(b.k)}</div>`).join('')}
    <div class="lgd"><span><i></i>${T('Free left','مجاني متبقي')}</span><span><i class="u"></i>${T('Used','مستخدم')}</span><span><i class="x"></i>${T('Extra','إضافي')}</span></div></div></div>

  <div class="lysh"><div><h3>${T('Past months','الشهور السابقة')}</h3></div></div>
  <div class="px"><div class="card fbpm">${(F.prev?[[fbM(m-1),`${F.prev.u}/${fbTot()}`,`SAR ${F.prev.s}`]]:[]).concat([[T('November','نوفمبر'),'7/8','SAR 140'],[T('October','أكتوبر'),'8/8','SAR 168']]).map(([a,u,s])=>`<div><b>${a}</b><span><span class="num">${u}</span> ${T('used','مستخدمة')}</span><small>${T('saved','وفّرت')} <b class="num">${s}</b></small></div>`).join('')}</div></div>

  <div class="px fbsim"><small class="lb">${T('Prototype','نموذج')}</small><div><button class="tap" data-fbrenew>${I('refresh-circle','','font-size:16px')}${T(`Preview ${fbR(m)} renewal`,`جرّب تجديد ${fbR(m)}`)}</button></div></div>`}
function fbRenew(){const F=FB(),m=Math.min(F.m+1,FBM_.length-1);
  const scr=document.querySelector('#live .scr');
  if(scr){scr.querySelectorAll('.fbpush').forEach(e=>e.remove());scr.insertAdjacentHTML('beforeend',`<div class="fbpush">${crest(30)}<span><small>${T('Al Nassr · now','النصر · الآن')}</small><b>${T(`Your ${fbM(m)} benefits are here 🎁`,`مزايا ${fbM(m)} وصلت 🎁`)}</b><em>${T(`${fbTot()} free benefits renewed. Extras are still yours.`,`${fbTot()} ميزة مجانية تجددت. الإضافية باقية.`)}</em></span></div>`);
    requestAnimationFrame(()=>scr.querySelector('.fbpush').classList.add('on'))}
  setTimeout(()=>{F.prev={u:fbTot()-fbFreeTot(),s:F.saved};F.m=m;F.used={};F.saved=0;F.renewed=1;F.f='all';hist.push(S.screen);S.screen='fb';renderStudio();
    const p=document.querySelector('#live .scr .fbpush');if(p)setTimeout(()=>p.remove(),2600)},1500)}

/* ---------------- wiring ---------------- */
Object.assign(R,{fb,fbd,fbtop,fbren});
{const i=SCREENS.findIndex(s=>s.k==='rewards');
 SCREENS.splice(i+1,0,
  {k:'fb',n:T('Monthly benefits','مزايا الشهر'),nav:'me'},
  {k:'fbd',n:T('Benefit detail','تفاصيل الميزة'),nav:'me'},
  {k:'fbtop',n:T('Top up benefits','شحن المزايا'),nav:'me'},
  {k:'fbren',n:T('Monthly renewal','التجديد الشهري'),nav:'me'});}
Object.assign(NOTES,{
 fb:[[T('Unlocked by default','مفعّلة تلقائيًا'),'Every registered fan gets a monthly allowance. The page leads with “Unlocked” and the count left, not with points or challenges, so it never reads as something to earn.','Nassr Club'],
  [T('Three clear states','ثلاث حالات واضحة'),'Available (full yellow pips), partly used (some hollow) and used up (faded card, still listed, with its renewal date and Top up). Consumed benefits are never hidden.','Monthly allowance'],
  [T('Real Riyadh places','أماكن حقيقية بالرياض'),'Half Million, Uber, Four Seasons Hotel Riyadh, Kudu, Granada Center, Al Nassr Store and Al-Awwal Park. Brands and places are real; the offers are illustrative until the club signs the partnerships. Photos: Wikimedia Commons (see img/partners/CREDITS.txt).','Content']],
 fbd:[[T('Everything before the CTA','كل شيء قبل الزر'),'What you get, remaining allowance (free vs extra), how to use, where, validity and conditions, then one sticky Redeem button. A used-up benefit swaps the CTA for Top up.','Benefit detail']],
 fbdR:[[T('Deduct only after validation','الخصم بعد التحقق فقط'),'Showing the QR or code changes nothing. The allowance is deducted only when the partner confirms the scan or order; a failed validation says clearly that nothing was deducted.','Redemption'],
  [T('QR or code per partner','QR أو كود حسب الشريك'),'In-store partners use a rotating QR (refreshes every 5 minutes). Online partners get a personal voucher code with copy + open partner.','Redemption']],
 fbtop:[[T('Points only','نقاط فقط'),'A top-up adds one more use of the benefit’s defined offer and is paid with loyalty points only. No cash: benchmarks (Tesco Clubcard Plus, The Entertainer) cap perk uses and never sell single discount uses for money. The summary shows cost, points left, new balance and expiry before confirming.','Top-up']],
 fbren:[[T('Free vs extra','مجاني وإضافي'),'Yellow = free monthly allowance, resets on the 1st, unused ones expire. Blue = extras bought with points, valid 90 days, used after the free ones and kept through renewal.','Renewal']]});

NOTES.fbd=NOTES.fbd.concat(NOTES.fbdR);delete NOTES.fbdR;
/* in-place updates (no re-render replay) */
function fbRefresh(){const sc=document.querySelector('#live .scroll'),y=sc?sc.scrollTop:0,kx={};document.querySelectorAll('#live [data-kx]').forEach(e=>kx[e.dataset.kx]=e.scrollLeft);
  const s=document.querySelector('#live .scroll');if(s)s.innerHTML=R[S.screen]();
  document.querySelectorAll('#live .scroll>*').forEach(e=>e.classList.add('rv','in'));
  const s2=document.querySelector('#live .scroll');if(s2)s2.scrollTop=y;document.querySelectorAll('#live [data-kx]').forEach(e=>{if(kx[e.dataset.kx]!=null)e.scrollLeft=kx[e.dataset.kx]});
  if(window.backPin)backPin()}
function fbToast(msg){if(window.ocToast)return ocToast(msg)}
let fbClk=null;
function fbClock(){clearInterval(fbClk);let t=299;fbClk=setInterval(()=>{const el=document.querySelector('#live [data-fbclk]');if(!el)return clearInterval(fbClk);t=t>0?t-1:299;el.textContent=`0${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`},1000)}
function fbGo(k){hist.push(S.screen);S.screen=k;renderStudio();const sc=document.querySelector('#live .scroll');if(sc)sc.scrollTop=0}
document.addEventListener('click',e=>{const q=s=>e.target.closest&&e.target.closest(s);
  const k=q('#live [data-fbk]');if(k){FB().sel=k.dataset.fbk;FB().wAll=false;FB().tk=k.dataset.fbk;FB().rs='show'} /* sets the benefit, data-go then navigates */
  const g=q('#live [data-go="fbtop"]');if(g&&!k)FB().tk=FB().sel;
  if(g)FB().tfix=!!(k&&g.closest('[data-fbk]')); /* opened from one benefit: no picker, that benefit is fixed */
  const t=q('#live [data-fbf],#live [data-fbtk],#live [data-fbtp],#live [data-fbtm],#live [data-fbsim],#live [data-fbredeem],#live [data-fbcopy],#live [data-fbpay],#live [data-fbconf],#live [data-fbx],#live [data-fbdone],#live [data-fbrenew],#live [data-fbwall]');
  if(!t)return;e.stopPropagation();e.preventDefault();const F=FB(),d=t.dataset;
  if(d.fbf){F.f=d.fbf;document.querySelectorAll('#live [data-fbf]').forEach(b=>b.classList.toggle('on',b===t));const l=document.getElementById('fb-list');if(l)l.innerHTML=fbList();return}
  if(d.fbtk){F.tk=d.fbtk;return fbRefresh()}
  if(d.fbtp){F.tp=+d.fbtp;return fbRefresh()}
  if(d.fbtm){F.tm=d.fbtm;return fbRefresh()}
  if(d.fbredeem!=null){F.rs='show';return fbSheet(fbRedeemHTML(),'rd')}
  if(d.fbsim!=null){if(t.disabled)return;F.rs='wait';fbRdRefresh();setTimeout(()=>{if(!document.querySelector('#live .fbsh.rd'))return;if(d.fbsim==='ok'){fbSheetClose();setTimeout(fbRedeemed,320)}else{F.rs='fail';fbRdRefresh()}},1400);return}
  if(d.fbcopy!=null)return fbToast(T('Code copied','تم نسخ الكود'));
  if(d.fbpay!=null){if(t.disabled)return; /* points: no confirm sheet, the summary already shows the cost */
    if(F.tm==='pts'){t.innerHTML=`<i class="spn"></i>${T('Using points…','جاري استخدام النقاط…')}`;t.disabled=true;return setTimeout(fbPaid,900)}
    return fbPayConfirm()}
  if(d.fbconf!=null){t.innerHTML=`<i class="spn"></i>${F.tm==='pay'?T('Confirming payment…','جاري تأكيد الدفع…'):T('Using points…','جاري استخدام النقاط…')}`;t.disabled=true;return setTimeout(fbPaid,1100)}
  if(d.fbx!=null){F.rs='show';return fbSheetClose()}
  if(d.fbdone){document.querySelectorAll('#live .scr .fbok').forEach(x=>x.remove());
    if(d.fbdone==='fbtop')F.tk=F.sel;
    /* after a redeem/top-up, back goes to the overview, never to the finished flow */
    while(['fb','fbd','fbtop'].includes(hist[hist.length-1]))hist.pop();
    if(d.fbdone!=='fb')hist.push('fb');
    S.screen=d.fbdone;renderStudio();const sc=document.querySelector('#live .scroll');if(sc)sc.scrollTop=0;
    if(d.fbrd){F.rs='show';setTimeout(()=>fbSheet(fbRedeemHTML(),'rd'),250)} /* Redeem now: straight to the code, no second tap */
    return}
  if(d.fbwall!=null){F.wAll=!F.wAll;return fbRefresh()}
  if(d.fbrenew!=null)return fbRenew();
},true);
/* Where map: Leaflet + OpenStreetMap tiles darkened in CSS (OpenStreetMap data), loaded on demand */
const FBYOU=[24.6880,46.6890];
let fbL=null,fbMapObj=null;
function fbLeaflet(cb){if(window.L)return cb();if(fbL)return fbL.push(cb);fbL=[cb];
  const css=document.createElement('link');css.rel='stylesheet';css.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';document.head.appendChild(css);
  const js=document.createElement('script');js.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';js.onload=()=>{fbL.forEach(f=>f());fbL=[]};document.head.appendChild(js)}
function fbMapInit(){const el=document.querySelector('#live [data-fbmap]');if(!el||el._m)return;el._m=1;
  fbLeaflet(()=>{if(!el.isConnected)return;el.innerHTML='';const b=fbB(el.dataset.fbmap),pts=b.where.map(w=>w[2]).filter(Boolean);
    const m=L.map(el,{zoomControl:false,attributionControl:true,scrollWheelZoom:false});
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap',maxZoom:19}).addTo(m);
    const pin=(n)=>L.divIcon({className:'fbpin',html:`<span>${fbLogo(b,26)}</span>`,iconSize:[34,42],iconAnchor:[17,40]});
    const mk=pts.map(c=>L.marker(c,{icon:pin()}).addTo(m));
    L.marker(FBYOU,{icon:L.divIcon({className:'fbyou',html:'<i></i>',iconSize:[18,18],iconAnchor:[9,9]})}).addTo(m);
    m.fitBounds(L.latLngBounds([...pts,FBYOU]).pad(.35),{maxZoom:14});fbMapObj={m,mk,pts};})}
document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('#live [data-fbpin]');if(!r||!fbMapObj)return;
  const b=fbB(FB().sel),c=b.where[+r.dataset.fbpin][2];if(!c)return;fbMapObj.m.flyTo(c,15,{duration:.8});
  document.querySelectorAll('#live [data-fbpin]').forEach(x=>x.classList.toggle('on',x===r))});
/* start the QR clock whenever the redeem screen renders */
new MutationObserver(()=>{if(document.querySelector('#live [data-fbclk]')&&!fbClk)fbClock();if(!document.querySelector('#live [data-fbclk]')&&fbClk){clearInterval(fbClk);fbClk=null}}).observe(document.getElementById('live')||document.body,{childList:true,subtree:true});
if(S._want&&R[S._want])S.screen=S._want;
if(['loyalty','rewards'].includes(S.screen)||S.screen.startsWith('fb'))renderStudio();

/* preload every benefit photo + logo so the cards never flash an empty box */
try{[...new Set(FBL().flatMap(b=>[b.img,b.logo]).filter(Boolean))].forEach(src=>{const im=new Image();
  const done=()=>{FBIMG.add(src);document.querySelectorAll('[data-fbimg][data-ld]').forEach(e=>{if(e.dataset.fbimg===src){e.removeAttribute('data-ld');e.classList.add('fbin')}})};
  im.onload=()=>(im.decode?im.decode().catch(()=>{}):Promise.resolve()).then(done);im.onerror=done;im.src=src})}catch(e){}

/* ---------------- tier benefits sheet (Nassr Club tier cards → 'Learn about benefits') ---------------- */
window.TIERBEN=()=>({
 blue:{n:T('Al Shams','الشمس'),ic:'shield-star',inc:'',st:'done',rows:[
  ['star',T('Earn points','اكسب نقاط'),T('At every match, prediction, quiz and shop order','في كل مباراة وتوقّع ومسابقة وطلب من المتجر')],
  ['cup-star',T('Challenges & leaderboard','التحديات والترتيب'),T('Weekly quests and the fan league table','مهام أسبوعية وجدول ترتيب المشجعين')],
  ['gift',T('Birthday gift','هدية عيد ميلادك'),T('A surprise from the club every year','مفاجأة من النادي كل سنة')]]},
 silver:{n:T('Al Alami','العالمي'),ic:'medal-ribbons-star',inc:T('Everything in Al Shams, plus','كل مزايا الشمس، وفوقها'),st:'cur',rows:[
  ['ticket',T('Early ticket access','حجز مبكر للتذاكر'),T('Book 24 h before general sale','احجز قبل البيع العام بـ٢٤ ساعة')],
  ['sale',T('10% off in the shop','خصم ١٠٪ بالمتجر'),T('Every order, all year','كل طلب، طول السنة')],
  ['hand-stars',T('Exclusive events','فعاليات حصرية'),T('Members’ nights and open training','ليالي الأعضاء والتمارين المفتوحة')]]},
 gold:{n:T('Najd Knight','فارس نجد'),ic:'crown',inc:T('Everything in Al Alami, plus','كل مزايا العالمي، وفوقها'),st:'lock',rows:[
  ['ticket',T('First access to tickets','أول من يحجز التذاكر'),T('Book 48 h before general sale','احجز قبل البيع العام بـ٤٨ ساعة')],
  ['sale',T('20% off in the shop','خصم ٢٠٪ بالمتجر'),T('Every order, all year','كل طلب، طول السنة')],
  ['flag',T('Walk-out draws','سحوبات النزول للملعب'),T('A chance for your child to walk out with the team','فرصة لطفلك ينزل مع الفريق')],
  ['users-group-rounded',T('Meet the players','قابل اللاعبين'),T('Signing sessions for Najd Knight members','جلسات توقيع لأعضاء فارس نجد')],
  ['star-shine',T('VIP upgrades','ترقيات VIP'),T('Seat upgrades when available','ترقية المقعد عند التوفر')]]}
});
function tierBenHTML(k){const t=window.TIERBEN()[k];if(!t)return'';
  const st=t.st==='done'?`<div class="tbst">${I('check-circle','','font-size:18px;color:#AEB9DA')}${T('Completed · all yours to keep','مكتمل · مزاياه معك')}</div>`
   :t.st==='cur'?`<div class="tbst"><span>${T('Your level','مستواك')}</span><div class="tpb"><i style="width:60%"></i></div><b class="num">6/10</b></div>`
   :`<div class="tbst">${I('lock-keyhole','','font-size:16px')}<span>${T('4 more matches to unlock','باقي ٤ مباريات وتفتحه')}</span><div class="tpb"><i style="width:60%"></i></div><b class="num">6/10</b></div>`;
  return `<div class="tbh"><span class="sw ${k}">${I(t.ic,'','font-size:24px')}</span><div><h3 class="fbsht">${T(`${t.n} benefits`,`مزايا ${t.n}`)}</h3><small>${k==='blue'?T('0–4 matches this season','٠–٤ مباريات هالموسم'):k==='silver'?T('5–9 matches this season','٥–٩ مباريات هالموسم'):T('10+ matches this season','١٠+ مباريات هالموسم')}</small></div></div>
  ${st}
  ${t.inc?`<p class="tbinc">${t.inc}</p>`:''}
  <div class="tbl">${t.rows.map(([i,b,s,go])=>go?`<div class="tap" data-tierfb>${I(i,'','font-size:22px')}<span><b>${b}</b><small>${s}</small></span>${CH('r',16)}</div>`:`<div>${I(i,'','font-size:22px')}<span><b>${b}</b><small>${s}</small></span></div>`).join('')}</div>
  <button class="btn y full tap" style="margin-top:18px" data-fbx>${T('Got it','تمام')}</button>`}
document.addEventListener('click',e=>{const q=s=>e.target.closest&&e.target.closest(s);
  const b=q('#live [data-tierben]');if(b){e.stopPropagation();e.preventDefault();return fbSheet(tierBenHTML(b.dataset.tierben),'tb')}
  if(q('#live [data-tierfb]')){e.stopPropagation();e.preventDefault();fbSheetClose();setTimeout(()=>fbGo('fb'),320)}
},true);
if(S.screen==='loyalty')renderStudio(); /* tier benefits (TIERBEN) now defined */
