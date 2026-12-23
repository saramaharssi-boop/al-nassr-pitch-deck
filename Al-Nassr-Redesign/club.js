/* =====================================================================
   OUR CLUB — Al Nassr digital encyclopedia (past · present · future + news)
   Loaded after app.js: reuses T, I, CH, sb, back, crest, pImg, LU, POS, shImg, hist, go, renderStudio.
   Content key:  ✓ Verified = public club record (sources in NOTES / report)
                 Illustrative = demo content to be replaced with club data
   ===================================================================== */

const IO=(n,st='')=>`<iconify-icon icon="solar:${n}-linear" class="ic" ${st?`style="${st}"`:''}></iconify-icon>`;
const OC=()=>S.oc||(S.oc={ncat:'all',sqv:'list',ag:'u19',agt:'squad',rec:'scorers',era:'e90',tcat:'all'});
const VF=()=>''; /* Verified tags removed from the Club section (user request 2026-12-14) */
const IL=()=>`<span class="oc-src i">${T('Illustrative','توضيحي')}</span>`;
const ocBack=(t,end='')=>`<div class="oc-bar"><button class="icbtn" data-go="back" aria-label="Back">${CH('l',20)}</button><span class="oc-bt">${t}</span>${end||`<button class="icbtn" data-ocgo="csearch" aria-label="Search">${IO('magnifer')}</button>`}</div>`;
const ocH=(eyebrow,title,end='')=>`<div class="oc-sh"><div><h3>${title}</h3></div>${end}</div>`;
const ocMore=(l,go,set='')=>`<button class="oc-more tap" data-ocgo="${go}" ${set?`data-ocs="${set}"`:''}>${l}${CH('r',15)}</button>`;

/* ---------------- data ---------------- */
const OC_SQUAD=()=>{const nat={24:'BRA',1:'KSA',12:'KSA',26:'ESP',3:'FRA',2:'KSA',5:'KSA',23:'KSA',17:'KSA',11:'CRO',79:'POR',19:'KSA',21:'FRA',7:'POR',10:'SEN',80:'BRA',20:'BRA',9:'KSA'};
  const age={24:27,1:26,12:27,26:35,3:26,2:32,5:29,23:25,17:30,11:34,79:27,19:29,21:30,7:41,10:34,80:22,20:21,9:27};
  return [...LU.nas.xi,...LU.nas.subs].map(([n,p,,nm])=>({n,p,nm,nat:nat[n]||'KSA',age:age[n]||25}))};
/* data lists rebuild when the language changes (they used to freeze in the load-time language) */
const ocLZ=f=>{let c,l;const cur=()=>{if(l!==S.lang){l=S.lang;c=f()}return c};const arr=Array.isArray(cur());
 return new Proxy(arr?[]:{},{get:(t,p)=>{const o=cur(),v=o[p];return typeof v==='function'?v.bind(o):v},has:(t,p)=>p in cur(),ownKeys:()=>Reflect.ownKeys(cur()),
 getOwnPropertyDescriptor:(t,p)=>{const d=Reflect.getOwnPropertyDescriptor(cur(),p);if(d&&p!=='length')d.configurable=true;return d}})};
const NATN=ocLZ(()=>({KSA:T('Saudi Arabia','السعودية'),BRA:T('Brazil','البرازيل'),ESP:T('Spain','إسبانيا'),FRA:T('France','فرنسا'),CRO:T('Croatia','كرواتيا'),POR:T('Portugal','البرتغال'),SEN:T('Senegal','السنغال')}));
const ocP=n=>OC_SQUAD().find(x=>x.n===n);
const last=nm=>nm.split(' ').slice(-1)[0];

/* news (sample articles for the prototype, real club photography) */
const OC_NCAT_=()=>[['all',T('All news','كل الأخبار')],['first',T('First team','الفريق الأول')],['ann',T('Announcements','إعلانات النادي')],['acad',T('Academy','الأكاديمية')],['int',T('Interviews','مقابلات')],['match',T('Match updates','تحديثات المباريات')]];
const OC_NEWS=[
 {id:'n1',tAr:'رأسية رونالدو تحسم ليلة متوترة في الأول بارك',dekAr:'رأسية متأخرة من القائد تبقي النصر في الصدارة قبل التوقف الشتوي.',agoAr:'قبل ساعتين',dAr:'١٢ ديسمبر',hlAr:['رونالدو','يرتقي فوق الجميع'],cat:'match',img:'TUVBhLFPVv4',hl:['Ronaldo','rises highest'],t:'Ronaldo’s header settles a tense night at Al-Awwal Park',dek:'A late header from the captain keeps Al Nassr top going into the winter break.',d:'12 Dec',ago:'2 h',pl:'7',
  body:['The captain rose highest in the 81st minute, meeting Coman’s cross from the left to break a stubborn Al-Okhdood block.','It was Ronaldo’s 14th league goal of the season and his third header in four matches. The coaching staff singled out the movement before the cross: a step towards the near post, then a check back into space.'],q:['We stayed patient. When you have players who can decide a game in one moment, you keep giving them the ball.','Head coach']},
 {id:'n2',tAr:'أوزيل: «لقاء كريستيانو حسّسني إن الوقت ما مرّ»',dekAr:'زميل ريال مدريد السابق زار النادي وجلس مع إعلام النصر.',agoAr:'قبل يوم',dAr:'١١ ديسمبر',hlAr:['أوزيل','«زي الأيام الحلوة»'],cat:'int',img:'18tD5rm3itI',hl:['Özil','“Like old times”'],t:'Özil: “Reuniting with Cristiano felt like no time had passed”',dek:'The former Real Madrid team-mate visited the club and sat down with Al Nassr Media.',d:'11 Dec',ago:'1 d',
  body:['Mesut Özil spent a day at the training centre, watching the first team train before joining the squad in the dressing room.','He talked about the club’s ambitions in Asia, the atmosphere in Riyadh and the habits that keep Ronaldo at the top at 41.'],q:['You see the same hunger. Nothing has changed, only the shirt.','Mesut Özil']},
 {id:'n3',tAr:'من داخل التدريبات: تمرين اللمسة الأخيرة قبل كل مباراة على أرضنا',dekAr:'روتين ٢٠ دقيقة يكرره المهاجمون قبل المباراة بيوم.',agoAr:'قبل يومين',dAr:'١٠ ديسمبر',cat:'first',img:'YHQywEqYTbk',t:'Inside training: the finishing drill before every home game',dek:'A 20-minute routine the forwards repeat the day before kick-off.',d:'10 Dec',ago:'2 d',team:'csquad',
  body:['Every session before a home match ends the same way: crosses from both flanks, a timed shot, then a one-touch finish from the edge of the box.','The routine was introduced this season and the forwards say it has changed how they attack the near post.']},
 {id:'n4',tAr:'فريق تحت ١٩ يحسم لقب الدوري قبل نهايته بجولتين',dekAr:'شباب النصر تحت ١٩ يحسمون البطولة بفوز ٣–١ خارج الأرض.',agoAr:'قبل ٤ أيام',dAr:'٩ ديسمبر',cat:'acad',img:'VIPel3nMMR8',t:'U19 clinch the league title with two games to spare',dek:'Al Nassr’s under-19s seal the championship with a 3–1 win away from home.',d:'9 Dec',ago:'4 d',team:'cacad',
  body:['The under-19s confirmed the title with two rounds left after goals from Faisal Al-Otaibi and Rayan Al-Dossari.','Three players from the squad have already trained with the first team this season.']},
 {id:'n5',tAr:'أمسية مراجعة الموسم للأعضاء: تأكيد الموعد والمكان',dekAr:'أعضاء نادي النصر يقدرون يسجلون لأمسية نهاية الموسم مع الفريق الأول.',agoAr:'قبل ٥ أيام',dAr:'٨ ديسمبر',cat:'ann',img:'PCZeH6PrpKw',t:'Members’ season review night: date and venue confirmed',dek:'Nassr Club members can register for the end-of-season evening with the first team.',d:'8 Dec',ago:'5 d',
  body:['The club will host members at Al-Awwal Park for a season review with players, coaching staff and club legends.','Registration opens in the app for Gold and Platinum members first.']},
 {id:'n6',tAr:'كريستيانو يحسمها وراكان يستلمها: قيادة داخل الملعب وخارجه',dekAr:'بعد صافرة النهاية، القائد أهدى كرة المباراة لاعب في أول ظهور له.',agoAr:'قبل أسبوع',dAr:'٦ ديسمبر',cat:'first',img:'8VUyLqfSNO4',t:'Cristiano wins it, Rakan receives it: leadership on and off the pitch',dek:'After the final whistle, the captain handed the match ball to a debutant.',d:'6 Dec',ago:'1 w',pl:'7',
  body:['It was a small gesture that said a lot about the dressing room: the captain gave the match ball to the youngest player on the pitch.','Players describe a squad where senior names set the standard and young players are given space to grow.']},
 {id:'n7',tAr:'«الهدف رقم ٩٨٨ مجرد الهدف الجاي»: رونالدو في الطريق إلى الألف',dekAr:'القائد يتكلم عن الأرقام القياسية والاستمرارية وش اللي لسا يحفّزه.',agoAr:'قبل أسبوع',dAr:'٤ ديسمبر',hlAr:['الطريق إلى','١٠٠٠ هدف'],cat:'int',img:'kwduScskpIc',hl:['Road to','1,000 goals'],t:'“Goal number 988 is just the next one”: Ronaldo on the road to 1,000',dek:'The captain on milestones, longevity and what still drives him.',d:'4 Dec',ago:'1 w',pl:'7',
  body:['Asked about the 1,000-goal mark, Ronaldo smiled: the next goal is always the most important one.','He also spoke about recovery routines, the role of the young Saudi players and the target of winning in Asia with Al Nassr.'],q:['I don’t count. The fans count for me.','Cristiano Ronaldo']},
 {id:'n8',tAr:'كاميرا غرفة الملابس: احتفالات ما بعد الديربي',dekAr:'من خلف الكواليس بعد فوز كان أهم من ثلاث نقاط.',agoAr:'قبل أسبوعين',dAr:'١ ديسمبر',cat:'match',img:'57399QkSxrg',t:'Dressing room cam: the celebrations after the derby',dek:'Behind the scenes after a win that mattered more than three points.',d:'1 Dec',ago:'2 w',team:'csquad',
  body:['Cameras followed the squad down the tunnel and into the dressing room after the final whistle.','Music, songs and a speech from the captain: the full video is on the club channel.']}];
const aT=a=>T(a.t,a.tAr),aDek=a=>T(a.dek,a.dekAr),aD=a=>T(a.d,a.dAr),aHl=a=>S.lang==='ar'&&a.hlAr?a.hlAr:a.hl,aAgo=a=>S.lang==='ar'?a.agoAr:a.ago+' ago';
const ocArt=id=>OC_NEWS.find(a=>a.id===id)||OC_NEWS[0];
const ncatL=k=>(OC_NCAT_().find(c=>c[0]===k)||[,''])[1];

/* eras — facts checked against en.wikipedia.org/wiki/Al_Nassr_FC (13 Dec 2026); v=1 verified */
const OC_ERAS=ocLZ(()=>([
 {k:'e55',y:'1955',y2:'1969',t:T('The founding','التأسيس'),i:T('Young men in Riyadh found a club and give it a name that means “victory”.','مجموعة من الشباب في الرياض يؤسسون ناديًا اسمه يعني الانتصار.'),v:1,
  m:[['1955',T('Al Nassr is founded','تأسيس النصر'),T('The club is founded in Riyadh on 24 October 1955.','تأسس النادي في الرياض في ٢٤ أكتوبر ١٩٥٥.'),1],['1963–64',T('First Division champions','بطل الدرجة الأولى'),T('The club’s first title: the Saudi First Division.','أول لقب: دوري الدرجة الأولى.'),1]],tro:['first'],leg:[]},
 {k:'e70',y:'1970',y2:'1979',t:T('First crowns','أول الألقاب'),i:T('The first major trophies arrive and Al Nassr becomes a national force.','أول البطولات الكبرى ويصبح النصر قوة وطنية.'),v:1,img:'img/club/al-nassr-team-1974.jpg',cap:T('The Al Nassr squad in 1974 · Public domain','فريق النصر ١٩٧٤'),
  m:[['1972–73',T('First Crown Prince Cup','أول كأس ولي العهد'),T('The first of three Crown Prince Cups.','أول ثلاث كؤوس لولي العهد.'),1],['1973–74',T('First league title','أول دوري'),T('Al Nassr win the top flight for the first time, then retain it in 1974–75.','النصر يحقق الدوري لأول مرة ثم يحتفظ به.'),1],['1976',T('First King’s Cup','أول كأس ملك'),T('The King’s Cup comes to Al Nassr for the first time.','أول كأس ملك للنصر.'),1],['1977',T('A legend arrives','وصول أسطورة'),T('Majed Abdullah begins a 21-year career at the club.','ماجد عبدالله يبدأ مسيرة ٢١ عامًا.'),1]],tro:['league','cpc','kings','fed'],leg:['majed']},
 {k:'e80',y:'1980',y2:'1989',t:T('The golden generation','الجيل الذهبي'),i:T('Majed Abdullah, Mohaisen Al-Jam’an and Fahad Al-Bishi: the “Golden Trio”.','ماجد عبدالله ومحيسن الجمعان وفهد البيشي: الثلاثي الذهبي.'),v:1,
  m:[['1979–81',T('Champions twice more','بطل مرتين'),T('Back-to-back league titles in 1979–80 and 1980–81.','دوريان متتاليان.'),1],['1986–87',T('King’s Cup double','كأسا ملك'),T('The King’s Cup in 1986 and again in 1987.','كأس الملك في ١٩٨٦ و١٩٨٧.'),1],['1988–89',T('Fifth league title','الدوري الخامس'),T('Another championship closes a decade of success.','بطولة أخرى تختم العقد.'),1]],tro:['league','kings'],leg:['majed','mohaisen','bishi']},
 {k:'e90',y:'1990',y2:'2000',t:T('Al-Alami: Asia and the world','العالمي: آسيا والعالم'),i:T('The decade that earned the nickname “The Global One”, from Riyadh to Rio.','العقد الذي منح النادي لقب العالمي.'),v:1,
  m:[['1993–95',T('Back-to-back champions','بطل مرتين'),T('League titles in 1993–94 and 1994–95.','الدوري في ١٩٩٤ و١٩٩٥.'),1],['1998',T('Kings of Asia','ملوك آسيا'),T('Asian Cup Winners’ Cup (1–0 v Suwon Samsung) and Asian Super Cup (v Pohang) in the same year.','كأس الكؤوس الآسيوية والسوبر الآسيوي في نفس العام.'),1],['2000',T('Rio de Janeiro','ريو دي جانيرو'),T('At the first FIFA Club World Championship: 1–3 v Real Madrid, 4–3 v Raja Casablanca, 0–2 v Corinthians.','في أول كأس عالم للأندية: فوز على الرجاء ٤–٣.'),1]],tro:['acwc','asc','gcc','league','kings'],leg:['majed','mohaisen','bishi']},
 {k:'e00',y:'2001',y2:'2012',t:T('Rebuilding','إعادة البناء'),i:T('Years of rebuilding, a new generation and the patience of a loyal crowd.','سنوات إعادة البناء وجيل جديد وجمهور وفيّ.'),v:1,
  m:[['2007–08',T('Federation Cup','كأس الاتحاد'),T('The last edition of the Federation Cup goes to Al Nassr.','آخر نسخة من كأس الاتحاد للنصر.'),1],['2009',T('Al-Sahlawi arrives','وصول السهلاوي'),T('The forward who will become the club’s third-highest scorer joins.','وصول ثالث أفضل هداف في تاريخ النادي.'),1]],tro:['fed'],leg:['sahlawi']},
 {k:'e13',y:'2013',y2:'2022',t:T('Return of the champions','عودة البطل'),i:T('League titles in 2013–14 and 2014–15 after almost twenty years, then again in 2018–19.','دوريان متتاليان بعد عشرين سنة تقريبًا ثم الثالث.'),v:1,img:'img/stadium-alawwal.jpg',cap:T('King Saud University Stadium, home since 2020 · CC BY-SA 4.0','ملعب جامعة الملك سعود'),
  m:[['2013–14',T('The wait is over','انتهى الانتظار'),T('League and Crown Prince Cup double.','ثنائية الدوري وكأس ولي العهد.'),1],['2014–15',T('Champions again','بطل مجددًا'),T('A second consecutive league title.','الدوري الثاني على التوالي.'),1],['2018–20',T('Title and two Super Cups','الدوري وسوبران'),T('League champions in 2018–19, Super Cup winners in 2019 and 2020.','بطل الدوري والسوبر مرتين.'),1]],tro:['league','cpc','super'],leg:['sahlawi']},
 {k:'e23',y:'2023',y2:'Today',t:T('The global era','العصر العالمي'),i:T('Cristiano Ronaldo signs and the world starts watching Al Nassr.','كريستيانو رونالدو يوقّع والعالم يتابع النصر.'),v:1,img:'img/club/al-nassr-supporters-2023.jpg',cap:T('Al Nassr supporters · Kskhh, CC BY-SA 4.0','جماهير النصر'),
  m:[['Dec 2022',T('Ronaldo signs','رونالدو يوقّع'),T('Cristiano Ronaldo signs for Al Nassr on 30 December 2022.','رونالدو يوقّع للنصر في ٣٠ ديسمبر ٢٠٢٢.'),1],['2023',T('Arab champions','أبطال العرب'),T('Al Nassr win the Arab Club Champions Cup.','النصر يحقق البطولة العربية للأندية.'),1],['2023–24',T('A league record','رقم قياسي'),T('Ronaldo scores 35 league goals, a Saudi Pro League single-season record.','رونالدو يسجل ٣٥ هدفًا في موسم واحد.'),1],['2025–26',T('Eleventh league title','الدوري الحادي عشر'),T('Champions on the final day: 4–1 v Damac, 86 points to Al Hilal’s 84.','بطل في الجولة الأخيرة ٤–١ على ضمك.'),1]],tro:['arab','league'],leg:['ronaldo']}]));
const ocEra=k=>OC_ERAS.find(e=>e.k===k)||OC_ERAS[3];
const yr=s=>parseInt(s);

/* trophies — 30 major honours (en.wikipedia Al_Nassr_FC, 2025–26 title: spl.com.sa) */
const OC_TRO=ocLZ(()=>([
 {k:'league',c:'dom',t:T('Saudi Pro League','دوري روشن السعودي'),s:'cup',y:['1973–74','1974–75','1979–80','1980–81','1988–89','1993–94','1994–95','2013–14','2014–15','2018–19','2025–26'],i:T('The national championship. The 2025–26 title was clinched on the final day with a 4–1 win over Damac.','بطولة الدوري السعودي.'),v:1},
 {k:'kings',c:'dom',t:T('King’s Cup','كأس الملك'),s:'tall',y:['1976','1981','1986','1987','1990'],i:T('The country’s most prestigious cup competition.','أعرق بطولات الكؤوس في المملكة.'),v:1},
 {k:'cpc',c:'dom',t:T('Crown Prince Cup','كأس ولي العهد'),s:'cup',y:['1972–73','1973–74','2013–14'],i:T('A domestic knockout cup. The 2013–14 win completed a league and cup double.','بطولة كأس محلية.'),v:1},
 {k:'fed',c:'dom',t:T('Federation Cup','كأس الاتحاد السعودي'),s:'tall',y:['1975–76','1997–98','2007–08'],i:T('The Prince Faisal / Federation Cup, discontinued after 2008.','كأس الاتحاد السعودي سابقًا.'),v:1},
 {k:'super',c:'dom',t:T('Saudi Super Cup','كأس السوبر السعودي'),s:'plate',y:['2019','2020'],i:T('Played between the league champions and the King’s Cup winners.','بين بطل الدوري وبطل كأس الملك.'),v:1},
 {k:'first',c:'dom',t:T('Saudi First Division','دوري الدرجة الأولى'),s:'plate',y:['1963–64'],i:T('The club’s first title, before the national top flight was created.','أول ألقاب النادي.'),v:1},
 {k:'acwc',c:'asia',t:T('Asian Cup Winners’ Cup','كأس الكؤوس الآسيوية'),s:'tall',y:['1997–98'],i:T('Al Nassr’s first continental title: 1–0 against Suwon Samsung in the final.','أول لقب قاري للنصر.'),v:1},
 {k:'asc',c:'asia',t:T('Asian Super Cup','كأس السوبر الآسيوي'),s:'plate',y:['1998'],i:T('1–1 against Pohang Steelers, won on away goals.','على بوهانغ بقاعدة الأهداف خارج الأرض.'),v:1},
 {k:'gcc',c:'reg',t:T('GCC Club Championship','بطولة الأندية الخليجية'),s:'cup',y:['1996','1997'],i:T('The Gulf club championship, won in consecutive years.','بطولة الأندية الخليجية.'),v:1},
 {k:'arab',c:'reg',t:T('Arab Club Champions Cup','البطولة العربية للأندية'),s:'cup',y:['2023'],i:T('Arab champions in 2023, Ronaldo’s first trophy with the club.','أبطال العرب ٢٠٢٣.'),v:1}]));
const OC_TCAT=ocLZ(()=>([['all',T('All','الكل')],['dom',T('Domestic','محلية')],['asia',T('Asia','آسيوية')],['reg',T('Arab & Gulf','عربية وخليجية')]]));
const ocTro=k=>OC_TRO.find(t=>t.k===k)||OC_TRO[0];
const ocTotal=()=>OC_TRO.reduce((a,t)=>a+t.y.length,0);
const TROSVG={
 cup:`<svg viewBox="0 0 64 84" aria-hidden="true"><path d="M17 6h30v16c0 11-7 19-15 19s-15-8-15-19z" class="g1"/><path d="M17 11H8c0 11 5 16 12 16M47 11h9c0 11-5 16-12 16" class="st"/><path d="M29 41h6v12h-6z" class="g2"/><path d="M21 53h22l4 10H17z" class="g1"/><rect x="14" y="63" width="36" height="12" rx="2" class="g2"/></svg>`,
 tall:`<svg viewBox="0 0 64 84" aria-hidden="true"><path d="M22 4h20l-2 22c-1 8-4 13-8 13s-7-5-8-13z" class="g1"/><path d="M22 9c-7 0-9 4-9 8s4 8 10 8M42 9c7 0 9 4 9 8s-4 8-10 8" class="st"/><path d="M30 39h4v16h-4z" class="g2"/><circle cx="32" cy="57" r="4" class="g1"/><path d="M22 61h20l3 8H19z" class="g1"/><rect x="16" y="69" width="32" height="8" rx="2" class="g2"/></svg>`,
 plate:`<svg viewBox="0 0 64 84" aria-hidden="true"><circle cx="32" cy="34" r="25" class="g1"/><circle cx="32" cy="34" r="17" class="g2"/><path d="M32 22l3.5 7.5 8 1-6 5.5 1.6 8L32 40l-7.1 4 1.6-8-6-5.5 8-1z" class="g1"/><path d="M24 59h16l3 8H21z" class="g1"/><rect x="18" y="67" width="28" height="10" rx="2" class="g2"/></svg>`};

/* legends — photos only where a free licence exists; otherwise an honest archive frame */
const OC_LEG=ocLZ(()=>([
 {k:'majed',n:'Majed Abdullah',pos:T('Striker','مهاجم'),yrs:'1977–1998',num:'9',nick:T('“The Arabian Pelé”','بيليه العرب'),app:'194',g:'189',stl:T('League only','الدوري فقط'),era:'e80',img:'img/club/majed-abdullah-1984.jpg',cap:T('1984 · Public domain','١٩٨٤'),
  hl:[T('Al Nassr’s all-time top scorer: 259 goals in all competitions','الهداف التاريخي للنصر: ٢٥٩ هدفًا'),T('189 league goals, a Saudi league record','١٨٩ هدفًا في الدوري، رقم قياسي'),T('Third in the IFFHS vote for Asian Player of the Century','ثالث أفضل لاعب آسيوي في القرن'),T('His whole career at one club, 1977–1998','مسيرته كاملة في نادٍ واحد')],
  ach:['league','kings','gcc','acwc'],mo:[[T('1977','١٩٧٧'),T('Debut as a teenager and the start of a 21-year, one-club career.','البداية في سن المراهقة ومسيرة ٢١ عامًا.')],[T('1997–98','١٩٩٨'),T('Ends his career as an Asian Cup Winners’ Cup champion.','يختم مسيرته بطلًا لكأس الكؤوس الآسيوية.')]],v:1},
 {k:'mohaisen',n:'Mohaisen Al-Jam’an',pos:T('Striker · left wing','مهاجم · جناح أيسر'),yrs:'1984–2000',num:'11',nick:T('“The Cobra”','الكوبرا'),app:'136',g:'94',stl:T('League only','الدوري فقط'),era:'e80',img:'img/club/mohaisen-al-jaman.jpg',cap:'CC BY-SA 4.0',
  hl:[T('110 goals in all competitions, fifth on the all-time list','١١٠ أهداف، خامس الهدافين'),T('One of the “Golden Trio” with Majed Abdullah and Fahad Al-Bishi','أحد الثلاثي الذهبي')],
  ach:['league','kings','gcc','acwc','asc'],mo:[[T('1988–89','١٩٨٩'),T('League champion in the year the golden generation peaked.','بطل الدوري في قمة الجيل الذهبي.')],[T('1998','١٩٩٨'),T('Wins the Asian Cup Winners’ Cup and Asian Super Cup.','يحقق كأس الكؤوس والسوبر الآسيوي.')]],v:1},
 {k:'bishi',n:'Fahad Al-Bishi',pos:T('Midfielder','وسط'),yrs:'1984–2000',num:'8',nick:T('Midfield engine of the Golden Trio','محرك وسط الثلاثي الذهبي'),app:'—',g:'—',era:'e90',
  hl:[T('One of the “Golden Trio” with Majed Abdullah and Mohaisen Al-Jam’an','أحد الثلاثي الذهبي'),T('Part of the 1998 continental double side','ضمن فريق الثنائية القارية ١٩٩٨')],
  ach:['league','kings','acwc','asc','gcc'],mo:[[T('1998','١٩٩٨'),T('Asian Cup Winners’ Cup and Asian Super Cup in one year.','كأس الكؤوس والسوبر الآسيوي في عام واحد.')]],v:0},
 {k:'sahlawi',n:'Mohammad Al-Sahlawi',pos:T('Striker','مهاجم'),yrs:'2009–2019',num:'10',nick:T('Goals of the comeback years','أهداف سنوات العودة'),app:'—',g:'131',stl:T('All competitions','كل البطولات'),era:'e13',img:'img/club/mohammad-al-sahlawi-2018.jpg',cap:T('2018, Saudi Arabia kit · CC BY-SA 3.0','٢٠١٨'),
  hl:[T('131 goals, third on the club’s all-time list','١٣١ هدفًا، ثالث الهدافين'),T('Scored through the 2013–14 and 2014–15 title seasons','هداف في موسمي البطولة')],
  ach:['league','cpc','super'],mo:[[T('2013–14','٢٠١٤'),T('League and Crown Prince Cup double.','ثنائية الدوري وكأس ولي العهد.')]],v:1},
 {k:'ronaldo',n:'Cristiano Ronaldo',pos:T('Forward','مهاجم'),yrs:'2023–',num:'7',nick:T('The global era','العصر العالمي'),app:'—',g:'142',stl:T('All competitions','كل البطولات'),era:'e23',img:'img/club/cristiano-ronaldo-al-nassr-2023.jpg',cap:'CC BY 4.0',current:'7',
  hl:[T('142 goals, second on the club’s all-time list','١٤٢ هدفًا، ثاني الهدافين'),T('35 league goals in 2023–24, a Saudi Pro League record','٣٥ هدفًا في موسم، رقم قياسي'),T('Club record scorer in Asian competitions (17)','هداف النادي آسيويًا (١٧)')],
  ach:['arab','league'],mo:[[T('Dec 2022','ديسمبر ٢٠٢٢'),T('Signs for Al Nassr on 30 December 2022.','يوقّع للنصر.')],[T('May 2026','مايو ٢٠٢٦'),T('League champion on the final day, 4–1 v Damac.','بطل الدوري في الجولة الأخيرة.')]],v:1}]));
const ocLeg=k=>OC_LEG.find(l=>l.k===k)||OC_LEG[0];

/* records */
const OC_REC=ocLZ(()=>({
 scorers:{t:T('All-time top scorers','الهدافون التاريخيون'),v:1,rows:[['majed','Majed Abdullah','1977–98','259'],['ronaldo','Cristiano Ronaldo','2023–','142'],['sahlawi','Mohammad Al-Sahlawi','2009–19','131'],['','Abderrazak Hamdallah','2018–23','115'],['mohaisen','Mohaisen Al-Jam’an','1984–2000','110']],u:T('goals','هدف')},
 apps:{t:T('Most appearances','الأكثر مشاركة'),v:0,rows:[['majed','Majed Abdullah','1977–98','—'],['bishi','Fahad Al-Bishi','1984–2000','—'],['mohaisen','Mohaisen Al-Jam’an','1984–2000','—']],u:T('apps','مباراة'),note:T('Majed Abdullah holds the record. Totals are added once confirmed by the club archive.','ماجد عبدالله صاحب الرقم.')},
 ind:{t:T('Individual records','أرقام فردية'),rows:[['ronaldo',T('Most league goals in one season','أكثر أهداف في موسم'),'Cristiano Ronaldo · 2023–24','35',1],['majed',T('Most Saudi league goals','أكثر أهداف في الدوري'),'Majed Abdullah · 1977–98','189',1],['ronaldo',T('Top scorer in Asian competitions','هداف النادي آسيويًا'),'Cristiano Ronaldo','17',1],['majed',T('Seasons at one club','مواسم في نادٍ واحد'),'Majed Abdullah','21',1]],u:''},
 team:{t:T('Team records','أرقام الفريق'),rows:[['',T('League titles','ألقاب الدوري'),T('Most recent: 2025–26','آخرها ٢٠٢٥–٢٦'),'11',1],['',T('Major honours','البطولات الرسمية'),T('All competitions','كل البطولات'),'30',1],['',T('Continental titles in one year','لقبان قاريان في عام'),'1998','2',1],['',T('Club World Championship win','فوز في كأس العالم للأندية'),T('4–3 v Raja Casablanca, 2000','٤–٣ على الرجاء'),'1',1]],u:''}}));
const OC_RTAB=ocLZ(()=>([['scorers',T('Top scorers','الهدافون')],['apps',T('Appearances','المشاركات')],['ind',T('Individual','فردية')],['team',T('Team','الفريق')]]));

/* academy (illustrative names — no real minors) */
const OC_AG=[['u19','U19'],['u17','U17'],['u15','U15'],['u13','U13']];
const OC_YOUTH=ocLZ(()=>([
 {id:'y1',n:'Faisal Al-Otaibi',p:'FW',num:'9',age:18,ag:'u19',s:T('Top scorer in the U19 league, already training with the first team.','هداف دوري تحت ١٩.'),st:[['Apps',18],['Goals',14],['Assists',5]]},
 {id:'y2',n:'Rayan Al-Dossari',p:'MF',num:'8',age:18,ag:'u19',s:T('Press-resistant number 8 with a long-range shot.','لاعب وسط قوي تحت الضغط.'),st:[['Apps',20],['Goals',6],['Assists',9]]},
 {id:'y3',n:'Turki Al-Harbi',p:'DF',num:'4',age:17,ag:'u19',s:T('Left-footed centre-back, captain of the U19 side.','قلب دفاع أعسر وقائد الفريق.'),st:[['Apps',21],['Tackles',58],['Clean sheets',9]]},
 {id:'y4',n:'Nasser Al-Qahtani',p:'GK',num:'1',age:16,ag:'u17',s:T('Shot-stopper called up to the national U17 squad.','حارس مستدعى لمنتخب تحت ١٧.'),st:[['Apps',15],['Saves',61],['Clean sheets',7]]},
 {id:'y5',n:'Omar Al-Shehri',p:'FW',num:'11',age:16,ag:'u17',s:T('Quick winger who loves to go one-against-one.','جناح سريع.'),st:[['Apps',17],['Goals',9],['Assists',7]]},
 {id:'y6',n:'Abdulaziz Al-Mutairi',p:'MF',num:'6',age:14,ag:'u15',s:T('Calm on the ball, reads the game beyond his age.','هادئ مع الكرة.'),st:[['Apps',14],['Goals',3],['Assists',6]]}]));
const OC_YFIX={u19:[['Sat 20 Dec','Al-Hilal U19','H','16:00'],['Fri 26 Dec','Al-Ittihad U19','A','17:30']],u17:[['Sun 21 Dec','Al-Shabab U17','H','15:00']],u15:[['Sat 20 Dec','Al-Ahli U15','A','10:00']],u13:[['Fri 19 Dec','Al-Fateh U13','H','09:30']]};
const OC_YRES={u19:[['Al-Qadsiah U19','W','3–1'],['Al-Taawoun U19','W','2–0'],['Al-Ettifaq U19','D','1–1']],u17:[['Al-Hilal U17','L','0–1'],['Al-Fayha U17','W','4–2']],u15:[['Al-Shabab U15','W','2–1']],u13:[['Al-Raed U13','W','5–0']]};
const OC_YTAB={u19:[['Al Nassr',52,1],['Al-Hilal',44],['Al-Ittihad',41],['Al-Ahli',37]],u17:[['Al-Hilal',40],['Al Nassr',38,1],['Al-Shabab',33],['Al-Ahli',30]],u15:[['Al Nassr',31,1],['Al-Ahli',29],['Al-Hilal',27],['Al-Ettifaq',22]],u13:[['Al Nassr',24,1],['Al-Fateh',21],['Al-Shabab',18],['Al-Raed',15]]};

/* ---------------- shared bits ---------------- */
const ocImg=i=>i.includes('/')?i:shImg(i);
const newsRow=a=>`<button class="news oc-news ocn2r tap" data-ocgo="cart" data-ocs="art=${a.id}"><div class="th" style="background-image:url(${ocImg(a.img)})"></div><div class="ocn2"><h4>${aT(a)}</h4><small>${ncatL(a.cat)} · ${aAgo(a)}</small></div></button>`;
const trophyMini=t=>`<span class="oc-tsv ${t.s}">${TROSVG[t.s]}</span>`;
const legPhoto=(l,cls='')=>l.img?`<span class="oc-lp ${cls}" style="background-image:url(${l.img})">${cls==='xl'&&l.cap?`<small class="cr">${l.cap}</small>`:''}</span>`:`<span class="oc-lp arc ${cls}"><b class="num">${l.num}</b><small>${T('Archive photo','صورة أرشيفية')}<br>${T('to be supplied by club','من أرشيف النادي')}</small></span>`;
const statP=(p,n)=>{const r=k=>((parseInt(n)*37+k*13)%23);
  const base=[[T('Apps','مباريات'),14+r(1)%6],[T('Minutes','دقائق'),N(1080+r(2)*40)],[T('Goals','أهداف'),p==='GK'?0:p==='DF'?r(3)%3:p==='MF'?2+r(3)%5:6+r(3)%10],[T('Assists','صناعة'),p==='GK'?0:1+r(4)%7],[T('Yellow','صفراء'),r(5)%5],[T('Red','حمراء'),r(6)%10===0?1:0]];
  const pos={GK:[[T('Saves','تصديات'),38+r(7)],[T('Clean sheets','شباك نظيفة'),4+r(8)%6],[T('Save %','نسبة التصدي'),(70+r(9)%12)+'%'],[T('Claims','إمساك العرضيات'),12+r(1)%10]],
   DF:[[T('Tackles won','افتكاك'),24+r(7)],[T('Interceptions','قطع'),18+r(8)],[T('Aerial duels won','كرات هوائية'),(55+r(9))+'%'],[T('Clearances','إبعاد'),40+r(2)*2]],
   MF:[[T('Pass accuracy','دقة التمرير'),(84+r(7)%9)+'%'],[T('Key passes','تمريرات مفتاحية'),20+r(8)],[T('Chances created','فرص'),25+r(9)],[T('Ball recoveries','استعادة'),60+r(2)*2]],
   FW:[[T('Shots','تسديدات'),38+r(7)*2],[T('On target','على المرمى'),(42+r(8))+'%'],[T('Conversion','تحويل'),(18+r(9)%10)+'%'],[T('xG','الأهداف المتوقعة'),(6+r(2)%8)+'.'+r(3)%10]]}[p];
  return {base,pos}};

/* ---------------- LANDING · Our Club ---------------- */
function ourClub(){
  const HERO=['n1','n2','n7'].map(ocArt),lat=OC_NEWS.filter(a=>!['n1','n2','n7'].includes(a.id)).concat(OC_NEWS.filter(a=>['n1','n2','n7'].includes(a.id))).slice(0,9),ld=ocLeg('majed');
  return `${sb()}
  <div class="ah ios">${crest(44)}<div class="hi"><small>${T('Est. 1955 · Riyadh','تأسس ١٩٥٥ · الرياض')}</small><b class="pt">${T('Our Club','نادينا')}</b></div>
   <button class="icbtn tap" data-ocgo="csearch" aria-label="${T('Search the club','ابحث في النادي')}">${IO('magnifer')}</button><button class="ava tap" data-go="member" aria-label="${T('Profile','الملف الشخصي')}">S</button></div>

  <div class="row oc-stories" style="margin-top:8px" data-kx="cst">${[[T('News','الأخبار'),shImg('TUVBhLFPVv4'),'cnews','ncat=all'],[T('Squad','الفريق'),pImg('7'),'csquad',''],[T('Legends','الأساطير'),'img/club/majed-abdullah-1984.jpg','cleg',''],[T('History','التاريخ'),'img/club/al-nassr-team-1974.jpg','chist','era=e70'],[T('Trophies','البطولات'),'','ctro','tcat=all'],[T('Academy','الأكاديمية'),shImg('VIPel3nMMR8'),'cacad',''],[T('Stadium','الملعب'),'img/stadium-alawwal.jpg','cstad','',1]]
    .map(([l,img,go,set,seen])=>`<button class="story tap ${seen?'seen':''}" aria-label="${l}" data-ocgo="${go}" ${set?`data-ocs="${set}"`:''}><div class="ring">${img?`<div style="background-image:url(${img})"></div>`:`<div class="oc-stro">${TROSVG.cup}</div>`}</div></button>`).join('')}</div>
  <div class="oc-qa px" data-kx="qa">${[['notebook-minimalistic',T('News','الأخبار'),'cnews','ncat=all'],['users-group-rounded',T('Squad','الفريق'),'csquad',''],['crown-star',T('Legends','الأساطير'),'cleg',''],['history',T('History','التاريخ'),'chist',''],['cup-star',T('Trophies','البطولات'),'ctro',''],['square-academic-cap',T('Academy','الأكاديمية'),'cacad',''],['chart-2',T('Records','الأرقام'),'crec',''],['shield-star',T('Identity','الهوية'),'cident',''],['buildings-2',T('Stadium','الملعب'),'cstad','']]
    .map(([i,l,go,set])=>`<button class="tap" data-ocgo="${go}" ${set?`data-ocs="${set}"`:''}>${I(i,'','font-size:26px')}<span>${l}</span></button>`).join('')}</div>

  <section class="oc-today">
   ${ocH('',T('Latest news','آخر الأخبار'),ocMore(T('All news','كل الأخبار'),'cnews','ncat=all'))}
   <div class="oc-hrow" data-kx="hero">${HERO.map((a,i)=>`<button class="hero oc-hero tap" data-ocgo="cart" data-ocs="art=${a.id}"><span class="ph" style="background-image:url(${ocImg(a.img)})"></span><span class="scrim"></span>
     <span class="cnt"><span class="tag ochtag">${ncatL(a.cat)}</span><h2 class="d1">${aHl(a)[0]}<br><em>${aHl(a)[1]}</em></h2><small>${aAgo(a)} · ${T('Read story','اقرأ الخبر')}</small><span class="dots">${HERO.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</span></span></button>`).join('')}</div>
   <div class="ocn3" data-kx="nl">${lat.map(a=>newsRow(a)).join('')}</div>
  </section>

  <section class="oc-leg">
   ${ocH(T('Since 1955','منذ ١٩٥٥'),T('Our legacy','إرثنا'))}
   <button class="oc-cab tap" data-ocgo="ctro"><span class="l"><span class="oc-eb">${T('Trophy cabinet','خزانة البطولات')}</span><b class="num">${ocTotal()}</b><small>${T('major honours','بطولة رسمية')} · ${OC_TRO.find(t=>t.k==='league').y.length} ${T('league titles','دوري')}</small>${VF()}</span><span class="r ph" style="background-image:url(img/club/ronaldo-league-trophy-2026.jpg)"></span></button>
   <div class="oc-tl"><div class="oc-tlh"><span class="oc-eb">${T('Club history','تاريخ النادي')}</span>${ocMore(T('Timeline','الخط الزمني'),'chist')}</div>
    <div class="oc-tls">${OC_ERAS.map(e=>`<button class="tap" data-ocgo="chist" data-ocs="era=${e.k}"><b class="num">${e.y}</b><span>${e.t}</span></button>`).join('')}</div></div>
   <div class="oc-lgr">
    <button class="oc-lgc tap" data-ocgo="cleg">${legPhoto(ld)}<span class="tx"><span class="oc-eb">${T('Club legends','أساطير النادي')}</span><b>${ld.n}</b><small>${ld.yrs}</small></span></button>
    <button class="oc-rc tap" data-ocgo="crec"><span class="oc-eb">${T('Club records','أرقام النادي')}</span><b class="num">35</b><small>${T('league goals in one season · Ronaldo, 2023–24','هدفًا في موسم واحد · رونالدو')}</small><span class="go">${T('All records','كل الأرقام')} ${CH('r',14)}</span></button>
   </div>
  </section>

  <section>
   ${ocH(T('Senior to academy','من الأول إلى الأكاديمية'),T('Our teams','فرقنا'))}
   <div class="oc-teams px">
    <button class="oc-tm a tap" data-ocgo="csquad"><span class="ph" style="background-image:url(img/club/al-nassr-team-2025.jpg);background-position:center 40%"></span><span class="tx"><b>${T('The squad','قائمة الفريق')}</b><small>${OC_SQUAD().length} ${T('players · Season 2026/27','لاعب · موسم ٢٠٢٦/٢٧')}</small></span></button>
    <button class="oc-tm b tap" data-ocgo="cacad"><span class="tx"><span class="oc-eb">${T('Next generation','الجيل القادم')}</span><b>${T('The future wears yellow','المستقبل أصفر')}</b><small>U19 · U17 · U15 · U13</small></span><span class="bgc"><span class="big num">U19</span></span><img class="stk" src="img/club/next-gen-angelo.png?v=2" alt=""><span class="tag">${T("Rising star","نجم صاعد")}<span class="ball">${I('football','','font-size:22px')}</span></span></button>
   </div>
  </section>

  <section>
   ${ocH(T('Explore','استكشف'),T('Discover more','اكتشف المزيد'))}
   <div class="oc-disc px">
    <button class="tap" data-ocgo="cident"><span class="th id">${crest(34)}</span><span class="tx"><b>${T('Club identity','هوية النادي')}</b><small>${T('Crest, colours, nicknames, anthem','الشعار والألوان والألقاب والنشيد')}</small></span>${CH('r',18)}</button>
    <button class="tap" data-ocgo="cstad"><span class="th" style="background-image:url(img/stadium-alawwal.jpg)"></span><span class="tx"><b>${T('Stadium & facilities','الملعب والمرافق')}</b><small>${T('Al-Awwal Park and the training centre','الأول بارك ومركز التدريب')}</small></span>${CH('r',18)}</button>
   </div>
  </section>
  <div style="height:24px"></div>`;
}

/* ---------------- NEWS ---------------- */
function cnews(){const o=OC(),L=OC_NEWS.filter(a=>o.ncat==='all'||a.cat===o.ncat),[a0,...rest]=L;
  return `${sb()}${ocBack(T('News','الأخبار'))}
  <h1 class="oc-pt d1 px">${ncatL(o.ncat)}</h1>
  <div class="oc-tabs" data-kx="ncat">${OC_NCAT_().map(([k,l])=>`<button class="${o.ncat===k?'on':''}" data-ocs="ncat=${k}">${l}</button>`).join('')}</div>
  ${a0?`<button class="oc-nbig tap" data-ocgo="cart" data-ocs="art=${a0.id}"><span class="ph" style="background-image:url(${ocImg(a0.img)})"></span><span class="tx"><em>${ncatL(a0.cat)} · ${aD(a0)}</em><b>${aT(a0)}</b><small>${aDek(a0)}</small></span></button>`:`<p class="oc-empty px">${T('No stories in this category yet.','لا توجد أخبار في هذا التصنيف.')}</p>`}
  <div class="px">${rest.map(a=>newsRow(a)).join('')}</div>
  <p class="oc-key px">${IL()} ${T('Sample articles for the prototype, with real club photography.','مقالات تجريبية بصور حقيقية من النادي.')}</p><div style="height:24px"></div>`}

function cart(){const a=ocArt(OC().art),rel=OC_NEWS.filter(x=>x.id!==a.id&&(x.cat===a.cat||(a.pl&&x.pl===a.pl))).slice(0,3),p=a.pl&&ocP(a.pl);
  const link=p?`<button class="oc-link tap" data-ocgo="cpl" data-ocs="pl=${p.n}"><span class="ph" style="background-image:url(${pImg(p.n)})"></span><span class="tx"><span class="oc-eb">${T('In this story','في هذا الخبر')}</span><b>${p.nm}</b><small>#${p.n} · ${POS[p.p]}</small></span><span class="go">${T('Profile','الملف')} ${CH('r',14)}</span></button>`
   :a.team?`<button class="oc-link tap" data-ocgo="${a.team}"><span class="ph tm">${crest(30)}</span><span class="tx"><span class="oc-eb">${T('In this story','في هذا الخبر')}</span><b>${a.team==='cacad'?T('Next generation','الجيل القادم'):T('First team','الفريق الأول')}</b><small>${T('Explore the team','استكشف الفريق')}</small></span><span class="go">${CH('r',16)}</span></button>`:'';
  return `<div class="oc-ahero" style="background-image:url(${ocImg(a.img)})"><div class="sh"></div>${sb()}${ocBack('',`<button class="icbtn" data-ocshare aria-label="Share">${I('share')}</button>`)}</div>
  <article class="oc-art px"><em class="oc-eb">${ncatL(a.cat)}</em><h1>${aT(a)}</h1><p class="dek">${aDek(a)}</p>
   <div class="meta"><span>${aD(a)} ${T('2026','٢٠٢٦')} · ${T('Al Nassr Media','إعلام النصر')}</span><span>${IL()}</span></div>
   <p>${a.body[0]}</p>${a.q?`<blockquote><p>${a.q[0]}</p><cite>${a.q[1]}</cite></blockquote>`:''}${a.body.slice(1).map(b=>`<p>${b}</p>`).join('')}
   ${link}
   <div class="oc-share"><span>${T('Share','شارك')}</span>${[['link','link'],['WhatsApp','chat-round-dots'],['X','hashtag'],['Instagram','camera']].map(([l,ic])=>`<button class="tap" data-ocshare aria-label="${l}">${I(ic,'','font-size:18px')}</button>`).join('')}</div>
  </article>
  ${rel.length?`${ocH(T('Related','ذات صلة'),T('Keep reading','اقرأ أيضًا'))}<div class="oc-nl px">${rel.map(x=>newsRow(x)).join('')}</div>`:''}<div style="height:28px"></div>`}

/* ---------------- HISTORY ---------------- */
function chist(){const o=OC(),e=ocEra(o.era),i=OC_ERAS.indexOf(e),pv=OC_ERAS[i-1],nx=OC_ERAS[i+1];
  return `${sb()}${ocBack(T('Club history','تاريخ النادي'),'<span style="width:40px;flex:none"></span>').replace('class="oc-bar"','class="oc-bar stk"')}
  <div class="oc-eras" data-kx="era">${OC_ERAS.map(x=>`<button class="${x.k===e.k?'on':''}" data-ocs="era=${x.k}"><b class="num">${x.y}</b></button>`).join('')}</div>
  <section class="oc-era ${e.img?'img':''}" ${e.img?`style="--im:url(${e.img})"`:''}>${e.img&&e.cap?`<small class="cr">${e.cap}</small>`:''}
   <span class="yr num">${e.y}<i>–</i>${e.y2}</span><h1 class="d1">${e.t}</h1><p>${e.i}</p>${e.v?VF():IL()}</section>
  ${ocH(T('Moments','لحظات'),T('The stories of this era','قصص هذه الحقبة'))}
  <ol class="oc-mo px">${e.m.map(([y,t,d,v])=>`<li><span class="y num">${y}</span><div><b>${t}</b><p>${d}</p>${v?VF():IL()}</div></li>`).join('')}</ol>
  ${e.img?'':`<div class="oc-arch px"><span class="fr"><b class="num">${e.y}</b><small>${T('Archive photographs from the club museum will appear here.','صور أرشيفية من متحف النادي ستظهر هنا.')}</small></span></div>`}
  ${e.tro.length?`${ocH(T('Achievements','الإنجازات'),T('Won in this era','بطولات هذه الحقبة'))}<div class="oc-ach">${e.tro.map(k=>{const t=ocTro(k),yy=t.y.filter(y=>yr(y)>=yr(e.y)&&(e.y2==='Today'||yr(y)<=yr(e.y2)));return `<button class="tap" data-ocgo="ctro" data-ocs="tro=${k}">${trophyMini(t)}<b>${t.t}</b><small class="num">${yy.join(' · ')||t.y.join(' · ')}</small></button>`}).join('')}</div>`:''}
  ${e.leg.length?`${ocH(T('Legends','الأساطير'),T('Who made this era','صنّاع هذه الحقبة'))}<div class="oc-lgl px">${e.leg.map(k=>{const l=ocLeg(k);return `<button class="tap" data-ocgo="clegp" data-ocs="leg=${k}">${legPhoto(l,'sm')}<span><b>${l.n}</b><small>${l.pos} · ${l.yrs}</small></span>${CH('r',16)}</button>`}).join('')}</div>`:''}
  <div class="oc-pn px">${pv?`<button class="pv tap" data-ocs="era=${pv.k}">${CH('l',14)}${T('Previous','السابق')} · <b>${pv.t}</b></button>`:''}${nx?`<button class="nx tap" data-ocs="era=${nx.k}"><span><small class="num">${nx.y}–${nx.y2}</small><span class="lb">${T('Next era','الحقبة التالية')}</span><b class="d1">${nx.t}</b></span><i>${CH('r',20)}</i></button>`:''}</div><div style="height:28px"></div>`}

/* ---------------- TROPHIES ---------------- */
function ctro(){const o=OC(),L=OC_TRO.filter(t=>o.tcat==='all'||t.c===o.tcat),sel=o.tro&&ocTro(o.tro);
  return `${sb()}${ocBack(T('Trophy cabinet','خزانة البطولات'))}
  <section class="oc-tch"><b class="num">${ocTotal()}</b><div><span class="oc-eb">${T('Major honours','بطولة رسمية')}</span><p>${T('From the First Division in 1963–64 to league champions in 2025–26.','من أول كأس ملك ١٩٧٤ إلى البطولة العربية ٢٠٢٣.')}</p>${VF()}</div></section>
  <div class="oc-tabs" data-kx="tcat">${OC_TCAT.map(([k,l])=>`<button class="${o.tcat===k?'on':''}" data-ocs="tcat=${k}">${l}</button>`).join('')}</div>
  <div class="oc-shelf px">${L.map(t=>`<button class="tap ${sel&&sel.k===t.k?'on':''}" data-ocs="tro=${t.k}">${trophyMini(t)}<b class="num c">×${t.y.length}</b><span>${t.t}</span></button>`).join('')}</div>
  <div style="height:24px"></div>
  ${sel?`<div class="oc-tsbg" data-ocs="tro="></div><div class="oc-tsh"><div class="grab"></div><button class="chx tap" data-ocs="tro=" aria-label="Close">✕</button>
    <div class="h">${trophyMini(sel)}<div><span class="oc-eb">${{dom:T('Domestic','محلية'),asia:T('Asia','آسيا'),reg:T('Arab & Gulf','عربية وخليجية')}[sel.c]}</span><h2 class="d1">${sel.t}</h2></div></div>
    <div class="cnt"><b class="num">${sel.y.length}</b><span>${sel.y.length>1?T('titles','ألقاب'):T('title','لقب')}</span>${sel.v?VF():IL()}</div>
    <p>${sel.i}</p><span class="oc-eb">${T('Winning seasons','مواسم التتويج')}</span>
    <div class="yrs">${sel.y.map(y=>{const e=OC_ERAS.slice().reverse().find(x=>yr(y)>=yr(x.y))||OC_ERAS[0];return `<button class="tap" data-ocgo="chist" data-ocs="era=${e.k};tro=">${y}</button>`}).join('')}</div>
    <small class="hint">${T('Tap a year to open that era in the club history.','اضغط على السنة لفتح الحقبة في التاريخ.')}</small></div>`:''}`}

/* ---------------- LEGENDS ---------------- */
function cleg(){const [a,...r]=OC_LEG;
  return `${sb()}${ocBack(T('Club legends','أساطير النادي'))}
  <h1 class="oc-pt d1 px">${T('Legends','الأساطير')}</h1><p class="oc-sub px">${T('The players who built the name. Every profile links to the era they defined.','اللاعبون الذين صنعوا الاسم.')}</p>
  <button class="oc-lhero tap" data-ocgo="clegp" data-ocs="leg=${a.k}">${legPhoto(a,'xl')}<span class="tx"><span class="oc-eb">${a.yrs} · ${a.pos}</span><b class="d1">${a.n}</b><small>${a.nick}</small></span></button>
  <div class="oc-lgg px">${r.map(l=>`<button class="tap" data-ocgo="clegp" data-ocs="leg=${l.k}">${legPhoto(l)}<b>${l.n}</b><small>${l.pos} · ${l.yrs}</small></button>`).join('')}</div>
  <p class="oc-key px">${T('Photos appear only where the club holds the rights or a free licence exists.','تظهر الصور فقط عند توفر الحقوق.')}</p><div style="height:24px"></div>`}

function clegp(){const l=ocLeg(OC().leg),e=ocEra(l.era);
  return `<div class="oc-lph ${l.img?'':'arc'}">${l.img?`<span class="ph" style="background-image:url(${l.img})"></span>`:`<span class="bn num">${l.num}</span>`}<div class="sh"></div>${sb()}${ocBack('')}
   <div class="tx px"><span class="oc-eb">${T('Club legend','أسطورة النادي')} · ${l.pos}</span><h1 class="d1">${l.n}</h1><small>${l.nick}</small></div></div>
  <div class="oc-lfacts px"><div><span>${T('At Al Nassr','مع النصر')}</span><b class="num">${l.yrs}</b></div><div><span>${T('Apps','مباريات')}</span><b class="num">${l.app}</b></div><div><span>${T('Goals','أهداف')}</span><b class="num">${l.g}</b></div></div>
  <p class="oc-key px" style="margin-top:8px">${l.v?VF():IL()} ${l.stl?l.stl+'. ':''}${T('“—” means not yet confirmed with the club archive.','«—» تعني لم يتأكد بعد.')}${l.cap?` · ${T('Photo','الصورة')}: ${l.cap}`:''}</p>
  ${ocH(T('Career highlights','أبرز المحطات'),'')}<ul class="oc-hl px">${l.hl.map(h=>`<li>${h}</li>`).join('')}</ul>
  ${ocH(T('Achievements','الإنجازات'),T('With Al Nassr','مع النصر'))}<div class="oc-ach">${l.ach.map(k=>{const t=ocTro(k);return `<button class="tap" data-ocgo="ctro" data-ocs="tro=${k}">${trophyMini(t)}<b>${t.t}</b><small class="num">×${t.y.length}</small></button>`}).join('')}</div>
  ${ocH(T('Iconic moments','لحظات خالدة'),'')}<ol class="oc-mo px">${l.mo.map(([y,d])=>`<li><span class="y num">${y}</span><div><p>${d}</p></div></li>`).join('')}</ol>
  ${ocH(T('Related','ذات صلة'),'')}<div class="oc-disc px">
   <button class="tap" data-ocgo="chist" data-ocs="era=${e.k}"><span class="th era num">${e.y}</span><span class="tx"><b>${e.t}</b><small>${T('The era in the club history','الحقبة في تاريخ النادي')}</small></span>${CH('r',18)}</button>
   <button class="tap" data-ocgo="crec" data-ocs="rec=scorers"><span class="th era">${I('ranking','','font-size:22px')}</span><span class="tx"><b>${T('Club records','أرقام النادي')}</b><small>${T('Where he ranks all-time','ترتيبه التاريخي')}</small></span>${CH('r',18)}</button>
   ${l.current?`<button class="tap" data-ocgo="cpl" data-ocs="pl=${l.current}"><span class="th" style="background-image:url(${pImg(l.current)})"></span><span class="tx"><b>${T('Current player profile','ملف اللاعب الحالي')}</b><small>${T('Season stats and news','إحصائيات الموسم والأخبار')}</small></span>${CH('r',18)}</button>`:''}
  </div><div style="height:28px"></div>`}

/* ---------------- FIRST TEAM ---------------- */
const PITCH={24:[50,88],12:[19,62],26:[35,71],3:[65,71],2:[81,62],17:[23,45],11:[50,50],79:[77,45],21:[23,22],7:[50,14],10:[77,22]};
function csquad(){const o=OC(),SQ=OC_SQUAD(),G={GK:T('Goalkeepers','حراس المرمى'),DF:T('Defenders','المدافعون'),MF:T('Midfielders','لاعبو الوسط'),FW:T('Forwards','المهاجمون')};
  const list=['GK','DF','MF','FW'].map(p=>`<h6 class="oc-gp px">${G[p]}<span class="num">${SQ.filter(x=>x.p===p).length}</span></h6><div class="oc-sl px">${SQ.filter(x=>x.p===p).map(x=>`<button class="tap" data-ocgo="cpl" data-ocs="pl=${x.n}"><span class="num n">${x.n}</span><span class="ph" style="background-image:url(${pImg(x.n)})"></span><span class="tx"><b>${x.nm}</b><small>${NATN[x.nat]} · ${x.age}</small></span>${CH('r',16)}</button>`).join('')}</div>`).join('');
  const pitch=`<div class="oc-pitch"><i class="hl"></i><i class="cc"></i><i class="pa t"></i><i class="pa b"></i><div class="pl">${LU.nas.xi.map(([n,,,nm])=>{const [x,y]=PITCH[n];return `<button class="pm tap" style="left:${x}%;top:${y}%" data-ocgo="cpl" data-ocs="pl=${n}"><span class="ph" style="background-image:url(${pImg(n)})"></span><b><i class="num">${n}</i>${last(nm)}</b></button>`}).join('')}</div></div>
    <p class="oc-key px">${T('Illustrative 4-3-3. The line-up changes from match to match.','تشكيلة توضيحية ٤-٣-٣.')}</p>
    <h6 class="oc-gp px">${T('Squad options','بقية القائمة')}</h6><div class="oc-bench px">${LU.nas.subs.map(([n,p,,nm])=>`<button class="tap" data-ocgo="cpl" data-ocs="pl=${n}"><span class="ph" style="background-image:url(${pImg(n)})"></span><b class="num">${n}</b><small>${last(nm)}</small></button>`).join('')}</div>`;
  return `${sb()}${ocBack(`${T('The squad','قائمة الفريق')}<small>${T('Season 26/27','موسم 26/27')}</small>`)}
  <div class="oc-seg px"><button class="${o.sqv==='list'?'on':''}" data-ocs="sqv=list">${I('list','','font-size:17px')}${T('By position','حسب المركز')}</button><button class="${o.sqv==='pitch'?'on':''}" data-ocs="sqv=pitch">${I('football','','font-size:17px')}${T('On the pitch','على الملعب')}</button></div>
  ${o.sqv==='pitch'?pitch:list}<div style="height:24px"></div>`}

function cpl(){const id=OC().pl||'7';
  if(id.startsWith('y'))return cyp(id);
  const p=ocP(id)||ocP('7'),{base,pos}=statP(p.p,p.n),news=OC_NEWS.filter(a=>a.pl===p.n),leg=OC_LEG.find(l=>l.current===p.n);
  const bio=p.n==='7'?T('Five-time Ballon d’Or winner and Portugal’s captain. Signed for Al Nassr on 30 December 2022, set a Saudi Pro League record with 35 goals in 2023–24 and won the 2025–26 league title.','الفائز بالكرة الذهبية خمس مرات.'):T(`${p.nm} is part of Al Nassr’s 2026/27 first-team squad. Biography, career history and statistics in this prototype are illustrative.`,'نبذة توضيحية.');
  return `<div class="oc-pph"><span class="ph" style="background-image:url(${pImg(p.n)})"></span><div class="sh"></div>${sb()}${ocBack('','<span style="width:40px"></span>')}
   <div class="tx px"><b class="no num">${p.n}</b><div><span class="oc-eb">${POS[p.p]}</span><h1 class="d1"><span>${p.nm.split(' ').slice(0,-1).join(' ')}</span>${last(p.nm)}</h1></div></div></div>
  <div class="oc-pfacts px">${[[T('Number','الرقم'),p.n],[T('Nationality','الجنسية'),NATN[p.nat]],[T('Age','العمر'),p.age],[T('Position','المركز'),POS[p.p]]].map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>
  <p class="oc-bio px">${bio}</p>
  ${ocH(T('Season 2026/27','موسم ٢٦/٢٧'),T('Statistics','الإحصائيات'),IL())}
  <div class="oc-stb px">${base.slice(0,4).map(([k,v],i)=>`<div class="${i===2&&p.p==='FW'||i===3&&p.p==='MF'?'hi':''}"><b class="num">${v}</b><span>${k}</span></div>`).join('')}</div>
  <div class="oc-cards px"><span><i class="yc"></i>${base[4][1]} ${T('yellow','صفراء')}</span><span><i class="rc"></i>${base[5][1]} ${T('red','حمراء')}</span></div>
  <h6 class="oc-gp px">${T(`${POS[p.p]} stats`,'إحصائيات المركز')}</h6>
  <div class="oc-pst px">${pos.map(([k,v])=>`<div><span>${k}</span><b class="num">${v}</b></div>`).join('')}</div>
  ${ocH(T('Career','المسيرة'),'',IL())}
  <ol class="oc-car px">${(p.n==='7'?[['2023–','Al Nassr'],['2021–22','Manchester United'],['2018–21','Juventus'],['2009–18','Real Madrid'],['2003–09','Manchester United'],['2002–03','Sporting CP']]:[['2025–','Al Nassr'],['2021–25',T('Previous club','النادي السابق')],['2018–21',T('Youth & first contract','البدايات')]]).map(([y,c])=>`<li><span class="num">${y}</span><b>${c}</b></li>`).join('')}</ol>
  ${leg?`<button class="oc-link tap px-m" data-ocgo="clegp" data-ocs="leg=${leg.k}"><span class="ph tm">${I('crown','','font-size:22px;color:var(--y)')}</span><span class="tx"><span class="oc-eb">${T('Already a legend','أسطورة بالفعل')}</span><b>${T('Read his Al Nassr story','قصته مع النصر')}</b></span><span class="go">${CH('r',16)}</span></button>`:''}
  ${news.length?`${ocH(T('Related news','أخبار ذات صلة'),'')}<div class="oc-nl px">${news.map(a=>newsRow(a)).join('')}</div>`:''}<div style="height:28px"></div>`}

/* youth profile */
function cyp(id){const y=OC_YOUTH.find(x=>x.id===id)||OC_YOUTH[0];
  return `${sb()}${ocBack(T('Next generation','الجيل القادم'))}
  <div class="oc-yph px"><span class="num big">${y.num}</span><div><span class="oc-eb">${y.ag.toUpperCase()} · ${POS[y.p]}</span><h1 class="d1">${y.n}</h1><small>${T('Age','العمر')} ${y.age} · ${T('Saudi Arabia','السعودية')}</small></div></div>
  <p class="oc-bio px">${y.s}</p>
  <div class="oc-stb px">${y.st.map(([k,v])=>`<div><b class="num">${v}</b><span>${k}</span></div>`).join('')}</div>
  <p class="oc-key px">${IL()} ${T('Academy players are illustrative. Real youth profiles follow the club’s safeguarding policy.','لاعبو الأكاديمية توضيحيون.')}</p>
  <div class="px" style="margin-top:18px"><button class="btn o full tap" data-ocgo="back">${T('Back to the academy','العودة للأكاديمية')}</button></div><div style="height:24px"></div>`}

/* ---------------- NEXT GENERATION ---------------- */
function cacad(){const o=OC(),ag=o.ag,ys=OC_YOUTH.filter(y=>y.ag===ag),nw=OC_NEWS.filter(a=>a.cat==='acad');
  const tabs=[['squad',T('Squad','الفريق')],['fix',T('Fixtures','المباريات')],['res',T('Results & table','النتائج والترتيب')],['news',T('News','الأخبار')]];
  const body={squad:`<div class="oc-sl px">${(ys.length?ys:OC_YOUTH.slice(0,2)).map(y=>`<button class="tap" data-ocgo="cpl" data-ocs="pl=${y.id}"><span class="num n">${y.num}</span><span class="ph yo num">${S.lang==='ar'&&window.ocArT?ocArT(y.n)[0]:y.n.split(' ').map(w=>w[0]).join('').slice(0,2)}</span><span class="tx"><b>${y.n}</b><small>${POS[y.p]} · ${y.age}</small></span>${CH('r',16)}</button>`).join('')}</div>`,
   fix:`<div class="oc-yf px">${OC_YFIX[ag].map(([d,op,ha,t])=>`<div><span class="d">${d}</span><b>${ha==='H'?`Al Nassr ${ag.toUpperCase()} <i>${T('v','ضد')}</i> ${op}`:`${op} <i>${T('v','ضد')}</i> Al Nassr ${ag.toUpperCase()}`}</b><span class="num t">${t}</span></div>`).join('')}</div>`,
   res:`<div class="oc-yf px">${OC_YRES[ag].map(([op,r,s])=>`<div><span class="rs ${r}">${{W:T('W','ف'),D:T('D','ت'),L:T('L','خ')}[r]}</span><b>${T('vs','ضد')} ${op}</b><span class="num t">${s}</span></div>`).join('')}</div>
     <h6 class="oc-gp px">${T('League table','جدول الترتيب')}</h6><div class="oc-ytb px">${OC_YTAB[ag].map(([n,p,me],i)=>`<div class="${me?'me':''}"><span class="num">${i+1}</span><b>${n}</b><span class="num">${p}</span></div>`).join('')}</div>`,
   news:`<div class="oc-nl px">${nw.map(a=>newsRow(a)).join('')}</div>`}[o.agt];
  return `${sb()}${ocBack(T('Next generation','الجيل القادم'))}
  <section class="oc-ah px"><span class="oc-eb">${T('Al Nassr Academy','أكاديمية النصر')}</span><h1 class="d1">${T('The future<br>wears yellow','المستقبل<br>أصفر')}</h1><p>${T('Four age groups, one pathway to the first team.','أربع فئات، طريق واحد للفريق الأول.')}</p></section>
  <div class="oc-seg px ag">${OC_AG.map(([k,l])=>`<button class="${ag===k?'on':''}" data-ocs="ag=${k}">${l}</button>`).join('')}</div>
  ${ocH(T('Ones to watch','مواهب للمتابعة'),T('Emerging players','مواهب صاعدة'),IL())}
  <div class="oc-yw" data-kx="yw">${OC_YOUTH.map(y=>`<button class="tap ${y.ag===ag?'':'dim'}" data-ocgo="cpl" data-ocs="pl=${y.id}"><span class="num">${y.num}</span><b>${y.n}</b><small>${y.ag.toUpperCase()} · ${POS[y.p]}</small></button>`).join('')}</div>
  <div class="oc-tabs" data-kx="agt" style="margin-top:22px">${tabs.map(([k,l])=>`<button class="${o.agt===k?'on':''}" data-ocs="agt=${k}">${l}</button>`).join('')}</div>
  <div style="margin-top:14px">${body}</div>
  <p class="oc-key px">${IL()} ${T('Academy squads, fixtures and tables are demo content.','محتوى الأكاديمية تجريبي.')}</p><div style="height:24px"></div>`}

/* ---------------- RECORDS ---------------- */
function crec(){const o=OC(),R0=OC_REC[o.rec],top=o.rec==='scorers'||o.rec==='apps';
  const lnk=lk=>{const lg=lk&&ocLeg(lk);return lg?(lg.current&&!top?`data-ocgo="cpl" data-ocs="pl=${lg.current}"`:`data-ocgo="clegp" data-ocs="leg=${lk}"`):''};
  const av=(lk,n)=>{const lg=lk&&OC_LEG.find(l=>l.k===lk);return lg&&(lg.current||lg.img)?`<span class="av" style="background-image:url(${lg.current?pImg(lg.current):lg.img})"></span>`:`<span class="av ini">${S.lang==='ar'&&window.ocArT?ocArT(n)[0]:n.split(' ').map(w=>w[0]).slice(0,2).join('')}</span>`};
  const max=Math.max(...R0.rows.map(r=>parseInt(r[3])||0))||1;
  const tabs=`<div class="oc-rtab px" data-kx="rec">${OC_RTAB.map(([k,l])=>`<button class="tap ${o.rec===k?'on':''}" data-ocs="rec=${k}">${l}</button>`).join('')}</div>`;
  let body;
  if(top){const [l0,...rest]=R0.rows,lg0=l0[0]&&OC_LEG.find(l=>l.k===l0[0]),g0=lnk(l0[0]);
    body=`<${g0?'button':'div'} class="oc-rlead tap" ${g0} ${lg0&&lg0.img?`style="background-image:url(${lg0.img})"`:''}><span class="scrim"></span>
      <span class="tx"><span class="oc-eb">#1 · ${o.rec==='scorers'?T('All-time top scorer','الهداف التاريخي'):T('Most appearances','الأكثر مشاركة')}</span><b class="nm d1">${l0[1]}</b><small>${l0[2]}</small></span>
      <span class="v"><b class="num">${l0[3]}</b>${R0.u?`<small>${R0.u}</small>`:''}</span></${g0?'button':'div'}>
     <div class="oc-rlist px">${rest.map(([lk,n,sub,v],i)=>{const g=lnk(lk),pc=(parseInt(v)||0)/max*100;
      return `<${g?'button':'div'} class="row ${g?'tap':''}" ${g}><span class="rk num">${i+2}</span>${av(lk,n)}<span class="tx"><b>${n}</b><small>${sub}</small>${pc?`<i class="rbar"><i style="width:${pc}%"></i></i>`:''}</span><span class="v"><b class="num">${v}</b>${R0.u?`<small>${R0.u}</small>`:''}</span></${g?'button':'div'}>`}).join('')}</div>`}
  else body=`<div class="oc-rcards px">${R0.rows.map(([lk,n,sub,v])=>{const g=lnk(lk);
      return `<${g?'button':'div'} class="c ${g?'tap':''}" ${g}><b class="num">${v}</b><span class="tx"><b>${n}</b><small>${sub}</small></span>${g?CH('r',15):''}</${g?'button':'div'}>`}).join('')}</div>`;
  return `${sb()}${ocBack(T('Club records','أرقام النادي'))}
  ${tabs}${top?'':`<h6 class="oc-gp px">${R0.t}</h6>`}${body}
  <p class="oc-key px">${R0.v===1?T('All competitions, as of December 2026.','كل البطولات حتى ديسمبر ٢٠٢٦.'):R0.v===0?R0.note:T('Public club records.','أرقام موثّقة.')}</p><div style="height:24px"></div>`}

/* ---------------- IDENTITY & STADIUM ---------------- */
function cident(){
  return `${sb()}${ocBack(T('Club identity','هوية النادي'))}
  <section class="oc-idh"><img src="img/al-nassr.svg" alt="Al Nassr crest"><h1 class="d1">${T('Al Nassr','النصر')}</h1><p>${T('“Victory” — founded in Riyadh on 24 October 1955.','الانتصار — تأسس في الرياض ٢٤ أكتوبر ١٩٥٥.')}</p>${VF()}</section>
  ${ocH(T('Colours','الألوان'),T('Yellow and blue','الأصفر والأزرق'))}<div class="oc-sw px"><div class="y"><b>${T('Nassr yellow','أصفر النصر')}</b><span>#FFDF00</span></div><div class="b"><b>${T('Royal blue','الأزرق الملكي')}</b><span>#1746C7</span></div><div class="n"><b>${T('Night navy','الكحلي')}</b><span>#080D20</span></div></div>
  ${ocH(T('Nicknames','الألقاب'),'',VF())}<div class="oc-nk px">${[['العالمي','Al-Alami',T('“The Global One”, earned through Asia and the 2000 Club World Championship.','لقب العالمي.')],['فارس نجد','Faris Najd',T('“The Knight of Najd”, the region around Riyadh.','فارس منطقة نجد.')],['الأصفر الكبير','Al-Asfar Al-Kabir',T('“The Big Yellow”.','الأصفر الكبير.')]].map(([a,e,d])=>`<div><b class="ar">${a}</b>${S.lang==='ar'?'':`<span>${e}</span>`}<p>${d}</p></div>`).join('')}</div>
  ${ocH(T('The anthem','النشيد'),T('Nassr anthem','نشيد النصر'))}<div class="px"><div class="oc-anth">
   <div class="hd"><button class="pp tap" data-ocan aria-label="${T('Play anthem','شغّل النشيد')}">${I('play','','font-size:24px')}</button><div class="tt"><b>${T('Al Nassr anthem','نشيد النصر')}</b><small class="num" data-ocanclk>0:00 / ${fmtS(ANTHEM_LEN)}</small></div>${I('music-note-2','','font-size:22px;color:var(--y);opacity:.8')}</div>
   <div class="oc-abar"><i data-ocanbar></i></div>
   <div class="ly" data-ocanly>${ANTHEM_LINES.map(([t,ar,en],i)=>`<p data-t="${t}" class="${i===0?'on':''}"><b>${ar}</b>${S.lang==='ar'?'':`<small>${en}</small>`}</p>`).join('')}</div>
   <small class="ft">${T('Sing it with the whole stadium on match day in the Match Center.','غنّه مع الملعب كله يوم المباراة.')}</small></div></div>
  <div style="height:24px"></div>`}

function cstad(){
  return `<div class="oc-sth" style="background-image:url(img/stadium-alawwal.jpg)"><div class="sh"></div>${sb()}${ocBack('',`<button class="icbtn" data-ocshare aria-label="Share">${I('share')}</button>`)}<div class="tx px"><span class="oc-eb">${T('Home ground','ملعبنا')}</span><h1 class="d1">${T('Al-Awwal Park','الأول بارك')}</h1></div></div>
  <div class="oc-pfacts px">${[[T('Capacity','السعة'),'26,004'],[T('City','المدينة'),T('Riyadh','الرياض')],[T('Home since','منذ'),'2020'],[T('Official name','الاسم الرسمي'),T('King Saud Univ. Stadium','ملعب جامعة الملك سعود')]].map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>
  <p class="oc-key px">${VF()} ${T('Some sources list 25,000.','بعض المصادر تذكر ٢٥ ألف.')} &nbsp; <small>${T('Photo: Alina.chiorean, CC BY-SA 4.0','الصورة: CC BY-SA 4.0')}</small></p>
  ${ocH(T('Facilities','المرافق'),'',IL())}
  <div class="oc-fac px">${[['dumbbell-large',T('Training centre','مركز التدريب'),T('Three pitches, gym and recovery pools.','ثلاثة ملاعب وصالة ومسابح استشفاء.')],['square-academic-cap',T('Academy campus','مقر الأكاديمية'),T('Home of the U13 to U19 squads.','مقر فئات الناشئين.')],['cup-star',T('Club museum','متحف النادي'),T('Trophies, shirts and archive photographs.','الكؤوس والقمصان والصور الأرشيفية.')],['ticket',T('Stadium tours','جولات الملعب'),T('Book a tunnel-to-pitch tour.','احجز جولة.')]].map(([ic,t,d])=>`<div>${I(ic,'','font-size:22px;color:var(--y)')}<b>${t}</b><small>${d}</small></div>`).join('')}</div>
  <div style="height:24px"></div>`}

/* ---------------- SEARCH ---------------- */
function ocIndex(){return [
  ...OC_SQUAD().map(p=>({k:T('Player','لاعب'),t:p.nm,s:`#${p.n} · ${POS[p.p]}`,go:'cpl',set:`pl=${p.n}`,im:pImg(p.n)})),
  ...OC_LEG.map(l=>({k:T('Legend','أسطورة'),t:l.n,s:`${l.pos} · ${l.yrs}`,go:'clegp',set:`leg=${l.k}`})),
  ...OC_TRO.map(t=>({k:T('Trophy','بطولة'),t:t.t,s:t.y.join(', '),go:'ctro',set:`tro=${t.k}`})),
  ...OC_ERAS.map(e=>({k:T('History','تاريخ'),t:e.t,s:`${e.y}–${e.y2}`,go:'chist',set:`era=${e.k}`})),
  ...OC_ERAS.flatMap(e=>e.m.map(m=>({k:T('Moment','لحظة'),t:m[1],s:m[0],go:'chist',set:`era=${e.k}`}))),
  ...OC_NEWS.map(a=>({k:T('News','خبر'),t:aT(a),s:ncatL(a.cat),go:'cart',set:`art=${a.id}`,im:ocImg(a.img)})),
  ...OC_YOUTH.map(y=>({k:T('Academy','الأكاديمية'),t:y.n,s:`${y.ag.toUpperCase()} · ${POS[y.p]}`,go:'cpl',set:`pl=${y.id}`}))]}
function ocResults(q){q=(q||'').trim().toLowerCase();
  if(!q)return `<h6 class="oc-gp">${T('Popular','الأكثر بحثًا')}</h6><div class="oc-pop">${['Ronaldo','Majed Abdullah','1998','King’s Cup','U19','Al-Awwal Park'].map(s=>`<button class="tap" data-ocq="${s}">${s}</button>`).join('')}</div>`;
  const R1=ocIndex().filter(x=>(x.t+' '+x.s+' '+x.k).toLowerCase().includes(q)).slice(0,14);
  if(!R1.length)return `<p class="oc-empty">${T('Nothing found for','لا نتائج لـ')} “${q}”.</p>`;
  return `<div class="oc-sr">${R1.map(x=>`<button class="tap" data-ocgo="${x.go}" data-ocs="${x.set}">${x.im?`<span class="ph" style="background-image:url(${x.im})"></span>`:`<span class="ph ic">${I({'Legend':'crown','Trophy':'cup-star','History':'history','Moment':'history','Academy':'star-shine'}[x.k]||'document-text','','font-size:18px')}</span>`}<span class="tx"><em>${x.k}</em><b>${x.t}</b><small>${x.s}</small></span></button>`).join('')}</div>`}
function csearch(){
  return `${sb()}<div class="oc-sbar"><button class="icbtn" data-go="back" aria-label="Back">${CH('l',20)}</button><label>${IO('magnifer','font-size:19px')}<input id="oc-q" type="search" autocomplete="off" placeholder="${T('Search the club encyclopedia','ابحث في موسوعة النادي')}" value="${OC().q||''}"></label></div>
  <div class="px" id="oc-res">${ocResults(OC().q)}</div><div style="height:24px"></div>`}

/* ---------------- wiring ---------------- */
Object.assign(R,{club:ourClub,cnews,cart,chist,ctro,cleg,clegp,csquad,cpl,cacad,crec,cident,cstad,csearch});
{const i=SCREENS.findIndex(s=>s.k==='club');SCREENS[i].n=T('Our Club','نادينا');
 SCREENS.splice(i+1,0,
  {k:'cnews',n:T('Club · News','النادي · الأخبار'),nav:'club'},{k:'cart',n:T('Club · Article','النادي · مقال'),nav:'club',hide:1},
  {k:'chist',n:T('Club · History','النادي · التاريخ'),nav:'club'},{k:'ctro',n:T('Club · Trophies','النادي · البطولات'),nav:'club'},
  {k:'cleg',n:T('Club · Legends','النادي · الأساطير'),nav:'club'},{k:'clegp',n:T('Club · Legend profile','النادي · ملف أسطورة'),nav:'club',hide:1},
  {k:'csquad',n:T('Club · First team','النادي · الفريق الأول'),nav:'club'},{k:'cpl',n:T('Club · Player profile','النادي · ملف لاعب'),nav:'club',hide:1},
  {k:'cacad',n:T('Club · Next generation','النادي · الجيل القادم'),nav:'club'},{k:'crec',n:T('Club · Records','النادي · الأرقام'),nav:'club'},
  {k:'cident',n:T('Club · Identity','النادي · الهوية'),nav:'club',hide:1},{k:'cstad',n:T('Club · Stadium','النادي · الملعب'),nav:'club',hide:1},
  {k:'csearch',n:T('Club · Search','النادي · البحث'),nav:'club',hide:1});}
Object.assign(NOTES,{
 club:[[T('Encyclopedia, not “About us”','موسوعة لا صفحة تعريف'),'Past, present and future on one page: Club today (news) → Our legacy (trophies, history, legends, records) → Our teams → Discover more. Each block has its own composition so the page reads like an editorial index, not a grid of equal cards.','FC Barcelona · Club'],
  [T('News without taking over','الأخبار بدون أن تطغى'),'One featured story + three text-first rows + shortcuts to announcements, interviews and team updates. Everything else lives in News.','Barça · Real Madrid'],
  [T('Verified vs illustrative','موثّق مقابل توضيحي'),'Every fact carries a source state. Verified = public club record (founding, honours, stadium). Illustrative = demo stats and copy to be replaced with club data.','Content governance']],
 chist:[[T('Eras, not one long article','حقب بدل مقال طويل'),'Pick an era on the year rail; each era has a hero statement, moments on a timeline, the trophies won and the legends who defined it. Previous/next keeps the story moving.','FC Barcelona · History']],
 ctro:[[T('Pride first','الفخر أولًا'),'One big total, then a shelf of trophies with counts. Tapping a trophy opens its winning seasons; each year links back to the history era.','Barça trophy room']],
 csquad:[[T('Two ways to browse','طريقتان للتصفح'),'List grouped by position for scanning; pitch view for the illustrative shape of the team. Both open the same player profile.','Man City · Bayern apps']],
 cpl:[[T('Stats that fit the position','إحصائيات حسب المركز'),'Shared season stats (apps, minutes, goals, assists, cards) plus a position block: saves for keepers, duels for defenders, passing for midfielders, shooting for forwards.','Premier League · Bayern']],
 cacad:[[T('The academy gets its own stage','مساحة خاصة للأكاديمية'),'Age-group switch, ones to watch, squad, fixtures, results & table and academy news. Youth names are illustrative to protect minors.','Barça La Masia']],
 crec:[[T('Records you can explore','أرقام قابلة للاستكشاف'),'Leaderboards for scorers and appearances, plus individual and team records. Rows link to legend and player profiles.','Club record books']]});
Object.assign(NOTES,{cnews:NOTES.club.slice(1,2),cart:[[T('Stories connect to people','الأخبار مرتبطة بالأشخاص'),'Articles about a player link to his profile; team stories link to the first team or academy. Related articles keep fans reading.','Barça · Bayern news']],cleg:NOTES.chist,clegp:NOTES.chist,cident:NOTES.club.slice(2),cstad:NOTES.club.slice(2),csearch:NOTES.club.slice(0,1)});

/* club anthem player (identity page) */
const ocA={au:null,iv:null};
function ocAnStop(){if(ocA.au)ocA.au.pause();clearInterval(ocA.iv);ocA.iv=null;const b=document.querySelector('#live [data-ocan]');if(b)b.innerHTML=I('play','','font-size:24px')}
function ocAnTick(){const root=document.querySelector('#live .oc-anth');if(!root||!ocA.au)return ocAnStop();const t=ocA.au.currentTime,L=ocA.au.duration||ANTHEM_LEN;
  root.querySelector('[data-ocanbar]').style.width=Math.min(100,t/L*100)+'%';root.querySelector('[data-ocanclk]').textContent=`${fmtS(Math.floor(t))} / ${fmtS(Math.floor(L))}`;
  const ps=[...root.querySelectorAll('[data-ocanly] p')];let cur=0;ps.forEach((p,i)=>{if(t>=+p.dataset.t)cur=i});ps.forEach((p,i)=>{p.classList.toggle('on',i===cur);p.classList.toggle('past',i<cur)});
  const ly=root.querySelector('[data-ocanly]'),c=ps[cur];if(c)ly.scrollTo({top:c.offsetTop-ly.offsetTop-ly.clientHeight/2+c.clientHeight/2,behavior:'smooth'});
  if(ocA.au.ended)ocAnStop()}
function ocAnToggle(){if(ocA.iv)return ocAnStop();if(typeof anStop==='function')anStop();
  if(!ocA.au)ocA.au=new Audio('audio/anthem.mp3');ocA.au.play().catch(()=>{});ocA.iv=setInterval(ocAnTick,250);const b=document.querySelector('#live [data-ocan]');if(b)b.innerHTML=I('pause','','font-size:24px')}
function ocNav(k){if(ocA.iv)ocAnStop();if(k==='back')return go('back');hist.push(S.screen);S.screen=k;renderStudio();const sc=document.querySelector('#live .scroll');if(sc)sc.scrollTop=0;if(k==='csearch')setTimeout(()=>{const q=$('oc-q');q&&q.focus()},60)}
function ocRefresh(){const sc=document.querySelector('#live .scroll'),y=sc?sc.scrollTop:0,kx={};document.querySelectorAll('#live [data-kx]').forEach(e=>kx[e.dataset.kx]=e.scrollLeft);
  renderStudio();const s2=document.querySelector('#live .scroll');if(s2)s2.scrollTop=y;document.querySelectorAll('#live [data-kx]').forEach(e=>{if(kx[e.dataset.kx]!=null)e.scrollLeft=kx[e.dataset.kx]})}
function ocToast(msg){const scr=document.querySelector('#live .scr');if(!scr)return;scr.querySelectorAll('.oc-toast').forEach(e=>e.remove());scr.insertAdjacentHTML('beforeend',`<div class="oc-toast">${I('check-circle','','font-size:18px')}${msg}</div>`);setTimeout(()=>scr.querySelectorAll('.oc-toast').forEach(e=>e.remove()),1800)}
document.addEventListener('click',e=>{
  const an=e.target.closest&&e.target.closest('#live [data-ocan]');if(an){e.stopPropagation();e.preventDefault();return ocAnToggle()}
  if(ocA.iv&&e.target.closest&&e.target.closest('#live [data-go]'))ocAnStop();
  const sh=e.target.closest&&e.target.closest('#live [data-ocshare]');if(sh){e.stopPropagation();e.preventDefault();return ocToast(T('Link copied · ready to share','تم نسخ الرابط'))}
  const qq=e.target.closest&&e.target.closest('#live [data-ocq]');if(qq){e.stopPropagation();OC().q=qq.dataset.ocq;const i=$('oc-q');if(i)i.value=OC().q;$('oc-res').innerHTML=ocResults(OC().q);return}
  const t=e.target.closest&&e.target.closest('#live [data-ocs],#live [data-ocgo]');if(!t)return;
  e.stopPropagation();e.preventDefault();
  (t.dataset.ocs||'').split(';').filter(Boolean).forEach(kv=>{const [k,v]=kv.split('=');OC()[k]=v||null});
  if(t.dataset.ocgo)ocNav(t.dataset.ocgo);else ocRefresh();
},true);
document.addEventListener('input',e=>{if(e.target.id!=='oc-q')return;OC().q=e.target.value;$('oc-res').innerHTML=ocResults(e.target.value)});
if(S._want&&R[S._want]&&S.screen!==S._want)S.screen=S._want;
if(R[S.screen]&&S.screen.startsWith('c'))renderStudio();

/* player page: back arrow pinned to the phone screen while the page scrolls */
window.ocPin=function(){const scr=document.querySelector('#live .scr');if(!scr)return;scr.querySelectorAll(':scope>.oc-pin').forEach(e=>e.remove());
  scr.querySelectorAll('.scroll .oc-tsbg,.scroll .oc-tsh').forEach(e=>{e.classList.remove('rv','ld','skh');e.querySelectorAll(':scope>.skel').forEach(x=>x.remove());scr.appendChild(e)}); /* trophy sheet: real bottom sheet over the screen */
};
