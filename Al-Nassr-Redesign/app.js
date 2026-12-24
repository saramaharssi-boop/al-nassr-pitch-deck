/* Al Nassr · visual redesign — design system + clickable screens */
const S={lang:'en',md:false,screen:'home',view:'ds',guess:[2,1],locked:false,moment:null,clubTab:'squad',chList:true,fxMore:{},mcTab:'live',mcState:'live',lv:4,lvPick:{},lvAudio:null,lvAuto:null,lvLive:4,lvWin:null,lvWinOk:false,lvSetG:[false,false],lvJust:null,chEnd:{},chSeen:{},chOpen:null,luTeam:'nas',gcTab:'pred',gcMore:{},gcVote:null,fxComp:'rsl',fxCal:false};
const T=(en,ar)=>S.lang==='ar'&&ar?ar:en;
/* lists built with T() rebuild when the language changes (otherwise they freeze in the load-time language) */
const LZ=(f,arr)=>{let c,l;const cur=()=>{if(l!==S.lang){l=S.lang;c=f()}return c};return new Proxy(arr?[]:{},{get:(t,p)=>{const o=cur(),v=o[p];return typeof v==='function'?v.bind(o):v},has:(t,p)=>p in cur(),ownKeys:()=>Reflect.ownKeys(cur()),getOwnPropertyDescriptor:(t,p)=>{const d=Reflect.getOwnPropertyDescriptor(cur(),p);if(d&&p!=='length')d.configurable=true;return d}})};
const $=id=>document.getElementById(id);
const I=(n,c='',st='')=>`<iconify-icon icon="solar:${n}-bold" class="ic ${c}" ${st?`style="${st}"`:''}></iconify-icon>`;
const YT=['ueMHr-usYXM','rNWqx0Be0I0','pzQ0-oLUgIw','V1JIrsnne0k'];
const yt=(i,q='hqdefault')=>`https://i.ytimg.com/vi/${YT[i]}/${q}.jpg`;
const SHT={YHQywEqYTbk:'A little target practice before showtime',_18tD5rm3itI:'Özil speaks to us after reuniting with Ronaldo','6ORJCc1hWkM':'Ronaldo & Joao before the game',Y3x3XBywbic:'A special moment shared with the family','57399QkSxrg':'Here comes the match-winner',AuM8b5TguBI:'One head. Three points. Cristiano Ronaldo','3nXII-uxsTU':'One goal worth watching again and again','8VUyLqfSNO4':'Cristiano wins it. Rakan receives it. That’s leadership',kwduScskpIc:'Ronaldo scores goal no. 988',VIPel3nMMR8:'Enough time for one more pass'};
const shImg=id=>`img/sh-${id}.jpg`,shLink=id=>`https://www.youtube.com/shorts/${id}`,shT=id=>SHT[id]||SHT['_'+id]||'';
const reel=id=>`<a class="reel tap" href="${shLink(id)}" target="_blank" style="background-image:url(${shImg(id)})"><span class="pl">${I('play','','font-size:16px;color:#fff')}</span><div class="rcap">${shT(id)}<small>@AlNassrSaudi</small></div></a>`;
const ytLink=i=>`https://www.youtube.com/watch?v=${YT[i]}`;

/* ---------- graphic primitives ---------- */
const crest=(s=40)=>`<img class="crest" src="img/al-nassr.svg" width="${s}" height="${s}" alt="Al Nassr">`;
const opp=(s=56)=>`<img class="oppl" src="img/al-okhdood.svg" style="height:${s}px;width:auto" alt="Al-Okhdood">`;
/* flat player cut-out placeholder (swap for club photography) */
function cut(num,{body='#0B1330',kit='#0B1330',nc='#FFDF00',rim='rgba(255,255,255,.18)',cls='cut'}={}){
  return `<svg class="${cls}" viewBox="0 0 300 340" preserveAspectRatio="xMidYMax meet">
  <path d="M128 168v56q22 16 44 0v-56z" fill="${body}"/>
  <path d="M20 340l12-58c8-32 38-52 80-62l38-8 38 8c42 10 72 30 80 62l12 58z" fill="${kit}" stroke="${rim}" stroke-width="3"/>
  <path d="M120 214l30 34 30-34" fill="none" stroke="${nc}" stroke-width="7" stroke-linejoin="round"/>
  <ellipse cx="150" cy="124" rx="50" ry="60" fill="${body}" stroke="${rim}" stroke-width="3"/>
  <ellipse cx="99" cy="130" rx="8" ry="13" fill="${body}"/><ellipse cx="201" cy="130" rx="8" ry="13" fill="${body}"/>
  <path d="M100 116c-2-46 26-62 52-62 32 0 52 20 48 60-10-16-28-24-50-24-24 0-40 10-50 26z" fill="${body}" stroke="${rim}" stroke-width="3"/>
  <text x="150" y="318" text-anchor="middle" font-family="Archivo" font-weight="900" font-stretch="62%" font-size="58" fill="${nc}">${num}</text></svg>`;
}
const jersey=(c='#FFDF00',t='#1746C7',n='')=>`<svg viewBox="0 0 120 120" width="118" height="118"><path d="M38 14l-26 14 8 24 12-5v57h56V47l12 5 8-24-26-14c-3 8-10 12-22 12S41 22 38 14z" fill="${c}"/><path d="M38 14c3 8 10 12 22 12s19-4 22-12" fill="none" stroke="${t}" stroke-width="5"/><path d="M12 28l8 24 6-2.5-8-24z" fill="${t}"/><path d="M108 28l-8 24-6-2.5 8-24z" fill="${t}"/>${n?`<text x="60" y="80" text-anchor="middle" font-family="Archivo" font-weight="900" font-stretch="62%" font-size="34" fill="${t}">${n}</text>`:''}</svg>`;
const scarf=()=>`<svg viewBox="0 0 120 120" width="118" height="118"><g transform="rotate(-28 60 60)"><rect x="8" y="48" width="104" height="26" rx="6" fill="#1746C7"/><rect x="20" y="48" width="10" height="26" fill="#FFDF00"/><rect x="42" y="48" width="10" height="26" fill="#FFDF00"/><rect x="68" y="48" width="10" height="26" fill="#FFDF00"/><rect x="90" y="48" width="10" height="26" fill="#FFDF00"/><path d="M10 74v10M18 74v10M102 74v10M110 74v10" stroke="#FFDF00" stroke-width="3"/></g></svg>`;
/* flat achievement badges */
const SH={shield:'M42 3l36 12v30c0 24-16 40-36 48C22 85 6 69 6 45V15z',hex:'M42 2l37 21v40L42 86 5 63V23z',round:'M42 4a40 40 0 1 1 0 80a40 40 0 1 1 0-80z'};
function badge(shape,bg,fg,icon,label,sub,o={}){
  return `<div class="badge ${o.lock?'lock':''}"><div style="position:relative;width:76px;height:84px">
  <svg viewBox="0 0 84 92" style="width:76px;height:84px">${o.rib?`<path d="M24 70l-8 20 12-5 8 7 6-20zM60 70l8 20-12-5-8 7-6-20z" fill="${o.rib}"/>`:''}<path d="${SH[shape]}" fill="${bg}"/><path d="${SH[shape]}" fill="none" stroke="${fg}" stroke-opacity=".25" stroke-width="2" transform="translate(42 44) scale(.82) translate(-42 -44)"/></svg>
  <div style="position:absolute;inset:0 0 8px;display:flex;align-items:center;justify-content:center;color:${fg}">${o.num?`<span class="num" style="font-size:34px">${o.num}</span>`:I(icon,'','font-size:32px')}</div>
  ${o.lock?`<div style="position:absolute;right:-2px;bottom:4px;width:26px;height:26px;border-radius:9px;background:var(--n2);display:flex;align-items:center;justify-content:center;opacity:1">${I('lock-keyhole','','font-size:15px;color:var(--t2)')}</div>`:''}
  </div><div>${label}${sub?`<small>${sub}</small>`:''}</div></div>`;
}
const ring=(p,s=96,c='#FFDF00',tr='#1C2948',w=10,inner='')=>{const r=(s-w)/2,C=2*Math.PI*r;return `<div style="position:relative;width:${s}px;height:${s}px"><svg width="${s}" height="${s}" style="transform:rotate(-90deg)"><circle cx="${s/2}" cy="${s/2}" r="${r}" fill="none" stroke="${tr}" stroke-width="${w}"/><circle cx="${s/2}" cy="${s/2}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${C*p} ${C}"/></svg><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">${inner}</div></div>`};
const CH=(d='r',sz=16,c='currentColor')=>`<svg class="chev ${d==='l'?'':'chr'} flip" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d==='l'?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}"/></svg>`;
let _pid=0;
const stripes=(w=360,h=440,cx=-40,cy=560)=>{const id='sp'+(++_pid),mv=!matchMedia('(prefers-reduced-motion: reduce)').matches,C=(dy)=>Array.from({length:19},(_,i)=>`<circle cx="${cx}" cy="${cy+dy}" r="${42+i*48}">${mv?`<animate attributeName="r" from="${42+i*48}" to="${90+i*48}" dur="5s" repeatCount="indefinite"/>`:''}</circle>`).join('');
 return `<svg class="stripes" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true"><defs><clipPath id="${id}">${Array.from({length:Math.ceil(w/90)+1},(_,i)=>`<rect x="${i*90+45}" y="0" width="45" height="${h}"/>`).join('')}</clipPath></defs><g fill="none" stroke="currentColor" stroke-width="22">${C(0)}</g><g clip-path="url(#${id})"><rect width="${w}" height="${h}" fill="var(--n1)"/><g fill="none" stroke="currentColor" stroke-width="22">${C(-11)}</g></g></svg>`};
const sb=()=>`<div class="sb"><span>9:41</span><div class="isl"></div><div class="ic2"><s><b style="height:4px"></b><b style="height:6px"></b><b style="height:8px"></b><b style="height:10px"></b></s><i></i></div></div>`;
const back=(t,end='')=>`<div class="bar"><button class="icbtn" data-go="back">${CH('l',20)}</button><h1 class="pt">${t}</h1>${end||'<span style="width:40px"></span>'}</div>`;
const sh=(t,a,go)=>`<div class="sh"><h3>${t}</h3>${a?`<a ${go?`data-go="${go}"`:''}>${a}${CH('r',16)}</a>`:''}</div>`;
const N=v=>v.toLocaleString('en-US');

/* ================= SCREENS ================= */
const SCREENS=[
 {k:'home',n:T('Home','الرئيسية'),nav:'home'},
 {k:'player',n:T('Player profile','ملف اللاعب'),nav:'club'},
 {k:'club',n:T('Club encyclopedia','موسوعة النادي'),nav:'club'},
 {k:'challenges',n:T('Challenges','التحديات'),nav:'play'},
 {k:'member',n:T('Membership','العضوية'),nav:'me'},
 {k:'loyalty',n:T('Nassr Club','نادي النصر'),nav:'me'},
 {k:'activity',n:T('Activity','السجل'),nav:'me'},
 {k:'mychal',n:T('Challenges','التحديات'),nav:'me'},
 {k:'board',n:T('Leaderboard','الترتيب'),nav:'me'},
 {k:'rewards',n:T('Rewards','المكافآت'),nav:'me'},
 {k:'howto',n:T('How it works','كيف يشتغل'),nav:'me'},
 {k:'fixtures',n:T('Matches','المباريات'),nav:'matches'},
 {k:'shop',n:T('Shop','المتجر'),nav:'shop'},
 {k:'matchday',n:T('Match-day','يوم المباراة'),nav:'matches'},
 {k:'scan',n:T('Scan ticket','امسح التذكرة'),nav:'me'},
 {k:'stadium',n:T('Fill the stadium','املأ الملعب'),nav:'me',nogal:1},
 {k:'tickets',n:T('My tickets','تذاكري'),nav:'me'},
 {k:'ticket',n:T('Ticket','التذكرة'),nav:'me',nogal:1,hide:1},
];

function home(){
  const md=S.md;
  return `${sb()}
  <div class="ah ios">${crest(44)}<div class="hi"><small>${md?T('Match day · we’re live','يوم المباراة · مباشر'):T('Next match in 2 days','المباراة القادمة بعد يومين')}</small><b class="pt">${T('Hala, Sara','هلا، سارة')}</b></div>
   <button class="icbtn">${I('bell')}<i class="dot"></i></button><button class="ava tap" data-go="member">S</button></div>



  <div class="row" style="margin-top:8px">${[[T('Matchday','يوم المباراة'),shImg('6ORJCc1hWkM')],[T('Training','التدريب'),shImg('VIPel3nMMR8')],[T('Members','الأعضاء'),shImg('PCZeH6PrpKw')],[T('New kit','الطقم الجديد'),'img/kit-home-front.jpg'],[T('Dressing room','غرفة الملابس'),shImg('57399QkSxrg')],[T('Family','العائلة'),shImg('Y3x3XBywbic'),1]]
    .map(([l,img,seen])=>`<div class="story tap ${seen?'seen':''}" role="button" aria-label="${l}"><div class="ring"><div style="background-image:url(${img})"></div></div></div>`).join('')}</div>

  <div style="height:22px"></div>
  <div class="hcar" data-hcar>
  <a class="hero tap" href="${ytLink(0)}" target="_blank" style="display:block;height:auto;aspect-ratio:1008/1322;background:none;border:0" aria-label="${T('Highlights · Round 12 · Al Nassr 5–3 Al-Kholood','ملخص الجولة ١٢ · النصر ٥–٣ الخلود')}"><i class="hbg"></i><i class="wv flag2" style="clip-path:polygon(75.8% 36.6%,100% 33.5%,100% 47.4%,94.9% 47.2%,88.5% 48%,81.5% 48.8%,74.6% 50.1%,69.8% 50%);--dur:2.6s"><i class="y" style="--i:0;--a:1.12px;animation-delay:0.00s;clip-path:inset(0 29.59% 0 69.50%)"></i><i class="y" style="--i:1;--a:1.19px;animation-delay:-0.09s;clip-path:inset(0 28.63% 0 70.45%)"></i><i class="y" style="--i:2;--a:1.25px;animation-delay:-0.18s;clip-path:inset(0 27.68% 0 71.41%)"></i><i class="y" style="--i:3;--a:1.32px;animation-delay:-0.27s;clip-path:inset(0 26.73% 0 72.36%)"></i><i class="y" style="--i:4;--a:1.39px;animation-delay:-0.36s;clip-path:inset(0 25.77% 0 73.31%)"></i><i class="y" style="--i:5;--a:1.46px;animation-delay:-0.45s;clip-path:inset(0 24.82% 0 74.27%)"></i><i class="y" style="--i:6;--a:1.52px;animation-delay:-0.54s;clip-path:inset(0 23.87% 0 75.22%)"></i><i class="y" style="--i:7;--a:1.59px;animation-delay:-0.63s;clip-path:inset(0 22.91% 0 76.17%)"></i><i class="y" style="--i:8;--a:1.66px;animation-delay:-0.72s;clip-path:inset(0 21.96% 0 77.12%)"></i><i class="y" style="--i:9;--a:1.72px;animation-delay:-0.81s;clip-path:inset(0 21.01% 0 78.08%)"></i><i class="y" style="--i:10;--a:1.79px;animation-delay:-0.90s;clip-path:inset(0 20.06% 0 79.03%)"></i><i class="y" style="--i:11;--a:1.86px;animation-delay:-0.99s;clip-path:inset(0 19.10% 0 79.98%)"></i><i class="y" style="--i:12;--a:1.93px;animation-delay:-1.08s;clip-path:inset(0 18.15% 0 80.94%)"></i><i class="y" style="--i:13;--a:1.99px;animation-delay:-1.17s;clip-path:inset(0 17.20% 0 81.89%)"></i><i class="y" style="--i:14;--a:2.06px;animation-delay:-1.26s;clip-path:inset(0 16.24% 0 82.84%)"></i><i class="y" style="--i:15;--a:2.13px;animation-delay:-1.35s;clip-path:inset(0 15.29% 0 83.80%)"></i><i class="y" style="--i:16;--a:2.19px;animation-delay:-1.44s;clip-path:inset(0 14.34% 0 84.75%)"></i><i class="y" style="--i:17;--a:2.26px;animation-delay:-1.53s;clip-path:inset(0 13.38% 0 85.70%)"></i><i class="y" style="--i:18;--a:2.33px;animation-delay:-1.62s;clip-path:inset(0 12.43% 0 86.66%)"></i><i class="y" style="--i:19;--a:2.39px;animation-delay:-1.71s;clip-path:inset(0 11.48% 0 87.61%)"></i><i class="y" style="--i:20;--a:2.46px;animation-delay:-1.80s;clip-path:inset(0 10.52% 0 88.56%)"></i><i class="y" style="--i:21;--a:2.53px;animation-delay:-1.89s;clip-path:inset(0 9.57% 0 89.52%)"></i><i class="y" style="--i:22;--a:2.60px;animation-delay:-1.98s;clip-path:inset(0 8.62% 0 90.47%)"></i><i class="y" style="--i:23;--a:2.66px;animation-delay:-2.07s;clip-path:inset(0 7.67% 0 91.42%)"></i><i class="y" style="--i:24;--a:2.73px;animation-delay:-2.16s;clip-path:inset(0 6.71% 0 92.38%)"></i><i class="y" style="--i:25;--a:2.80px;animation-delay:-2.25s;clip-path:inset(0 5.76% 0 93.33%)"></i><i class="y" style="--i:26;--a:2.86px;animation-delay:-2.34s;clip-path:inset(0 4.81% 0 94.28%)"></i><i class="y" style="--i:27;--a:2.93px;animation-delay:-2.43s;clip-path:inset(0 3.85% 0 95.23%)"></i><i class="y" style="--i:28;--a:3.00px;animation-delay:-2.52s;clip-path:inset(0 2.90% 0 96.19%)"></i><i class="y" style="--i:29;--a:3.07px;animation-delay:-2.61s;clip-path:inset(0 1.95% 0 97.14%)"></i><i class="y" style="--i:30;--a:3.13px;animation-delay:-2.70s;clip-path:inset(0 0.99% 0 98.09%)"></i><i class="y" style="--i:31;--a:3.20px;animation-delay:-2.79s;clip-path:inset(0 0.04% 0 99.05%)"></i></i><i class="wv cloth" style="clip-path:polygon(100% 63%,100% 100%,61% 100%,80% 82%);--dur:3.4s"><i class="y" style="--i:0;--a:0.77px;animation-delay:0.00s;clip-path:inset(0 38.37% 0 60.00%)"></i><i class="y" style="--i:1;--a:0.83px;animation-delay:-0.12s;clip-path:inset(0 36.71% 0 61.67%)"></i><i class="y" style="--i:2;--a:0.89px;animation-delay:-0.24s;clip-path:inset(0 35.04% 0 63.33%)"></i><i class="y" style="--i:3;--a:0.96px;animation-delay:-0.36s;clip-path:inset(0 33.37% 0 65.00%)"></i><i class="y" style="--i:4;--a:1.02px;animation-delay:-0.48s;clip-path:inset(0 31.71% 0 66.67%)"></i><i class="y" style="--i:5;--a:1.08px;animation-delay:-0.60s;clip-path:inset(0 30.04% 0 68.33%)"></i><i class="y" style="--i:6;--a:1.14px;animation-delay:-0.72s;clip-path:inset(0 28.37% 0 70.00%)"></i><i class="y" style="--i:7;--a:1.21px;animation-delay:-0.84s;clip-path:inset(0 26.71% 0 71.67%)"></i><i class="y" style="--i:8;--a:1.27px;animation-delay:-0.96s;clip-path:inset(0 25.04% 0 73.33%)"></i><i class="y" style="--i:9;--a:1.33px;animation-delay:-1.08s;clip-path:inset(0 23.37% 0 75.00%)"></i><i class="y" style="--i:10;--a:1.39px;animation-delay:-1.20s;clip-path:inset(0 21.71% 0 76.67%)"></i><i class="y" style="--i:11;--a:1.45px;animation-delay:-1.32s;clip-path:inset(0 20.04% 0 78.33%)"></i><i class="y" style="--i:12;--a:1.52px;animation-delay:-1.44s;clip-path:inset(0 18.37% 0 80.00%)"></i><i class="y" style="--i:13;--a:1.58px;animation-delay:-1.56s;clip-path:inset(0 16.71% 0 81.67%)"></i><i class="y" style="--i:14;--a:1.64px;animation-delay:-1.68s;clip-path:inset(0 15.04% 0 83.33%)"></i><i class="y" style="--i:15;--a:1.70px;animation-delay:-1.80s;clip-path:inset(0 13.37% 0 85.00%)"></i><i class="y" style="--i:16;--a:1.76px;animation-delay:-1.92s;clip-path:inset(0 11.71% 0 86.67%)"></i><i class="y" style="--i:17;--a:1.83px;animation-delay:-2.04s;clip-path:inset(0 10.04% 0 88.33%)"></i><i class="y" style="--i:18;--a:1.89px;animation-delay:-2.16s;clip-path:inset(0 8.37% 0 90.00%)"></i><i class="y" style="--i:19;--a:1.95px;animation-delay:-2.28s;clip-path:inset(0 6.71% 0 91.67%)"></i><i class="y" style="--i:20;--a:2.01px;animation-delay:-2.40s;clip-path:inset(0 5.04% 0 93.33%)"></i><i class="y" style="--i:21;--a:2.08px;animation-delay:-2.52s;clip-path:inset(0 3.37% 0 95.00%)"></i><i class="y" style="--i:22;--a:2.14px;animation-delay:-2.64s;clip-path:inset(0 1.71% 0 96.67%)"></i><i class="y" style="--i:23;--a:2.20px;animation-delay:-2.76s;clip-path:inset(0 0.04% 0 98.33%)"></i></i><i class="wv cloth" style="clip-path:polygon(0% 10%,13% 10%,6% 30%,2% 46%,0% 46%);--dur:3.8s"><i class="x" style="--i:0;--a:0.63px;animation-delay:0.00s;clip-path:inset(10.00% 0 88.24% 0)"></i><i class="x" style="--i:1;--a:0.69px;animation-delay:-0.14s;clip-path:inset(11.80% 0 86.44% 0)"></i><i class="x" style="--i:2;--a:0.75px;animation-delay:-0.28s;clip-path:inset(13.60% 0 84.64% 0)"></i><i class="x" style="--i:3;--a:0.81px;animation-delay:-0.42s;clip-path:inset(15.40% 0 82.84% 0)"></i><i class="x" style="--i:4;--a:0.88px;animation-delay:-0.56s;clip-path:inset(17.20% 0 81.04% 0)"></i><i class="x" style="--i:5;--a:0.94px;animation-delay:-0.70s;clip-path:inset(19.00% 0 79.24% 0)"></i><i class="x" style="--i:6;--a:1.00px;animation-delay:-0.84s;clip-path:inset(20.80% 0 77.44% 0)"></i><i class="x" style="--i:7;--a:1.06px;animation-delay:-0.98s;clip-path:inset(22.60% 0 75.64% 0)"></i><i class="x" style="--i:8;--a:1.12px;animation-delay:-1.12s;clip-path:inset(24.40% 0 73.84% 0)"></i><i class="x" style="--i:9;--a:1.18px;animation-delay:-1.26s;clip-path:inset(26.20% 0 72.04% 0)"></i><i class="x" style="--i:10;--a:1.25px;animation-delay:-1.40s;clip-path:inset(28.00% 0 70.24% 0)"></i><i class="x" style="--i:11;--a:1.31px;animation-delay:-1.54s;clip-path:inset(29.80% 0 68.44% 0)"></i><i class="x" style="--i:12;--a:1.37px;animation-delay:-1.68s;clip-path:inset(31.60% 0 66.64% 0)"></i><i class="x" style="--i:13;--a:1.43px;animation-delay:-1.82s;clip-path:inset(33.40% 0 64.84% 0)"></i><i class="x" style="--i:14;--a:1.49px;animation-delay:-1.96s;clip-path:inset(35.20% 0 63.04% 0)"></i><i class="x" style="--i:15;--a:1.55px;animation-delay:-2.10s;clip-path:inset(37.00% 0 61.24% 0)"></i><i class="x" style="--i:16;--a:1.62px;animation-delay:-2.24s;clip-path:inset(38.80% 0 59.44% 0)"></i><i class="x" style="--i:17;--a:1.68px;animation-delay:-2.38s;clip-path:inset(40.60% 0 57.64% 0)"></i><i class="x" style="--i:18;--a:1.74px;animation-delay:-2.52s;clip-path:inset(42.40% 0 55.84% 0)"></i><i class="x" style="--i:19;--a:1.80px;animation-delay:-2.66s;clip-path:inset(44.20% 0 54.04% 0)"></i></i>${S.lang==='ar'?`<div class="hcap" dir="rtl"><span class="hpill">ملخص · الجولة ١٢</span><h2>ثمانية أهداف.<br><em>فائز واحد.</em></h2><p>النصر ٥–٣ الخلود · دوري روشن السعودي</p></div>`:''}</a>
  <div class="hero hcom" role="group" aria-label="${T('Community challenge · Nassr Walk 10,000 steps','تحدي المجتمع · مشي النصر ١٠٬٠٠٠ خطوة')}">
    <span class="ph" style="background-image:url('img/club/al-nassr-supporters-2023.jpg')"></span><i class="cs"></i>
    <div class="cc">
      <h2>${T('10,000 steps.','١٠٬٠٠٠ خطوة.')}<br><em>${T('One Nassr.','نصر واحد.')}</em></h2>
      <div class="cg"><i class="b"><i style="width:64%"></i></i><div class="r m"><span>${T('6.4M of 10M steps','٦٫٤ مليون من ١٠ مليون خطوة')}</span><span>${T('18,240 fans','١٨٬٢٤٠ مشجع')}</span></div></div>
    </div>
  </div>
  </div>
  <div class="hdots" data-hdots><i class="on"></i><i></i></div>

  ${sh(md?T('Live now','مباشر الآن'):T('Next match','المباراة القادمة'),T('Fixtures','المباريات'),'fixtures')}
  <div class="rmc">
    <b class="comp">${T('Roshn Saudi League · First Team','دوري روشن السعودي · الفريق الأول')}</b>
    <div class="when">${md?`<span class="tag live">${T('Live 67’','مباشر ٦٧’')}</span>`:T('Tue 23 Dec - 20:00','الثلاثاء ٢٣ ديسمبر - ٢٠:٠٠')}</div>
    <div class="nt">
      <div class="tm">${crest(64)}<b>Al Nassr</b></div>
      ${md?`<b class="num sc2">2–1</b>`:`<button class="cal" title="Add to calendar">${I('calendar-mark','','font-size:24px')}</button>`}
      <div class="tm">${opp(64)}<b>Al-Okhdood</b></div>
    </div>
    ${md?'':`<button class="rmc-fill tap" data-stx="peek">${T('Al-Awwal Park is <b>78% full</b>','الأول بارك ممتلئ <b>٧٨٪</b>')} · <u>${T('See the stadium','شوف الملعب')}</u>${CH('r',14)}</button>`}
    <div class="acts2">${md?`<button class="btn y full tap" data-go="matchday" data-mcs="live">${T('Match Center','مركز المباراة')}</button><button class="btn o full tap" data-go="matchday" data-mcs="live">${T('What did I miss?','وش فاتني؟')}</button>`
      :`<button class="btn y full tap" data-go="sheet">${T('Predict now','توقّع الآن')}</button><button class="btn o full tap" data-go="bk">${T('Buy tickets','احجز تذكرتك')}</button>`}</div>
    <div class="foot">${T('Roshn Saudi League, Round 14','دوري روشن السعودي، الجولة ١٤')}<br>Al-Awwal Park</div>
  </div>

  <div class="mc2">${stripes(360,520,420,-120)}
    <div class="hd"><span class="lb">${T('Matchday challenge','تحدي يوم المباراة')}</span><span class="cnt"><b>${md||S.locked?2:1}</b> / 3</span></div>
    <h3 class="d1">${T('Predict.<br>Quiz. Vote.','توقّع.<br>جاوب. صوّت.')}</h3>
    <ol>${(()=>{const st=md?['done','cur','lock']:S.locked?['done','lock','lock']:['cur','lock','lock'];
      return [[T('Predict the score','توقّع النتيجة'),T('Closes at kick-off','يقفل مع بداية المباراة')],[T('Take the quiz','خذ الاختبار'),T('Opens 24 h before kick-off','يفتح قبل المباراة بـ٢٤ ساعة')],[T('Vote man of the match','صوّت لرجل المباراة'),T('Opens at full time','يفتح بعد نهاية المباراة')]]
      .map(([t,d],i)=>`<li class="${st[i]}"><span class="n num">0${i+1}</span><span class="tt"><b>${t}</b><small>${st[i]==='done'?T('Done · +50 added','تم · أُضيفت ٥٠'):d}</small></span><span class="p num">${st[i]==='done'?I('check-circle','','font-size:22px'):'+50'}</span></li>`).join('')})()}</ol>
    ${md?`<button class="btn y full tap" data-go="matchday" data-mcs="live">${T('Take the quiz · +50','خذ الاختبار · ٥٠+')}</button>`:S.locked?`<button class="btn o full qnote" disabled>${T('Quiz opens 24 h before kick-off','الاختبار يفتح قبل المباراة بـ٢٤ ساعة')}</button>`:`<button class="btn y full tap" data-go="sheet">${T('Predict the score · +50','توقّع النتيجة · ٥٠+')}</button>`}
  </div>

  <div class="tier silver hmly tap" data-go="loyalty"><i class="tsh"></i>
    <div class="hmly-top"><div class="tt"><small>${T('Your points · Al Alami','نقاطك · العالمي')}</small><b class="num">${N(2350)}</b><span>${T('+200 pending','٢٠٠+ قيد المراجعة')}</span></div>
      <span class="tic"><i class="foil" aria-hidden="true"></i></span></div>
    <div class="tpb"><i style="width:78%"></i></div><p class="hmly-nx">${T('650 to video call with players','٦٥٠ لمكالمة مع اللاعبين')}</p>
    <div class="hmly-st"><div><b>${T('Weekly streak · 4 wks','السلسلة الأسبوعية · ٤ أسابيع')}</b><small>${T('1 challenge this week keeps it','تحدي واحد هالأسبوع يحافظ عليها')}</small></div><div class="dots">${[1,1,1,1,0,0].map(o=>`<i class="${o?'on':''}"></i>`).join('')}</div></div>
  </div>

  ${sh(T('Short videos','فيديوهات قصيرة'),T('All','الكل'))}
  <div class="row">${['kwduScskpIc','AuM8b5TguBI','8VUyLqfSNO4','YHQywEqYTbk','18tD5rm3itI','6ORJCc1hWkM'].map(reel).join('')}</div>

  <div class="tsx">
    <div class="tsx-bg" aria-hidden="true"><svg viewBox="0 0 390 760" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#1D46C8" stroke-width="24" opacity=".2">${Array.from({length:18},(_,i)=>`<circle cx="520" cy="-40" r="${66+i*54}"><animate attributeName="r" from="${66+i*54}" to="${120+i*54}" dur="5.4s" repeatCount="indefinite"/></circle>`).join('')}</g><g fill="none" stroke="#1D46C8" stroke-width="24" opacity=".2" clip-path="polygon(0 0,0 0,0 0)">${''}</g></svg></div>
    <div class="tsx-hd"><h3>${T('Scan your ticket','امسح تذكرتك')}</h3><p>${T('Scan to win <b>+200 pts</b>','امسح واربح <b>٢٠٠+ نقطة</b>')}</p></div>
    <div class="tsc">
      <div class="tsc-anim"></div>
      <div class="tsc-cta"><button class="btn full tap scanbtn" data-go="scan"><i class="fill"></i><span class="lbl">${T('Your matchday ticket','تذكرة يوم المباراة')}</span></button></div>
    </div>
  </div>
  ${sh(T('Latest news','آخر الأخبار'),T('All news','كل الأخبار'))}
  <div class="px">${[[T('Transfer','انتقالات'),T('New signing joins the squad for the second half of the season','صفقة جديدة تنضم للفريق في النصف الثاني من الموسم'),T('2 h ago','قبل ساعتين'),'18tD5rm3itI'],[T('Academy','الأكاديمية'),T('U19 side clinch the league title with two games left','فريق تحت ١٩ يحسم الدوري قبل جولتين'),T('5 h ago','قبل ٥ ساعات'),'VIPel3nMMR8'],[T('Club','النادي'),T('Stadium upgrades: what’s new for fans this season','تطويرات الملعب: الجديد للجمهور هذا الموسم'),T('1 d ago','قبل يوم'),'6ORJCc1hWkM']]
    .map(([c,t,d,i])=>`<div class="news tap"><div class="th" style="background-image:url(${shImg(i)})"></div><div><span class="tag o">${c}</span><h4>${t}</h4><small>${d}</small></div></div>`).join('')}</div>

  ${sh(T('Shop','المتجر'),T('Open shop','افتح المتجر'),'shop')}
  <div class="row">${[['img/kit-home-front.jpg',T('Home shirt 26/27','قميص الأرض ٢٦/٢٧'),'SAR 399',1],['img/kit-home-back.jpg',T('Your name & number','اسمك ورقمك'),'+ SAR 60'],['img/kit-kids.jpg',T('Kids home shirt 26/27','قميص الأطفال ٢٦/٢٧'),'SAR 299'],['img/kit-crest.jpg',T('Crest detail','تفاصيل الشعار'),T('Home kit','طقم الأرض')]]
    .map(([im,n,p,nw])=>`<div class="prod tap"><div class="im" style="background:#fff url(${im}) center/cover">${nw?`<span class="tag k" style="position:absolute;top:10px;left:10px">${T('New','جديد')}</span>`:''}</div><b>${n}</b><span>${p}</span></div>`).join('')}</div>
  <div style="height:20px"></div>`;
}

function matchdayOld(){
  const mo=S.moment;
  return `<div class="tex-pitch tex-grain" style="background-color:var(--blue);border-radius:0 0 32px 32px;padding-bottom:22px">
   ${sb()}${back(T('Match Center','مركز المباراة'),`<button class="icbtn" style="background:rgba(8,13,32,.25);border-color:transparent">${I('share')}</button>`)}
   <div style="text-align:center"><span class="tag live">${T('Live 67’','مباشر ٦٧’')}</span></div>
   <div class="mc" style="background:none;border:0;margin:0"><div class="teams" style="padding-top:12px">
     <div class="team">${crest(60)}Al Nassr</div><div class="num score" style="font-size:96px">2<span style="color:var(--yl)">–</span>1</div><div class="team">${opp(60)}Al-Okhdood</div></div>
   <div class="meta" style="color:#fff;opacity:.85">${T('#7 12’ · #10 54’ &nbsp;|&nbsp; 38’','#٧ ١٢’ · #١٠ ٥٤’ &nbsp;|&nbsp; ٣٨’')}</div></div>
   <div class="px"><div class="pb" style="background:rgba(8,13,32,.3)"><i style="width:74%"></i></div><div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;margin-top:6px;opacity:.85"><span>0’</span><span>${T('HT','الشوط')}</span><span>90’</span></div></div>
  </div>
  <div class="tabs" style="margin-top:16px">${[T('Live','مباشر'),T('Line-up','التشكيلة'),T('Stats','الإحصائيات'),T('Table','الترتيب'),T('H2H','المواجهات')].map((t,i)=>`<button class="chip ${i?'':'on'}">${t}</button>`).join('')}</div>

  <div class="mdc" style="margin-top:16px">
    <span class="tag k">${I('bolt','','font-size:14px;color:var(--y)')}${T('Live moment · one tap','لحظة مباشرة · ضغطة وحدة')}</span>
    <h3 class="pt" style="font-size:24px;text-transform:none;margin:10px 0 12px">${T('Your man of the match so far?','رجل المباراة حتى الآن؟')}</h3>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${['7','10','9'].map(n=>`<button class="tap" data-moment="${n}" style="border-radius:16px;padding:10px 0 8px;background:${mo===n?'var(--ink)':'rgba(8,13,32,.08)'};color:${mo===n?'var(--y)':'var(--ink)'};display:flex;flex-direction:column;align-items:center"><span class="num" style="font-size:40px">#${n}</span><small style="font-size:11px;font-weight:800">${mo?(n==='10'?'48%':n==='7'?'37%':'15%'):T('Tap','اضغط')}</small></button>`).join('')}</div>
    ${mo?`<p style="margin-top:10px;font-weight:700;max-width:none">${T('Locked. +10 points after full time.','تم. ١٠+ نقاط بعد نهاية المباراة.')}</p>`:''}
  </div>

  <div class="card" style="margin:12px 20px 0;padding:6px 18px 8px">
   ${[['58%','42%',T('Possession','الاستحواذ'),58],['14','6',T('Shots','التسديدات'),70],['7','2',T('On target','على المرمى'),78],['5','3',T('Corners','الركنيات'),62]]
   .map(([a,b,l,p])=>`<div class="stat"><b class="num">${a}</b><div class="mid">${l}<div class="two"><i style="flex:${p};background:var(--y)"></i><i style="flex:${100-p};background:var(--bl)"></i></div></div><b class="num" style="color:var(--t2)">${b}</b></div>`).join('')}
  </div>

  ${sh(T('Timeline','مجريات المباراة'),T('Line-up','التشكيلة'))}
  <div class="px">${[['54’',T('Goal · #10','هدف · #١٠'),T('Low finish after a quick one-two on the edge of the box.','تسديدة أرضية بعد تبادل سريع على حدود المنطقة.'),'football'],['38’',T('Goal · Al-Okhdood','هدف · الأخدود'),T('Header from a corner.','ضربة رأسية من ركنية.'),'football'],['24’',T('Yellow card · #4','بطاقة صفراء · #٤'),'', 'card'],['12’',T('Goal · #7','هدف · #٧'),T('Curled in from 20 metres.','تسديدة مقوّسة من ٢٠ متر.'),'football']]
   .map(([m,b,t,i])=>`<div class="tl"><span class="num min">${m}</span><div class="ev"><b>${b}</b>${t}</div>${I(i,'','font-size:24px;color:var(--t3)')}</div>`).join('')}</div>

  <div class="card" style="margin:20px 20px 0;padding:16px;display:flex;gap:14px;align-items:center">
    <div style="width:52px;height:52px;border-radius:16px;background:var(--y);color:var(--ink);display:flex;align-items:center;justify-content:center">${I('ticket','','font-size:28px')}</div>
    <div style="flex:1"><span class="lb">${T('Your Webook ticket','تذكرتك من ويبوك')}</span><b class="st" style="display:block;font-size:17px;margin-top:3px">${T('Gate B · Block 112 · F9','بوابة B · بلوك ١١٢ · F9')}</b></div>
    <button class="icbtn">${I('qr-code')}</button>
  </div>
  <div style="height:20px"></div>`;
}

function player(){
  return `<div class="tex-jersey" style="background-color:var(--y);color:var(--ink);position:relative;height:520px;overflow:hidden;border-radius:0 0 32px 32px">
   <div class="num" style="position:absolute;right:-18px;top:60px;font-size:400px;color:var(--blue);line-height:.8;letter-spacing:-.04em">10</div>
   ${cut('10',{body:'#080D20',kit:'#080D20',nc:'#FFDF00',rim:'rgba(255,255,255,.0)',cls:''}).replace('<svg','<svg style="position:absolute;bottom:0;right:-40px;width:300px;height:auto"')}
   <div style="position:relative;z-index:3">${sb()}${back('',`<button class="icbtn" style="background:rgba(8,13,32,.08);border-color:transparent;color:var(--ink)">${I('heart')}</button>`).replace('class="icbtn"','class="icbtn" style="background:rgba(8,13,32,.08);border-color:transparent;color:var(--ink)"')}</div>
   <div style="position:absolute;left:20px;right:20px;bottom:20px;z-index:3;display:flex;align-items:flex-end;justify-content:space-between">
     <div><span class="tag k">${T('Forward · #10','مهاجم · #١٠')}</span><h1 class="d1" style="font-size:64px;margin-top:8px;color:var(--ink);background:var(--y);padding:6px 10px 2px 0;border-radius:0 12px 0 0">${T('Player<br>name','اسم<br>اللاعب')}</h1></div>
     </div>
  </div>
  <div class="px" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:16px">${[['12',T('Goals','أهداف'),1],['5',T('Assists','صناعة')],['20',T('Apps','مباريات')],['1.6k',T('Mins','دقائق')]]
   .map(([v,l,h])=>`<div class="card" style="padding:14px 8px;text-align:center;${h?'background:var(--blue);border-color:var(--blue)':''}"><div class="num" style="font-size:44px;${h?'color:var(--y)':''}">${v}</div><span class="lb" style="${h?'color:#fff':''}">${l}</span></div>`).join('')}</div>

  <button class="card tap" style="margin:12px 20px 0;padding:14px 16px;display:flex;align-items:center;gap:12px;width:calc(100% - 40px);text-align:left">
    <span style="width:40px;height:40px;border-radius:13px;background:rgba(82,121,232,.18);display:flex;align-items:center;justify-content:center">${I('magic-stick-3','','color:var(--bl)')}</span>
    <span style="flex:1"><b style="display:block;font-weight:800">${T('Ask about #10','اسأل عن #١٠')}</b><small style="color:var(--t3);font-size:12.5px">${T('Goals vs Al Hilal · best season · career','أهدافه ضد الهلال · أفضل موسم · مسيرته')}</small></span>${CH('r',16)}</button>

  ${sh(T('Form · last 5','المستوى · آخر ٥'),'')}
  <div class="px"><div class="card" style="padding:18px;display:flex;align-items:flex-end;gap:10px;height:170px">${[[6.8,'NEO'],[7.4,'KHO'],[8.9,'TAA'],[7.1,'DIR'],[9.2,'OKH']]
    .map(([r,o],i)=>`<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end"><span class="num" style="font-size:22px;${i===4?'color:var(--y)':''}">${r}</span><i style="display:block;width:100%;border-radius:10px;height:${(r-5)*22}px;background:${i===4?'var(--y)':'var(--n2)'}"></i><small style="font-size:10.5px;font-weight:800;color:var(--t3)">${o}</small></div>`).join('')}</div></div>

  ${sh(T('Collect his card','اجمع بطاقته'),T('My collection','مجموعتي'))}
  <div class="px"><div class="tex-grain" style="background:var(--blue);border-radius:var(--r-card);padding:16px;display:flex;gap:16px;align-items:center">
    <div class="pcard tex-jersey" style="width:110px;height:150px;flex:none;border-radius:14px"><span class="num big" style="font-size:110px;top:-6px">10</span>${cut('10',{body:'#080D20',kit:'#1746C7',nc:'#FFDF00'})}<div class="nm" style="padding:8px"><b class="num" style="font-size:26px">#10</b></div></div>
    <div style="flex:1"><b class="st" style="font-size:18px;display:block">${T('Attend 3 matches he plays','احضر ٣ مباريات يلعبها')}</b><div class="pb" style="margin:12px 0 8px"><i style="width:66%"></i></div><small style="font-weight:700;font-size:12px;color:var(--yl)">${T('2 of 3 · 7/30 cards collected','٢ من ٣ · جمعت ٧ من ٣٠ بطاقة')}</small></div>
  </div></div>

  ${sh(T('Highlights','لقطات'),T('All','الكل'))}
  <div class="row">${['3nXII-uxsTU','57399QkSxrg','VIPel3nMMR8'].map(reel).join('')}</div>
  <div style="height:20px"></div>`;
}

function club(){
  const tabs=[['squad',T('Squad','الفريق')],['history',T('History','التاريخ')],['legends',T('Legends','الأساطير')],['titles',T('Titles','البطولات')],['stadium',T('Stadium','الملعب')]];
  const sq=[['1','GK','n'],['4','DF','n'],['5','DF','n'],['6','MF','b'],['7','FW','y'],['9','FW','b'],['10','FW','y'],['11','FW','n']];
  return `${sb()}<div class="bar l"><h1 class="pt" style="font-size:34px;text-transform:uppercase;font-stretch:72%">${T('The Club','النادي')}</h1><button class="icbtn">${I('magic-stick-3','','color:var(--bl)')}</button></div>
  <div class="tex-pitch tex-grain" style="margin:0 20px;border-radius:var(--r-hero);background-color:var(--blue);padding:20px;position:relative;overflow:hidden;height:230px">
    <span class="lb" style="color:var(--yl)">${T('Riyadh · since','الرياض · منذ')}</span>
    <div class="num" style="font-size:136px;color:var(--y);margin-top:6px;text-align:left">1955</div>
    <div style="position:absolute;right:18px;top:18px">${crest(64)}</div>
    <div class="bd" style="position:absolute;left:20px;bottom:18px;right:20px;font-weight:600;color:#fff">${T('Seventy years of yellow and blue. Squad, history, legends and every trophy.','سبعون سنة من الأصفر والأزرق. الفريق والتاريخ والأساطير وكل البطولات.')}</div>
  </div>
  <div class="tabs" style="margin-top:16px">${tabs.map(([k,t])=>`<button class="chip ${S.clubTab===k?'on':''}" data-ct="${k}">${t}</button>`).join('')}</div>

  ${sh(T('First team · 26/27','الفريق الأول · ٢٦/٢٧'),T('All 28','الكل ٢٨'))}
  <div class="px" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${sq.slice(0,4).map(([n,p,c])=>`<div class="pcard ${c} tex-jersey ${c==='y'?'':'lt'} tap" data-go="player"><span class="num big">${n}</span>${cut(n,{body:'#080D20',kit:c==='y'?'#1746C7':'#080D20',nc:'#FFDF00'})}<div class="nm"><b class="num">#${n}</b><small>${p}</small></div></div>`).join('')}</div>

  ${sh(T('Trophy cabinet','خزانة البطولات'),T('All titles','كل البطولات'))}
  <div class="px" style="display:grid;grid-template-columns:1.2fr 1fr;gap:10px">
    <div class="tex-jersey" style="background-color:var(--y);color:var(--ink);border-radius:var(--r-card);padding:18px;grid-row:span 2;display:flex;flex-direction:column">${I('cup-first','','font-size:34px')}<div class="num" style="font-size:110px;margin-top:auto">9</div><b class="st" style="font-size:16px">${T('League titles','بطولات الدوري')}</b></div>
    <div class="card" style="padding:16px"><div class="num" style="font-size:52px;color:var(--y)">6</div><span class="lb">${T('King’s Cups','كأس الملك')}</span></div>
    <div class="card" style="padding:16px"><div class="num" style="font-size:52px;color:var(--y)">3</div><span class="lb">${T('Super Cups','كأس السوبر')}</span></div>
  </div>

  ${sh(T('Club history','تاريخ النادي'),T('Timeline','الخط الزمني'))}
  <div class="px"><div class="card">${[['1955',T('Founded in Riyadh','التأسيس في الرياض'),T('Where it all started','البداية'),'flag'],['[Year]',T('First league title','أول بطولة دوري'),T('[Milestone from the club archive]','[حدث من أرشيف النادي]'),'cup-star'],['[Year]',T('Club records','أرقام النادي'),T('Most appearances, top scorer, biggest win','أكثر مشاركة، الهداف، أكبر فوز'),'ranking']]
   .map(([y,b,s,i])=>`<div class="lrow"><span class="num" style="font-size:30px;color:var(--y);width:64px">${y}</span><div class="tx"><b>${b}</b><small>${s}</small></div>${I(i,'','font-size:24px;color:var(--t3)')}</div>`).join('')}</div></div>

  ${sh(T('Home ground','ملعبنا'),'')}
  <div class="px"><div class="card" style="overflow:hidden"><div class="tex-pitch" style="height:120px;background-color:var(--n2);display:flex;align-items:center;justify-content:center">${I('buildings-2','','font-size:56px;color:var(--y)')}</div><div style="padding:14px 16px;display:flex;align-items:center;gap:10px"><div style="flex:1"><b class="st" style="font-size:18px;display:block">Al-Awwal Park</b><small style="color:var(--t3);font-weight:600">${T('Riyadh · capacity, gates, parking','الرياض · السعة، البوابات، المواقف')}</small></div><button class="btn o sm">${I('map-point')}${T('Map','الخريطة')}</button></div></div></div>
  <div style="height:20px"></div>`;
}

function challenges(){
  const L=[['done','check-circle',T('Guess the score · vs NEOM','توقّع النتيجة · ضد نيوم'),'+20',''],['done','check-circle',T('Vote player of the match','صوّت لرجل المباراة'),'+20',''],['cur','play-circle',T('Watch 3 full matches in the app','شاهد ٣ مباريات كاملة'),'+100','1/3'],['cur','user-plus',T('2 friends join the app','انضمام صديقين'),'+200','1/2'],['lock','flag',T('Be at one derby match','احضر مباراة ديربي'),'+200',T('Opens 1 day before','يفتح قبل يوم')]];
  return `${sb()}<div class="ah"><div class="hi"><small>${T('Game Center','مركز الألعاب')}</small><b class="pt" style="font-size:34px;text-transform:uppercase;font-stretch:72%">${T('Play','العب')}</b></div><button class="ptschip tap" data-go="loyalty">${I('star')}${N(2350)}</button></div>
  <div class="tex-pitch tex-grain" style="margin:0 20px;border-radius:var(--r-hero);background-color:var(--blue);padding:20px;position:relative;overflow:hidden">
    <span class="tag y">${I('calendar-mark','','font-size:13px')}${T('1–31 Dec','١–٣١ ديسمبر')}</span>
    <h2 class="d1" style="font-size:66px;margin:12px 0 4px">${T('Derby<br>Month','شهر<br>الديربي')}</h2>
    <div class="ringpos" style="position:absolute;right:16px;top:20px">${ring(.4,104,'#FFDF00','rgba(8,13,32,.3)',11,`<span class="num" style="font-size:40px">2/5</span><small style="font-size:10px;font-weight:800;opacity:.85">${T('DONE','منجز')}</small>`)}</div>
    <div style="display:flex;gap:16px;margin-top:14px;font-weight:700;font-size:13px"><span>${I('star','','font-size:16px;color:var(--y);vertical-align:-3px')} ${T('40 of 540 pts','٤٠ من ٥٤٠ نقطة')}</span><span>${I('clock-circle','','font-size:16px;color:var(--y);vertical-align:-3px')} ${T('23 days left','باقي ٢٣ يوم')}</span></div>
  </div>

  <div class="card" style="margin:12px 20px 0;padding:16px;display:flex;align-items:center;gap:16px">
    <div style="width:64px;height:64px;border-radius:20px;background:var(--y);color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center">${I('fire','','font-size:26px')}<b class="num" style="font-size:24px">4</b></div>
    <div style="flex:1"><b class="st" style="font-size:17px;display:block">${T('4-week streak','سلسلة ٤ أسابيع')}</b><small style="color:var(--t3);font-size:12.5px;font-weight:500">${T('Finish 1 challenge this week to keep it','أنجز تحدي واحد هالأسبوع عشان تحافظ عليها')}</small>
    <div class="wk" style="margin-top:10px">${['M','T','W','T','F','S','S'].map((d,i)=>`<i class="${i<2?'on':''}" style="height:26px;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:10px;font-weight:800;color:${i<2?'var(--ink)':'var(--t3)'}">${d}</i>`).join('')}</div></div>
  </div>

  <div style="display:flex;align-items:center;justify-content:space-between;padding:0 20px;margin:26px 0 12px"><h3 class="pt" style="font-size:27px;text-transform:uppercase;font-stretch:72%;font-style:italic">${T('This campaign','هذه الحملة')}</h3>
   <div class="seg" style="padding:3px"><button class="${S.chList?'':'on'}" data-chm="0" style="padding:6px 12px">${T('Pitch','الملعب')}</button><button class="${S.chList?'on':''}" data-chm="1" style="padding:6px 12px">${T('List','قائمة')}</button></div></div>
  ${S.chList?`<div class="px" style="display:flex;flex-direction:column;gap:8px">${L.map(([s,i,t,p,m])=>`<div class="card" style="padding:14px;display:flex;align-items:center;gap:12px;${s==='cur'&&m==='1/3'?'border-color:var(--y);border-width:2px':''};${s==='lock'?'opacity:.55':''}">
    <div style="width:48px;height:48px;border-radius:16px;flex:none;display:flex;align-items:center;justify-content:center;background:${s==='done'?'var(--y)':s==='cur'?'var(--blue)':'var(--n2)'};color:${s==='done'?'var(--ink)':'#fff'}">${I(s==='lock'?'lock-keyhole':i,'','font-size:26px')}</div>
    <div style="flex:1;min-width:0"><b style="display:block;font-weight:800;font-size:14.5px;${s==='done'?'color:var(--t2);text-decoration:line-through;text-decoration-color:var(--t3)':''}">${t}</b>${m?`<small style="font-size:12px;color:var(--t3);font-weight:600">${m}</small>`:''}${s==='cur'&&m?`<div class="pb n" style="margin-top:6px;height:6px"><i style="width:${m==='1/3'?33:50}%"></i></div>`:''}</div>
    <span class="num" style="font-size:24px;color:${s==='done'?'var(--t3)':'var(--y)'}">${p}</span></div>`).join('')}</div>`
  :`<div class="px"><div class="tex-pitch" style="background-color:#0F2A1E;border-radius:var(--r-hero);padding:24px 0;display:flex;flex-direction:column;align-items:center;gap:18px;border:1px solid #1E4A36">${L.map(([s,i,t,p])=>`<div style="display:flex;align-items:center;gap:12px;width:250px"><div style="width:62px;height:62px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;background:${s==='done'?'var(--y)':s==='cur'?'#fff':'#2B3A4F'};color:${s==='done'||s==='cur'?'var(--ink)':'var(--t3)'};box-shadow:0 5px 0 ${s==='done'?'#B89F00':s==='cur'?'#B6C4E0':'#1C2948'}">${I(s==='lock'?'lock-keyhole':s==='done'?'check-circle':i,'','font-size:28px')}</div><small style="font-weight:700;font-size:12.5px;color:${s==='lock'?'var(--t3)':'#fff'}">${t}</small></div>`).join('')}</div></div>`}

  ${sh(T('Badges','الأوسمة'),'6/24')}
  <div class="row" style="gap:14px">
    ${badge('shield','#FFDF00','#080D20','target',T('Predictor','المتوقّع'),T('10 guesses','١٠ توقعات'))}
    ${badge('hex','#1746C7','#FFDF00','fire',T('On fire','مشتعل'),T('4-week streak','٤ أسابيع'))}
    ${badge('round','#FFF3A0','#080D20','',T('Matchday','يوم المباراة'),T('5 matches','٥ مباريات'),{num:'5',rib:'#1746C7'})}
    ${badge('shield','#1C2948','#B6C4E0','flag',T('Derby day','يوم الديربي'),T('Attend a derby','احضر ديربي'),{lock:1})}
  </div>
  <div style="height:20px"></div>`;
}

/* ---------- Nassr Club hub: Marriott level gauge + balance + Earn/Redeem/Invite, adidas Rewards·Earn·FAQs tabs, Taco Bell next-reward bar ---------- */
const lyGauge=(v,max)=>`<svg class="lyg" viewBox="0 0 280 150"><path d="M20 140 A120 120 0 0 1 260 140" pathLength="100" class="tr"/><path d="M20 140 A120 120 0 0 1 260 140" pathLength="100" class="pr" style="stroke-dasharray:${v/max*100} 100"/></svg>`;
const LYR=()=>[
 {t:T('10% off in the shop','خصم ١٠٪ بالمتجر'),p:1200,c:'w',i:'sale'},
 {t:T('Signed match ball','كرة موقّعة'),p:2000,c:'y',i:'football',left:T('12 left','باقي ١٢')},
 {t:T('Video call with players','مكالمة مع اللاعبين'),p:3000,c:'b',i:'videocamera-record',left:T('10 spots','١٠ أماكن')},
 {t:T('Walk onto the pitch','انزل أرض الملعب'),p:5000,c:'n',i:'running-round',out:1}];
/* Earn actions (always on) and challenges (bonus goals) are linked: every challenge is completed BY an earn action */
const EARN=()=>[
 {k:'match',i:'ticket',t:T('Go to a match','احضر مباراة'),d:T('Link your Webook ticket. Points arrive after the gate scan.','اربط تذكرة ويبوك. النقاط توصل بعد مسح البوابة.'),p:'+100',per:T('per match','لكل مباراة'),cta:T('Link ticket','اربط التذكرة')},
 {k:'pred',i:'target',t:T('Predict the score','توقّع النتيجة'),d:T('Guess the result before kick-off.','توقّع النتيجة قبل البداية.'),p:'+20',per:T('per match','لكل مباراة'),cta:T('Predict','توقّع'),go:'matchday'},
 {k:'watch',i:'play-circle',t:T('Watch in the app','شاهد في التطبيق'),d:T('Full matches and highlights.','مباريات كاملة وملخصات.'),p:'+10',per:T('per match','لكل مباراة'),cta:T('Watch','شاهد'),go:'fixtures'},
 {k:'inv',i:'users-group-rounded',t:T('Invite a friend','ادعُ صديق'),d:T('You get points when they join Nassr Club.','تاخذ النقاط لما ينضم لنادي النصر.'),p:'+200',per:T('per friend','لكل صديق'),cta:T('Invite','ادعُ')},
 {k:'shop',i:'bag-4',t:T('Shop with us','تسوّق معنا'),d:T('Every SAR 1 you spend in the store.','كل ريال تصرفه في المتجر.'),p:'+1',per:T('per SAR 1','لكل ريال'),cta:T('Shop','تسوّق'),go:'shop'}];
const MCH=()=>[
 {st:'cur',by:'pred',i:'target',t:T('Predict 3 matches in a row','توقّع ٣ مباريات ورا بعض'),d:T('Next: vs Al-Okhdood · Tue 23 Dec','التالية: ضد الأخدود · الثلاثاء ٢٣ ديسمبر'),n:1,of:3,bonus:150},
 {st:'cur',by:'watch',i:'play-circle',t:T('Watch 3 full matches','شاهد ٣ مباريات كاملة'),d:T('6 days left','باقي ٦ أيام'),n:1,of:3,bonus:100},
 {st:'cur',by:'inv',i:'users-group-rounded',t:T('Bring a friend to a match','جيب صديق للمباراة'),d:T('Before the derby · 9 Jan','قبل الديربي · ٩ يناير'),n:0,of:1,bonus:200},
 {st:'done',by:'pred',i:'target',t:T('First prediction of the month','أول توقّع بالشهر'),d:T('Sat 13 Dec','السبت ١٣ ديسمبر'),n:1,of:1,bonus:20},
 {st:'done',by:'match',i:'ticket',t:T('Attend a home match','احضر مباراة على أرضنا'),d:T('Sat 6 Dec','السبت ٦ ديسمبر'),n:1,of:1,bonus:50},
 {st:'done',by:'shop',i:'bag-4',t:T('Buy the new home kit','اشترِ طقم الأرض الجديد'),d:T('Sun 30 Nov','الأحد ٣٠ نوفمبر'),n:1,of:1,bonus:50}];

function lyTab(){
  const t=S.lyTab||'rw',pts=2350;
  if(t==='rw')return `<div class="lyrw">${LYR().map(r=>{const ok=pts>=r.p;return `<div class="lyv ${r.c} ${r.out?'out':''} tap"><div class="im">${I(r.i,'','font-size:34px')}${r.out?`<span class="tag k">${T('Sold out','نفدت')}</span>`:r.left?`<span class="tag k">${r.left}</span>`:''}</div><b>${r.t}</b><span class="num">${N(r.p)}<small> ${T('pts','نقطة')}</small></span>${r.out?`<small class="st">${T('Next spots in January','أماكن جديدة في يناير')}</small>`:ok?`<small class="st ok">${I('check-circle','','font-size:14px')}${T('You can get it','تقدر تاخذها')}</small>`:`<small class="st">${N(r.p-pts)} ${T('more needed','تحتاجها')}</small><a class="lyhow" data-lyt="ea">${T('How to earn points','كيف تكسب نقاط')}${CH('r',14)}</a>`}</div>`}).join('')}</div>`;
  if(t==='ea')return `<p class="eaint">${T('Every action gives you points <b>and</b> moves your challenges forward.','كل خطوة تعطيك نقاط <b>و</b>تقدّمك في التحديات.')}</p>
  <button class="eacamp tex-grain tap" data-go="mychal"><div class="h"><span><small>${T('Season campaign · 12 days left','حملة الموسم · باقي ١٢ يوم')}</small><b>${T('Derby Month','شهر الديربي')}</b></span><span class="num">3/5</span></div><div class="pb"><i style="width:60%"></i></div><small class="f">${T('2 more challenges → <b>+300 bonus</b>','تحديين كمان ← <b>٣٠٠+ مكافأة</b>')}${CH('r',14)}</small></button>
  <div class="eal">${EARN().map(e=>{const ch=MCH().filter(c=>c.by===e.k&&c.st==='cur');return `<div class="ear"><div class="ico">${I(e.i,'','font-size:24px;color:var(--y)')}</div><div class="tx"><b>${e.t}</b><small>${e.d}</small></div><div class="pt"><b class="num">${e.p}</b><small>${e.per}</small></div>
    ${ch.length?`<div class="eaconn">${ch.map(c=>`<button class="tap" data-go="mychal"><span>${T('Also counts for','يحتسب أيضًا في')} <b>${c.t}</b></span><span class="num">${c.n}/${c.of} · +${c.bonus}</span><i style="width:${c.n/c.of*100}%"></i></button>`).join('')}</div>`:''}
    <button class="btn o sm tap eago" ${e.go?`data-go="${e.go}"`:''}>${e.cta}</button></div>`}).join('')}</div>`;
  return `<div class="card">${[[T('Points vs level?','وش الفرق بين النقاط والمستوى؟'),T('Points are what you spend on rewards. Your level comes from matches you attend this season. Spending points never lowers your level.','النقاط تصرفها على المكافآت. مستواك من المباريات اللي تحضرها. صرف النقاط ما ينزّل مستواك.')],[T('Why are my points pending?','ليش نقاطي معلّقة؟'),T('Match points are added after we confirm attendance from the gate scan, usually within 48 hours.','نقاط المباراة تنضاف بعد تأكيد الحضور من مسح البوابة، عادة خلال ٤٨ ساعة.')],[T('Do points expire?','هل تنتهي النقاط؟'),T('Points stay active as long as you earn or spend once every 12 months.','النقاط تبقى فعالة ما دامك تكسب أو تصرف مرة كل ١٢ شهر.')],[T('I attended but got no points','حضرت وما جاتني نقاط'),T('Use the missing match claim in Activity.','استخدم طلب المباراة المفقودة في السجل.')]]
    .map(([q,a],i)=>`<details class="lyfq" ${i?'':'open'}><summary>${q}${CH('r',16)}</summary><p>${a}</p></details>`).join('')}</div>`;
}
const lyFaq=()=>{return `<div class="card">${[[T('Points vs level?','وش الفرق بين النقاط والمستوى؟'),T('Points are what you spend on rewards. Your level comes from matches you attend this season. Spending points never lowers your level.','النقاط تصرفها على المكافآت. مستواك من المباريات اللي تحضرها. صرف النقاط ما ينزّل مستواك.')],[T('Why are my points pending?','ليش نقاطي معلّقة؟'),T('Match points are added after we confirm attendance from the gate scan, usually within 48 hours.','نقاط المباراة تنضاف بعد تأكيد الحضور من مسح البوابة، عادة خلال ٤٨ ساعة.')],[T('Do points expire?','هل تنتهي النقاط؟'),T('Points stay active as long as you earn or spend once every 12 months.','النقاط تبقى فعالة ما دامك تكسب أو تصرف مرة كل ١٢ شهر.')],[T('I attended but got no points','حضرت وما جاتني نقاط'),T('Use the missing match claim in Activity.','استخدم طلب المباراة المفقودة في السجل.')]]
    .map(([q,a],i)=>`<details class="lyfq" ${i?'':'open'}><summary>${q}${CH('r',16)}</summary><p>${a}</p></details>`).join('')}</div>`;};
/* one pattern per tier: Blue = pitch markings, Silver = kit pinstripes, Gold = trophy light rays */
const tierPat=k=>{
  if(k==='blue')return `<svg class="tpat" viewBox="0 0 340 150" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><g fill="currentColor" opacity=".35">${Array.from({length:9},(_,i)=>i%2?'':`<rect x="${i*40}" y="0" width="40" height="150"/>`).join('')}</g><g fill="none" stroke="currentColor" stroke-width="2"><line x1="250" y1="-10" x2="250" y2="160"/><circle cx="250" cy="75" r="46"/><circle cx="250" cy="75" r="3" fill="currentColor"/><rect x="330" y="20" width="60" height="110"/></g></svg>`;
  if(k==='silver')return stripes(360,200,420,-120);
  return `<svg class="tpat" viewBox="0 0 340 150" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><g fill="currentColor">${Array.from({length:18},(_,i)=>{const a1=(i*20)*Math.PI/180,a2=(i*20+9)*Math.PI/180,cx=290,cy=75,R=420;return `<path d="M${cx} ${cy} L${(cx+R*Math.cos(a1)).toFixed(1)} ${(cy+R*Math.sin(a1)).toFixed(1)} L${(cx+R*Math.cos(a2)).toFixed(1)} ${(cy+R*Math.sin(a2)).toFixed(1)} Z"/>`}).join('')}</g></svg>`;
};
/* Nassr Club: swiping to Blue / Gold swaps the challenges + rewards below the cards (in place, no re-render) */
/* tier benefits shown ON the page (not behind the card) — data from TIERBEN in benefits.js */
function lyBen(k){if(!window.TIERBEN)return'';const t=TIERBEN()[k],lk=t.st==='lock';
  const sub=k==='blue'?T('Unlocked · yours to keep','مفتوحة · معك دايم'):k==='silver'?T('Your level · always on','مستواك · دايمًا فعّالة'):T('Unlock at Najd Knight · 4 matches to go','تنفتح بفارس نجد · باقي ٤ مباريات');
  return `<div class="lysh"><div><h3>${T(`${t.n} benefits`,`مزايا ${t.n}`)}</h3><small class="qmeta">${sub}${t.inc?` · ${t.inc}`:''}</small></div></div>
  <div class="px"><div class="lytl lytben ${lk?'lock':''}">${t.rows.map(([i,b,sm,go])=>`<div class="lytr${go?' tap" data-tierfb="1':''}">${I(i,'','font-size:22px')}<span><b>${b}</b><small>${sm}</small></span>${go?CH('r',16):lk?I('lock-keyhole','lk','font-size:18px'):''}</div>`).join('')}</div></div>`}
function lyTierView(k){
  const row=(st,i,t,s,p)=>`<div class="lytr ${st}">${I(i,'','font-size:22px')}<span><b>${t}</b><small>${s}</small></span><em>${p}</em>${st==='done'?I('check-circle','ok','font-size:20px'):I('lock-keyhole','lk','font-size:18px')}</div>`;
  if(k==='blue')return `<div class="lyt" data-lyt="blue">
  ${lyBen('blue')}
  <div class="lysh"><div><h3>${T('Challenges','التحديات')}</h3><small class="qmeta">${T('Al Shams level · all 4 done','مستوى الشمس · ٤ من ٤ تمت')}</small></div></div>
  <div class="px"><div class="lytl">
    ${row('done','user-circle',T('Create your account','سجّل حسابك'),T('Welcome to Nassr Club','حياك في نادي النصر'),'+50')}
    ${row('done','ticket',T('Link your first ticket','اربط أول تذكرة'),T('From your match booking','من حجز المباراة'),'+100')}
    ${row('done','target',T('Make your first prediction','أول توقّع لك'),T('Any match, any score','أي مباراة، أي نتيجة'),'+20')}
    ${row('done','football',T('Attend your first match','احضر أول مباراة'),T('Scanned at the gate','مسح عند البوابة'),'+100')}
  </div></div>
  </div>`;
  return `<div class="lyt" data-lyt="gold">
  ${lyBen('gold')}
  <div class="lysh"><div><h3>${T('Najd Knight challenges','تحديات فارس نجد')}</h3><small class="qmeta">${T('Unlock at Najd Knight · 4 matches to go','تنفتح بفارس نجد · باقي ٤ مباريات')}</small></div></div>
  <div class="px"><div class="lytp"><span><b>${T('Attend 10 matches this season','احضر ١٠ مباريات هالموسم')}</b><small>6/10</small></span><div class="tpb"><i style="width:60%"></i></div><small>${T('Your next home match counts. Scan your ticket at the gate.','مباراتك الجاية على أرضنا تنحسب. امسح تذكرتك عند البوابة.')}</small><a class="btn y full tap" data-go="fixtures">${T('Find a match','دوّر مباراة')}</a></div>
  <div class="lytl">
    ${row('lock','flag',T('Attend the Riyadh derby','احضر ديربي الرياض'),T('Home or away','على أرضنا أو برا'),'+300')}
    ${row('lock','target',T('Predict 5 scores right','توقّع ٥ نتائج صح'),T('Exact final score','النتيجة النهائية بالضبط'),'+250')}
    ${row('lock','users-group-rounded',T('Bring 3 friends','جيب ٣ أصدقاء'),T('All tickets scanned','مسح كل التذاكر'),'+400')}
    ${row('lock','microphone',T('Sing the anthem at 3 matches','غنّ النشيد في ٣ مباريات'),T('With HUMAIN listening','وHUMAIN يسمعك'),'+150')}
  </div></div>
  </div>`;
}
function loyalty(){
  /* Nassr Club = 4 key things only: level · challenges · rewards · leaderboard (user reference 2026-12-10) */
  const ch=MCH().filter(c=>c.st==='cur'||c.hub);
  return `${sb()}<div class="bar lyhd"><button class="icbtn" data-go="back">${CH('l',20)}</button><div class="t"><h1 class="pt">${T('Nassr Club','نادي النصر')}</h1><small>${T('Loyalty program','برنامج الولاء')}</small></div><button class="icbtn" data-go="howto">${I('question-circle')}</button></div>

  <div class="lybg" data-tier="silver" aria-hidden="true"><i class="b"></i><i class="s"></i><i class="g"></i></div>
  <div class="tiers" data-tiers${window._lyReady?'':' data-ld'}>${[
    {k:'blue',n:T('Al Shams','الشمس'),s:T('Completed · 0–4 matches','مكتمل · ٠–٤ مباريات'),st:'done'},
    {k:'silver',n:T('Al Alami','العالمي'),s:T('6 of 10 matches to Najd Knight','٦ من ١٠ مباريات لفارس نجد'),st:'cur'},
    {k:'gold',n:T('Najd Knight','فارس نجد'),s:T('Attend 10 matches this season to unlock','احضر ١٠ مباريات هالموسم وافتحه'),st:'lock'}]
   .map(t=>`<div class="tier ${t.k} ${t.st}"><span class="tsk" aria-hidden="true"><i></i><i></i><i></i><i></i><b></b></span>${tierPat(t.k)}<i class="tsh"></i>
     <div class="tt"><small>${t.st==='cur'?T('Your level','مستواك'):T('Level','المستوى')}</small><b>${t.n}</b><span>${t.s}</span>${t.st==='cur'?`<div class="tpb"><i style="width:60%"></i></div>`:''}</div>
     <span class="tic"><i class="foil" aria-hidden="true"></i>${t.st==='lock'?`<em class="tbd">${I('lock-keyhole','','font-size:14px')}</em>`:t.st==='done'?`<em class="tbd">${I('check-circle','','font-size:16px')}</em>`:''}</span></div>`).join('')}</div>
  <div class="tdots">${[0,1,2].map(i=>`<i class="${i===1?'on':''}"></i>`).join('')}</div>
  <div class="lysheet" data-tier="silver">

  ${lyTierView('blue')}${lyTierView('gold')}
  <div class="lyt" data-lyt="silver">
  ${lyBen('silver')}
  <div class="lysh"><div><h3>${T('Challenges','التحديات')}</h3><small class="qmeta">${(S.qd==null&&(S.qd=0),qN())}/${QNC()} · ${T('Ends Sun','تنتهي الأحد')}</small></div><a class="tap lyar" aria-label="See all" data-go="mychal">${CH('r',20)}</a></div>
  ${qPitch(1)}

  ${window.fbHub?fbHub():''}
  </div>

  <div class="lysh"><div><h3>${T('Leaderboard','الترتيب')}</h3></div><a class="tap lyar" aria-label="See all" data-go="board">${CH('r',20)}</a></div>
  <div class="tap" data-go="board">${fanTable('season',3)}</div>
  <p class="fxnote lbch2"><b class="num">18</b> ${T('pts to pass Yousef A. and move up to #411','نقطة وتتخطى يوسف أ. وتصير #٤١١')}</p>
  </div>
  `;
}
const HUBCH=()=>[
 {i:'ticket',t:T('Attend a match','احضر مباراة'),p:100,done:1},
 {i:'target',t:T('Predict the score','توقّع النتيجة'),p:20},
 {i:'play-circle',t:T('Watch 3 matches','شاهد ٣ مباريات'),p:100},
 {i:'users-group-rounded',t:T('Bring a friend','جيب صديق'),p:200}];
/* Rewards (See all): what Silver gets + what points buy */
function rewards(){
  const pts=2350;
  return `${sb()}${back(T('Rewards','المكافآت'))}
  <div class="px"><div class="card rwbal"><div><small class="lb">${T('Your points','نقاطك')}</small><b class="num">${N(pts)}</b></div><span class="tag o">${I('crown','','font-size:13px')}${T('Al Alami','العالمي')}</span></div></div>
  ${window.fbRewards?fbRewards():''}
  <div class="lysh"><div><small>${T('Spend your points','اصرف نقاطك')}</small><h3>${T('Get a reward','خذ مكافأة')}</h3></div></div>
  <div class="px lyrw">${LYR().map(r=>{const ok=pts>=r.p;return `<div class="lyv ${r.c} ${r.out?'out':''} tap"><div class="im">${I(r.i,'','font-size:34px')}${r.out?`<span class="tag k">${T('Sold out','نفدت')}</span>`:r.left?`<span class="tag k">${r.left}</span>`:''}</div><b>${r.t}</b><span class="num">${N(r.p)}<small> ${T('pts','نقطة')}</small></span>${r.out?`<small class="st">${T('Next spots in January','أماكن جديدة في يناير')}</small>`:ok?`<small class="st ok">${I('check-circle','','font-size:14px')}${T('You can get it','تقدر تاخذها')}</small>`:`<small class="st">${N(r.p-pts)} ${T('more needed','تحتاجها')}</small>`}</div>`}).join('')}</div>
  <div class="lysh"><div><small>${T('Unlock at Najd Knight','تنفتح بفارس نجد')}</small><h3>${T('Najd Knight benefits','مزايا فارس نجد')}</h3></div></div>
  <div class="px lyrw3 lock">${[['running-round',T('Walk-out draw','سحب النزول للملعب')],['cup-first',T('Meet the players','قابل اللاعبين')],['armchair',T('VIP seat upgrade','ترقية لمقعد VIP')]].map(([i,l])=>`<div>${I('lock-keyhole','lk','font-size:14px')}${I(i,'','font-size:30px')}<b>${l}</b></div>`).join('')}</div>
  `;
}
/* How it works (from the ? and the question row) */
function howto(){
  return `${sb()}${back(T('How it works','كيف يشتغل'))}
  <div class="px hwst">${[['cup-star',T('Complete challenges','أنجز التحديات'),T('Attend matches, predict scores, watch and invite friends. Each one gives you points.','احضر، توقّع، شاهد وادعُ أصدقاءك. كل وحدة تعطيك نقاط.')],['crown',T('Level up','ارفع مستواك'),T('Your level comes from matches you attend this season: Al Shams 0–4, Al Alami 5–9, Najd Knight 10+.','مستواك من المباريات اللي تحضرها: الشمس ٠–٤، العالمي ٥–٩، فارس نجد ١٠+.')],['gift',T('Get rewards','خذ مكافآت'),T('Every level has benefits. Spend points on rewards. Spending never lowers your level or rank.','لكل مستوى مزايا. اصرف نقاطك على المكافآت. الصرف ما ينزّل مستواك ولا ترتيبك.')]]
    .map(([i,b,t],n)=>`<div class="hw"><span class="n num">${n+1}</span>${I(i,'','font-size:26px;color:var(--y)')}<div><b>${b}</b><small>${t}</small></div></div>`).join('')}</div>
  <div class="lysh"><div><h3>${T('Questions','أسئلة')}</h3></div></div>
  <div class="px">${lyFaq()}</div>
  <div class="px"><button class="btn o full tap" style="margin-top:14px" data-go="activity">${I('history')}${T('See my points activity','شوف سجل نقاطي')}</button></div>
  `;
}

/* ---------- My challenges (Chipotle campaign + milestones, Duolingo forgiving weekly streak) ---------- */
const QUEST=()=>[
 {st:'done',t:T('Attend a match','احضر مباراة'),s:T('Completed','تم'),p:100},
 {st:'now',t:T('Predict the score','توقّع النتيجة'),s:T('Closes at kick-off','يقفل مع البداية'),p:20,go:'matchday'},
 {st:'next',t:T('Watch 3 matches','شاهد ٣ مباريات'),s:T('1 of 3 watched','١ من ٣'),p:100},
 {st:'next',t:T('Bring a friend','جيب صديق'),s:T('Both tickets scanned','مسح التذكرتين'),p:200}];
/* vertical pitch: own box at the bottom, goal at the top; nodes zig-zag up the pitch */
/* quest pitch — hub = short section, Challenges = full interactive pitch (Challenges-Gamified concept) */
const QDESC=()=>[T('Scan your ticket at the gate on match day.','امسح تذكرتك عند البوابة يوم المباراة.'),T('Guess the final score before kick-off.','توقّع النتيجة النهائية قبل بداية المباراة.'),T('Watch 3 matches live in the app.','شاهد ٣ مباريات مباشرة في التطبيق.'),T('Bring a friend to a home match. Both tickets need a gate scan.','جيب صديق لمباراة على أرضنا. لازم تنمسح التذكرتين.'),T('Finish every challenge, then take the shot for the weekly bonus.','خلّص كل التحديات وسدّد على المرمى عشان مكافأة الأسبوع.')];
/* quest steps = the in-match challenges (same sheets as during the game), then the shot */
/* real-world steps (done outside the app, verified by sync / QR) mixed into the quest path (user 2026-12-20) */
const QRW=()=>[
 {rw:1,t:T('Run 10 km','اركض ١٠ كم'),p:200,d:T('Run 10 km this week. Your distance syncs from Apple Health or Strava. So far: 6.2 of 10 km.','اركض ١٠ كم هالأسبوع. المسافة تتزامن من Apple Health أو Strava. لين الحين: ٦٫٢ من ١٠ كم.'),b:T('Connect Apple Health','اربط Apple Health')},
 {rw:1,t:T('Play a 5-a-side in your Nassr kit','العب خماسي بقميص النصر'),p:150,d:T('Play a 5-a-side at a partner pitch wearing your Nassr kit. Scan the QR at the pitch to check in.','العب خماسي في ملعب شريك وأنت لابس قميص النصر. امسح الـQR في الملعب عشان تسجّل.'),b:T('Scan pitch QR','امسح QR الملعب')},
 {rw:1,t:T('Volunteer at a club community day','تطوّع في يوم النادي المجتمعي'),p:300,d:T('Help out at the next Al Nassr community day on Sat 10 Jan. Scan in at the event to get your points.','ساعد في يوم النصر المجتمعي الجاي السبت ١٠ يناير. امسح عند الفعالية وتاخذ نقاطك.'),b:T('Scan in at the event','امسح عند الفعالية')}];
const QIND=()=>({pred:T('Guess the final score before the match. Opens on match day and closes 22’ after kick-off.','توقّع النتيجة النهائية قبل المباراة. يفتح يوم المباراة ويقفل بعد ٢٢ دقيقة من البداية.'),
 anthem:T('Sing the club anthem with the stadium when the teams walk out. HUMAIN listens and counts the lines you sing.','غنّ نشيد النادي مع الجمهور وقت دخول اللاعبين. HUMAIN يسمعك ويحسب الأسطر اللي غنيتها.'),
 htq:T('At half-time, pick who wins the second half: Al Nassr, a draw or the opponent.','بين الشوطين، اختر مين يكسب الشوط الثاني: النصر، تعادل أو الخصم.'),
 potm:T('Vote for your Player of the Match from the 85th minute until full time.','صوّت لرجل المباراة من الدقيقة ٨٥ لين نهاية المباراة.')});
const QALL=()=>{const {C}=chData(lvP()),D=QIND(),A=C.map(c=>({k:c.k,t:c.t,p:+c.pt.replace('+',''),done:c.done,d:D[c.k]})),R=QRW();
  return [A[0],R[0],A[1],R[1],A[2],R[2],...A.slice(3),{t:T('Take the shot','سدّد على المرمى'),p:150,goal:1}].filter(Boolean)};
const QNC=()=>QALL().length-1; /* challenges before the shot */
const qN=()=>Math.min(S.qd,QNC());
const qDone=k=>{const c=chData(lvP()).C.find(x=>x.k===k);return !!(c&&c.done)};
const qShade=(h,a)=>{const n=parseInt(h.slice(1),16);const f=v=>Math.max(0,Math.min(255,v));return '#'+((1<<24)+(f((n>>16)+a)<<16)+(f((n>>8&255)+a)<<8)+f((n&255)+a)).toString(16).slice(1)};
/* blocky Roblox-style player, ported from Al-Nassr-Challenges-Gamified (No. 7, short hair) */
const QPLAYER=(a={num:7,skin:'#C68B59',hc:'#1b1b1b'})=>{const sk=a.skin,skD=qShade(sk,-35),skT=qShade(sk,18),kit='#FFDF00',kitD=qShade(kit,-45),kitT=qShade(kit,25),sh='#1746C7',hc=a.hc,hcD=qShade(hc,-10);
 return `<svg class="av3d" viewBox="0 -6 64 92"><g class="all">
 <ellipse cx="31" cy="83" rx="17" ry="3" fill="rgba(0,0,0,.3)"/>
 <g class="legL"><rect x="20" y="55" width="10" height="13" fill="${sh}"/><rect x="20" y="66" width="10" height="9" fill="${kit}"/><rect x="19" y="75" width="12" height="5" rx="1" fill="#111"/></g>
 <g class="legR"><rect x="31" y="55" width="10" height="13" fill="${qShade(sh,-15)}"/><rect x="31" y="66" width="10" height="9" fill="${kitD}"/><rect x="30" y="75" width="12" height="5" rx="1" fill="#000"/></g>
 <g class="armL"><rect x="10" y="31" width="9" height="13" fill="${kit}"/><rect x="10" y="44" width="9" height="9" fill="${sk}"/></g>
 <g class="armR"><rect x="42" y="31" width="9" height="13" fill="${kitD}"/><rect x="42" y="44" width="9" height="9" fill="${skD}"/></g>
 <rect x="19" y="30" width="23" height="26" fill="${kit}"/><path d="M42 30l4-3v26l-4 3z" fill="${kitD}"/><path d="M19 30l4-3h23l-4 3z" fill="${kitT}"/>
 <path d="M26 30l4.5 5 4.5-5" fill="none" stroke="${sh}" stroke-width="2"/>
 <text x="30.5" y="50" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="11" fill="${sh}">${a.num}</text>
 <rect x="19" y="5" width="22" height="22" fill="${sk}"/><path d="M41 5l4-3v22l-4 3z" fill="${skD}"/><path d="M19 5l4-3h22l-4 3z" fill="${skT}"/>
 <rect x="18" y="1" width="24" height="7" fill="${hc}"/><path d="M42 1l4-3v7l-4 3z" fill="${hcD}"/><path d="M18 1l4-3h24l-4 3z" fill="${qShade(hc,20)}"/><rect x="18" y="8" width="3" height="6" fill="${hc}"/>
 <rect x="23.5" y="13" width="3.6" height="4.6" fill="#111"/><rect x="32.5" y="13" width="3.6" height="4.6" fill="#111"/><rect x="24.3" y="13.6" width="1.2" height="1.2" fill="#fff"/><rect x="33.3" y="13.6" width="1.2" height="1.2" fill="#fff"/>
 <path d="M25 21.5q5 3.5 10 0" stroke="#111" stroke-width="1.6" fill="none" stroke-linecap="round"/>
 </g></svg>`};
/* fan avatar: real cut-out (img/fan-avatar.svg) when present, blocky player as fallback */
const _fav=new Image();_fav.onload=()=>{S.favOK=1};_fav.src='img/fan-avatar.svg';
const QAV=()=>`<img class="favimg" src="img/fan-avatar.svg" alt="">`;
const QHEX=(n=7)=>`<svg class="qhex" viewBox="0 0 60 66" aria-hidden="true"><defs><linearGradient id="qhg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1A6"/><stop offset=".45" stop-color="#E0B23A"/><stop offset="1" stop-color="#9C7419"/></linearGradient></defs><path d="M30 2l26 15v32L30 64 4 49V17z" fill="#13204A" stroke="url(#qhg)" stroke-width="3.5"/><path d="M21 24l-2-8 6 4 5-7 5 7 6-4-2 8z" fill="url(#qhg)"/><text x="30" y="49" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="900" font-size="20" fill="url(#qhg)">${n}</text></svg>`;
/* stage = avatar standing in a glowing gold pedestal (user reference) */
const QSTAGE=(pts)=>`<div class="qstage"><i class="beams"></i><i class="rb"><b></b></i><span class="av">${QAV()}</span><i class="ped"><i><b></b></i></i>${QHEX()}${pts?`<span class="qpts"><span class="chev">»</span><b class="num">+${pts}</b><em>★</em></span>`:''}</div>`;
const QKIT=`<svg viewBox="0 0 40 40"><path d="M14 4l-9 5 3 9 5-2v20h14V16l5 2 3-9-9-5c-1 3-3.5 4.5-6 4.5S15 7 14 4z" fill="#FFDF00" stroke="#0B1433" stroke-width="1.6" stroke-linejoin="round"/><text x="20" y="30" text-anchor="middle" font-size="13" font-weight="900" fill="#1746C7" font-family="Archivo,sans-serif">7</text></svg>`;
const QBALL=`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#fff" stroke="#0B1433" stroke-width="1.6"/><path d="M12 7.2l3.4 2.5-1.3 4h-4.2l-1.3-4z" fill="#0B1433"/><path d="M12 7.2V2M15.4 9.7l4.6-1.6M14.1 13.7l2.8 4M9.9 13.7l-2.8 4M8.6 9.7L4 8.1" stroke="#0B1433" stroke-width="1.3" fill="none"/></svg>`;
const QTICK='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const QGOALIC='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M3 18V7h18v11"/><path d="M3 11h18M3 14.5h18M7.5 7v11M12 7v11M16.5 7v11" stroke-width="1.2" opacity=".7"/></svg>';
function qPitch(c){
  if(S.qd==null)S.qd=0;
  const W=360,A=QALL(),NA=A.length,st=i=>i<S.qd?'done':i===S.qd?'now':'next';
  let H,idx,P,G=null;
  if(c){H=340;const s0=Math.max(0,Math.min(S.qd-1,NA-3));idx=[s0,s0+1,s0+2];P=[[252,H-52],[126,H-170],[250,H-292]]}
  else{H=820+Math.max(0,NA-5)*130;idx=A.map((_,i)=>i);P=A.map((x,i)=>x.goal?[180,214]:[[220,120,244,128][i%4],H-96-i*130]);G=[180,34]}
  const mid=c?150:Math.round(H*.52),pc=v=>v/W*100,pt=v=>v/H*100;
  const node=(i,k)=>{const x=A[i],s=st(i),[px,py]=P[k];
    const ic=s==='done'?QTICK:s==='now'?(x.goal?QGOALIC:I('play','','font-size:30px')):x.goal?QGOALIC:I('lock-keyhole','','font-size:24px');
    return `<div class="qn ${s} ${x.goal?'gl':''}" ${c?'':`data-qn="${i}"`} style="left:${pc(px)}%;top:${pt(py)}%">
      ${s==='now'?`<span class="qst">${x.goal?T('Shoot','سدّد'):T('Start','ابدأ')}</span>`:''}
      <span class="qb">${ic}</span>
      ${s==='now'&&c?`<i class="qply">${QAV()}<i class="disc"></i></i><i class="qball">${QBALL}</i>`:''}
      ${s==='now'?`<span class="ql">${x.t} · <b class="num">+${x.p}</b></span>`:`<span class="qnm">${x.t}</span>`}</div>`};
  let mv='';
  if(!c&&S.qd<NA){const [px,py]=P[S.qd],sd=px>=180?-1:1;mv=`<div class="qmv ${sd>0?'r':''}" style="left:${pc(px+sd*70)}%;top:${pt(py+4)}%"><i class="kit">${QAV()}<i class="disc"></i></i><i class="bl">${QBALL}</i></div>`}
  const net=G?`<g class="qnet"><rect x="${G[0]-44}" y="10" width="88" height="${G[1]+14-10}"/>${Array.from({length:10},(_,i)=>`<line x1="${G[0]-44+i*8.8}" y1="10" x2="${G[0]-44+i*8.8}" y2="${G[1]+14}"/>`).join('')}${Array.from({length:4},(_,i)=>`<line x1="${G[0]-44}" y1="${10+i*9}" x2="${G[0]+44}" y2="${10+i*9}"/>`).join('')}</g>`:'';
  return `<div class="qwrap"><div class="qf ${c?'tap':'full'}" ${c?'data-go="mychal"':''} style="aspect-ratio:${W}/${H}"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">
    <g class="mw">${Array.from({length:Math.ceil(H/52)},(_,i)=>i%2?`<rect x="0" y="${i*52}" width="${W}" height="52"/>`:'').join('')}</g>
    <g class="ln"><line x1="16" y1="0" x2="16" y2="${H}"/><line x1="${W-16}" y1="0" x2="${W-16}" y2="${H}"/>
      <line x1="16" y1="${mid}" x2="${W-16}" y2="${mid}"/><circle cx="${W/2}" cy="${mid}" r="48"/><circle cx="${W/2}" cy="${mid}" r="3" class="f"/>
      ${c?'':`<line x1="16" y1="48" x2="${W-16}" y2="48"/><path d="M84 48 V172 H${W-84} V48"/><path d="M134 48 V92 H${W-134} V48"/>`}
      <path d="M90 ${H} V${H-74} H${W-90} V${H}"/></g>${net}
  </svg>
  ${idx.map((i,k)=>node(i,k)).join('')}${mv}
  </div></div>`;
}
/* interactions on the full pitch */
const qScr=el=>el.closest('.scr');
function qToast(el,t){const sc=qScr(el);let e=sc.querySelector('.qtoast');if(!e){sc.insertAdjacentHTML('beforeend','<div class="qtoast"></div>');e=sc.querySelector('.qtoast')}e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1800)}
function qFocus(qf,smooth){const sc=qf.closest('.scroll'),n=qf.querySelector('.qn.now')||qf.querySelector('.qn.gl');if(!sc||!n)return;const z=sc.getBoundingClientRect().height/sc.clientHeight||1;
  sc.scrollTo({top:sc.scrollTop+(n.getBoundingClientRect().top-sc.getBoundingClientRect().top)/z-sc.clientHeight/2+30,behavior:smooth?'smooth':'auto'})}
function qSheet(el,i,lk){const A=QALL(),x=A[i],sc=qScr(el);
  sc.insertAdjacentHTML('beforeend',`<div class="qsbg" data-qact="close"></div><div class="qsh"><div class="grab"></div>
    ${x.rw&&!lk?'':`<span class="tag y">${lk?`${I('lock-keyhole','','font-size:12px')} ${T('Locked','مقفل')}${x.rw?' · '+T('Real-world challenge','تحدي على أرض الواقع'):''}`:x.goal?T('Final step','الخطوة الأخيرة'):x.rw?T('Real-world challenge','تحدي على أرض الواقع'):T('Weekly quest · ends Sun','مهمة الأسبوع · تنتهي الأحد')}</span>`}
    <h2>${x.t}</h2><p>${x.d||QDESC()[4]}</p>
    <ul class="qbul"><li>${T(`Earn ${x.p} points`,`اكسب ${x.p} نقطة`)}</li><li>${T(`Step ${i+1} of ${A.length} in this week’s quest`,`الخطوة ${i+1} من ${A.length} في مهمة الأسبوع`)}</li><li>${T('The quest ends Sunday at midnight','المهمة تنتهي الأحد الساعة ١٢ بالليل')}</li></ul>
    ${lk?`<p class="qlkn">${I('lock-keyhole','','font-size:16px')}${T(`Unlocks after “${A[i-1].t}”`,`ينفتح بعد «${A[i-1].t}»`)}</p>
    <button class="btn full qlkb" data-qact="close">${T('Got it','تمام')}</button>`:`<button class="btn y full" data-qact="start" data-i="${i}">${x.goal?T('Shoot','سدّد'):x.b||T('Start','ابدأ')}</button>
    <small class="qproto">${T('Prototype: completes straight away','نموذج: يكتمل على طول')}</small>`}</div>`);
  requestAnimationFrame(()=>sc.querySelector('.qsh').classList.add('on'))}
function qClose(sc){sc.querySelectorAll('.qsbg,.qsh').forEach(e=>e.remove())}
function qCele(sc,i){const x=QALL()[i],cols=['#FFDF00','#fff','#1746C7','#9BB8FF','#FFB800'];
  sc.insertAdjacentHTML('beforeend',`<div class="qcele"><div class="qstd" aria-hidden="true"><i class="fl l"></i><i class="fl r"></i><i class="sw l"></i><i class="sw r"></i><svg class="stands" viewBox="0 0 400 300" preserveAspectRatio="none"><path d="M0 120 Q200 60 400 120 L400 300 L0 300 Z" fill="#0B1640"/><path d="M0 170 Q200 115 400 170 L400 300 L0 300 Z" fill="#0A1335"/><path d="M0 220 Q200 175 400 220 L400 300 L0 300 Z" fill="#08102C"/><path d="M0 120 Q200 60 400 120" fill="none" stroke="#3B5BC9" stroke-width="2" opacity=".6"/><path d="M0 170 Q200 115 400 170" fill="none" stroke="#2C47A8" stroke-width="1.5" opacity=".5"/></svg><div class="crowd"></div><div class="fx"><i style="left:33.4%;top:7.5%;animation-delay:1.82s;animation-duration:1.60s"></i><i style="left:53.4%;top:14.0%;animation-delay:0.16s;animation-duration:2.21s"></i><i style="left:6.5%;top:16.0%;animation-delay:0.20s;animation-duration:1.63s"></i><i style="left:42.9%;top:27.8%;animation-delay:0.35s;animation-duration:1.81s"></i><i style="left:62.0%;top:31.4%;animation-delay:1.62s;animation-duration:2.06s"></i><i style="left:94.8%;top:4.4%;animation-delay:2.40s;animation-duration:1.91s"></i><i style="left:16.6%;top:6.5%;animation-delay:0.86s;animation-duration:2.64s"></i><i style="left:20.0%;top:20.4%;animation-delay:1.79s;animation-duration:2.02s"></i><i style="left:54.5%;top:4.9%;animation-delay:0.17s;animation-duration:1.79s"></i><i style="left:67.0%;top:15.8%;animation-delay:0.88s;animation-duration:2.32s"></i><i style="left:45.6%;top:12.0%;animation-delay:2.22s;animation-duration:2.48s"></i><i style="left:25.9%;top:20.2%;animation-delay:1.47s;animation-duration:2.73s"></i><i style="left:33.1%;top:40.2%;animation-delay:1.95s;animation-duration:1.53s"></i><i style="left:53.4%;top:46.2%;animation-delay:0.17s;animation-duration:2.31s"></i><i style="left:5.6%;top:48.1%;animation-delay:0.21s;animation-duration:1.56s"></i><i style="left:42.8%;top:59.2%;animation-delay:0.37s;animation-duration:1.80s"></i><i style="left:62.2%;top:62.5%;animation-delay:1.73s;animation-duration:2.11s"></i><i style="left:95.7%;top:37.3%;animation-delay:2.58s;animation-duration:1.92s"></i><i style="left:15.8%;top:39.3%;animation-delay:0.93s;animation-duration:2.87s"></i><i style="left:19.3%;top:52.3%;animation-delay:1.92s;animation-duration:2.07s"></i><i style="left:54.6%;top:37.8%;animation-delay:0.18s;animation-duration:1.77s"></i><i style="left:67.3%;top:48.0%;animation-delay:0.94s;animation-duration:2.45s"></i><i style="left:45.5%;top:44.4%;animation-delay:2.38s;animation-duration:2.66s"></i><i style="left:25.4%;top:52.1%;animation-delay:1.58s;animation-duration:2.98s"></i><i style="left:72.0%;top:44.1%;animation-delay:2.94s;animation-duration:1.61s"></i><i style="left:42.1%;top:57.2%;animation-delay:0.46s;animation-duration:2.28s"></i><i style="left:5.8%;top:54.7%;animation-delay:2.29s;animation-duration:2.43s"></i><i style="left:86.0%;top:44.8%;animation-delay:2.09s;animation-duration:2.47s"></i><i style="left:57.7%;top:48.8%;animation-delay:2.52s;animation-duration:3.10s"></i><i style="left:47.5%;top:54.6%;animation-delay:0.18s;animation-duration:2.66s"></i><i style="left:64.1%;top:63.8%;animation-delay:2.47s;animation-duration:1.91s"></i><i style="left:39.0%;top:54.7%;animation-delay:0.07s;animation-duration:2.23s"></i><i style="left:18.1%;top:39.3%;animation-delay:0.18s;animation-duration:2.78s"></i><i style="left:14.4%;top:42.9%;animation-delay:1.17s;animation-duration:2.97s"></i><i style="left:9.7%;top:48.6%;animation-delay:1.65s;animation-duration:2.99s"></i><i style="left:80.7%;top:60.2%;animation-delay:0.84s;animation-duration:2.15s"></i><i style="left:36.4%;top:60.8%;animation-delay:2.87s;animation-duration:1.67s"></i><i style="left:18.9%;top:42.5%;animation-delay:0.70s;animation-duration:2.27s"></i><i style="left:58.6%;top:43.4%;animation-delay:0.01s;animation-duration:2.15s"></i><i style="left:37.4%;top:51.9%;animation-delay:2.86s;animation-duration:2.64s"></i><i style="left:51.5%;top:53.3%;animation-delay:2.03s;animation-duration:1.50s"></i><i style="left:88.4%;top:57.8%;animation-delay:2.62s;animation-duration:2.84s"></i><i style="left:39.7%;top:47.2%;animation-delay:0.31s;animation-duration:2.54s"></i><i style="left:8.0%;top:37.9%;animation-delay:0.63s;animation-duration:1.69s"></i><i style="left:34.6%;top:37.5%;animation-delay:0.00s;animation-duration:1.67s"></i><i style="left:11.7%;top:46.2%;animation-delay:0.08s;animation-duration:2.97s"></i></div></div><div class="cf">${Array.from({length:60},(_,k)=>`<i style="left:${Math.random()*100}%;background:${cols[k%5]};animation-duration:${1.6+Math.random()*1.6}s;animation-delay:${Math.random()*.4}s"></i>`).join('')}</div>
    <div class="in">${QSTAGE(x.p)}<b class="num">+${x.p}</b><h2>${x.goal?T('Goal! Quest complete','قول! خلصت المهمة'):T('Challenge complete!','خلّصت التحدي!')}</h2>
    <p>${x.t} · ${Math.min(i+1,QNC())}/${QNC()}</p><button class="btn y full" data-qact="cont">${T('Continue','كمّل')}</button></div></div>`);qCount(sc)}
function qCount(sc){const els=sc.querySelectorAll('.qcele');const b=els.length&&els[els.length-1].querySelector('.qpts b');if(!b)return;const to=parseInt(b.textContent.replace(/\D/g,''))||0;if(RM()||!to)return;b.style.minWidth=b.offsetWidth+'px';b.textContent='+0';const t0=performance.now()+450,dur=950;const step=n=>{if(!b.isConnected)return;const k=Math.min(1,Math.max(0,(n-t0)/dur)),e=1-Math.pow(1-k,3);b.textContent='+'+Math.round(to*e);if(k<1)requestAnimationFrame(step);else{const p=b.closest('.qpts');p&&p.classList.add('hit')}};requestAnimationFrame(step)}
function qRedraw(qf,animate){const old=qf.querySelector('.qmv'),r0=old&&{l:old.style.left,t:old.style.top};
  const w=document.createElement('div');w.innerHTML=qPitch();const nq=w.querySelector('.qf');qf.replaceWith(nq);
  document.querySelectorAll('#live .qmeta .num').forEach(e=>e.textContent=qN()+'/'+QNC());
  const mv=nq.querySelector('.qmv');if(animate&&mv&&r0){const l=mv.style.left,t=mv.style.top;mv.style.left=r0.l;mv.style.top=r0.t;mv.classList.add('run');void mv.offsetWidth;mv.style.left=l;mv.style.top=t;setTimeout(()=>mv.classList.remove('run'),950)}
  setTimeout(()=>qFocus(nq,true),animate?350:0);return nq}
document.addEventListener('click',e=>{
  const n=e.target.closest&&e.target.closest('.qf.full [data-qn]');
  if(n){const i=+n.dataset.qn,x=QALL()[i],s=i<S.qd?'done':i===S.qd?'now':'next';
    if(s==='next')qSheet(n,i,1);
    else if(s==='done')qToast(n,'✓ '+x.t+' · +'+x.p+' '+T('pts','نقطة'));
    else if(x.goal||x.rw)qSheet(n,i);
    else if(qDone(x.k))qCele(qScr(n),i);
    else{const c=chData(lvP()).C.find(z=>z.k===x.k);S.chEnd[x.k]=Date.now()+c.win*1000;S.qOpen={k:x.k,i};chSheet(x.k)}
    return}
  const a=e.target.closest&&e.target.closest('[data-qact]');if(!a)return;const sc=qScr(a),act=a.dataset.qact;
  if(act==='close')qClose(sc);
  if(act==='start'){const i=+a.dataset.i;qClose(sc);const qf=sc.querySelector('.qf.full'),x=QALL()[i];
    if(x.goal&&qf){const mv=qf.querySelector('.qmv'),bl=mv&&mv.querySelector('.bl'),net=qf.querySelector('.qnet');
      if(bl&&net){const z=qf.getBoundingClientRect().width/qf.offsetWidth||1,br=bl.getBoundingClientRect(),nr=net.getBoundingClientRect();
        bl.style.transform=`translate(${(nr.left+nr.width/2-br.left-br.width/2)/z}px,${(nr.top+nr.height/2-br.top-br.height/2)/z}px) scale(.7)`}
      setTimeout(()=>{net&&net.classList.add('shake');qf.insertAdjacentHTML('beforeend','<div class="qgoalfx">'+T('GOAL!','قوول!')+'</div>')},620);
      setTimeout(()=>qCele(sc,i),1700)}
    else qCele(sc,i)}
  if(act==='cont'){const c=sc.querySelector('.qcele');c&&c.remove();S.qd++;const qf=sc.querySelector('.qf.full');if(qf)qRedraw(qf,true)}
  if(act==='reset'){S.qd=0;S.lvWinOk=false;S.locked=false;S.lvSetG=[false,false];S.lvPick={};S.moment=null;S.chEnd={};const qf=sc.querySelector('.qf.full');if(qf)qRedraw(qf,false)}
});
function qWatch(){const o=S.qOpen;if(!o)return;
  const sh=document.querySelector('#live .chsh');if(sh&&S.chOpen===o.k&&!qDone(o.k))return;
  if(!qDone(o.k)){if(!S.chOpen)S.qOpen=null;return}
  S.qOpen=null;const scr=document.querySelector('#live .scr');if(!scr)return;
  if(sh&&S.chOpen){chSheetRefresh();S.qCelePend=o.i}
  else setTimeout(()=>qCele(document.querySelector('#live .scr'),o.i),200)}
document.addEventListener('click',()=>setTimeout(()=>{if(S.qOpen&&S.chOpen&&!(S.chOpen==='anthem'&&!S.lvPick.anthem)&&document.querySelector('#live .qf.full'))chSheetRefresh();qWatch()},0));
setInterval(qWatch,500);
new MutationObserver(()=>{document.querySelectorAll('#live .qf.full:not([data-init])').forEach(q=>{q.dataset.init=1;setTimeout(()=>qFocus(q,false),60)})}).observe(document.body,{childList:true,subtree:true});
function mychal(){
  const f=S.mcF||'act',v=S.mcV||'pitch';
  const C=MCH();
  const ms=[[1,'50'],[3,'150'],[5,'300']];
  return `${sb()}${back(T('Challenges','التحديات'))}
  <div class="px"><div class="lbseg">${[['pitch',T('Pitch','الملعب')],['list',T('List','قائمة')]].map(([x,l])=>`<button class="${v===x?'on':''}" data-mcv="${x}">${l}</button>`).join('')}</div></div>
  ${v==='pitch'?`<div class="px qmrow"><small class="qmeta qm2"><b class="num">${(S.qd==null&&(S.qd=0),qN())}/${QNC()}</b> · ${T('Ends Sun','تنتهي الأحد')}</small><button class="qreset" data-qact="reset">${T('Replay','من جديد')}</button></div>${qPitch()}`:`
  <div class="px"><div class="mcamp tex-grain">
    <div class="mc-h"><span class="tag y">${T('Season campaign','حملة الموسم')}</span><small>${T('12 days left','باقي ١٢ يوم')}</small></div>
    <b class="mc-t">${T('Derby Month','شهر الديربي')}</b>
    <p>${T('Finish 5 challenges before the derby on 9 Jan.','أنجز ٥ تحديات قبل الديربي ٩ يناير.')}</p>
    <div class="mc-ms"><i style="width:50%"></i>${[1,2,3,4,5].map(n=>`<span class="${n<=3?'on':''} ${ms.find(m=>m[0]===n)?'ms':''}">${n<=3?I('check-circle','','font-size:16px'):n}</span>`).join('')}</div>
    <div class="mc-lb">${ms.map(([n,p])=>`<small class="${n<=3?'on':''}" style="--x:${(n-1)/4*100}%">+${p}</small>`).join('')}</div>
  </div></div>

  <div class="px"><div class="card mstreak">${I('fire','','font-size:32px;color:var(--y)')}<div><b>${T('4-week streak','سلسلة ٤ أسابيع')}</b><small>${T('1 challenge a week keeps it. Missing a match won’t break it.','تحدي واحد بالأسبوع يحافظ عليها. غيابك عن مباراة ما يكسرها.')}</small></div>
    <div class="wk">${['','','','',''].map((_,i)=>`<i class="${i<4?'on':i===4?'now':''}"></i>`).join('')}</div></div></div>

  <div class="row" style="margin:24px 0 12px">${[['act',T('Active · 3','نشطة · ٣')],['done',T('Done · 3','منجزة · ٣')]].map(([k,l])=>`<button class="chip ${f===k?'on':''}" data-mcf="${k}">${l}</button>`).join('')}</div>
  <div class="card" style="margin:0 20px" id="mclist">${C.map(c=>{const e=EARN().find(x=>x.k===c.by);return `<div class="lrow mcr ${c.st}" data-st="${c.st}" ${(f==='act')===(c.st==='cur')?'':'hidden'}><div class="ico">${I(c.st==='done'?'check-circle':c.i)}</div><div class="tx"><b>${c.t}</b><small>${c.d}</small>${c.st==='cur'?`<div class="pb n" style="height:5px;margin-top:6px"><i style="width:${c.n/c.of*100}%"></i></div>`:''}</div><span class="end"><span class="num" style="font-size:20px;color:${c.st==='done'?'#3DDC97':'var(--y)'}">${c.st==='cur'?c.n+'/'+c.of:''}</span><span class="num" style="font-size:20px;color:${c.st==='done'?'#3DDC97':'var(--y)'}">+${c.bonus}</span></span></div>`}).join('')}</div>
  `}
  `;
}
/* ---------- Leaderboard (Duolingo league: podium + list + pinned "you"; season / all-time) ---------- */
const LBD={season:[['Faisal A.',9840],['Noura K.',9215],['Abdullah S.',8760],['Reem M.',7990],['Khalid T.',7605],['Lama H.',7340],['Omar F.',7012],['Hessa N.',6870]],all:[['Abdullah S.',48200],['Faisal A.',45120],['Majed R.',41980],['Noura K.',39500],['Turki B.',37210],['Reem M.',35060],['Khalid T.',33900],['Lama H.',32150]]};
/* Fan league table — same component as Matches › Table (football standings): # · Fan · P (matches) · ± · Pts */
const FANT={season:{top:[['Faisal A.',14,2,9840],['Noura K.',13,0,9215],['Abdullah S.',13,1,8760],['Reem M.',12,-1,7990],['Khalid T.',12,0,7605],['Lama H.',11,3,7340],['Omar F.',11,-2,7012],['Hessa N.',10,0,6870]],me:[[411,'Yousef A.',6,-4,2668],[412,null,6,38,2650],[413,'Sultan M.',5,2,2641]]},
 all:{top:[['Abdullah S.',58,0,48200],['Faisal A.',55,1,45120],['Majed R.',51,-1,41980],['Noura K.',49,0,39500],['Turki B.',47,2,37210],['Reem M.',44,0,35060],['Khalid T.',42,-1,33900],['Lama H.',40,1,32150]],me:[[1287,'Maha S.',21,0,6362],[1288,null,20,12,6350],[1289,'Fahad K.',20,-3,6344]]}};
const FNM={'Abdullah S.':'عبدالله س.','Fahad K.':'فهد ك.','Faisal A.':'فيصل ع.','Hessa N.':'حصة ن.','Khalid T.':'خالد ت.','Lama H.':'لمى ح.','Maha S.':'مها س.','Majed R.':'ماجد ر.','Noura K.':'نورة ك.','Omar F.':'عمر ف.','Reem M.':'ريم م.','Sultan M.':'سلطان م.','Turki B.':'تركي ب.','Yousef A.':'يوسف ع.'},FN=n=>S.lang==='ar'&&FNM[n]||n;
const mv=d=>d>0?`<span class="mv up">▲${d}</span>`:d<0?`<span class="mv dn">▼${-d}</span>`:`<span class="mv eq">–</span>`;
function fanTable(k,n){
  const D=FANT[k],row=(pos,nm,p,d,pts,me)=>`<div class="tr ${me?'me':''} ${pos<=3?'z':''}"><span class="num">${N(pos)}</span><span class="tn"><i class="fav">${me?T('S','س'):FN(nm)[0]}</i><b>${me?T('You','أنت'):FN(nm)}</b></span><span class="num">${p}</span>${mv(d)}<b class="num">${N(pts)}</b></div>`;
  return `<div class="fxl fxt fant"><div class="th"><span>#</span><span>${T('Fan','المشجع')}</span><span>${T('P','حضور')}</span><span>±</span><span>${T('Pts','نقاط')}</span></div>
  ${D.top.slice(0,n).map(([nm,p,d,pts],i)=>row(i+1,nm,p,d,pts)).join('')}
  <div class="tgap">···</div>
  ${D.me.map(([pos,nm,p,d,pts])=>row(pos,nm,p,d,pts,!nm)).join('')}</div>`;
}
function board(){
  const k=S.lbT||'season';
  return `${sb()}${back(T('Leaderboard','الترتيب'),`<button class="icbtn">${I('info-circle')}</button>`)}
  <div class="px"><div class="lbseg">${[['season',T('This season','هالموسم')],['all',T('All-time','كل الأوقات')]].map(([x,l])=>`<button class="${k===x?'on':''}" data-lbt="${x}">${l}</button>`).join('')}</div></div>
  <div class="fxmh lbmh"><h3>${k==='season'?T('Season 25/26','موسم ٢٥/٢٦'):T('All-time','كل الأوقات')}</h3><span>${T('Updated after every match','يتحدث بعد كل مباراة')}</span></div>
  ${fanTable(k,8)}
  <p class="fxnote">${T('P = matches attended. Ranked by points earned; spending points never lowers your rank. Top 3 = Fan of the Season shortlist.','حضور = المباريات اللي حضرتها. الترتيب حسب النقاط المكتسبة، والصرف ما ينزّل ترتيبك. أول ٣ = قائمة مشجع الموسم.')}</p>`;
}

/* Activity (adidas membership activity + Marriott missing-stay request) */
function activity(){
  const c=S.acF||'all',H=[['pe','football',T('Match · Al-Fayha ×2','مباراة · الفيحاء ×٢'),T('Tue 16 Dec · checking attendance','الثلاثاء ١٦ ديسمبر · التحقق من الحضور'),'+200',T('Pending','معلّقة'),1],['ea','target',T('Predict the score','توقّع النتيجة'),T('Mon 15 Dec','الاثنين ١٥ ديسمبر'),'+20',T('Earned','مكتسبة')],['ea','users-group-rounded',T('Friend joined · Faisal','انضم صديقك · فيصل'),T('Sat 13 Dec','السبت ١٣ ديسمبر'),'+200',T('Earned','مكتسبة')],['rt','restart',T('Training session · fully booked','حصة تدريب · مكتملة'),T('Wed 10 Dec','الأربعاء ١٠ ديسمبر'),'+2,500',T('Returned','مستردة')],['ea','football',T('Match · Al-Ettifaq','مباراة · الاتفاق'),T('Sat 6 Dec · attended','السبت ٦ ديسمبر · حضرت'),'+100',T('Earned','مكتسبة'),1],['sp','t-shirt',T('Signed shirt','قميص موقّع'),T('Sun 23 Nov','الأحد ٢٣ نوفمبر'),'−4,000',T('Spent','مصروفة')]];
  return `${sb()}${back(T('Activity','السجل'))}
  <div class="px"><div class="card acsum">${[[N(2350),T('To spend','للصرف'),''],['+200',T('Pending','معلّقة'),'pe'],['6',T('Matches','مباريات'),'lv']].map(([v,l,k])=>`<div><b class="num ${k}">${v}</b><small>${l}</small></div>`).join('')}</div></div>
  <div class="row" style="margin:16px 0 12px">${[['all',T('All','الكل')],['ea',T('Earned','مكتسبة')],['sp',T('Spent','مصروفة')],['pe',T('Pending','معلّقة')],['rt',T('Returned','مستردة')]].map(([k,l])=>`<button class="chip ${c===k?'on':''}" data-acf="${k}">${l}</button>`).join('')}</div>
  <div class="card" style="margin:0 20px" id="aclist">${H.map(([k,i,b,d,a,st,lv])=>`<div class="lrow acr" data-k="${k}" ${c==='all'||c===k?'':'hidden'}><div class="ico ${k}">${I(i)}</div><div class="tx"><b>${b}</b><small>${d}${lv?` · <span style="color:#B6C4E0">${T('+1 match','+١ مباراة')}</span>`:''}</small></div><span class="end acamt ${k}"><b class="num">${a}</b><small>${st}</small></span></div>`).join('')}</div>
  <p class="acnote px">${T('Spending only changes the points you can spend. Your level never goes down.','الصرف يغيّر نقاطك المتاحة فقط. مستواك ما ينزل.')}</p>
  <div class="px"><button class="btn o full tap">${I('document-add')}${T('Missing match? Claim points','حضرت وما جاتك نقاط؟ اطلبها')}</button></div>
  `;
}

function member(){
  /* Me = profile: avatar + name header, Fan Membership card (fabric + gold crown), 3 quick tiles, plain list */
  const IL=(n,st='')=>`<iconify-icon icon="solar:${n}-bold" class="ic" ${st?`style="${st}"`:''}></iconify-icon>`;
  return `${sb()}
  <div class="pfhd2"><div class="pfav"><span>S</span></div><div class="pfwho"><b>${T('Sara','سارة')}</b><small>${T('Fan since 2023 · Riyadh','مشجع منذ ٢٠٢٣ · الرياض')}</small></div></div>

  <div class="px"><div class="pfpay" role="img" aria-label="${T('Sahl Al Nassr Visa card ending 4821','بطاقة سهل النصر فيزا تنتهي بـ٤٨٢١')}">
    <span class="art" style="background-image:url('img/players-art/7.png')"></span>
    <div class="pct"><span class="pcbr"><img src="img/sahl-logo-white.png" alt="Sahl" class="sahl"><small>${T('Al Nassr edition','إصدار النصر')}</small></span>
      <svg class="nfc" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8.5 8.5a5 5 0 0 1 0 7"/><path d="M12 6a8.5 8.5 0 0 1 0 12"/><path d="M15.5 3.5a12 12 0 0 1 0 17"/></svg></div>
    <i class="pcc" aria-hidden="true"></i>
    <div class="pcn">•••• •••• •••• 4821</div>
    <div class="pcb"><span><small>${T('Card holder','حامل البطاقة')}</small><b>${T('SARA M.','سارة م.')}</b></span><span><small>${T('Expires','الانتهاء')}</small><b>12/29</b></span>
      <svg class="visa" viewBox="0 0 80 26" aria-label="Visa"><text x="0" y="23" font-family="Archivo,Arial,sans-serif" font-size="28" font-weight="900" font-style="italic" fill="#fff" letter-spacing="-.5">VISA</text></svg></div>
  </div>
  <p class="pfpayn">${T('Earn Nassr Club points every time you pay','اكسب نقاط نادي النصر مع كل عملية دفع')}</p></div>

  <div class="px"><button class="pfmini tap" data-go="loyalty">${crest(34)}<span class="tx"><b>${T('Al Alami member','عضو العالمي')}</b><small>${T('2,350 points · 6 of 10 matches to Najd Knight','٢٬٣٥٠ نقطة · ٦ من ١٠ مباريات لفارس نجد')}</small><span class="bar2"><i style="width:60%"></i></span></span>${CH('r',18)}</button></div>

  <div class="px pft3">${[['scanner',T('Scan ticket','امسح التذكرة'),'scan'],['ticket',T('My tickets','تذاكري'),'tickets'],['bag-4',T('Orders','طلباتي'),'shop']]
    .map(([i,b,g])=>`<button class="tap" ${g?`data-go="${g}"`:''}>${IL(i,'font-size:32px')}<b>${b}</b></button>`).join('')}</div>

  <div class="px pfls">${[['user',T('Personal info','معلوماتك')],['heart',T('Preferences','التفضيلات'),'player'],['link-circle',T('Linked accounts','الحسابات المرتبطة')],['global',T('Language','اللغة'),'','lang'],['bell',T('Notifications','الإشعارات')],['question-circle',T('Help','المساعدة')]]
   .map(([i,b,g,x])=>x==='lang'?`<div>${IL(i,'font-size:24px')}<b>${b}</b><span class="lgsw" role="group" aria-label="${b}"><button class="${S.lang==='en'?'on':''}" data-lang="en">EN</button><button class="${S.lang==='ar'?'on':''}" data-lang="ar">ع</button></span></div>`:`<div class="tap" ${g?`data-go="${g}"`:''}>${IL(i,'font-size:24px')}<b>${b}</b>${CH('r',18)}</div>`).join('')}
   <button class="btn o full tap pflog2">${T('Log out','تسجيل الخروج')}</button></div>
  `;
}

/* ---------- Matches tab: next-match hero + Fixtures · Results · Table (Bayern/Juventus top, Man City rows) ---------- */
const OPP={okh:['Al-Okhdood','الأخدود',null],itt:['Al Ittihad','الاتحاد','#F5C400','#111'],hil:['Al Hilal','الهلال','#1B4FA0','#fff'],ahl:['Al Ahli','الأهلي','#0B7A3B','#fff'],sha:['Al Shabab','الشباب','#F2F2F2','#111'],fat:['Al Fateh','الفتح','#1F8A47','#fff'],klo:['Al-Kholood','الخلود','#C8102E','#fff'],sad:['Al Sadd','السد','#F2F2F2','#111'],qad:['Al Qadsiah','القادسية','#D71920','#fff'],taa:['Al Taawoun','التعاون','#F6A800','#111']};
const oName=k=>T(OPP[k][0],OPP[k][1]);
/* real crests (Wikipedia) in img/clubs; Al Sadd has a white-line copy for dark mode */
const CREST={okh:'img/al-okhdood.svg',qad:'img/clubs/qad.png'},DARKV={sad:1};
const oCrest=(k,s=26)=>{const src=CREST[k]||`img/clubs/${k}.svg`,st=`style="width:${s}px;height:${s}px"`;
  return DARKV[k]?`<img class="ocr th-d" src="img/clubs/${k}-w.svg" ${st} alt=""><img class="ocr th-l" src="${src}" ${st} alt="">`:`<img class="ocr" src="${src}" ${st} alt="">`};
const COMP=LZ(()=>({rsl:[T('Roshn Saudi League','دوري روشن'),'rsl'],acl:[T('AFC Champions League Elite','دوري أبطال آسيا للنخبة'),'acl'],kc:[T("King's Cup",'كأس الملك'),'kc']}));
/* placeholder season data · today = Sun 21 Dec */
const FIX=[
 {o:'itt',h:0,c:'rsl',r:15,d:[27,12,'Sat','السبت'],t:'21:00'},
 {o:'sad',h:1,c:'acl',r:7,d:[30,12,'Tue','الثلاثاء'],t:'19:30'},
 {o:'hil',h:1,c:'rsl',r:16,d:[9,1,'Fri','الجمعة'],t:'20:00',derby:1},
 {o:'ahl',h:0,c:'kc',r:'QF',d:[15,1,'Thu','الخميس'],t:'21:00'},
 {o:'sha',h:1,c:'rsl',r:17,d:[19,1,'Mon','الاثنين'],t:null}];
const RES=[
 {o:'fat',h:0,c:'rsl',r:13,d:[19,12,'Fri','الجمعة'],s:[2,0]},
 {o:'klo',h:1,c:'rsl',r:12,d:[14,12,'Sun','الأحد'],s:[5,3]},
 {o:'sad',h:0,c:'acl',r:6,d:[10,12,'Wed','الأربعاء'],s:[1,1]},
 {o:'qad',h:1,c:'kc',r:'R16',d:[5,12,'Fri','الجمعة'],s:[3,1]},
 {o:'taa',h:0,c:'rsl',r:11,d:[28,11,'Fri','الجمعة'],s:[1,2]}];
const YR=m=>m===1?2026:2025,WD=[['Sun','الأحد'],['Mon','الاثنين'],['Tue','الثلاثاء'],['Wed','الأربعاء'],['Thu','الخميس'],['Fri','الجمعة'],['Sat','السبت']],wd=(d,m)=>WD[new Date(YR(m),m-1,d).getDay()];
const MON=m=>[T('January','يناير'),T('February','فبراير'),T('March','مارس'),T('April','أبريل'),T('May','مايو'),T('June','يونيو'),T('July','يوليو'),T('August','أغسطس'),T('September','سبتمبر'),T('October','أكتوبر'),T('November','نوفمبر'),T('December','ديسمبر')][m-1];
const rnd=f=>typeof f.r==='number'?T('Round '+f.r,'الجولة '+f.r):f.r;
function fxRow(f,res){
  const us=`${crest(26)}<b>${T('Al Nassr','النصر')}</b>`,them=`${oCrest(f.o)}<b>${oName(f.o)}</b>`;
  let end;
  if(res){const [a,b]=f.s,w=a>b?'w':a<b?'l':'d';end=`<div class="fxs"><b class="num">${f.h?a:b}–${f.h?b:a}</b><span class="wdl ${w}">${{w:T('W','ف'),d:T('D','ت'),l:T('L','خ')}[w]}</span></div>`}
  else end=f.t?`<button class="fxtk tap" data-go="member">${I('ticket','','font-size:15px')}${T('Tickets','تذاكر')}</button>`:`<span class="fxtbc">${T('TBC','يُحدَّد')}</span>`;
  return `<div class="fxr tap" data-go="matchday" data-mcs="pre">
    <div class="fxd"><b class="num">${f.d[0]}</b><small>${T(...wd(f.d[0],f.d[1]))}</small></div>
    <small class="fxc">${COMP[f.c][0]} · ${rnd(f)}${f.derby?` · <em>${T('Derby','ديربي')}</em>`:''}</small>
    <div class="fxm"><div class="fxtm">${f.h?us:them}</div><div class="fxtm">${f.h?them:us}</div>
      ${res?'':`<small class="fxk">${f.t?f.t:T('Kick-off to be confirmed','موعد الانطلاق يُحدَّد لاحقاً')} · ${f.h?T('Al-Awwal Park','الأول بارك'):T('Away','خارج الأرض')}</small>`}</div>
    ${end}</div>`;
}
function fxMonths(list,res){
  const by={};list.forEach(f=>{(by[f.d[1]]=by[f.d[1]]||[]).push(f)});
  const order=res?[12,11]:[12,1];
  return order.filter(m=>by[m]).map(m=>`<div class="fxmh"><h3>${MON(m)}</h3><span>${by[m].length} ${T(by[m].length>1?'matches':'match',by[m].length>1?'مباريات':'مباراة')}</span></div><div class="fxl">${by[m].map(f=>fxRow(f,res)).join('')}</div>`).join('')
   ||`<div class="fxempty">${I('calendar','','font-size:28px;color:var(--t3)')}<b>${T('No matches in this competition yet','لا توجد مباريات في هذه البطولة')}</b></div>`;
}
function fxCalendar(list){
  const months=[12,1].map(m=>[m,YR(m),(new Date(YR(m),m-1,1).getDay()+6)%7,31]);/* [month, year, weekday of the 1st (Mon=0), days] */
  return months.map(([m,y,off,n])=>{const hit={};list.filter(f=>f.d[1]===m).forEach(f=>hit[f.d[0]]=f);
    const cells=Array.from({length:off},()=>'<i></i>').join('')+Array.from({length:n},(_,i)=>{const d=i+1,f=hit[d];
      return f?`<button class="on tap" data-go="matchday" data-mcs="pre">${oCrest(f.o,22)}<small>${d}</small></button>`:`<span class="${m===12&&d===21?'td':''}">${d}</span>`}).join('');
    return `<div class="fxmh"><h3>${MON(m)} ${y}</h3></div><div class="fxcal"><div class="wk">${['M','T','W','T','F','S','S'].map(x=>`<b>${x}</b>`).join('')}</div><div class="days">${cells}</div></div>`}).join('');
}
const TBL=[['hil',13,22,31],['nas',13,20,30],['itt',13,13,26],['ahl',13,9,24],['qad',13,7,22],['taa',13,2,20],['sha',13,1,18],['fat',13,-4,15]];
function fxTable(){
  return `<div class="fxmh"><h3>${T('Roshn Saudi League','دوري روشن')}</h3><span>${T('After round 13','بعد الجولة ١٣')}</span></div>
  <div class="fxl fxt"><div class="th"><span>#</span><span>${T('Team','الفريق')}</span><span>${T('P','لعب')}</span><span>${T('GD','فارق')}</span><span>${T('Pts','نقاط')}</span></div>
  ${TBL.map(([k,p,gd,pts],i)=>`<div class="tr ${k==='nas'?'me':''}"><span class="num">${i+1}</span><span class="tn">${k==='nas'?crest(24):oCrest(k,24)}<b>${k==='nas'?T('Al Nassr','النصر'):oName(k)}</b></span><span class="num">${p}</span><span class="num">${gd>0?'+'+gd:gd}</span><b class="num">${pts}</b></div>`).join('')}</div>
  <p class="fxnote">${T('Top 3 qualify for the AFC Champions League Elite.','أول ٣ يتأهلون لدوري أبطال آسيا للنخبة.')}</p>`;
}
/* live countdown to kick-off (placeholder: 2 d 4 h 12 m from page load) */
const FX_KO=Date.now()+(((2*24+4)*60+12)*60+30)*1000;
const fxCd=()=>{const ms=Math.max(0,FX_KO-Date.now()),t=ms/1000,S=Math.floor(t),d=Math.floor(S/86400),h=Math.floor(S%86400/3600),m=Math.floor(S%3600/60),sc=S%60;
  return {d:String(d).padStart(2,'0'),h:String(h).padStart(2,'0'),m:String(m).padStart(2,'0'),s:String(sc).padStart(2,'0'),
    f:{d:(t/86400)/7,h:(t%86400)/86400,m:(t%3600)/3600,s:(t%60)/60}}};
(function fxLoop(){requestAnimationFrame(fxLoop);const box=document.querySelector('#live .fxh-cd');if(!box)return;const c=fxCd();
  box.querySelectorAll('[data-cd]').forEach(el=>{const k=el.dataset.cd,b=el.querySelector('b'),v=c[k];
    el.querySelector('.pr').style.strokeDashoffset=(100-c.f[k]*100).toFixed(2);
    if(b.dataset.v!==v){const old=b.dataset.v;b.dataset.v=v;
      b.innerHTML=old&&!matchMedia('(prefers-reduced-motion: reduce)').matches?`<span class="out">${old}</span><span class="in">${v}</span>`:`<span>${v}</span>`}});
})();
/* Juventus-style stacked sections under the competition: Upcoming · Standings · Last results, each with See more */
const CODE={nas:'NAS',hil:'HIL',itt:'ITT',ahl:'AHL',sha:'SHA',fat:'FAT',klo:'KHO',sad:'SAD',qad:'QAD',taa:'TAA',okh:'OKH'};
const WDL={hil:[9,4,0],nas:[9,3,1],itt:[8,2,3],ahl:[7,3,3],qad:[6,4,3],taa:[6,2,5],sha:[5,3,5],fat:[4,3,6]};
const fxMoreBtn=(k,n)=>n?`<button class="fxmore tap" data-more="${k}">${S.fxMore[k]?T('See less','عرض أقل'):T('See more','عرض المزيد')}</button>`:'';
const fxSecHd=t=>`<div class="fxsh"><h3>${t}</h3></div>`;
function fxStand(){
  const me=TBL.findIndex(r=>r[0]==='nas'),open=S.fxMore.tbl,rows=open?TBL:TBL.slice(Math.max(0,me-1),Math.max(0,me-1)+4);
  return `<div class="fxcard fxst"><div class="th"><span></span><span>${T('Standings','الترتيب')}</span><b>${T('Pts','ن')}</b><span>${T('P','ل')}</span><span>${T('W','ف')}</span><span>${T('D','ت')}</span><span>${T('L','خ')}</span></div>
   ${rows.map(([k,p,gd,pts])=>{const i=TBL.findIndex(r=>r[0]===k),[w,d,l]=WDL[k];return `<div class="tr ${k==='nas'?'me':''}"><span class="num pos">${i+1}</span><span class="tn">${k==='nas'?crest(24):oCrest(k,24)}<b>${k==='nas'?T('Al Nassr','النصر'):oName(k)}</b></span><b class="num pt">${pts}</b><span class="num">${p}</span><span class="num">${w}</span><span class="num">${d}</span><span class="num">${l}</span></div>`}).join('')}
   ${fxMoreBtn('tbl',TBL.length>4)}</div>`;
}
function fxLine(f,res){
  const H=f.h?'nas':f.o,A=f.h?f.o:'nas',cr=k=>k==='nas'?crest(36):oCrest(k,36);
  const mid=res?`<b class="num sc">${f.h?f.s[0]:f.s[1]} - ${f.h?f.s[1]:f.s[0]}</b>`:`<b class="num sc ko">${f.t||T('TBC','يُحدَّد')}</b>`;
  const dt=`${MON(f.d[1]).slice(0,3).toUpperCase()} ${f.d[0]}${f.y?' · '+f.y:''}${res?'':' · '+T(...wd(f.d[0],f.d[1])).toUpperCase()}`;
  return `<div class="lr tap" data-go="matchday" data-mcs="${res?'ft':'pre'}"><small class="dt num">${dt}</small>
    <div class="sl"><b class="cd">${CODE[H]}</b>${cr(H)}${mid}${cr(A)}<b class="cd">${CODE[A]}</b></div>
    <small class="cm">${COMP[f.c][0]} · ${rnd(f)}${f.derby?` · <em>${T('Derby','ديربي')}</em>`:''}</small>
    ${res?'':f.t?`<button class="fxtk tap" data-go="member">${I('ticket','','font-size:15px')}${T('Tickets','تذاكر')}</button>`:''}</div>`;
}
function fxLast(list){
  const open=S.fxMore.res,rows=open?list:list.slice(0,2);
  return `<div class="fxcard fxlr">${rows.map(f=>fxLine(f,1)).join('')}
   ${fxMoreBtn('res',list.length>2)}</div>`;
}
function fxUpcoming(list){
  if(S.fxCal)return fxCalendar(list);
  const open=S.fxMore.fix,rows=open?list:list.slice(0,2);
  return `<div class="fxcard fxlr">${rows.map(f=>fxLine(f,0)).join('')}${fxMoreBtn('fix',list.length>2)}</div>`;
}
function fxSections(flt){
  const up=flt(FIX),res=flt(RES),cf=S.fxComp;
  return `${fxSecHd(T('Upcoming','القادمة'))}${up.length?fxUpcoming(up):`<div class="fxempty"><b>${T('No upcoming matches','لا توجد مباريات قادمة')}</b></div>`}
   ${cf==='rsl'?`<div style="height:30px"></div>`+fxStand():''}
   ${res.length?fxSecHd(T('Last results','آخر النتائج'))+fxLast(res):''}`;
}
function fixtures(){
  const cf=S.fxComp,flt=l=>l.filter(f=>f.c===cf);
  const comps=[['rsl',T('Roshn League','دوري روشن'),'img/comp/rsl',1],['acl',T('AFC Champions','أبطال آسيا'),'img/comp/acl',1],['kc',T("King's Cup",'كأس الملك'),'img/comp/kc']];
  return `${sb()}
  <div class="ah ios ov">${crest(44)}<div class="hi"><small>${T('Season 2025/26','موسم ٢٠٢٥/٢٦')}</small><b class="pt">${T('Matches','المباريات')}</b></div>
   <button class="icbtn tap ${S.fxSync?'on':''}" data-fsync title="${T('Add fixtures to calendar','أضف المباريات للتقويم')}" aria-label="${T('Add fixtures to calendar','أضف المباريات للتقويم')}">${I(S.fxSync?'calendar-mark':'calendar-add')}</button><button class="ava tap" data-go="member" aria-label="${T('Profile','الملف الشخصي')}">S</button></div>

  <div class="fxhero"><i class="fxh-bg"></i>
    <div class="fxh-top"><small class="num">${T('TUE','الثلاثاء')} | 23.12 | 20:00</small><b>${T('Roshn Saudi League · Round 14','دوري روشن السعودي · الجولة ١٤')}</b><small>${T('Al-Awwal Park, Riyadh','الأول بارك، الرياض')}</small></div>
    <div class="fxh-vs"><div class="tm">${crest(58)}<b>${T('Al Nassr','النصر')}</b></div><b class="v">VS</b><div class="tm">${opp(58)}<b>${T('Al-Okhdood','الأخدود')}</b></div></div>
    <div class="fxh-cd">${[['d',T('days','يوم')],['h',T('hrs','ساعة')],['m',T('mins','دقيقة')],['s',T('secs','ثانية')]].map(([k,l])=>`<div data-cd="${k}"><svg viewBox="0 0 62 62"><circle cx="31" cy="31" r="29"/><circle class="pr" cx="31" cy="31" r="29" pathLength="100"/></svg><b class="num" data-v="${fxCd()[k]}"><span>${fxCd()[k]}</span></b><small>${l}</small></div>`).join('')}</div>
    <div class="fxh-acts"><button class="btn y full tap" data-go="sheet">${T('Predict now','توقّع الآن')}</button><button class="btn full tap fxh-glass" data-go="bk">${T('Buy tickets','احجز تذكرتك')}</button></div>
    <a class="fxh-mc tap" data-go="matchday" data-mcs="pre">${T('Match Center','مركز المباراة')}${CH('r',14)}</a>
  </div>

  <div class="fxbar"><div class="fxcomp">${comps.map(([k,l,img,dv])=>`<button class="fxci ${cf===k?'on':''}" data-fc="${k}"><span class="lg">${dv?`<img class="th-d" src="${img}-w.svg" alt=""><img class="th-l" src="${img}.svg" alt="">`:`<img src="${img}.png" alt="">`}</span><b>${l}</b><i></i></button>`).join('')}</div></div>

  <div class="fxbody fxsheet">${fxSections(flt)}</div>`;
}


/* ---------- Game Center (Play tab): Matches-page pattern — photo hero + live countdown, swipeable games, one sheet with See more ---------- */
const GUESS={fat:[[2,0],50],klo:[[3,1],20],sad:[[2,1],0],qad:[[3,1],50],taa:[[2,0],0]};
const gcMore=(k,n)=>n?`<button class="fxmore tap" data-gmore="${k}">${S.gcMore[k]?T('See less','عرض أقل'):T('See more','عرض المزيد')}</button>`:'';
function gcPred(){
  const nx={o:'okh',h:1,c:'rsl',r:14,d:[23,12],t:'20:00'},[a,b]=S.guess;
  const cr=k=>k==='nas'?crest(36):oCrest(k,36);
  const past=S.gcMore.pr?RES:RES.slice(0,2);
  return `${fxSecHd(T('This match','هذه المباراة'))}
  <div class="fxcard fxlr"><div class="lr"><small class="dt num">DEC 23 · ${T('TUE','الثلاثاء')}</small>
    <div class="sl"><b class="cd">NAS</b>${cr('nas')}<b class="num sc ko">${S.locked?`${a} - ${b}`:'? - ?'}</b>${cr('okh')}<b class="cd">OKH</b></div>
    <small class="cm">${T('Roshn Saudi League · Round 14','دوري روشن السعودي · الجولة ١٤')}</small>
    ${S.locked?`<span class="gcok">${I('check-circle','','font-size:15px')}${T('Locked · points after full time','تم التثبيت · النقاط بعد نهاية المباراة')}</span>`:`<button class="fxtk tap" data-go="sheet">${I('target','','font-size:15px')}${T('Predict · +50','توقّع · ٥٠+')}</button>`}</div></div>
  ${fxSecHd(T('Your predictions','توقعاتك'))}
  <div class="fxcard fxlr">${past.map(f=>{const g=GUESS[f.o]||[[1,0],0];const [ga,gb]=g[0];return fxLine(f,1).replace('</div>\n    <small class="cm">',`</div>\n    <span class="gcyou ${g[1]?'w':''}">${T('You','أنت')} <b class="num">${f.h?ga:gb}-${f.h?gb:ga}</b> · ${g[1]?'+'+g[1]:'0'} ${T('pts','نقطة')}</span>\n    <small class="cm">`)}).join('')}${gcMore('pr',RES.length>2)}</div>`;
}
function gcQuiz(){
  const past=[[T('Al Fateh quiz','اختبار الفتح'),'DEC 19',4,40],[T('Al-Kholood quiz','اختبار الخلود'),'DEC 14',5,50],[T('Al Sadd quiz','اختبار السد'),'DEC 10',3,30],[T('Al Qadsiah quiz','اختبار القادسية'),'DEC 5',2,20]];
  const rows=S.gcMore.qz?past:past.slice(0,2);
  return `${fxSecHd(T('Quiz of the week','اختبار الأسبوع'))}
  <div class="fxcard gcq"><div class="gcqh">${oCrest('okh',40)}<div><b>${T('Know Al-Okhdood?','تعرف الأخدود؟')}</b><small>${T('5 questions · 60 seconds · +50 pts','٥ أسئلة · ٦٠ ثانية · ٥٠+ نقطة')}</small></div></div>
   <button class="btn o full" disabled>${I('lock-keyhole')}${T('Opens 24 h before kick-off','يفتح قبل المباراة بـ٢٤ ساعة')}</button></div>
  ${fxSecHd(T('Past quizzes','الاختبارات السابقة'))}
  <div class="fxcard gcrows">${rows.map(([t,d,sc,p])=>`<div class="gr"><small class="num dt">${d}</small><b>${t}</b><span class="num sc">${sc}/5</span><span class="num pts">+${p}</span></div>`).join('')}${gcMore('qz',past.length>2)}</div>`;
}
function gcVote(){
  const v=S.gcVote,opt=[['7',37],['10',48],['9',15]];
  const past=[['DEC 14','NAS 5-3 KHO','7',61],['DEC 10','SAD 1-1 NAS','10',54],['DEC 5','NAS 3-1 QAD','9',47]];
  const rows=S.gcMore.vt?past:past.slice(0,2);
  return `${fxSecHd(T('Man of the match','رجل المباراة'))}
  <div class="fxcard gcv"><small class="cm">${T('Last game · FAT 0-2 NAS · voting closes in 2 h','آخر مباراة · الفتح ٠-٢ النصر · التصويت يقفل بعد ساعتين')}</small>
   <div class="gcvo">${opt.map(([n,p])=>`<button class="tap ${v===n?'on':''}" data-gvote="${n}"><span class="num">#${n}</span><small>${v?p+'%':T('Vote','صوّت')}</small>${v?`<i style="height:${p}%"></i>`:''}</button>`).join('')}</div>
   ${v?`<span class="gcok">${I('check-circle','','font-size:15px')}${T('Vote saved · +20 pts','تم التصويت · ٢٠+ نقطة')}</span>`:''}</div>
  ${fxSecHd(T('Past winners','الفائزون السابقون'))}
  <div class="fxcard gcrows">${rows.map(([d,m,n,p])=>`<div class="gr"><small class="num dt">${d}</small><b>${m}</b><span class="num sc">#${n}</span><span class="num pts">${p}%</span></div>`).join('')}${gcMore('vt',past.length>2)}</div>`;
}
function gcChal(){
  const L=[['done',T('Guess the score · vs NEOM','توقّع النتيجة · ضد نيوم'),'+20',''],['done',T('Vote player of the match','صوّت لرجل المباراة'),'+20',''],['cur',T('Watch 3 full matches in the app','شاهد ٣ مباريات كاملة'),'+100','1/3'],['cur',T('2 friends join the app','انضمام صديقين'),'+200','1/2'],['lock',T('Be at one derby match','احضر مباراة ديربي'),'+200',T('Opens 1 day before','يفتح قبل يوم')]];
  const rows=S.gcMore.ch?L:L.slice(0,3);
  return `${fxSecHd(T('Derby Month','شهر الديربي'))}
  <div class="fxcard gcdm"><div class="gcdmh"><span><b class="num">2/5</b> ${T('done','منجز')}</span><span>${I('clock-circle','','font-size:15px')}${T('23 days left','باقي ٢٣ يوم')}</span></div><div class="pb"><i style="width:40%"></i></div></div>
  <div class="fxcard gcrows gcch">${rows.map(([st,t,p,m])=>`<div class="gr ${st}"><span class="ic">${I(st==='done'?'check-circle':st==='lock'?'lock-keyhole':'play-circle','','font-size:22px')}</span><b>${t}${m?`<small>${m}</small>`:''}</b><span class="num pts">${p}</span></div>`).join('')}${gcMore('ch',L.length>3)}</div>
  ${fxSecHd(T('Streak','السلسلة'))}
  <div class="fxcard gcst"><b class="num">4</b><div><b>${T('4-week streak','سلسلة ٤ أسابيع')}</b><small>${T('Finish 1 challenge this week to keep it','أنجز تحدي واحد هالأسبوع عشان تحافظ عليها')}</small></div>${I('fire','','font-size:30px;color:var(--y)')}</div>`;
}
function gcSections(){return {pred:gcPred,quiz:gcQuiz,vote:gcVote,chal:gcChal}[S.gcTab]()}
function gameCenterNew(){
  const g=S.gcTab,games=[['pred','target',T('Predict','توقّع')],['quiz','question-circle',T('Quiz','اختبار')],['vote','medal-ribbons-star',T('Vote','تصويت')],['chal','cup-star',T('Challenges','التحديات')]];
  return `${sb()}
  <div class="ah ios ov">${crest(44)}<div class="hi"><small>${T('Game Center','مركز الألعاب')}</small><b class="pt">${T('Play','العب')}</b></div>
   <button class="ptschip tap" data-go="loyalty">${I('star')}${N(2350)}</button></div>

  <div class="fxhero gchero"><i class="fxh-bg"></i>
    <div class="fxh-top"><small class="gck">${T('Matchday challenge','تحدي يوم المباراة')}</small><b>${T('Al Nassr vs Al-Okhdood','النصر ضد الأخدود')}</b><small>${T('Tue 23.12 · Predict closes at kick-off','الثلاثاء ٢٣.١٢ · التوقع يقفل مع البداية')}</small></div>
    <div class="gcsteps">${[[T('Predict','توقّع'),S.locked?'done':'cur'],[T('Quiz','اختبار'),'lock'],[T('Vote','تصويت'),'lock']].map(([l,st],i)=>`<div class="${st}"><span class="num">${st==='done'?I('check-circle','','font-size:18px'):'0'+(i+1)}</span><small>${l}</small></div>`).join('<i></i>')}</div>
    <div class="fxh-cd">${[['d',T('days','يوم')],['h',T('hrs','ساعة')],['m',T('mins','دقيقة')],['s',T('secs','ثانية')]].map(([k,l])=>`<div data-cd="${k}"><svg viewBox="0 0 62 62"><circle cx="31" cy="31" r="29"/><circle class="pr" cx="31" cy="31" r="29" pathLength="100"/></svg><b class="num" data-v="${fxCd()[k]}"><span>${fxCd()[k]}</span></b><small>${l}</small></div>`).join('')}</div>
    <div class="fxh-acts">${S.locked?`<button class="btn full fxh-glass qnote" disabled>${T('Quiz opens 24 h before kick-off','الاختبار يفتح قبل المباراة بـ٢٤ ساعة')}</button>`:`<button class="btn y full tap" data-go="sheet">${T('Predict the score · +50','توقّع النتيجة · ٥٠+')}</button>`}</div>
  </div>

  <div class="fxbar"><div class="fxcomp" data-k="gc">${games.map(([k,ic,l])=>`<button class="fxci gci ${g===k?'on':''}" data-gc="${k}"><span class="lg">${I(ic,'','font-size:40px')}</span><b>${l}</b><i></i></button>`).join('')}</div></div>

  <div class="gcbody fxsheet">${gcSections()}</div>`;
}
function gcUpdate(){
  const live=document.querySelector('#live');if(!live||!live.querySelector('.gcbody'))return;
  const body=live.querySelector('.gcbody'),sk=body.querySelector(':scope>.skel');
  body.innerHTML=gcSections();if(sk)body.appendChild(sk);body.classList.add('noanim');
  live.querySelectorAll('.gci').forEach(b=>b.classList.toggle('on',b.dataset.gc===S.gcTab));
}


/* ---------- Match Center — Juventus structure: photo hero + score + scorers, icon tabs Live · Line-up · Stats · Standings · VS ---------- */
const MC_TABS=LZ(()=>([['live',null,T('Live','مباشر')],['lu','t-shirt',T('Line-up','التشكيلة')],['st','chart-2',T('Stats','الإحصائيات')],['tb','football',T('Standings','الترتيب')],['vs',null,'VS']]),1);
/* ---------- Live match states · AI roles from AI-Features-Strategy deck (Guide → Narrator/Host → Analyst), AI + voice by HUMAIN ---------- */
const HM=(c='')=>`<span class="hmn ${c}"><small>${T('Powered by','بدعم من')}</small><b>HUMAIN</b></span>`;
const ROLE=()=>({guide:T('Guide','مرشد'),narrator:T('Narrator','راوي'),host:T('Host','مقدّم'),analyst:T('Analyst','محلل')});
const GL=()=>[[12,T('Ronaldo','رونالدو'),'nas'],[38,T('Bassogog','باسوغوغ'),'okh'],[54,T('Mané','ماني'),'nas'],[81,T('Wesley','ويسلي'),'nas']];
const LV=()=>[
 {k:'pre',m:-60,mt:'T-60',sc:[0,0],role:'guide',lb:T('Line-ups are in','نزلت التشكيلة'),d:T('Countdown, pundits’ summary and score prediction with AI feedback after submitting.','العد التنازلي، ملخص المحللين و«مين بيفوز؟» مع تعليق ذكي بعد الإجابة.'),push:[T('Line-ups are in','نزلت التشكيلة'),T('Ronaldo starts. Lock your guess before kick-off.','رونالدو أساسي. ثبّت توقعك قبل البداية.')]},
 {k:'ko',m:0,mt:"0'",sc:[0,0],role:'host',lb:T('Kick-off · Predict + Anthem','البداية · التوقع + النشيد'),d:T('Two challenges open: predict the score (until 22’) and sing the anthem at walk-out.','تحديين مفتوحين: توقّع النتيجة (لين الدقيقة ٢٢) وغنّ النشيد مع دخول اللاعبين.'),push:[T('Kick-off!','بدأت المباراة!'),T('2 challenges open: predict the score + sing the anthem.','تحديين مفتوحين: توقّع النتيجة + غنّ النشيد.')]},
 {k:'g1',m:12,mt:"12'",sc:[1,0],goal:T('Cristiano Ronaldo 12’','كريستيانو رونالدو ١٢’'),lb:T('Goal','هدف'),d:T('Push alert, goal takeover on the hero, event added to the timeline.','تنبيه، احتفال الهدف على الهيرو، والحدث ينضاف للخط الزمني.'),push:[T('GOAL! Al Nassr 1–0','قووول! النصر ١–٠'),T('Ronaldo curls one in from 20 metres. 12’','رونالدو يسددها مقوّسة من ٢٠ متر. ١٢’')]},
 {k:'pc',m:20,mt:"20'",sc:[1,0],role:'host',lb:T('Last call · Predict','آخر فرصة · التوقع'),d:T('2 minutes left: the challenge gets an urgency stroke and a red countdown.','باقي دقيقتين: التحدي ياخذ إطار تنبيه وعد تنازلي أحمر.'),push:[T('2 minutes left!','باقي دقيقتين!'),T('Predict the score before 22’. +50 if exact.','توقّع النتيجة قبل الدقيقة ٢٢. ٥٠+ إذا طابقت.')]},
 {k:'miss',m:40,mt:"40'",sc:[1,1],role:'narrator',lb:T('What did I miss?','وش فاتني؟'),d:T('Fan opens late: a 30-second Saudi Arabic voice catch-up from the match feed.','المشجع فتح متأخر: ملخص صوتي ٣٠ ثانية باللهجة السعودية من بيانات المباراة.'),push:[T('Al-Okhdood equalise, 1–1','الأخدود يعادل ١–١'),T('▶ What did I miss? 30-second catch-up','▶ وش فاتني؟ ملخص ٣٠ ثانية')]},
 {k:'ht',m:45,mt:'HT',ht:1,sc:[1,1],role:'host',lb:T('Half-time','بين الشوطين'),d:T('Game 2 of 3: 20-second summary + who wins the second half?','اللعبة ٢ من ٣: ملخص ٢٠ ثانية + مين يكسب الشوط الثاني؟'),push:[T('Half-time 1–1','نهاية الشوط الأول ١–١'),T('Challenge open: who wins the second half? +20','تحدي مفتوح: مين يكسب الشوط الثاني؟ ٢٠+')]},
 {k:'g2',m:54,mt:"54'",sc:[2,1],goal:T('Sadio Mané 54’','ساديو ماني ٥٤’'),lb:T('Goal','هدف'),d:T('Goal alert, takeover on the hero, timeline updates.','تنبيه الهدف، احتفال على الهيرو، والخط الزمني يتحدّث.'),push:[T('GOAL! Al Nassr 2–1','قووول! النصر ٢–١'),T('Mané scores from the edge of the box. 54’','ماني يسجّل من حدود المنطقة. ٥٤’')]},
 {k:'live',m:88,mt:"88'",sc:[3,1],role:'host',lb:T('Player of the Match','رجل المباراة'),d:T('Game 3 of 3: vote HUMAIN Player of the Match. Closes at full time.','اللعبة ٣ من ٣: صوّت لرجل المباراة من HUMAIN. يقفل مع النهاية.'),push:[T('Vote: Player of the Match','صوّت: رجل المباراة'),T('Presented by HUMAIN. One tap, +10 at full time.','برعاية HUMAIN. ضغطة وحدة، ١٠+ بعد النهاية.')]},
 {k:'ft',m:94,mt:'FT',sc:[3,1],role:'analyst',lb:T('Full time','نهاية المباراة'),d:T('2-minute AI brief, why it was won, your points review, ask anything.','ملخص ذكي دقيقتين، ليش فزنا، مراجعة نقاطك، واسأل أي شي.'),push:[T('Full time: Al Nassr 3–1','نهاية المباراة: النصر ٣–١'),(t=>T(`Your 2-minute match brief is ready. +${t} points added.`,`ملخصك للمباراة جاهز. ${t}+ نقطة انضافت.`))(lvPts().reduce((a,x)=>a+x[1],0))]},
];
const lvP=()=>LV()[S.lv];
const lvAu=(id,len)=>{const on=S.lvAudio===id;return `<div class="lvau ${on?'on':''}" style="--len:${len}s"><button class="pp tap" data-lvplay="${id}">${I(on?'pause':'play','','font-size:20px')}</button><div class="wv">${Array.from({length:28},(_,i)=>`<i style="--h:${30+Math.round(Math.abs(Math.sin(i*1.7))*70)}%;--d:${(i%7)*.09}s"></i>`).join('')}<s></s></div><span class="num">${Math.floor(len/60)}:${String(len%60).padStart(2,'0')}</span></div>`};
const lvHd=(role,t)=>`<span class="lb2 ai">${I('magic-stick-3','','font-size:14px')}${T('Nassr AI','ذكاء النصر')} · ${ROLE()[role]}</span><b>${t}</b>`;
const lvOk=t=>`<span class="gcok">${I('check-circle','','font-size:15px')}${t}</span>`;
function lvPts(){const [a,b]=S.guess,pk=S.lvPick;const r=[];
  {const ok=S.lvWinOk||S.locked;r.push([T(`Score prediction · ${a}–${b}`,`توقع النتيجة · ${a}–${b}`),!ok?0:a===3&&b===1?50:a>b?20:0,!ok?T('Skipped','ما شاركت'):a===3&&b===1?T('Exact','بالضبط'):a>b?T('Right result','النتيجة صح'):T('Missed','ما صدق')])}
  r.push([T('Half-time question','سؤال بين الشوطين'),pk.ht==='nas'?20:0,pk.ht?(pk.ht==='nas'?T('Right','صح'):T('Missed','ما صدق')):T('Skipped','ما شاركت')]);
  r.push([T('Player of the Match vote','تصويت رجل المباراة'),S.moment?10:0,S.moment?'#'+S.moment:T('Skipped','ما شاركت')]);return r}
const WIN=()=>({nas:[crest(64),T('Al Nassr','النصر'),58,10580],draw:['<span class="dr">X</span>',T('Draw','تعادل'),24,4378],okh:[oCrest('okh',64),T('Al-Okhdood','الأخدود'),18,3282]});
const WEXP=()=>({nas:T('You agree with 3 of 4 experts. They expect a 2–1 win built on Ronaldo’s form at home.','رأيك مثل ٣ من ٤ محللين. يتوقعون فوز ٢–١ بفضل مستوى رونالدو على أرضه.'),draw:T('Only 1 of 4 experts sees a draw. The other three back Al Nassr, mostly 2–1.','محلل واحد من ٤ يتوقع تعادل. الثلاثة الباقين مع النصر، وأغلبهم ٢–١.'),okh:T('A bold call: none of the 4 experts back Al-Okhdood. They point to Al Nassr’s 6 wins in 9 meetings.','توقع جريء: ولا محلل من الأربعة مع الأخدود. يستندون على ٦ انتصارات للنصر في ٩ مواجهات.')});
const PUND=['2-1','2-1','3-1','1-1'],FANSC={'2-1':4120,'1-1':2400,'1-0':2210,'3-1':1890,'2-0':1760,'1-2':1100,'0-0':900,'3-0':850,'2-2':640,'0-1':700};
function lvWin(cmp){const [a,b]=S.guess,done=S.lvWinOk,k=a+'-'+b,res=a>b?'nas':a<b?'okh':'draw';
  const ex=PUND.filter(x=>x===k).length,exR=PUND.filter(x=>{const [p,q]=x.split('-').map(Number);return (p>q?'nas':p<q?'okh':'draw')===res}).length;
  const fans=FANSC[k]||180,pct=Math.max(1,Math.round(fans/18240*100)),rp={nas:58,draw:24,okh:18}[res];
  const expTxt=ex?T(`Same score as ${ex} of 4 experts. ${exR>ex?`${exR} of 4 back the same result.`:''}`,`نفس نتيجة ${ex} من ٤ محللين. ${exR>ex?`${exR} من ٤ يتوقعون نفس النتيجة.`:''}`)
    :exR?T(`No expert picked ${a}–${b}, but ${exR} of 4 back the same result. Most expect 2–1.`,`ولا محلل توقع ${a}–${b}، لكن ${exR} من ٤ يتوقعون نفس النتيجة. أغلبهم ٢–١.`)
    :T(`A bold call: none of the 4 experts see this result. They expect an Al Nassr win, mostly 2–1.`,`توقع جريء: ولا محلل من الأربعة يتوقع هالنتيجة. يتوقعون فوز النصر، وأغلبهم ٢–١.`);
  const fanTxt=T(`${N(fans)} fans (${pct}%) predicted ${a}–${b} like you. ${rp}% of fans picked the same result.`,`${N(fans)} مشجع (${pct}٪) توقعوا ${a}–${b} مثلك. و${rp}٪ من الجمهور اختاروا نفس النتيجة.`);
  const box=t=>`<div class="sbx">${done?'':`<button class="tap" data-lvg="${t},1">+</button>`}<b class="num ${S.lvSetG[t]?'':'empty'}">${S.lvSetG[t]?S.guess[t]:'–'}</b>${done?'':`<button class="tap" data-lvg="${t},-1">−</button>`}</div>`;
  return `<div class="lvwin">${cmp?'':`<h3 class="d1">${T('Predict<br>the score','توقّع<br>النتيجة')}</h3>
  <span class="lb2 wsub">${T('Game 1 of 3','اللعبة ١ من ٣')}</span>`}
  <div class="span ${done?'done':''}">${stripes(360,300,420,-120)}<div class="tm">${crest(60)}<b>NAS</b></div>${box(0)}<span class="num col">:</span>${box(1)}<div class="tm">${oCrest('okh',60)}<b>OKH</b></div>${done?'':`<span class="scl">${I('clock-circle','','font-size:14px')}${T('Prediction closes at 22’','التوقع يقفل عند الدقيقة ٢٢')}</span>`}</div>
  ${done?`<div class="wsum">
     <div>${I('magic-stick-3','','font-size:20px')}<p><span class="lb2 ai">${T('You vs the experts','أنت والمحللين')}</span>${expTxt}</p></div>
     <div>${I('users-group-rounded','','font-size:20px')}<p><span class="lb2 ai">${T('You vs the fans','أنت والجمهور')}</span>${fanTxt}</p></div></div>
     ${lvOk(T(`Locked: Al Nassr ${a}–${b}. Points after full time.`,`تم: النصر ${a}–${b}. النقاط بعد النهاية.`))}`
   :`<button class="btn y full tap wcta" data-lvwok>${T('Submit my score','أرسل توقعي')}</button>`}
  <div class="wft">${HM()}</div></div>`}
function lvPred(){const [ga,gb]=S.guess;return `<div class="bd mcmo lvc">${lvHd('host',T('Predict the final score','توقّع النتيجة النهائية'))}<p class="lvp1">${T('Game 1 of 3 · +50 if exact, +20 for the right result.','اللعبة ١ من ٣ · ٥٠+ إذا طابقت، ٢٠+ للنتيجة الصحيحة.')}</p>
    <div class="lvpr">${[0,1].map(t=>`<div>${t?oCrest('okh',34):crest(34)}<div class="stp">${S.locked?'':`<button class="tap" data-lvg="${t},-1">−</button>`}<b class="num">${S.guess[t]}</b>${S.locked?'':`<button class="tap" data-lvg="${t},1">+</button>`}</div></div>`).join('<span class="num">:</span>')}</div>
    <div class="lvfv"><div class="br"><i style="flex:58;background:var(--y)"></i><i style="flex:24;background:var(--t3)"></i><i style="flex:18;background:var(--bl)"></i></div><div class="lg"><span>${T('Al Nassr win','فوز النصر')} <b class="num">58%</b></span><span>${T('Draw','تعادل')} <b class="num">24%</b></span><span>${T('Al-Okhdood','الأخدود')} <b class="num">18%</b></span></div><small>${T('18,240 fans predicted · most popular score 2–1','١٨٬٢٤٠ مشجع توقعوا · أكثر نتيجة ٢–١')}</small></div>
    ${S.locked?lvOk(T(`Locked: Al Nassr ${ga}–${gb}. Points after full time.`,`تم: النصر ${ga}–${gb}. النقاط بعد النهاية.`)):`<button class="btn y full tap" data-lvlock>${I('lock-keyhole','','font-size:18px')}${T('Lock my guess','ثبّت توقعي')}</button><span class="lvcd">${I('clock-circle','','font-size:14px')}${T('Closes at 22’','يقفل عند الدقيقة ٢٢')}</span>`}${HM()}</div>`}
const fmtS=x=>`${Math.floor(x/60)}:${String(x%60).padStart(2,'0')}`;
function chTimer(c){if(!S.chEnd[c.k])S.chEnd[c.k]=Date.now()+c.win*1000;const left=Math.max(0,Math.round((S.chEnd[c.k]-Date.now())/1000));
  return `<div class="chtm"><span class="chbar"><i data-chbar="${c.k}" data-win="${c.win}" style="width:${left/c.win*100}%"></i></span><b class="num" data-chcd="${c.k}">${fmtS(left)}</b><small>${T('left','متبقي')}</small></div>`}
function chDone(k){const pk=S.lvPick;
  if(k==='pred')return lvWin(1);
  if(k==='anthem')return lvOk(T('You sang with 9,840 fans. +10 lands after full time.','غنّيت مع ٩٬٨٤٠ مشجع. ١٠+ تنضاف بعد النهاية.'));
  if(k==='htq'){const W={nas:[T('Al Nassr','النصر'),46],draw:[T('a draw','التعادل'),31],okh:[T('Al-Okhdood','الأخدود'),23]}[pk.ht];return `<div class="wsum"><div>${I('users-group-rounded','','font-size:20px')}<p><span class="lb2 ai">${T('You vs the fans','أنت والجمهور')}</span>${T(`${W[1]}% of fans also picked ${W[0]} for the second half.`,`${W[1]}٪ من الجمهور اختاروا ${W[0]} للشوط الثاني.`)}</p></div></div>${lvOk(T('Locked. +20 after full time if you’re right.','تم. ٢٠+ بعد النهاية إذا صح توقعك.'))}`}
  if(k==='potm')return potResults();
  return ''}
let _chT=null;
function chTick(){clearInterval(_chT);_chT=setInterval(()=>{document.querySelectorAll('#live [data-chcd]').forEach(e=>{const k=e.dataset.chcd,left=Math.max(0,Math.round((S.chEnd[k]-Date.now())/1000));e.textContent=fmtS(left);document.querySelectorAll(`#live [data-chbar="${k}"]`).forEach(b=>b.style.width=(left/+b.dataset.win*100)+'%');const row=document.querySelector(`#live .chi[data-ck="${k}"]`);if(row&&row.classList.contains('now'))row.classList.toggle('urgent',left<=(+row.dataset.urg||120));if(left<=0&&!e.dataset.gone){e.dataset.gone=1;if(S.chOpen===k)chSheetClose();setTimeout(mcUpdate,400)}})},1000)}
function chFocus(){const sc=document.querySelector('#live .scroll'),el=sc&&sc.querySelector('.chi.pop,.chi.just');if(!el)return;const y=el.getBoundingClientRect().top-sc.getBoundingClientRect().top+sc.scrollTop-150;if(RM())sc.scrollTop=y;else sc.scrollTo({top:y,behavior:'smooth'})}
/* Anthem captions: [start second, Arabic (lyrics supplied by the user), English translation, chorus?]. Timings are estimates: adjust each start second to the audio in audio/anthem.mp3 */
const ANTHEM_LINES=[[6,'فلتصمت الدنيا لتسمع صوتنا','Let the world fall silent to hear our voice'],[14,'ولينطق التاريخ ليحكي مجدنا','And let history speak of our glory'],[22,'احيا نروي موتنا وعشقنا','We live to tell of our love, to the end'],[29,'نصر انا .. والنصر يجري في دمي','I am Nassr, and Nassr runs in my blood',1],[37,'النادي الملكي قد عشق البقاء','The royal club was made to endure'],[45,'للعالمية واستحق الارتقاء','It reached the world and earned its rise'],[53,'نصر بمن حضر اسود في اللقاء','Victory with all who came, lions in every match'],[61,'نصر انا .. والنصر يجري في دمي','I am Nassr, and Nassr runs in my blood',1],[68,'جمهوره شمس تضيء العالمين','Its fans are a sun that lights up the world'],[76,'ورجاله رمز الوفاء الخالدين','Its men, the eternal symbol of loyalty'],[84,'ونقشوا حروف النصر فوق الجبين','They carved the letters of Nassr on their brow'],[92,'نصر انا .. والنصر يجري في دمي','I am Nassr, and Nassr runs in my blood',1]],ANTHEM_LEN=93;
const ANTHEM=()=>[T('[Anthem line 1 · official lyrics from the club]','[سطر النشيد ١ · الكلمات الرسمية من النادي]'),T('[Anthem line 2]','[سطر النشيد ٢]'),T('[Anthem line 3]','[سطر النشيد ٣]')];
/* Player of the Match — Juventus "Vote your MVP" pattern (photo grid, number – name, % + votes, sponsor lockup) + both squads + search */
const POTV={nas:{'7':31,'10':24,'80':16,'11':7,'79':5,'24':4,'26':3,'3':2,'12':2,'2':1,'17':1,'21':1,'23':0},okh:{'13':1,'1':1,'22':0,'55':0,'77':0}},POTN=12480;
const potPlayed=tm=>[...LU[tm].xi,...LU[tm].subs.filter(x=>x[2]&&x[2].on)];
function potGrid(){const tm=S.potT||'nas',voted=!!S.moment;
  return potPlayed(tm).map(([n,pos,o,nm])=>{const pc=(POTV[tm]||{})[n]||0,on=S.moment===n&&S.momentTm===tm,ph=tm==='nas'&&(PHOTO.has(n)||ART.has(n));
    return `<button class="potc tap ${on?'on':''}" ${voted?'':`data-moment="${tm}|${n}"`} data-q="${(n+' '+nm).toLowerCase()}"><span class="ph">${ph?`<img src="${pImg(n)}" alt="" loading="lazy">`:cut(n,{cls:'avs'})}</span><b><span class="num">${n}</span> · ${nm}</b>${voted?`<span class="pv"><em class="num">${pc}%</em><small>${N(Math.round(POTN*pc/100))} ${T('votes','صوت')}</small></span>`:`<small class="pp2">${POS[pos]}</small>`}</button>`}).join('')}
/* results after voting: your-pick card + ranked live bars (different from the voting grid) */
function potResults(){const tm=S.momentTm||'nas',V=POTV[tm]||{},pos=Object.fromEntries(potPlayed(tm).map(x=>[x[0],x[1]]));
  const rows=potPlayed(tm).map(([n])=>[n,V[n]||0]).sort((a,b)=>b[1]-a[1]),max=rows[0][1]||1,rk=rows.findIndex(r=>r[0]===S.moment)+1,mine=V[S.moment]||0;
  const ord=n=>S.lang==='ar'?`${n}`:n+(['th','st','nd','rd'][(n%100>10&&n%100<14)?0:Math.min(n%10,4)%4]||'th');
  const ph=n=>tm==='nas'&&(PHOTO.has(n)||ART.has(n))?`<img src="${pImg(n)}" alt="" loading="lazy">`:cut(n,{cls:'avs'});
  const row=([n,pc],i)=>`<li class="${n===S.moment?'me':''} ${i===0?'lead':''} ${i>=5&&n!==S.moment?'xtra':''}" style="--w:${pc/max*100}%;--d:${i*70}ms"><span class="rk num">${i+1}</span><span class="av">${ph(n)}</span><div class="nm"><b>${luName(tm,n)}${i===0?`<span class="ld">${I('crown-minimalistic','','font-size:12px')}${T('Leading','متصدّر')}</span>`:''}${n===S.moment?`<span class="yo">${T('You','أنت')}</span>`:''}</b><span class="pb"><i></i></span></div><em class="num">${pc}%</em></li>`;
  return `<div class="potr ${S.potAll?'all':''}">
    <div class="potr-me"><span class="ph">${ph(S.moment)}</span><div><span class="lb">${T('Your vote','صوتك')}</span><b class="pt">${luName(tm,S.moment)}</b><small><span class="num">#${S.moment}</span> · ${POS[pos[S.moment]]||''}</small>
      <p><b class="num">${ord(rk)}</b> ${T(`of ${rows.length}`,`من ${rows.length}`)} · <b class="num">${mine}%</b> ${T('of fans','من الجمهور')}</p></div></div>
    <div class="potr-hd"><b class="st">${T('Live results','النتائج مباشرة')}</b><span class="lv"><i></i><span class="num" data-potn>${N(POTN)}</span> ${T('votes','صوت')}</span></div>
    <ol class="potr-l">${rows.map(row).join('')}</ol>
    ${rows.length>5?`<button class="potr-more tap" data-potall>${S.potAll?T('Show top 5','اعرض أول ٥'):T(`See all ${rows.length} players`,`شوف كل اللاعبين (${rows.length})`)}</button>`:''}
    <div class="potft">${lvOk(T('Vote in. +10 after full time. Winner announced at full time.','تم التصويت. ١٠+ بعد النهاية. الفائز يُعلن مع النهاية.'))}${HM()}</div></div>`}
let _potTick=null;function potLive(){clearInterval(_potTick);let n=POTN;_potTick=setInterval(()=>{const e=document.querySelector('#live [data-potn]');if(!e)return clearInterval(_potTick);n+=1+Math.floor(Math.random()*6);e.textContent=N(n)},1400)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#live [data-potall]');if(!b)return;S.potAll=!S.potAll;const r=b.closest('.potr');r.classList.toggle('all',S.potAll);const c=r.querySelectorAll('.potr-l li').length;b.textContent=S.potAll?T('Show top 5','اعرض أول ٥'):T(`See all ${c} players`,`شوف كل اللاعبين (${c})`)});
new MutationObserver(()=>{if(document.querySelector('#live [data-potn]')&&!_potTick)potLive();if(!document.querySelector('#live [data-potn]')&&_potTick){clearInterval(_potTick);_potTick=null}}).observe(document.documentElement,{childList:true,subtree:true});
function chBody(k){const pk=S.lvPick,mo=S.moment;
  if(k==='anthem')return pk.anthem?lvOk(T('You sang with 9,840 fans. +10 after full time.','غنّيت مع ٩٬٨٤٠ مشجع. ١٠+ بعد النهاية.'))
    :`<div class="anth"><div class="anp"><button class="pp tap" data-anplay>${I('play','','font-size:20px')}</button><div class="anpb"><span class="chbar"><i data-anbar></i></span><span class="num" data-anclock>0:00 / ${fmtS(ANTHEM_LEN)}</span></div></div>
     <div class="anly" data-anly>${ANTHEM_LINES.map(([t,ar,en,ch],i)=>`<p data-t="${t}" class="${i===0?'on':''} ${ch?'cho':''}"><b>${S.lang==='ar'?ar:en}</b><small>${S.lang==='ar'?en:ar}</small></p>`).join('')}</div>
     <div class="ansb">${anSingBtn()}</div><small class="anf">${T('HUMAIN listens in Saudi Arabic and counts your sing-along.','HUMAIN يسمعك باللهجة السعودية ويحسب مشاركتك.')}</small></div>`;
  if(k==='pred')return lvWin(1);
  if(k==='htq')return `<div class="lvopt c3">${[['nas',crest(28),T('Al Nassr','النصر')],['draw','<span class="num">X</span>',T('Draw','تعادل')],['okh',oCrest('okh',28),T('Al-Okhdood','الأخدود')]].map(([kk,ic,l])=>`<button class="tap ${pk.ht===kk?'on':''}" data-lvp="ht|${kk}">${ic}<small>${l}</small></button>`).join('')}</div>${pk.ht?lvOk(T('Locked. +20 after full time if you’re right.','تم. ٢٠+ بعد النهاية إذا صح توقعك.')):''}`;
  if(k==='potm'&&S.moment)return potResults();
  if(k==='potm')return `<div class="pot"><div class="pott">${[['nas',crest(20),T('Al Nassr','النصر')],['okh',oCrest('okh',20),T('Al-Okhdood','الأخدود')]].map(([k2,ic,l])=>`<button class="tap ${(S.potT||'nas')===k2?'on':''}" data-pott="${k2}">${ic}${l}</button>`).join('')}</div>
    <label class="pots">${I('magnifer','','font-size:18px')}<input type="search" data-potq placeholder="${T('Search player or number','ابحث باسم اللاعب أو رقمه')}"></label>
    <div class="potg">${potGrid()}</div><p class="potnone" hidden>${T('No player found','ما فيه لاعب بهذا الاسم')}</p>
    <div class="potft">${S.moment?lvOk(T('Vote in. Winner announced at full time.','تم التصويت. الفائز يُعلن مع النهاية.')):`<small>${T('Players who took part · one vote','اللاعبين المشاركين · صوت واحد')}</small>`}${HM()}</div></div>`;
  return ''}
function chData(p){const pk=S.lvPick,m=p.m,ft=p.k==='ft';
  const C=[
   {k:'pred',urg:120,win:Math.max(60,(22-Math.max(0,m))*60),t:T('Predict the score','توقّع النتيجة'),pt:'+50',ic:'target',open:m<22,done:S.lvWinOk,dv:T(`Your score: ${S.guess[0]}–${S.guess[1]}`,`توقعك: ${S.guess[0]}–${S.guess[1]}`),when:T('Kick-off','البداية'),hint:T('Closes at 22’','يقفل عند الدقيقة ٢٢')},
   {k:'anthem',urg:30,win:150,t:T('Sing the club anthem','غنّ نشيد النادي'),pt:'+10',ic:'music-note-2',open:m<=0,done:!!pk.anthem,dv:pk.anthemLines?T(`You sang ${pk.anthemLines} of ${ANTHEM_LINES.length} lines`,`غنّيت ${pk.anthemLines} من ${ANTHEM_LINES.length} أسطر`):T('You sang along','غنّيت مع الجمهور'),when:T('At walk-out','عند دخول اللاعبين'),hint:T('Teams are walking out','اللاعبين يدخلون الملعب')},
   {k:'htq',urg:120,win:900,t:T('Who wins the second half?','مين يكسب الشوط الثاني؟'),pt:'+20',ic:'question-circle',open:p.k==='ht',done:!!pk.ht,dv:T('Your pick: ','اختيارك: ')+({nas:T('Al Nassr','النصر'),draw:T('Draw','تعادل'),okh:T('Al-Okhdood','الأخدود')}[pk.ht]||''),when:T('Half-time','بين الشوطين'),hint:T('Closes at second-half kick-off','يقفل مع بداية الشوط الثاني'),at:45},
   {k:'potm',urg:60,win:360,t:T('Player of the Match','رجل المباراة'),pt:'+10',ic:'cup-star',open:m>=85&&!ft,done:!!S.moment,dv:T('Your vote: ','صوتك: ')+(S.moment?`#${S.moment} ${luName(S.momentTm||'nas',S.moment)}`:''),when:'85’',hint:T('Closes at full time','يقفل مع نهاية المباراة'),at:85}];
  const left=c=>S.chEnd[c.k]?Math.max(0,Math.round((S.chEnd[c.k]-Date.now())/1000)):c.win;
  const st=c=>c.done?'done':c.open?(S.chEnd[c.k]&&left(c)<=0?'miss':'now'):(c.at&&m<c.at)?'next':'miss';
  C.forEach(c=>{if(st(c)==='now'&&!S.chEnd[c.k])S.chEnd[c.k]=Date.now()+c.win*1000});
  return {C,st,left}}
function lvCh(p){const m=p.m,inn=n=>T(`in ${n} min`,`بعد ${n} دقيقة`),{C,st,left}=chData(p);
  const doneN=C.filter(c=>c.done).length,nxt=C.find(c=>st(c)==='next'),hasNow=C.some(c=>st(c)==='now');
  C.forEach(c=>{if(st(c)==='now'&&!S.chSeen[c.k]){S.chSeen[c.k]=1;c.pop=1}});
  return `<div class="chh2"><h3>${T('Match challenges','تحديات المباراة')}</h3><span class="num">${doneN}/${C.length}</span></div>
  ${!hasNow&&nxt?`<div class="chup">${I('clock-circle','','font-size:18px')}<p>${T('Next challenge','التحدي الجاي')} <b>${nxt.t}</b></p><span class="num">${inn(nxt.at-m)}</span></div>`:''}
  <div class="chl">${C.map(c=>{const s=st(c),u=s==='now'&&c.k!=='anthem'&&left(c)<=c.urg,tap=true;
    return `<div class="chi ${s} ${u?'urgent':''} ${c.pop?'pop':''} ${tap?'tap':''} ${s==='done'&&S.lvJust===c.k?'just':''}" data-ck="${c.k}" data-urg="${c.urg}" ${tap?`data-cho="${c.k}"`:''}><div class="row"><span class="ci">${s==='done'?I('check-circle','','font-size:18px'):I(c.ic,'','font-size:18px')}</span><div class="tx"><b>${c.t}</b><small>${s==='now'?`<i></i>${u?T('Closing soon','يقفل قريب'):T('Open now','مفتوح الحين')} · ${c.hint}`:s==='done'?c.dv:s==='next'?`${c.when} · ${inn(c.at-m)}`:T('Missed','فاتك')}</small></div><em class="num">${c.pt}${s==='done'?`<small>${T('pending','معلّقة')}</small>`:''}</em>${tap?CH('r',16):''}</div>${s==='done'?`<span class="chai">${I('magic-stick-3','','font-size:13px')}${T('Tap for AI analysis','اضغط للتحليل الذكي')}</span>`:''}${s==='now'&&c.k!=='anthem'?chTimer(c):''}</div>`}).join('')}</div>`}
/* challenge sheet: opens when a challenge goes live, or on tap; dismiss = back to the list */
function chSheetHTML(){const {C,st,left}=chData(lvP()),c=C.find(x=>x.k===S.chOpen);if(!c)return '';const s0=st(c),s=s0==='done'?'done':'now',i=C.indexOf(c),u=s==='now'&&left(c)<=c.urg;
  const nxt=C.find(x=>x!==c&&st(x)==='now');
  return `<div class="grab"></div>
  <div class="chsh-hd"><span class="lb2 ${u?'urg':''}">${s==='now'?'<i></i>':''}${T(`Challenge ${i+1} of ${C.length}`,`التحدي ${i+1} من ${C.length}`)} · ${c.pt}</span><button class="chx tap" data-chx aria-label="Close">✕</button></div>
  <h2 class="d1">${c.t}</h2>
  ${s==='now'&&c.k!=='anthem'?`<div class="${u?'urgent':''}">${chTimer(c)}</div>`:''}
  <div class="chsh-b">${s==='done'?chDone(c.k):chBody(c.k)}</div>
  ${s==='done'?`<div class="chsh-ft">${nxt?`<button class="btn y full tap" data-cho="${nxt.k}">${T('Next: ','التالي: ')}${nxt.t}</button>`:''}<button class="btn o full tap" data-chx>${T('Back to the match','رجوع للمباراة')}</button></div>`:''}`}
function chSubmitted(k){anStop();S.lvJust=k;mcUpdate();if(S.chOpen)return;setTimeout(chFocus,60)}
let _an={t:0,on:false,iv:null,au:null,real:false};
function anStop(){_an.on=false;clearInterval(_an.iv);if(_an.au)_an.au.pause()}
function anRender(){const root=document.querySelector('#live .chsh .anth');if(!root)return anStop();
  const t=_an.real&&_an.au?_an.au.currentTime:_an.t;const bar=root.querySelector('[data-anbar]'),clk=root.querySelector('[data-anclock]'),pp=root.querySelector('[data-anplay]');
  bar.style.width=Math.min(100,t/ANTHEM_LEN*100)+'%';clk.textContent=`${fmtS(Math.floor(t))} / ${fmtS(ANTHEM_LEN)}`;
  pp.innerHTML=I(_an.on?'pause':'play','','font-size:20px');
  const ps=[...root.querySelectorAll('.anly p')];let cur=0;ps.forEach((p,i)=>{if(t>=+p.dataset.t)cur=i});
  ps.forEach((p,i)=>{p.classList.toggle('on',i===cur);p.classList.toggle('past',i<cur);if(_an.sing&&i<cur)p.classList.add('sung')});
  const ly=root.querySelector('.anly'),c=ps[cur];if(c)ly.scrollTo({top:c.offsetTop-ly.clientHeight/2+c.clientHeight/2,behavior:RM()?'auto':'smooth'});
  if(t>=ANTHEM_LEN){if(_an.sing)return anSingFinish();anStop();_an.t=0;anRender()}}
function anToggle(){if(_an.on){anStop();return anRender()}
  _an.on=true;if(!_an.au){_an.au=new Audio('audio/nassr-chant.mp3');_an.au.addEventListener('canplay',()=>{_an.real=true},{once:true});_an.au.addEventListener('error',()=>{_an.real=false},{once:true});_an.au.addEventListener('ended',()=>{if(_an.sing)return anSingFinish();anStop();_an.t=0;anRender()})}
  _an.au.play().then(()=>{_an.real=true}).catch(()=>{_an.real=false});
  let last=Date.now();_an.iv=setInterval(()=>{const n=Date.now();if(!_an.real)_an.t+=(n-last)/1000;last=n;anRender()},250);anRender()}
function anSingBtn(){return `<button class="btn y full tap" data-ansing>${I('microphone-2','','font-size:18px')}${T('Sing along','غنّ معنا')}</button>`}
function anListenBtn(){return `<button class="btn full tap anlis" data-ansing><span class="mtr">${Array.from({length:5},(_,i)=>`<i style="--d:${i*.12}s"></i>`).join('')}</span>${T('Listening… tap to finish','أسمعك… اضغط للإنهاء')}</button>`}
function anSingStart(){const root=document.querySelector('#live .chsh .anth');if(!root)return;_an.sing=true;root.classList.add('singing');root.querySelector('.ansb').innerHTML=anListenBtn();
  root.querySelector('.anf').textContent=T('HUMAIN is listening. Sing the highlighted line.','HUMAIN يسمعك. غنّ السطر المضاء.');if(!_an.on)anToggle()}
function anSingFinish(){const root=document.querySelector('#live .chsh .anth');if(!root)return;anStop();_an.sing=false;
  const t=_an.real&&_an.au?_an.au.currentTime:_an.t,reached=ANTHEM_LINES.filter(l=>t>=l[0]).length,tot=ANTHEM_LINES.length,sung=Math.max(0,reached-(reached>3?1:0));
  S.lvPick.anthemLines=sung;anRender();root.classList.remove('singing');root.classList.add('sungdone');
  root.querySelector('.ansb').innerHTML=`<div class="anres"><div class="big"><b class="num">${sung}<small>/${tot}</small></b><span>${T('lines sung','سطر غنّيته')}</span></div><div class="pts num">${sung?'+10':'0'}</div></div>
    <p class="ancrowd">${I('users-group-rounded','','font-size:16px')}${T('9,840 fans sang with you in the stadium and at home.','٩٬٨٤٠ مشجع غنّوا معك في الملعب ومن البيت.')}</p>
    ${sung?`<button class="btn y full tap" data-lvp="anthem|1">${T('Done · claim +10','تم · احصل على ١٠+')}</button>`:`<button class="btn y full tap" data-ansing>${T('Try again','حاول مرة ثانية')}</button>`}`;
  root.querySelector('.anf').textContent=T('Points land after full time.','النقاط تنضاف بعد نهاية المباراة.')}
function chSheet(k){S.chOpen=k;const scr=document.querySelector('#live .scr');if(!scr)return;
  let bg=scr.querySelector('.chsh-bg'),sh=scr.querySelector('.chsh');
  if(!sh){bg=document.createElement('div');bg.className='chsh-bg';bg.setAttribute('data-chx','');sh=document.createElement('div');sh.className='chsh';scr.append(bg,sh)}
  sh.innerHTML=chSheetHTML();void sh.offsetWidth;scr.classList.add('chsh-on')}
function chSheetRefresh(){if(!S.chOpen)return;const sh=document.querySelector('#live .chsh');if(sh)sh.innerHTML=chSheetHTML()}
function chSheetClose(){S.chOpen=null;anStop();_an.t=0;_an.sing=false;const scr=document.querySelector('#live .scr');if(!scr)return;scr.classList.remove('chsh-on');setTimeout(()=>{if(!S.chOpen)scr.querySelectorAll('.chsh,.chsh-bg').forEach(e=>e.remove())},380)}
/* Ask bar — type or speak (HUMAIN Saudi Arabic speech); answers come from the club data layer (canned for the prototype) */
const ASKA=q=>{q=q.toLowerCase();
  if(/next match|when.*play|المباراة الجاية|متى/.test(q))return T('Next up: Al Nassr vs Al-Okhdood, Tue 23 Dec at 20:00, Al-Awwal Park. Tickets are still on sale.','المباراة الجاية: النصر ضد الأخدود، الثلاثاء ٢٣ ديسمبر الساعة ٨ مساءً في الأول بارك. التذاكر لسا متوفرة.');
  if(/point|gold|najd|knight|level|نقاط|نقطة|الذهبي|فارس|مستوى/.test(q))return T('You have 2,350 points and you’re Al Alami. Attend 4 more matches this season to reach Najd Knight.','عندك ٢٬٣٥٠ نقطة ومستواك العالمي. احضر ٤ مباريات زيادة هالموسم وتوصل لفارس نجد.');
  if(/step|walk|خطو|مشي/.test(q))return T('The Nassr Walk is at 6.4 million of 10 million steps, with 18,240 fans taking part. Join from the Home card.','مشي النصر وصل ٦٫٤ مليون من ١٠ مليون خطوة، و١٨٬٢٤٠ مشجع مشاركين. انضم من بطاقة الرئيسية.');
  if(/ronaldo|رونالدو/.test(q))return T('Ronaldo scored the opener at 12’, curling in from 20 metres after Brozović’s pass. It was his first shot on target.','رونالدو سجّل هدف التقدم في الدقيقة ١٢ بتسديدة مقوّسة من ٢٠ متر بعد تمريرة بروزوفيتش، وكانت أول تسديدة له على المرمى.');
  if(/man[eé]|ماني/.test(q))return T('Mané scored at 54’ after a one-two with Félix, and set up Wesley’s goal at 81’.','ماني سجّل في الدقيقة ٥٤ بعد تبادل مع فيليكس، وصنع هدف ويسلي في الدقيقة ٨١.');
  if(/why|win|won|ليش|فاز|فوز/.test(q))return T('Three things: an early lead, constant pressure down the left (4 of 6 second-half shots), and Wesley scoring 9 minutes after coming on.','ثلاث أشياء: تقدّم مبكر، ضغط مستمر من الجهة اليسرى (٤ من ٦ تسديدات في الشوط الثاني)، وهدف ويسلي بعد ٩ دقائق من دخوله.');
  if(/possession|ball|استحواذ/.test(q))return T('Al Nassr had 58% of the ball and 17 shots to Al-Okhdood’s 6.','النصر استحوذ ٥٨٪ وسدد ١٧ تسديدة مقابل ٦ للأخدود.');
  if(/okhdood|أخدود|الأخدود|lineup|line-up|تشكيل/.test(q))return T('Al-Okhdood play a 4-4-2. Bassogog is their main threat: he scored their goal with a header at 38’.','الأخدود يلعب ٤-٤-٢، وباسوغوغ أخطر لاعب عندهم: سجّل هدفهم برأسية في الدقيقة ٣٨.');
  return T('Al Nassr lead the head-to-head 6 wins to 1 since 2023. Ask me about a player, a goal or the stats.','النصر متفوق في المواجهات المباشرة بـ٦ انتصارات مقابل خسارة واحدة منذ ٢٠٢٣. اسألني عن لاعب أو هدف أو الإحصائيات.')};
const askBar=ph=>`<div class="askw"><div class="askl"></div><form class="lvask" data-ask><input type="text" data-askq placeholder="${ph}" autocomplete="off"><button type="button" class="mic tap" data-askmic aria-label="${T('Speak','تكلّم')}">${I('microphone-2','','font-size:18px')}</button><button type="submit" class="snd tap" aria-label="${T('Send','إرسال')}">${I('plain-2','','font-size:17px')}</button></form></div>`;
function askAnswer(form,q){const w=form.closest('.askw'),l=w.querySelector('.askl');if(!q)return;
  l.insertAdjacentHTML('beforeend',`<div class="aq">${q.replace(/</g,'&lt;')}</div><div class="aa typing"><i></i><i></i><i></i></div>`);
  setTimeout(()=>{const t=l.querySelector('.aa.typing');if(t){t.classList.remove('typing');t.innerHTML=`${I('magic-stick-3','','font-size:14px')}<span>${ASKA(q)}</span>`}},900)}
function lvCard(p){const pk=S.lvPick;
  if(p.k==='pre')return `<div class="mcmo lvc">${lvHd('guide',T('Pundits’ summary','ملخص المحللين'))}<p class="lvp1">${T('3 of 4 pundits back an Al Nassr win. Most expect 2–1, with Ronaldo to score.','٣ من ٤ محللين يتوقعون فوز النصر، وأغلبهم ٢–١ ورونالدو يسجّل.')}</p>${askBar(T('Ask about this match…','اسأل عن المباراة…'))}${HM()}</div>`;
  if(p.k==='ko')return '';
  if(p.k==='miss')return `<div class="bd mcmo lvc">${lvHd('narrator',T('What did I miss?','وش فاتني؟'))}${lvAu('miss',30)}<ol class="lvtr ${S.lvAudio==='miss'?'on':''}"><li><span class="num">12'</span>${T('Ronaldo curls one in from 20 metres. 1–0.','رونالدو يسددها مقوّسة من ٢٠ متر. ١–٠.')}</li><li><span class="num">24'</span>${T('Simakan booked for a late tackle.','بطاقة صفراء لسيماكان بعد تدخل متأخر.')}</li><li><span class="num">38'</span>${T('Bassogog heads in a corner. 1–1.','باسوغوغ يسجّل برأسية من ركنية. ١–١.')}</li></ol><div class="lvft">${HM()}</div></div>`;
  if(p.k==='ht')return `<div class="bd mcmo lvc">${lvHd('host',T('Half-time in 20 seconds','الشوط الأول في ٢٠ ثانية'))}${lvAu('ht',20)}${HM()}</div>`;
  if(p.k==='mo')return `<div class="bd mcmo lvc">${lvHd('host',T('Will Al Nassr score before 60’?','هل يسجّل النصر قبل الدقيقة ٦٠؟'))}<p class="lvp1">${T('6 shots since the break, 4 from the left side.','٦ تسديدات من بداية الشوط، ٤ منها من اليسار.')}</p>
    <div class="lvopt c2">${[['y',T('Yes','إيه')],['n',T('No','لا')]].map(([k,l])=>`<button class="tap ${pk.mo===k?'on':''}" data-lvp="mo|${k}"><b>${l}</b></button>`).join('')}</div>
    ${pk.mo?lvOk(T('Locked. Points land after full time.','تم. النقاط تنضاف بعد النهاية.')):`<span class="lvcd">${I('clock-circle','','font-size:14px')}${T('Closes in','يقفل بعد')} <b class="num" data-lvcd>0:45</b></span>`}${HM()}</div>`;
  if(p.k==='g2')return '';
  if(p.k==='ft'){const r=lvPts(),tot=r.reduce((s,x)=>s+x[1],0);return `<div class="bd mcmo lvc">${lvHd('analyst',T('Why Al Nassr won 3–1','ليش فاز النصر ٣–١'))}${lvAu('ft',120)}
    <div class="lvwhy">${[["12'",T('Early lead','تقدم مبكر'),T('Ronaldo’s first shot on target. Al-Okhdood had to open up.','أول تسديدة لرونالدو على المرمى، وأجبرت الأخدود يفتح اللعب.')],["54'",T('The left side','الجهة اليسرى'),T('4 of 6 second-half shots came down the left before Mané scored.','٤ من ٦ تسديدات في الشوط الثاني جت من اليسار قبل هدف ماني.')],["81'",T('Fresh legs','بدلاء حاسمين'),T('Wesley scored 9 minutes after coming on.','ويسلي سجّل بعد ٩ دقائق من دخوله.')]].map(([m,t,d])=>`<div><span class="num">${m}</span><p><b>${t}</b>${d}</p></div>`).join('')}</div>
    <div class="lvrv"><span class="lb2">${I('cup-star','','font-size:14px')}${T('Your matchday','يوم مباراتك')}</span>${r.map(([l,pt,s])=>`<div class="rw"><span>${l}<small>${s}</small></span><b class="num ${pt?'':'z'}">${pt?'+'+pt:'0'}</b></div>`).join('')}<div class="rw tot"><span>${T('Added to your points','انضافت لنقاطك')}</span><b class="num">+${tot}</b></div></div>
    ${askBar(T('Ask anything about the match…','اسأل أي شي عن المباراة…'))}${HM()}</div>`}
  return '';
}
const EVS=()=>[[0,"0'",'ko','',T('Kick-off','بداية المباراة'),T('Al-Awwal Park, 24,102 fans. Al Nassr in yellow, 4-3-3.','الأول بارك، ٢٤٬١٠٢ مشجع. النصر بالأصفر، ٤-٣-٣.')],
 [3,"3'",'ch','nas',T('Chance · Sadio Mané','فرصة · ساديو ماني'),T('Header from Boushal’s cross, just over the bar.','رأسية من عرضية بوشل، فوق العارضة بقليل.')],
 [8,"8'",'cor','nas',T('Corner · Al Nassr','ركنية · النصر'),T('Second corner already. Al Nassr 71% of the ball.','ثاني ركنية. النصر مستحوذ ٧١٪.')],
 [12,"12'",'goal','nas',T('Goal · Cristiano Ronaldo','هدف · كريستيانو رونالدو'),T('Curled in from 20 metres. Assist: Brozović.','تسديدة مقوّسة من ٢٠ متر. صناعة: بروزوفيتش.'),'1-0'],
 [17,"17'",'sv','nas',T('Save · Bento','تصدّي · بينتو'),T('Denies Bassogog at the near post.','يتصدى لتسديدة باسوغوغ عند القائم القريب.')],
 [24,"24'",'yc','nas',T('Yellow card · Mohamed Simakan','بطاقة صفراء · محمد سيماكان'),T('Late tackle on the halfway line.','تدخل متأخر عند خط المنتصف.')],
 [31,"31'",'ch','nas',T('Shot on target · João Félix','تسديدة على المرمى · جواو فيليكس'),T('Low drive from distance, saved.','تسديدة أرضية من بعيد، تصدّى لها الحارس.')],
 [38,"38'",'goal','okh',T('Goal · Christian Bassogog','هدف · كريستيان باسوغوغ'),T('Header from a corner.','ضربة رأسية من ركنية.'),'1-1'],
 [44.9,"45+2'",'at','',T('Added time · 2 minutes','وقت بدل ضائع · دقيقتين'),''],
 [45,'HT','ht','',T('Half-time','نهاية الشوط الأول'),T('Shots 8–3 · Possession 61%–39%','التسديدات ٨–٣ · الاستحواذ ٦١٪–٣٩٪'),'1-1'],
 [46,"46'",'sub','okh',T('Substitution · Al-Okhdood','تبديل · الأخدود'),T('Juan Pedroza on, Burak İnce off.','دخول خوان بيدروزا وخروج بوراك إينجه.')],
 [51,"51'",'var','',T('VAR check · penalty','مراجعة الفار · ركلة جزاء'),T('Possible handball in the box. No penalty.','لمسة يد محتملة في المنطقة. لا ركلة جزاء.')],
 [54,"54'",'goal','nas',T('Goal · Sadio Mané','هدف · ساديو ماني'),T('Low finish after a one-two. Assist: João Félix.','تسديدة أرضية بعد تبادل سريع. صناعة: جواو فيليكس.'),'2-1'],
 [66,"66'",'sv','okh',T('Save · Al-Okhdood keeper','تصدّي · حارس الأخدود'),T('Tips Ronaldo’s free kick onto the post.','يحوّل ركلة رونالدو الحرة للقائم.')],
 [72,"72'",'sub','nas',T('Substitution · Al Nassr','تبديل · النصر'),T('Wesley on, Kingsley Coman off.','دخول ويسلي وخروج كينغسلي كومان.')],
 [80,"80'",'sub','nas',T('Substitution · Al Nassr','تبديل · النصر'),T('Ayman Yahya on, João Félix off.','دخول أيمن يحيى وخروج جواو فيليكس.')],
 [81,"81'",'goal','nas',T('Goal · Wesley','هدف · ويسلي'),T('Tap-in at the far post, 9 minutes after coming on. Assist: Mané.','لمسة عند القائم البعيد بعد ٩ دقائق من دخوله. صناعة: ماني.'),'3-1'],
 [87,"87'",'yc','okh',T('Yellow card · Al-Okhdood','بطاقة صفراء · الأخدود'),T('Time-wasting.','تضييع وقت.')],
 [90,"90+4'",'at','',T('Added time · 4 minutes','وقت بدل ضائع · ٤ دقائق'),''],
 [94,"FT",'ft','',T('Full time','نهاية المباراة'),T('Shots 17–6 · Possession 58%–42%','التسديدات ١٧–٦ · الاستحواذ ٥٨٪–٤٢٪'),'3-1']];
function mcLive(){
  const mo=S.moment,st=S.mcState,p=lvP();
  if(st==='pre')return `<div class="lvcards">${lvCard(p)}${lvWin()}</div><p class="lvnote">${I('clock-circle','','font-size:15px')}${T('Live updates and the timeline start at kick-off.','التحديثات المباشرة والخط الزمني تبدأ مع صافرة البداية.')}</p>`;
  const ev=EVS().filter(e=>e[0]<=p.m).reverse();
  const ico={goal:'football',sub:'refresh-circle',yc:'card',ko:'whistle',ht:'whistle',ft:'whistle',ch:'target',cor:'flag',sv:'shield-check',var:'monitor-smartphone',at:'clock-circle'};
  const card=p.k==='live'?'':lvCard(p);
  const cuRow=p.m>0&&p.k!=='miss'&&p.k!=='ft'&&S.lvAudio!=='cu'?`<button class="wdim tap" data-lvplay="cu"><span class="pp">${I('play','','font-size:18px')}</span><span class="tx"><b>${T('What did I miss?','وش فاتني؟')}</b><small>${T(`Catch up on the match so far · ${p.mt}`,`ملخص المباراة لين الحين · ${p.mt}`)}</small></span><span class="num">0:30</span></button>`:'';
  const cu=S.lvAudio==='cu'?`<div class="mcmo lvc">${lvHd('narrator',T('What did I miss?','وش فاتني؟'))}${lvAu('cu',30)}<ol class="lvtr on">${EVS().filter(e=>e[0]<=p.m&&(e[2]==='goal'||e[2]==='yc'||e[2]==='ht')).slice(-3).map(e=>`<li><span class="num">${e[1]}</span>${e[4]}${e[6]?' · '+e[6].replace('-','–'):''}</li>`).join('')}</ol><div class="lvft">${HM()}</div></div>`:'';
  const play=['ko','ht','live'].includes(p.k);
  return `${cuRow||cu||card?`<div class="lvcards">${cuRow}${cu}${card}</div>`:''}${st==='ft'||p.k==='ft'?'':`<div class="lvcards chw">${lvCh(p)}</div>`}
  ${fxSecHd(T('Timeline','مجريات المباراة'))}<div class="tl2">
   ${ev.map(([,m,k,tm,t,d,sc])=>`<div class="ev2 ${k}"><span class="num m">${m}</span><span class="dt">${I(ico[k],'','font-size:17px')}</span><div class="bd"><div class="hd"><b>${t}</b>${sc?`<span class="num sc">${sc}</span>`:''}</div>${d?`<small>${d}</small>`:''}${tm?`<span class="evt ${tm}">${tm==='nas'?crest(16):oCrest('okh',16)}${tm==='nas'?T('Al Nassr','النصر'):T('Al-Okhdood','الأخدود')}</span>`:''}</div></div>`).join('')}
  </div>
  <div class="mctk"><div class="ic">${I('ticket','','font-size:26px')}</div><div><span class="lb">${T('Your Webook ticket','تذكرتك من ويبوك')}</span><b>${T('Gate B · Block 112 · F9','بوابة B · بلوك ١١٢ · F9')}</b></div><button class="icbtn">${I('qr-code')}</button></div>`;
}
/* Line-up — Juventus layout: team switch, tactical module, outline half-pitch (goal left, halfway right), Starting XI + Substitutes rows */
/* Al Nassr: real 2025/26 squad names + shirt numbers (Dongqiudi squad list, cross-checked with ESPN where available). Line-up/events are a placeholder scenario. Al-Okhdood: numbers only (no reliable 2025/26 list found). */
const LU={nas:{f:'4-3-3',xi:[['24','GK',0,'Bento'],['12','DF',0,'Nawaf Boushal'],['26','DF',0,'Íñigo Martínez'],['3','DF',{yc:"24'"},'Mohamed Simakan'],['2','DF',0,'Sultan Al-Ghannam'],['17','MF',0,'Abdullah Al-Khaibari'],['11','MF',0,'Marcelo Brozović'],['79','MF',{off:["80'",'23']},'João Félix'],['21','FW',{off:["72'",'80']},'Kingsley Coman'],['7','FW',{g:"12'"},'Cristiano Ronaldo'],['10','FW',{g:"54'"},'Sadio Mané']],
          subs:[['1','GK',0,'Nawaf Al-Aqidi'],['5','DF',0,'Abdulelah Al-Amri'],['23','DF',{on:["80'",'79']},'Ayman Yahya'],['19','MF',0,'Ali Al-Hassan'],['80','FW',{on:["72'",'21'],g:"81'",ftOnly:1},'Wesley'],['20','FW',0,'Ângelo'],['9','FW',0,'Abdullah Al-Hamdan']]},
          okh:{f:'4-4-2',xi:[['1','GK',0,'Rakan Al-Najjar'],['8','DF',0,'Hussain Al-Zabdani'],['22','DF',{yc:"33'"},'Koray Günter'],['21','DF',0,'Mohammed Abu Abd'],['15','DF',0,'Naif Asiri'],['77','MF',0,'Saif Balhareth'],['55','MF',0,'Mateo Borrell'],['6','MF',0,'Petros'],['11','MF',{off:["46'",'18']},'Burak İnce'],['13','FW',{g:"38'"},'Christian Bassogog'],['14','FW',0,'Saleh Al-Abbas']],
          subs:[['94','GK',0,'Samuel'],['17','DF',0,'Gökhan Gül'],['12','MF',0,'Abdulaziz Al-Hatila'],['18','MF',{on:["46'",'11']},'Juan Pedroza'],['20','FW',0,'Saleh Al-Harthi']]}};
const SUR=nm=>{const p=(nm||'').split(' ');return p.length>2&&/^(Abu|bin|Bin|de|da|dos)$/.test(p[p.length-2])?p.slice(-2).join(' '):p[p.length-1]};
const luName=(tm,n)=>{const L=LU[tm],p=[...L.xi,...L.subs].find(x=>x[0]===n);return p&&p[3]?SUR(p[3]):'#'+n};
const POS=LZ(()=>({GK:T('Goalkeeper','حارس مرمى'),DF:T('Defender','مدافع'),MF:T('Midfielder','لاعب وسط'),FW:T('Forward','مهاجم')}));
const SUBI=`<svg class="sbi" viewBox="0 0 24 24" width="18" height="18"><path d="M5 9h11l-3-3M19 15H8l3 3" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 9h11l-3-3" stroke="#22C55E" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 15H8l3 3" stroke="#E5484D" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const BALL=`<svg class="bli" viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="10" fill="#fff" stroke="#0B1433" stroke-width="1.5"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z" fill="#0B1433"/><path d="M12 7V3M16 10l3.5-1.5M14.5 14.5l2.5 3.5M9.5 14.5L7 18M8 10L4.5 8.5" stroke="#0B1433" stroke-width="1.3"/></svg>`;
const luEv=(o)=>{o=o||{};if(o.ftOnly&&S.mcState!=='ft')o={...o,g:0};return `${o.g?BALL:''}${o.yc?'<i class="ycd"></i>':''}${o.off||o.on?SUBI:''}`};
const luBadges=(o)=>{o=o||{};if(o.ftOnly&&S.mcState!=='ft')o={...o,g:0};
  return `${o.g?`<i class="bdg g">${BALL}</i>`:''}${o.yc?`<i class="bdg c"><i class="ycd"></i></i>`:''}${o.off?`<i class="bdg s off">${SUBI}<small>${o.off[0]}</small></i>`:''}${o.on?`<i class="bdg s on">${SUBI}<small>${o.on[0]}</small></i>`:''}`};
function luSwitch(){const tm=S.luTeam;return `<div class="lut lut2">${[['nas',T('Al Nassr','النصر')],['okh',T('Al-Okhdood','الأخدود')]].map(([k,l])=>`<button class="tap ${tm===k?'on':''}" data-lu="${k}"><b>${l}</b><i></i></button>`).join('')}</div>`}
/* one continuous pitch: Al Nassr attack left→right in the left half, Al-Okhdood mirrored in the right half; swipe to see the other team */
function luPitch(){
  const W=660,H=440,X4=[8,31,58,84];
  const team=(L,mir)=>{const rows=L.f.split('-').map(Number),cols=[[L.xi[0]]];let i=1;rows.forEach(n=>{cols.push(L.xi.slice(i,i+n));i+=n});
    return cols.map((c,ci)=>c.map((pl,k)=>{const n=c.length,[y0,y1]=n>=5?[10,90]:n===4?[13,87]:n===3?[22,78]:n===2?[34,66]:[50,50];
      const hx=(X4[ci]??(7+ci*20))+(n===4&&(k===1||k===2)?-4:0),x=mir?100-hx/2:hx/2,y=n===1?50:y0+k*((y1-y0)/(n-1));const bd=luBadges(pl[2]),nm=pl[3]?(S.lang==='ar'&&window.ocArT?ocArT(SUR(pl[3])):SUR(pl[3])):'';
      return `<div class="pp tap ${mir?'aw':'hm'}" data-pl="${mir?'okh':'nas'}|${pl[0]}" style="left:${x}%;top:${y}%"><span class="num">${pl[0]}</span>${bd?`<span class="bdgs">${bd}</span>`:''}${nm?`<small class="pn">${nm}</small>`:''}</div>`}).join('')).join('')};
  const box=(x,dir)=>`<rect x="${dir>0?x:x-W*.1}" y="${H*.25}" width="${W*.1}" height="${H*.5}"/><rect x="${dir>0?x:x-W*.04}" y="${H*.38}" width="${W*.04}" height="${H*.24}"/>
    <path d="M${x+dir*W*.1} ${H*.39}A${H*.12} ${H*.12} 0 0 ${dir>0?1:0} ${x+dir*W*.1} ${H*.61}"/>`;
  return `<div class="fpwrap"><div class="fpitch"><i class="snap a"></i><i class="snap b"></i>
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <g fill="currentColor" opacity=".045">${Array.from({length:12},(_,i)=>i%2?'':`<rect x="${i*W/12}" y="0" width="${W/12}" height="${H}"/>`).join('')}</g>
    <g fill="none" stroke="currentColor" stroke-width="2" class="ln">
    <rect x="8" y="8" width="${W-16}" height="${H-16}" rx="2"/><line x1="${W/2}" y1="8" x2="${W/2}" y2="${H-8}"/><circle cx="${W/2}" cy="${H/2}" r="${H*.14}"/>${box(8,1)}${box(W-8,-1)}
    ${[[8,8,1,1],[8,H-8,1,-1],[W-8,8,-1,1],[W-8,H-8,-1,-1]].map(([x,y,a,b])=>`<path d="M${x+a*10} ${y}A10 10 0 0 ${a*b>0?1:0} ${x} ${y+b*10}"/>`).join('')}
    <rect x="2" y="${H*.44}" width="6" height="${H*.12}"/><rect x="${W-8}" y="${H*.44}" width="6" height="${H*.12}"/></g>
    <g fill="currentColor" class="ln"><circle cx="${W/2}" cy="${H/2}" r="3"/><circle cx="${8+W*.075}" cy="${H/2}" r="2.5"/><circle cx="${W-8-W*.075}" cy="${H/2}" r="2.5"/></g></svg>
    ${team(LU.nas,0)}${team(LU.okh,1)}</div></div>`;
}
/* mouse drag-to-swipe for horizontal snap strips (pitch halves, league/game logos) — touch & trackpad already scroll natively */
document.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0)return;
  const w=e.target.closest&&e.target.closest('#live .fxcomp');if(!w)return;
  const x0=e.clientX,s0=w.scrollLeft;let moved=false;
  const mv=ev=>{const dx=ev.clientX-x0;if(!moved&&Math.abs(dx)>4){moved=true;w.style.scrollSnapType='none';w.style.scrollBehavior='auto';w.style.cursor='grabbing'}if(moved)w.scrollLeft=s0-dx};
  const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);w.style.cursor='';
    if(!moved)return;
    const dx=ev.clientX-x0;let target;
    if(w.classList.contains('fpwrap')){const half=w.scrollWidth/2;target=Math.abs(dx)>40?(dx<0?half:0):(s0>half/2?half:0)}
    else{const items=[...w.children],c=w.getBoundingClientRect();let best=null,d=1e9;items.forEach(b=>{const r=b.getBoundingClientRect(),x=Math.abs(r.left+r.width/2-(c.left+c.width/2));if(x<d){d=x;best=b}});
      const r=best.getBoundingClientRect();target=w.scrollLeft+r.left+r.width/2-(c.left+c.width/2)}
    w.scrollTo({left:target,behavior:'smooth'});setTimeout(()=>{w.style.scrollSnapType=''},450);
    const block=ce=>{ce.stopPropagation();ce.preventDefault()};document.addEventListener('click',block,{capture:true,once:true});setTimeout(()=>document.removeEventListener('click',block,{capture:true}),50);
  };
  addEventListener('pointermove',mv);addEventListener('pointerup',up);
});
/* pitch carousel: transform-based (no native scroll) — follows the finger/mouse, glides to a half on release; trackpad flick flips once */
/* field edge-to-edge with a peek of the other half: home view starts 20px in, away view ends 20px in */
const luX=tm=>{const w=document.querySelector('#live .fpwrap'),p=w&&w.querySelector('.fpitch');if(!p)return 0;const inset=p.offsetWidth*8/660,g=20;return tm==='okh'?w.clientWidth-p.offsetWidth+inset-g:g-inset};/* goal line aligned to the 20px page margin; the other half continues past the opposite edge */
function luGo(tm,anim=true){
  const w=document.querySelector('#live .fpwrap'),p=w&&w.querySelector('.fpitch');if(!p)return;
  p.style.transition=anim?'transform .45s cubic-bezier(.22,.8,.2,1)':'none';p.style.transform=`translate3d(${luX(tm)}px,0,0)`;
  if(tm!==S.luTeam){S.luTeam=tm;clearTimeout(luGo._t);luGo._t=setTimeout(luRefresh,anim?460:0);
    document.querySelectorAll('#live .lut button').forEach(b=>b.classList.toggle('on',b.dataset.lu===tm))}
}
function luSync(){
  const w=document.querySelector('#live .fpwrap');if(!w||w._wired)return;w._wired=1;luGo(S.luTeam,false);
  const p=w.querySelector('.fpitch');let x0,y0,dx=0,lock=null,t0,id=null;
  w.addEventListener('pointerdown',e=>{if(e.button)return;id=e.pointerId;x0=e.clientX;y0=e.clientY;dx=0;lock=null;t0=performance.now();p.style.transition='none'});
  w.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const mx=e.clientX-x0,my=e.clientY-y0;
    if(!lock&&(Math.abs(mx)>6||Math.abs(my)>6)){lock=Math.abs(mx)>Math.abs(my)?'x':'y';if(lock==='x')w.setPointerCapture(id)}
    if(lock!=='x')return;e.preventDefault();dx=mx;const a=luX('nas'),b=luX('okh');let tx=luX(S.luTeam)+dx;
    if(tx>a)tx=a+(tx-a)*.3;if(tx<b)tx=b+(tx-b)*.3;p.style.transform=`translate3d(${tx}px,0,0)`});
  const end=e=>{if(e.pointerId!==id)return;id=null;if(lock!=='x'){p.style.transition='';return}
    const v=dx/Math.max(1,performance.now()-t0),flip=Math.abs(dx)>w.clientWidth*.18||Math.abs(v)>.45;
    const tm=flip?(dx<0?'okh':'nas'):S.luTeam;luGo(tm,true);if(tm===S.luTeam&&!flip)p.style.transform=`translate3d(${luX(tm)}px,0,0)`;
    if(Math.abs(dx)>4){const blk=ce=>{ce.stopPropagation();ce.preventDefault()};document.addEventListener('click',blk,{capture:true,once:true});setTimeout(()=>document.removeEventListener('click',blk,{capture:true}),60)}};
  w.addEventListener('pointerup',end);w.addEventListener('pointercancel',end);
  let acc=0,busy=false;w.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();if(busy)return;acc+=e.deltaX;
    if(Math.abs(acc)>30){luGo(acc>0?'okh':'nas');acc=0;busy=true;setTimeout(()=>busy=false,650)}},{passive:false});
}
function luRefresh(){
  const box=document.querySelector('#live .mcin');if(!box||!box.querySelector('.fpwrap'))return;
  const t=document.createElement('div');t.innerHTML=mcLineup();
  box.querySelectorAll('.lut').forEach((el,i)=>el.innerHTML=t.querySelectorAll('.lut')[i].innerHTML);
  box.querySelector('.luf').innerHTML=t.querySelector('.luf').innerHTML;
  box.querySelectorAll('.lpl').forEach((el,i)=>el.innerHTML=t.querySelectorAll('.lpl')[i].innerHTML);
}
/* Wikimedia Commons photos (img/players, see CREDITS.txt); others keep the silhouette */
/* designed portraits (square, club style) — drop files in img/players-art/<number>.png and list the number here; they replace the Commons photos */
const ART=new Set(['7','10','79','21','3','26','12','2','24','23','20','80','11','17','1','9','5','19']);/* GKs (#24, #1) recoloured to green *//* t05–t16 from the AI portrait grid, assigned as placeholders */
const ART_SVG=new Set([]);/* styled placeholders until real portraits arrive */
const pImg=n=>ART_SVG.has(n)?`img/players-art/${n}.svg`:ART.has(n)?`img/players-art/${n}.png`:`img/players/${n}.jpg`;
const PHOTO=new Set(['24','12','26','3','2','17','11','79','21','7','10','1','5','23','80','20','19']);
function luList(list){
  const tm=S.luTeam,GRP={GK:T('Goalkeepers','حراس المرمى'),DF:T('Defenders','المدافعون'),MF:T('Midfielders','لاعبو الوسط'),FW:T('Forwards','المهاجمون')};let prev='';
  return list.map(([n,p,o,nm])=>{o=o||{};const hd=p!==prev?`<h6 class="bpg">${GRP[p]}</h6>`:'';prev=p;if(o.ftOnly&&S.mcState!=='ft')o={...o,g:0};
    const ph=tm==='nas'&&(PHOTO.has(n)||ART.has(n)||ART_SVG.has(n)),last=nm?SUR(nm):T('Player','لاعب')+' '+n,first=nm?nm.slice(0,nm.length-last.length).trim():'';
    const ev=[o.g?`<span>${BALL} ${o.g}</span>`:'',o.yc?`<span><i class="ycd"></i> ${o.yc}</span>`:'',o.off?`<span class="out">${SUBI} ${o.off[0]}</span>`:'',o.on?`<span class="in">${SUBI} ${o.on[0]}</span>`:''].join('');
    return `${hd}<div class="bp tap" data-pl="${tm}|${n}"><div class="bprow"><div class="ph ${ph?'img':''}">${ph?`<img src="${pImg(n)}" alt="" loading="lazy">`:cut(n,{cls:'avs'})}</div>
      <span class="no num">${n.padStart(2,'0')}</span><b class="nm">${first?`<small>${first}</small>`:''}${last}</b><span class="evi">${ev}</span>${CH('r',16)}</div></div>`}).join('');
}
/* Brugge-style player sheet: hero (photo or big number + crest), events, stat cards */
function luSheet(tm,n){
  const L=LU[tm],pl=[...L.xi,...L.subs].find(x=>x[0]===n);if(!pl)return;let [num,pos,o,nm]=pl;o=o||{};if(o.ftOnly&&S.mcState!=='ft')o={...o,g:0};
  const ph=tm==='nas'&&(PHOTO.has(num)||ART.has(num)||ART_SVG.has(num)),r=k=>(+num*7+k*13)%9,gk=pos==='GK';
  const card=(t,cells)=>`<div class="psc"><h5>${t}</h5><div class="g g${cells.length>3?3:cells.length}">${cells.map(([v,l])=>`<div><b class="num">${v}</b><small>${l}</small></div>`).join('')}</div></div>`;
  const ev=[o.g?`<span>${BALL} ${o.g}</span>`:'',o.yc?`<span><i class="ycd"></i> ${o.yc}</span>`:'',o.off?`<span>${SUBI} ${T('Off','خرج')} ${o.off[0]}</span>`:'',o.on?`<span>${SUBI} ${T('On','دخل')} ${o.on[0]}</span>`:''].join('');
  const html=`<div class="psh-bg" data-pclose></div><div class="psh ${tm}"><div class="grab"></div><button class="x tap" data-pclose>${I('close-circle','','font-size:26px')}</button>
   <div class="phero ${ph?'img':''}">${ph?`<img src="${pImg(num)}" alt="">`:`<b class="num big">${num}</b><img class="cr" src="${tm==='nas'?'img/al-nassr.svg':'img/al-okhdood.svg'}" alt="">`}</div>
   <h3>${nm||T('Player','لاعب')+' #'+num}</h3><small class="ps">${POS[pos]} · #${num} · ${tm==='nas'?T('Al Nassr','النصر'):T('Al-Okhdood','الأخدود')}</small>
   ${ev?`<div class="pev2">${ev}</div>`:''}
   <div class="pcards">
    ${gk?card(T('Goalkeeping','حراسة المرمى'),[[r(1)%5+2,T('Shots faced','تسديدات')],[r(2)%3+1,T('Saves','تصديات')],[tm==='nas'?1:2,T('Goals conceded','أهداف')]]):card(T('Shots','التسديدات'),[[o.g?2:r(1)%3,T('On target','على المرمى')],[r(2)%3,T('Off target','خارج المرمى')]])}
    ${card(T('Fouls','الأخطاء'),[[r(3)%3,T('Committed','ارتكب')],[r(4)%4,T('Suffered','تعرّض')]])}
    ${card(T('Duels','الالتحامات'),[[r(5)%4+1,T('Tackles','افتكاك')],[r(6)%3,T('Aerial','هوائية')],[r(7)%6+2,T('Ground','أرضية')],[r(1)%3,T('Aerial won','هوائية ناجحة')],[r(2)%4+1,T('Ground won','أرضية ناجحة')],[r(3)%4,T('Ground lost','أرضية خاسرة')]])}
    ${card(T('Passes','التمريرات'),[[r(4)*4+12,T('Passes','تمريرات')],[r(4)*4+8,T('Accurate','دقيقة')],[4,T('Inaccurate','غير دقيقة')],[r(5)%4+1,T('Long','طويلة')],[r(6)%3+1,T('Long accurate','طويلة دقيقة')],[r(7)%2,T('Long inaccurate','طويلة غير دقيقة')]])}
   </div></div>`;
  const scr=document.querySelector('#live .scr');scr.querySelectorAll('.psh,.psh-bg').forEach(e=>e.remove());scr.insertAdjacentHTML('beforeend',html);
  requestAnimationFrame(()=>requestAnimationFrame(()=>scr.classList.add('psh-on')));
}
function luSheetClose(){const scr=document.querySelector('#live .scr');if(!scr)return;scr.classList.remove('psh-on');setTimeout(()=>scr.querySelectorAll('.psh,.psh-bg').forEach(e=>e.remove()),320)}
function mcLineup(){
  const L=LU[S.luTeam];
  return `${luSwitch()}<small class="luf">${T('Tactical module','الخطة التكتيكية')}: <bdi dir="ltr">${L.f}</bdi></small>${luPitch()}
  <small class="luh">${T('Starting XI','التشكيلة الأساسية')}</small>${luSwitch()}
  <div class="lpl">${luList(L.xi)}</div>
  ${luSwitch()}<small class="luh">${T('Substitutes','الاحتياط')}</small>
  <div class="lpl">${luList(L.subs)}</div>`;
}
const MCS_=()=>[[T('General','عام'),[[T('Possession','الاستحواذ'),'58%','42%',58,42],[T('Total shots','التسديدات'),14,6],[T('Corners','الركنيات'),5,3],[T('Offsides','التسلل'),2,1]]],
 [T('Shots','التسديدات'),[[T('On target','على المرمى'),7,2],[T('Off target','خارج المرمى'),5,3],[T('Blocked','المصدودة'),2,1]]],
 [T('Passes','التمريرات'),[[T('Passes','التمريرات'),512,344],[T('Pass accuracy','دقة التمرير'),'88%','79%',88,79],[T('Crosses','العرضيات'),18,9]]],
 [T('Defence','الدفاع'),[[T('Tackles','الافتكاك'),14,19],[T('Interceptions','الاعتراضات'),8,11],[T('Clearances','الإبعاد'),12,27]]],
 [T('Fouls','الأخطاء'),[[T('Fouls','الأخطاء'),9,13],[T('Yellow cards','البطاقات الصفراء'),1,2],[T('Red cards','البطاقات الحمراء'),0,0]]]];
function mcStats(){
  if(S.mcState==='pre')return `<div class="fxempty mcpre">${I('chart-2','','font-size:30px;color:var(--t3)')}<b>${T('Stats appear at kick-off','الإحصائيات تظهر مع بداية المباراة')}</b></div>`;
  const p=lvP(),f=p.m>=90?1:Math.max(.08,p.m/94),sc=v=>typeof v==='number'&&f<1?Math.round(v*f):v;
  const ins=p.m>=90?T('Al Nassr won 9 of their 14 shots from inside the box. The left side made 4 of the 6 second-half chances.','النصر سدد ٩ من ١٤ تسديدة من داخل المنطقة، والجهة اليسرى صنعت ٤ من ٦ فرص في الشوط الثاني.'):T('Al Nassr have 58% of the ball. Most attacks are coming down the left.','النصر مستحوذ ٥٨٪، وأغلب الهجمات من الجهة اليسرى.');
  return `<div class="mcins">${I('magic-stick-3','','font-size:18px')}<p><span class="lb2 ai">${T('Match insight','قراءة المباراة')}</span>${ins}</p>${HM()}</div><div class="mcsh"><span>${crest(26)}</span><b>${T('Match stats','إحصائيات المباراة')}</b><span>${oCrest('okh',26)}</span></div>`+MCS_().map(([g,rows])=>`<div class="mcsg"><h4>${g}</h4>${rows.map(([l,a,b,na,nb])=>{a=sc(a);b=sc(b);const x=na??a,y=nb??b;
    return `<div class="mcs"><span class="num ${x>y?'hi':''}">${a}</span><small>${l}</small><span class="num ${y>x?'hi':''}">${b}</span></div>`}).join('')}</div>`).join('');
}
function mcTable(){
  return `<div class="fxcard fxst"><div class="th"><span></span><span>${T('Roshn League','دوري روشن')}</span><b>${T('Pts','ن')}</b><span>${T('P','ل')}</span><span>${T('W','ف')}</span><span>${T('D','ت')}</span><span>${T('L','خ')}</span></div>
   ${TBL.map(([k,p,gd,pts],i)=>{const [w,d,l]=WDL[k];return `<div class="tr ${k==='nas'?'me':''}"><span class="num pos">${i+1}</span><span class="tn">${k==='nas'?crest(24):oCrest(k,24)}<b>${k==='nas'?T('Al Nassr','النصر'):oName(k)}</b></span><b class="num pt">${pts}</b><span class="num">${p}</span><span class="num">${w}</span><span class="num">${d}</span><span class="num">${l}</span></div>`}).join('')}</div>`;
}
const H2H=[{o:'okh',h:0,c:'rsl',r:29,d:[12,4],y:2025,s:[3,0]},{o:'okh',h:1,c:'rsl',r:12,d:[30,11],y:2024,s:[2,1]},{o:'okh',h:0,c:'rsl',r:27,d:[5,4],y:2024,s:[1,1]},{o:'okh',h:1,c:'rsl',r:10,d:[2,11],y:2023,s:[4,0]},{o:'okh',h:0,c:'kc',r:'R16',d:[24,9],y:2023,s:[0,1]}];
function mcVs(){
  const ring=(n,t,l,c)=>`<div class="vr"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="35"/><circle class="pr" cx="40" cy="40" r="35" pathLength="100" style="stroke:${c};stroke-dashoffset:${100-n/t*100}"/></svg><b class="num">${n}</b><small>${l}</small></div>`;
  return `<div class="vsh"><h3>${T('Matches vs Al-Okhdood','المواجهات ضد الأخدود')}</h3><small>${T('All matches since 2023','كل المباريات منذ ٢٠٢٣')}</small></div>
  <div class="vrs">${ring(6,9,T('Wins','فوز'),'var(--y)')}${ring(2,9,T('Draws','تعادل'),'var(--t2)')}${ring(1,9,T('Losses','خسارة'),'#E5484D')}</div>
  ${fxSecHd(T('Last 5 matches','آخر ٥ مباريات'))}<div class="fxcard fxlr">${H2H.map(f=>fxLine(f,1)).join('')}</div>`;
}
function mcBody(){return {live:mcLive,lu:mcLineup,st:mcStats,tb:mcTable,vs:mcVs}[S.mcTab]()}
function matchday(){
  const tab=S.mcTab,st=S.mcState,p=lvP();
  return `${sb()}
  <div class="ah ios ov mcbar"><button class="icbtn tap" data-go="back">${CH('l',20)}</button><div class="hi"><small>${T('Roshn Saudi League · Round 14','دوري روشن · الجولة ١٤')}</small><b class="pt">${T('Match Center','مركز المباراة')}</b></div><button class="icbtn">${I('share')}</button></div>
  <div class="fxhero mchero"><i class="fxh-bg"></i>
    ${st==='pre'?`<div class="fxh-top"><small class="num">${T('TUE','الثلاثاء')} | 23.12 | 20:00</small><small>${T('Al-Awwal Park, Riyadh','الأول بارك، الرياض')}</small></div>
    <div class="fxh-vs"><div class="tm">${crest(58)}<b>${T('Al Nassr','النصر')}</b></div><b class="v">VS</b><div class="tm">${opp(58)}<b>${T('Al-Okhdood','الأخدود')}</b></div></div>
    <div class="fxh-cd">${[['d',T('days','يوم')],['h',T('hrs','ساعة')],['m',T('mins','دقيقة')],['s',T('secs','ثانية')]].map(([k,l])=>`<div data-cd="${k}"><svg viewBox="0 0 62 62"><circle cx="31" cy="31" r="29"/><circle class="pr" cx="31" cy="31" r="29" pathLength="100"/></svg><b class="num" data-v="${fxCd()[k]}"><span>${fxCd()[k]}</span></b><small>${l}</small></div>`).join('')}</div>
    `
    :`<div class="fxh-top">${st==='ft'?`<span class="mcft">${T('Full time','نهاية المباراة')}</span>`:p.ht?`<span class="mcft">${T('Half-time','بين الشوطين')}</span>`:`<span class="tag live">${T('Live '+p.mt.replace("'",'’'),'مباشر '+p.mt.replace("'",'’'))}</span>`}<small>${T('Al-Awwal Park, Riyadh','الأول بارك، الرياض')}</small></div>
    <div class="mcsc"><div class="tm">${crest(64)}</div><b class="num">${p.sc[0]}<i>-</i>${p.sc[1]}</b><div class="tm">${opp(64)}</div></div>
    <div class="mcsr">${['nas','okh'].map(tm=>`<div>${GL().filter(g=>g[2]===tm&&g[0]<=p.m).map(g=>`${g[1]} ${g[0]}’`).join('<br>')}</div>`).join('')}</div>
    ${st==='live'?`<div class="mcpb"><i style="width:${Math.min(100,Math.round(p.m/90*100))}%"></i></div>`:''}
    ${st==='live'&&p.m>0?`<button class="mcmiss tap ${S.lvAudio?'on':''}" data-lvplay="${p.k==='miss'?'miss':'cu'}">${I(S.lvAudio?'pause':'play','','font-size:16px')}${T('What did I miss?','وش فاتني؟')}<small>30s</small></button>`:''}
    ${p.goal?`<div class="mcgoal"><b class="d1">${T('Goal!','قووول!')}</b><span>${p.goal}</span></div>`:''}`}
  </div>
  <div class="mcbody fxsheet"><div class="mctabs">${MC_TABS.map(([k,ic,l])=>{if(k==='live'&&(S.mcState==='ft'||lvP().k==='ft'))l=T('Recap','الملخص');return `<button class="tap ${tab===k?'on':''}" data-mct="${k}" title="${l}">${ic?I(ic,'','font-size:22px'):`<span>${l}</span>`}</button>`}).join('')}</div>
   <div class="mcin">${mcBody()}</div></div>`;
}
function mcUpdate(){
  const live=document.querySelector('#live');const box=live&&live.querySelector('.mcin');if(!box)return;
  box.innerHTML=mcBody();chSheetRefresh();live.querySelectorAll('.mctabs button').forEach(b=>b.classList.toggle('on',b.dataset.mct===S.mcTab));{const ft=S.mcState==='ft'||lvP().k==='ft',lb=ft?T('Recap','الملخص'):T('Live','مباشر'),lt=live.querySelector('.mctabs [data-mct=live]');if(lt){lt.title=lb;const sp=lt.querySelector('span');if(sp)sp.textContent=lb}}luSync();
}

/* ---------- live phase engine: step through the match, update in place (no reload), push banner, side panel ---------- */
let _lvcd=null;
function lvTick(){clearInterval(_lvcd);if(lvP().k!=='mo'||S.lvPick.mo)return;let n=45;_lvcd=setInterval(()=>{const e=document.querySelector('#live [data-lvcd]');if(!e||--n<0)return clearInterval(_lvcd);e.textContent='0:'+String(n).padStart(2,'0')},1000)}
function lvPush(p){const scr=document.querySelector('#live .scr');if(!scr)return;scr.querySelectorAll('.lvpush').forEach(e=>e.remove());
  const el=document.createElement('div');el.className='lvpush';el.innerHTML=`<img src="img/al-nassr.svg" alt=""><div><small><b>${T('Al Nassr','النصر')}</b><span>${T('now','الآن')}</span></small><b>${p.push[0]}</b><span>${p.push[1]}</span></div>`;
  el.onclick=()=>el.classList.add('out');scr.appendChild(el);setTimeout(()=>el.classList.add('out'),4200);setTimeout(()=>el.remove(),4800)}
function lvSet(i,push=true){
  const L=LV();S.lv=Math.max(0,Math.min(L.length-1,i));const p=L[S.lv];if(p.k!=='pre'&&p.k!=='ft')S.lvLive=S.lv;
  S.mcState=p.k==='pre'?'pre':p.k==='ft'?'ft':'live';S.mcTab='live';S.lvAudio=null;S.lvJust=null;S.chSeen={};S.chEnd={};
  const live=$('live');
  if(S.screen!=='matchday'||!live.querySelector('.mchero')){hist.push(S.screen);S.screen='matchday';renderStudio()}
  else{const t=document.createElement('div');t.innerHTML=matchday();live.querySelector('.mchero').replaceWith(t.querySelector('.mchero'));S.chSeen={};mcUpdate();if(!live.querySelector('.chi.pop'))live.querySelector('.scroll').scrollTo({top:0,behavior:RM()?'auto':'smooth'})}
  const h=live.querySelector('.mchero');if(h&&p.goal&&!RM()){h.classList.add('goal-on');setTimeout(()=>h.classList.remove('goal-on'),2600)}
  chSheetClose();if(push)lvPush(p);lvTick();lvCtl();chTick();setTimeout(chFocus,350);
  {const {C,st}=chData(p),f=C.find(c=>st(c)==='now'&&!c.done);if(f)setTimeout(()=>{if(lvP()===undefined)return;chSheet(f.k)},RM()?300:1300)}
}
function lvAutoToggle(){if(S.lvAuto){clearInterval(S.lvAuto);S.lvAuto=null;return lvCtl()}
  if(S.lv>=LV().length-1)S.lv=-1;lvSet(S.lv+1);S.lvAuto=setInterval(()=>{if(S.lv>=LV().length-1){clearInterval(S.lvAuto);S.lvAuto=null;return lvCtl()}lvSet(S.lv+1)},6000);lvCtl()}
function lvCtl(){const box=$('lvctl'),top=$('lvtop');if(!box)return;if(top&&S.screen!=='matchday')top.innerHTML='';
  if(top){const st=S.mcState;top.innerHTML=S.screen==='matchday'?`<div class="mcst">${[['pre',T('Upcoming','القادمة')],['live',T('Live','مباشر')],['ft',T('Full time','انتهت')]].map(([k,l])=>`<button class="tap ${st===k?'on':''} ${k}" data-lvchip="${k}">${l}</button>`).join('')}</div>`:''}
  if(S.screen!=='matchday'){box.innerHTML='';return}
  const L=LV(),R2=ROLE();
  box.innerHTML=`<div class="lvpan"><span class="lb">${T('Live match · '+L.length+' states','المباراة مباشر · '+L.length+' حالات')}</span>
  <h3>${T('What the fan sees, minute by minute','وش يشوف المشجع، دقيقة بدقيقة')}</h3>
  <div class="lvbtns"><button class="tap" data-lvstep="-1" ${S.lv?'':'disabled'}>${CH('l',18)}</button><button class="tap pl" data-lvauto>${I(S.lvAuto?'pause':'play','','font-size:18px')}${S.lvAuto?T('Pause','إيقاف'):T('Play the match','شغّل المباراة')}</button><button class="tap" data-lvstep="1" ${S.lv<L.length-1?'':'disabled'}>${CH('r',18)}</button></div>
  <ol class="lvsteps">${L.map((p,i)=>`<li><button class="tap ${i===S.lv?'on':''} ${i<S.lv?'done':''}" data-lv="${i}"><span class="num t">${p.mt}</span><span class="tx"><b>${p.lb}</b><small>${p.d}</small></span>${p.role?`<em>${I('magic-stick-3','','font-size:12px')}${R2[p.role]}</em>`:''}</button></li>`).join('')}</ol>
  <div class="lvfoot">${HM('lg')}<p>${T('One club AI with one Saudi Arabic voice. It changes role with the match: Guide before kick-off, Narrator and Host during play, Analyst after. Scores and points come from the official feed and back-end rules; the AI only explains.','ذكاء واحد للنادي بصوت سعودي واحد. يتغيّر دوره مع المباراة: مرشد قبل البداية، راوي ومقدّم أثناء اللعب، ومحلل بعدها. النتائج والنقاط من البيانات الرسمية وقواعد النظام، والذكاء يشرح فقط.')}</p></div></div>`;
}

/* ---------- Shop tab (replaces Play for now) ---------- */
const SHOP=()=>[
 {im:'img/kit-home-front.jpg',n:T('Home shirt 26/27','قميص الأرض ٢٦/٢٧'),p:'SAR 399',cat:'kits',tag:T('New','جديد')},
 {im:'img/kit-kids.jpg',n:T('Kids home shirt 26/27','قميص الأطفال ٢٦/٢٧'),p:'SAR 299',cat:'kits kids',tag:T('New','جديد')},
 {im:'img/kit-home-back.jpg',n:T('Name & number print','طباعة الاسم والرقم'),p:'+ SAR 60',cat:'kits'},
 {im:'img/kit-crest.jpg',n:T('Home kit · crest edition','طقم الأرض · نسخة الشعار'),p:'SAR 449',cat:'kits fans'},
];
function shop(){
  const c=S.shCat||'all',cats=[['all',T('All','الكل')],['kits',T('Kits','الأطقم')],['kids',T('Kids','الأطفال')],['fans',T('Fanwear','ملابس المشجعين')],['acc',T('Accessories','إكسسوارات')]];
  return `${sb()}
  <div class="ah ios">${crest(44)}<div class="hi"><small>${T('Official store','المتجر الرسمي')}</small><b class="pt">${T('Shop','المتجر')}</b></div>
   <button class="icbtn"><iconify-icon icon="solar:magnifer-linear" class="ic"></iconify-icon></button><button class="icbtn shbag">${I('bag-4')}<i class="num">0</i></button></div>

  <div class="px"><div class="shhero tap" style="background-image:url(img/kit-home-front.jpg)">
    <span class="tag y">${T('New season','موسم جديد')}</span>
    <div class="shh-tx"><small>${T('Home kit 26/27','طقم الأرض ٢٦/٢٧')}</small><b>${T('Wear the yellow','البس الأصفر')}</b>
    <button class="btn y sm">${T('Shop the kit','تسوّق الطقم')}</button></div>
  </div></div>

  <div class="px"><div class="shmem tap" data-go="member">${I('card','','font-size:26px;color:var(--y)')}<span><b>${T('Members save 10%','الأعضاء يوفرون ١٠٪')}</b><small>${T('Plus 1 point for every SAR 1 you spend','ونقطة لكل ريال تصرفه')}</small></span>${CH('r',18)}</div></div>

  <div class="row shcats" style="margin-top:22px">${cats.map(([k,l])=>`<button class="chip ${c===k?'on':''}" data-shc="${k}">${l}</button>`).join('')}</div>

  <div class="px shgrid">${SHOP().map(p=>`<div class="shp tap" data-cat="${p.cat}" ${c==='all'||p.cat.includes(c)?'':'hidden'}><div class="im" style="background-image:url(${p.im})">${p.tag?`<span class="tag k">${p.tag}</span>`:''}<button class="fav">${I('heart','','font-size:18px')}</button></div><b>${p.n}</b><span class="num">${p.p}</span></div>`).join('')}
    <p class="shempty">${T('More products coming soon','منتجات أكثر قريبًا')}</p></div>

  <div class="px"><div class="shpers">
    <div class="im" style="background-image:url(img/kit-home-back.jpg)"></div>
    <div><small>${T('Personalise','خصّص قميصك')}</small><b>${T('Your name. Your number.','اسمك. رقمك.')}</b><button class="btn o sm">${T('Start','ابدأ')}</button></div>
  </div></div>
  `;
}

const R={home,fixtures,matchday,player,club,challenges,loyalty,member,shop,activity,mychal,board,rewards,howto,scan:()=>tkscan(),stadium:()=>tkstad(),tickets:()=>tkmine(),ticket:()=>tkone()};
const IMM={scan:1,stadium:1};
const NAV=[['home','home-2',T('Home','الرئيسية')],['matches','calendar',T('Matches','المباريات'),'fixtures'],['shop','bag-4',T('Shop','المتجر'),'shop'],['club','shield-star',T('Club','النادي'),'club'],['me','user-circle',T('Me','حسابي'),'member']];
const navOf=k=>(SCREENS.find(s=>s.k===k)||{}).nav;
const bnHome=()=>`<nav class="bn bnh">${NAV.filter(n=>n[0]!=='me').map(([n,i,l,g])=>`<button class=" ${n==='home'?'on':''}" data-go="${g||n}">${I(i)}<span>${l}</span></button>`).join('')}</nav>`; /* home: no Me tab, HUMAIN orb sits beside the bar */
const bn=k=>`<nav class="bn bnh">${NAV.filter(n=>n[0]!=='me').map(([n,i,l,g])=>`<button class=" ${navOf(k)===n?'on':''}" data-go="${g||n}">${I(i)}<span>${l}</span></button>`).join('')}</nav>`; /* 4 tabs on every page; HUMAIN orb sits beside the bar; profile lives in the header avatar */
const DARK_SB={player:1};
function phoneHTML(k,live){
  if(IMM[k])return `<div class="phone ${live?'live':''}"><div class="scr imm imm-${k}">${R[k]()}</div></div>`;
  return `<div class="phone ${live?'live':''}"><div class="scr ${DARK_SB[k]?'dark-sb':''}"><div class="scroll">${R[k]()}</div>${hmFab()}${bn(k)}${live?sheet():''}</div></div>`;
}

/* ---------- predict sheet (gamification moment) ---------- */
function sheet(){
  const a=S.guess[0],b=S.guess[1];
  return `<div class="sheet-bg" data-close></div><div class="sheet psheet"><div class="grab"></div>
   <span class="tag y">${I('target','','font-size:13px')}${T('Matchday Challenge · 1 of 3','تحدي يوم المباراة: ١ من ٣')}</span>
   <h2 class="pt" style="font-size:30px;margin:12px 0 4px;text-transform:uppercase;font-stretch:72%">${T('Predict the score','توقّع النتيجة')}</h2>
   <p class="bd" style="color:var(--t3);font-size:13.5px;margin-bottom:14px">${T('Closes at kick-off · 18,240 fans played','يقفل مع بداية المباراة · ١٨٬٢٤٠ مشجع شاركوا')}</p>
   ${lvWin(true)}
   ${S.lvWinOk?`<button class="btn o full tap" data-close style="margin-top:12px">${T('Done','تم')}</button>`:''}
  </div>`;
}
function sheetRe(){const sc=document.querySelector('#live .scroll'),y=sc?sc.scrollTop:0;renderStudio();const s2=document.querySelector('#live .scroll');if(s2)s2.scrollTop=y;const scr=document.querySelector('#live .scr');if(scr)scr.classList.add('sheet-on')}

/* ---------- screens page ---------- */
const NOTES={
 scan:[[T('A scan, not a form','مسح بدل نموذج'),'Camera opens straight on the Webook QR. Gate, block, row and seat read from the ticket, so nothing to type.','Stadium-scan concept'],
  [T('Reward said up front','المكافأة واضحة'),'“Scan to win +200 pts” under the viewfinder, same promise as the Home card.','Loyalty MVP'],
  [T('Lock-on, then flash','تثبيت ثم وميض'),'Corners snap to the QR, a yellow check confirms, a white flash hands over to the stadium.','Brand motion'],
  [T('Fallback','بديل'),'Enter ticket code for damaged or screenshot tickets.','Webook']],
 stadium:[[T('Turns a scan into a moment','المسح يصير لحظة'),'Al-Awwal Park fills with every Nassr fan who scanned. Your seat glows with a YOU tag. Drag to turn, Find my seat flies to it.','Stadium-scan concept'],
  [T('Shared goal','هدف مشترك'),'Fill meter with milestones. At 90% every ticket holder gets +50 pts; at 100% the club reveals a tifo.','Gamified challenges'],
  [T('Block rivalry','منافسة البلوكات'),'Each block shows how full it is, your block outlined. Invite friends to push it up.','Gamified challenges'],
  [T('Brand, not neon','الهوية بدون نيون'),'Yellow and light-yellow fans with royal-blue flags, away block in grey, dark-green pitch from the line-up. Flat navy cards, no glass.','Brief §1–2'],
  [T('Confirm','للتأكيد'),'Fill % needs live Webook ticket data. Capacity, milestone rewards and the tifo need club sign-off.','Open']],
 home:[[T('Engagement structure','هيكل التفاعل'),'Shortcuts → stories → big story → next match + Predict now → Matchday Challenge → points & streak → short videos → challenges → news → shop.','Bayern · Barça'],
  [T('Something to do above the fold','شيء تسويه أول الشاشة'),'The yellow Predict shortcut, the Predict-now button and the challenge card all lead to the same one-minute game.','Bayern “Predict now”'],
  [T('Match Day Challenge','تحدي يوم المباراة'),'Predict → Quiz → Vote man of the match around every match, shown as 3 steps. Matchday toggle moves it forward.','Barça'],
  [T('Editorial hero','بطاقة رئيسية تحريرية'),'One big story with an oversized score over the natural photo, Juventus-style typography scale.','Juventus · Bayern'],
  [T('Shop stays last','المتجر في الأخير'),'Shop is a single row, as with the engagement clubs (≤6% of home).','Benchmark mix']],
 matchday:[[T('Blue colour-block hero','هيرو أزرق'),'Score at 96px condensed, pitch-stripe texture, match progress bar.','Juventus match page'],[T('One-tap live moment','لحظة بضغطة'),'Yellow card, one tap, no celebration during play. Points land after full time.','AI game rule'],[T('Tabs','التبويبات'),'Live · Line-up · Stats · Table · H2H.','Juventus 5 tabs'],[T('Linked Webook ticket','تذكرة ويبوك'),'Gate, block and seat, QR one tap away.','Al Nassr only']],
 player:[[T('Oversized number','رقم ضخم'),'Shirt number at 420px in royal blue behind the cut-out on a yellow jersey-texture field.','Brief §6'],[T('Stats as graphics','الأرقام كعناصر'),'Four big condensed numbers; the key one on a blue tile.','Brief §3'],[T('Collectible card','بطاقة للجمع'),'Attend 3 matches he plays → card joins your collection.','Gamification'],[T('Ask about #10','اسأل عن #١٠'),'AI entry inside the profile, light-blue magic-stick icon.','AI deck · between matches']],
 club:[[T('1955 as a graphic','١٩٥٥ كعنصر'),'Founding year at 150px on the blue pitch hero.','Brief §3'],[T('Squad as player cards','الفريق كبطاقات'),'Rotating yellow / blue / navy cards keep the grid from looking like a dashboard.','Brief §8'],[T('Trophy cabinet','خزانة البطولات'),'Asymmetric: one tall yellow tile + two navy tiles.','Brief §8'],[T('Placeholders','قيم مؤقتة'),'Title counts and years in [brackets] must be confirmed with the club.','To confirm']],
 challenges:[[T('Campaign hero','حملة'),'Derby Month on blue with progress ring.','Challenges try-out'],[T('Weekly streak','السلسلة'),'Yellow flame tile + day track. One challenge a week keeps it.','Duolingo mechanic'],[T('Pitch | List','ملعب | قائمة'),'Both modes kept from the try-out; switch inside.','Your try-out'],[T('Flat badges','أوسمة مسطحة'),'Shield / hex / medal shapes, Solar icons, no 3D or cartoons.','Brief §7']],
 loyalty:[[T('Points first','النقاط أولاً'),'Available points at 104px, pending shown separately.','Loyalty MVP'],[T('Double-points match','مباراة مضاعفة'),'Blue colour block, links to match-day.','Loyalty MVP'],[T('Member-access rewards','مكافآت حصرية'),'Yellow / blue / navy cards create rhythm.','Brief §2'],[T('One list for the rest','قائمة واحدة'),'Link ticket, My rewards, Earn, History, How it works.','Chipotle / adidas pattern']],
 member:[[T('Member card','بطاقة العضو'),'Yellow jersey-texture card with name in display type and QR.','Brief §6'],[T('Level = matches attended','المستوى = الحضور'),'Al Shams 0–4 · Al Alami 5–9 · Najd Knight 10+, ring progress.','Loyalty simple model'],[T('Perks','المزايا'),'Perk tiles; the next level’s perk is dashed and locked.','Gamification'],[T('Prices not shown','بدون أسعار'),'Paid membership plans need club input.','To confirm']],
};
/* ---------- motion: splash + scroll reveal (live phone only) ---------- */
let _lastRev=null,_io=null;
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
/* every section shows a shimmer skeleton each time it scrolls into view (up or down), then its content */
/* count numbers up from 0 when their section appears */
function countUp(root){
  root.querySelectorAll('.num').forEach(n=>{
    if(n.closest('.fpitch,.lp,.lul,.bp,.psh,.oc-tls,.oc-eras,.oc-era,.oc-mo,.oc-lfacts,.oc-sl,.oc-pitch,.oc-bench,.oc-pph,.oc-lph,.oc-lp,.oc-yw,.oc-yph,.oc-yf,.oc-ytb,.oc-car,.oc-disc,.oc-ach,.oc-pt,.oc-nr,.oc-tsh .yrs,.rk'))return;/* shirt numbers never count up */
    if(n.children.length&&!n.dataset.v)return;
    const v=n.dataset.v||(n.dataset.v=n.textContent.trim());
    const m=v.match(/^([+]?)(\d[\d,]*(?:\.\d+)?)(k|%)?$/);if(!m)return;if(/^0\d/.test(m[2]))return;
    const target=parseFloat(m[2].replace(/,/g,'')),dec=(m[2].split('.')[1]||'').length,comma=m[2].includes(',');
    const t0=performance.now(),D=target>99?1100:800;
    const fmt=x=>{let s=dec?x.toFixed(dec):Math.round(x).toString();if(comma)s=Number(s).toLocaleString('en-US');return m[1]+s+(m[3]||'')};
    const step=()=>{const p=Math.min(1,(performance.now()-t0)/D),e=1-Math.pow(1-p,3);n.textContent=fmt(target*e);if(p<1)n._c=setTimeout(step,16);else n.textContent=v};
    clearTimeout(n._c);n.textContent=fmt(0);n._c=setTimeout(step,16);
  });
}
/* hover a number (or its card) to replay the count */
document.addEventListener('mouseover',e=>{
  if(!e.target.closest||!e.target.closest('#live'))return;
  const host=e.target.closest('.ps2>div,.mc2 li,.card,.pcard,.chc,.psx>div,.psz>div,.nmc,.mdx,.mdz,.tix');
  const tgt=host||(e.target.classList&&e.target.classList.contains('num')?e.target:null);if(!tgt)return;
  if(tgt._hov)return;tgt._hov=1;if(e.relatedTarget&&tgt.contains(e.relatedTarget))return;
  countUp(tgt.classList.contains('num')?tgt.parentNode:tgt);
});
document.addEventListener('mouseout',e=>{const h=e.target.closest&&e.target.closest('.ps2>div,.mc2 li,.card,.pcard,.chc,.psx>div,.psz>div,.nmc,.mdx,.mdz,.tix');if(h&&!(e.relatedTarget&&h.contains(e.relatedTarget)))h._hov=0});
let _tio=null;
function initScans(scope,live){
  if(!window.TicketScan)return;
  document.querySelectorAll(scope+' .tsc').forEach(el=>{
    const ts=TicketScan.build(el);
    if(!live){ts.frame(4.6);return}
    if(_tio)_tio.disconnect();
    const sc=document.querySelector('#live .scroll');
    const anim=el.querySelector('.tsc-anim'),blk=el.closest('.rv');
    // start only once the ticket is mostly on screen AND its section has finished its skeleton reveal
    const start=()=>{clearTimeout(el._wt);if(blk&&!blk.classList.contains('in')){el._wt=setTimeout(start,120);return}el._wt=setTimeout(()=>{el._playing=1;ts.play()},250)};
    _tio=new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>=.8){if(!el._playing&&!el._wt)start()}else if(!e.isIntersecting||e.intersectionRatio<.3){clearTimeout(el._wt);el._wt=null;if(el._playing){el._playing=0;ts.reset()}}}),{root:sc,threshold:[0,.3,.8]});
    _tio.observe(anim);
  });
}
function motion(){
  const sc=document.querySelector('#live .scroll');if(!sc)return;
  const fresh=_lastRev!==S.screen+S.lang;_lastRev=S.screen+S.lang;
  const blocks=[...sc.children].filter(el=>!el.matches('.sb,.ah,.bar,nav,.sheet,.sheet-bg,.lybg,.tiers,.tdots')&&el.childElementCount>0);
  if(_io)_io.disconnect();
  if(RM()){blocks.forEach(b=>b.classList.add('in'));return}
  blocks.forEach(b=>{
    if(!b.querySelector(':scope>.skel')){b.classList.add('skh');b.insertAdjacentHTML('beforeend','<i class="skel"></i>')}
    if(b.classList.contains('row'))[...b.children].forEach((c,i)=>{if(c.classList.contains('skel'))return;c.classList.add('skh');c.style.setProperty('--d',(i*80)+'ms');if(!c.querySelector(':scope>.skel'))c.insertAdjacentHTML('beforeend','<i class="skel"></i>')});
    b.classList.add('rv');b.classList.add(fresh?'ld':'in');
  });
  _io=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;
    if(e.isIntersecting){if(el.classList.contains('in')||el._t)return;el.classList.add('ld');el._t=setTimeout(()=>{el.classList.remove('ld');el.classList.add('in');el._t=null;countUp(el)},560)}
    else{clearTimeout(el._t);el._t=null;el.classList.remove('in');el.classList.add('ld')}
  }),{root:sc,threshold:0});
  blocks.forEach(b=>_io.observe(b));
}
/* every screen: back button stays fixed while the page scrolls */
function backPin(){const scr=document.querySelector('#live .scr'),sc=scr&&scr.querySelector(':scope>.scroll');if(!sc)return;
  scr.querySelectorAll(':scope>.bk-pin').forEach(e=>e.remove());
  const b=sc.querySelector('[data-go=back]');if(!b)return;
  for(let p=b.parentElement;p&&p!==sc;p=p.parentElement){const ps=getComputedStyle(p).position;if(ps==='sticky'||ps==='fixed')return}
  const hd=b.closest('.bar,.oc-bar');if(hd&&hd.parentElement===sc){hd.classList.add('hd-stk');const s0=sc.querySelector(':scope>.sb');if(s0)s0.classList.add('sb-stk');return} /* whole header (arrow + title) sticks */
  let top=0,left=0,el=b;while(el&&el!==sc){top+=el.offsetTop;left+=el.offsetLeft;el=el.offsetParent}
  if(el!==sc)return;
  /* photo pages: the action button on the other side of the arrow (share/search) stays fixed too */
  const rb=[...b.parentElement.querySelectorAll(':scope>button,:scope>a')].filter(x=>x!==b&&x.offsetWidth).pop();
  if(rb){let t2=0,l2=0,e2=rb;while(e2&&e2!==sc){t2+=e2.offsetTop;l2+=e2.offsetLeft;e2=e2.offsetParent}
   if(e2===sc){const p2=document.createElement('span');p2.style.cssText=`display:inline-block;flex:none;width:${rb.offsetWidth}px;height:${rb.offsetHeight}px`;rb.replaceWith(p2);rb.classList.add('bk-pin');rb.style.top=t2+'px';rb.style.left=l2+'px';scr.appendChild(rb)}}
  const ph=document.createElement('span');ph.style.cssText=`display:inline-block;flex:none;width:${b.offsetWidth}px;height:${b.offsetHeight}px`;b.replaceWith(ph);
  b.classList.add('bk-pin');b.style.top=top+'px';b.style.left=left+'px';scr.appendChild(b);
  /* photo pages: collapsed glass header with the page title appears once the photo scrolls away */
  let hero=ph;while(hero&&hero.parentElement!==sc)hero=hero.parentElement;
  const tt=hero&&(hero.querySelector('h1,h2,.d1')||sc.querySelector(':scope h1,:scope h2.d1'));scr.querySelectorAll(':scope>.hero-hd').forEach(e=>e.remove());
  if(hero&&tt){const hh=document.createElement('div');hh.className='hero-hd';const tc=tt.cloneNode(true);tc.querySelectorAll('br').forEach(x=>x.replaceWith(' '));tc.querySelectorAll('*').forEach(x=>x.append(' '));hh.innerHTML=`${sb()}<b>${tc.textContent.replace(/\s+/g,' ').trim()}</b>`;hh._lim=()=>hero.offsetHeight-150;scr.insertBefore(hh,b);
   /* short pages: add room so the photo can scroll fully away under the header */
   const need=hero.offsetHeight-104-(sc.scrollHeight-sc.clientHeight);if(need>0){const sp=document.createElement('div');sp.style.height=need+'px';sp.className='hero-sp';sc.appendChild(sp)}}}
function renderStudio(){
  $('slist').innerHTML=SCREENS.filter(s=>!s.hide).map((s,i)=>`<button class="${S.screen===s.k?'on':''}" data-s="${s.k}"><b>${String(i+1).padStart(2,'0')}</b>${s.n}</button>`).join('')+
   `<div class="panel" style="margin-top:12px;padding:16px"><span class="lb">${T('Home state','حالة الرئيسية')}</span><div class="seg" style="margin-top:10px;display:flex"><button class="${S.md?'':'on'}" data-md="0" style="flex:1">${T('Normal day','يوم عادي')}</button><button class="${S.md?'on':''}" data-md="1" style="flex:1">${T('Match day','يوم مباراة')}</button></div></div>`;
  if(S.screen!==window._lyPrev){window._lyReady=0;window._lyP=null}window._lyPrev=S.screen; /* tier skeleton only when the screen is newly opened */
  $('live').innerHTML=phoneHTML(S.screen,1);
  motion();
  initScans('#live',true);
  fxCompSync();luSync();lvCtl();lvTick();
  if(window.stxSync)stxSync();
  if(window.ocPin)ocPin();
  backPin();
  const n=NOTES[S.screen]||NOTES.home;
  $('notes').innerHTML=`<div class="panel"><h4>${I('document-text','','color:var(--y)')}${T('What changed and why','وش تغيّر وليش')}</h4><ul>${n.map(([b,t,s],i)=>`<li><span class="n">${i+1}</span><span><b>${b}.</b> ${t} <span class="src">${s}</span></span></li>`).join('')}</ul></div>
  <div class="panel"><h4>${I('info-circle','','color:var(--y)')}${T('Placeholders','قيم مؤقتة')}</h4><p class="bd" style="font-size:13px;color:var(--t2)">${T('Player art is a flat cut-out placeholder; swap in official club photography. Players are shown by shirt number only on the profile and squad. Numbers, points and titles are placeholders to confirm with the club. Hero video: Thmanyah Sports. Short videos and stories: official @AlNassrSaudi YouTube Shorts. Shop: 26/27 home shirt product photos (prices are placeholders).','صور اللاعبين مؤقتة. الأرقام والنقاط والبطولات مؤقتة وتحتاج تأكيد من النادي.')}</p></div>`;
}
function fxCompSync(){
  const c=document.querySelector('#live .fxcomp');if(!c)return;const gc=c.dataset.k==='gc';
  const ctr=el=>{const a=el.getBoundingClientRect(),b=c.getBoundingClientRect();return a.left+a.width/2-(b.left+b.width/2)};
  const on=c.querySelector('.on');if(on)c.scrollLeft+=ctr(on);
  let t;c.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{
    let best=null,d=1e9;c.querySelectorAll('.fxci').forEach(b=>{const x=Math.abs(ctr(b));if(x<d){d=x;best=b}});
    if(!best)return;
    if(gc){if(best.dataset.gc!==S.gcTab){S.gcTab=best.dataset.gc;S.gcMore={};gcUpdate()}}
    else if(best.dataset.fc!==S.fxComp){S.fxComp=best.dataset.fc;S.fxMore={};fxUpdate()}
  },160)},{passive:true});
}
function fxUpdate(){
  const live=document.querySelector('#live');if(!live||!live.querySelector('.fxbody'))return;
  const t=document.createElement('div');t.innerHTML=fixtures();
  const body=live.querySelector('.fxbody'),sk=body.querySelector(':scope>.skel');
  body.innerHTML=t.querySelector('.fxbody').innerHTML;if(sk)body.appendChild(sk);body.classList.add('noanim');
  live.querySelectorAll('.fxci').forEach(b=>b.classList.toggle('on',b.dataset.fc===S.fxComp));
  const ob=live.querySelector('.ah [data-fv]'),nb=t.querySelector('.ah [data-fv]');
  if(ob&&nb)ob.outerHTML=nb.outerHTML;else if(ob)ob.remove();else if(nb)live.querySelector('.ah .icbtn').insertAdjacentHTML('beforebegin',nb.outerHTML);
}
function renderGallery(){setTimeout(()=>initScans('#gal',false),0);$('gal').innerHTML=SCREENS.filter(s=>!s.nogal).map((s,i)=>`<div class="g"><div class="cap"><b>${String(i+1).padStart(2,'0')}</b>${s.n}</div><div class="mini" data-s="${s.k}" style="cursor:pointer">${phoneHTML(s.k)}</div></div>`).join('')}

/* ---------- design system ---------- */
const mix=(a,b,t)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
function renderDS(){
  const P=[['Midnight Navy','#080D20','#fff'],['Deep Navy','#111A33','#fff'],['Elevated Navy','#1C2948','#fff'],['Royal Blue','#1746C7','#fff'],['Signature Yellow','#FFDF00','#080D20']];
  const SUP=[['Primary text','#FFFFFF'],['Secondary text','#B6C4E0'],['Muted text','#8998B5'],['Borders','#293654'],['Light Yellow','#FFF3A0'],['Light Blue','#5279E8']];
  const shades=c=>[.75,.5,.25,0,-.25,-.5,-.7].map(t=>`<i style="background:${t>=0?mix(c,'#ffffff',t):mix(c,'#000000',-t)}"></i>`).join('');
  const ICONS=[['home-2','Home'],['calendar','Matches'],['gamepad','Play',1],['shield-star','Club'],['user-circle','Me'],['ticket','Tickets',1],['target','Predict'],['cup-star','Challenge'],['fire','Streak',1],['star','Points'],['gift','Rewards'],['medal-ribbons-star','Badges'],['crown-star','Level',1],['card','Membership'],['qr-code','QR'],['bag-4','Shop'],['play-circle','Video'],['chart-2','Stats'],['football','Goal'],['whistle','Kick-off'],['cup-first','Titles',1],['history','History'],['buildings-2','Stadium'],['magic-stick-3','AI']];
  const sec=(k,t,p,b)=>`<section class="sec"><header><span class="k">${k}</span><h2>${t}</h2><p>${p}</p></header>${b}</section>`;
  $('ds').innerHTML=`
  <div class="intro"><h1 class="d1">${T('Modern<br>athletic <em>performance</em>','أداء<br><em>رياضي</em> حديث')}</h1>
   <div><p>${T('A dark-first Al Nassr system: layered navy, royal blue and a loud signature yellow. Heavy condensed Archivo, bulky Solar bold icons, soft 14–28px corners. Juventus’ editorial discipline, Al Nassr’s energy.','نظام تصميم داكن للنصر: كحلي متدرج، أزرق ملكي وأصفر مميز.')}</p>
   <div class="pills"><span class="pill">Archivo Variable</span><span class="pill">Alexandria · Arabic</span><span class="pill">Solar Bold</span><span class="pill">${T('Dark-first','داكن أولاً')}</span><span class="pill">RTL</span></div></div></div>

  ${sec('01',T('Colour','الألوان'),T('Five primaries with tonal shades. Yellow is the identity: CTAs, selected nav, points, progress, achievements.','خمسة ألوان أساسية مع درجاتها.'),
   `<div class="grid" style="grid-template-columns:repeat(5,1fr)">${P.map(([n,c,f])=>`<div class="sw"><div class="main" style="background:${c};color:${f}"><b>${n}</b><span>${c}</span></div><div class="shades">${shades(c)}</div></div>`).join('')}</div>
    <div class="sup">${SUP.map(([n,c])=>`<div><i style="background:${c}"></i><p><b>${n}</b>${c}</p></div>`).join('')}</div>
    <div class="grid g3" style="margin-top:16px">
     <div class="panel" style="background:var(--y);color:var(--ink);border-color:var(--y)"><span class="lb" style="color:rgba(8,13,32,.6)">${T('Yellow card','بطاقة صفراء')}</span><div class="num" style="font-size:72px;margin-top:10px">+200</div><b>${T('Ink text on yellow, always','نص داكن على الأصفر')}</b></div>
     <div class="panel tex-grain" style="background:var(--blue);border-color:var(--blue)"><span class="lb" style="color:var(--yl)">${T('Blue card','بطاقة زرقاء')}</span><div class="num" style="font-size:72px;margin-top:10px;color:var(--y)">2,350</div><b>${T('Yellow numbers on royal blue','أرقام صفراء على أزرق')}</b></div>
     <div class="panel"><span class="lb">${T('Rhythm','الإيقاع')}</span><div style="display:flex;gap:6px;margin-top:14px;height:72px">${['var(--n1)','var(--y)','var(--n1)','var(--blue)','var(--n1)','var(--n1)','var(--y)'].map(c=>`<i style="flex:1;border-radius:10px;background:${c};border:1px solid var(--bd)"></i>`).join('')}</div><b style="display:block;margin-top:12px;font-size:14px">${T('Roughly 1 colour card per 2–3 navy cards','بطاقة ملونة لكل ٢–٣ بطاقات كحلية')}</b></div>
    </div>`)}

  ${sec('02',T('Typography','الخطوط'),T('Archivo Variable for Latin (width axis 62–125). Alexandria Black for Arabic at the same visual weight.','أرشيفو للإنجليزي، الكسندريا للعربي.'),
   `<div class="grid" style="grid-template-columns:1.6fr 1fr"><div class="panel">
    ${[['Display','900 · width 66% · 72/0.86','d1',72,T('Derby month','شهر الديربي')],['Page title','900 · width 84% · 34','pt',34,T('Match Center','مركز المباراة')],['Section title','800 · width 94% · 22','st',22,T('Latest news','آخر الأخبار')],['Score / stat','900 · width 62% · 96','num',96,'2–1 · 12'],['Body','450 · width 100% · 15/1.45','bd',15,T('Points land after full time if you’re right. Quiz opens 24 hours before kick-off.','تنضاف النقاط بعد نهاية المباراة إذا صح توقعك.')],['Button','700 · 15','',15,'<span class="btn y sm">Lock my guess</span>'],['Label','700 · 11 · caps +8%','lb',11,T('Roshn Saudi League · R14','دوري روشن · الجولة ١٤')]]
     .map(([n,m,c,s,x])=>`<div class="typerow"><div class="meta"><b>${n}</b>${m}</div><div class="${c}" style="font-size:${s}px">${x}</div></div>`).join('')}</div>
    <div class="panel" dir="rtl" style="font-family:var(--fa)"><h4 style="font-family:var(--fa)">العربية · Alexandria</h4>
     <div style="font-weight:900;font-size:58px;line-height:1">شهر الديربي</div>
     <div style="font-weight:800;font-size:30px;margin-top:14px">مركز المباراة</div>
     <div style="font-weight:900;font-size:80px;line-height:1;margin-top:10px;color:var(--y)">٢–١</div>
     <p style="font-weight:400;font-size:15px;line-height:1.7;color:var(--t2);margin-top:12px">تنضاف النقاط بعد نهاية المباراة إذا صح توقعك. الاختبار يفتح قبل المباراة بـ٢٤ ساعة.</p>
     <div style="font-family:Changa;font-weight:800;font-size:34px;margin-top:16px">تحدي يوم المباراة <small style="font-size:12px;color:var(--t3);font-weight:500">Changa ExtraBold</small></div>
    </div></div>`)}

  ${sec('03',T('Iconography','الأيقونات'),T('Solar Bold only. 22–30px, currentColor, yellow when selected or rewarding.','أيقونات سولار المزدوجة فقط.'),
   `<div class="icgrid">${ICONS.map(([i,l,y])=>`<div class="${y?'y':''}">${I(i)}${l}</div>`).join('')}</div>`)}

  ${sec('04',T('Buttons & states','الأزرار والحالات'),T('52px height, 15px radius, weight 700. Pressed = darker + 97% scale.','ارتفاع ٥٢، زوايا ١٥.'),
   `<div class="panel"><div class="states"><span></span><span class="h">Default</span><span class="h">Hover</span><span class="h">Pressed</span><span class="h">Disabled / loading</span>
    <span class="h">Primary</span><button class="btn y">${I('target')}Predict now</button><button class="btn y" style="background:#FFE733">${I('target')}Predict now</button><button class="btn y press">${I('target')}Predict now</button><button class="btn y"><span class="spin"></span>Locking…</button>
    <span class="h">Secondary</span><button class="btn b">Match Center</button><button class="btn b" style="background:#2253D6">Match Center</button><button class="btn b press">Match Center</button><button class="btn dis">Match Center</button>
    <span class="h">Outline</span><button class="btn o">${I('ticket')}Buy tickets</button><button class="btn o" style="border-color:var(--t3)">${I('ticket')}Buy tickets</button><button class="btn o press">${I('ticket')}Buy tickets</button><button class="btn o dis">${I('ticket')}Sold out</button>
    <span class="h">On yellow</span><span style="background:var(--y);border-radius:16px;padding:8px;grid-column:span 4;display:flex;gap:8px"><button class="btn k">Start · +50</button><button class="btn k sm">${I('qr-code')}Show QR</button></span>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:20px;align-items:center"><span class="chip on">Live</span><span class="chip">Line-up</span><span class="chip">Stats</span><span class="chip">${I('fire')}Streak</span><div class="input" style="width:240px">${I('magic-stick-3','','color:var(--bl)')}Ask about the club…</div><div class="input focus" style="width:200px">Sara|</div></div></div>`)}

  ${sec('05',T('Cards','البطاقات'),T('Hero 24 · standard 20 · small 16. Layered surfaces and 1px borders, no shadows.','بطاقات بطبقات وحدود بدون ظلال.'),
   `<div class="grid g4">
    <div class="tex-grain" style="background:var(--blue);border-radius:24px;padding:18px;min-height:220px;display:flex;flex-direction:column;position:relative;overflow:hidden"><span class="lb" style="color:var(--yl)">Hero · 24</span><div class="num" style="font-size:120px;color:var(--y);position:absolute;right:-6px;bottom:-14px">5–3</div><h3 class="d1" style="font-size:40px;margin-top:auto;position:relative">Eight<br>goals.</h3></div>
    <div class="card" style="padding:18px;min-height:220px;display:flex;flex-direction:column;gap:10px"><span class="lb">Standard · 20</span><b class="st" style="font-size:20px">Watch 3 full matches</b><div class="pb n"><i style="width:33%"></i></div><span class="num" style="font-size:36px;color:var(--y);margin-top:auto">+100</span></div>
    <div class="tex-jersey" style="background-color:var(--y);color:var(--ink);border-radius:20px;padding:18px;min-height:220px;display:flex;flex-direction:column"><span class="lb" style="color:rgba(8,13,32,.6)">Promo · yellow</span>${I('football','','font-size:40px;margin-top:14px')}<b class="st" style="font-size:20px;margin-top:auto">Signed match ball</b><span class="num" style="font-size:36px">2,000 pts</span></div>
    <div style="display:flex;flex-direction:column;gap:10px"><div class="card" style="border-radius:16px;padding:14px;display:flex;gap:10px;align-items:center"><div class="ico" style="width:40px;height:40px;border-radius:13px;background:var(--n2);display:flex;align-items:center;justify-content:center">${I('ticket','','color:var(--y)')}</div><b style="font-size:14px">Small · 16</b></div><div class="card" style="border-radius:16px;padding:14px;display:flex;gap:10px;align-items:center"><div style="width:40px;height:40px;border-radius:13px;background:var(--y);display:flex;align-items:center;justify-content:center;color:var(--ink)">${I('fire')}</div><b style="font-size:14px">4-week streak</b></div><div style="background:var(--n1);border:1px solid var(--bd);border-radius:28px 28px 0 0;padding:14px;flex:1"><div style="width:36px;height:4px;border-radius:2px;background:var(--bd);margin:0 auto 10px"></div><b style="font-size:13px">Bottom sheet · 28</b></div></div>
   </div>`)}

  ${sec('06',T('Navigation','التنقل'),T('Floating rounded bar, bulky icons, yellow Play button in the centre.','شريط سفلي دائري بأيقونات كبيرة.'),
   `<div class="grid g2"><div class="panel" style="position:relative;height:150px;padding:0;overflow:hidden">${bn('home').replace('class="bn"','class="bn" style="position:absolute;bottom:22px"')}</div>
    <div class="panel" style="position:relative;height:150px;padding:0;overflow:hidden">${bn('club').replace('class="bn"','class="bn" style="position:absolute;bottom:22px"')}</div></div>`)}

  ${sec('07',T('Progress','التقدم'),T('Rounded bars, rings and segmented streaks. Yellow fill on navy or blue tracks.','أشرطة وحلقات تقدم دائرية.'),
   `<div class="grid g4">
    <div class="panel"><h4>Bar</h4><div class="pb n" style="height:12px"><i style="width:78%"></i></div><div style="display:flex;justify-content:space-between;margin-top:8px;font-size:12px;font-weight:700;color:var(--t2)"><span>2,350</span><span>3,000</span></div><div class="pb" style="height:12px;margin-top:16px;background:var(--blue)"><i style="width:40%"></i></div></div>
    <div class="panel" style="display:flex;flex-direction:column;align-items:center"><h4 style="align-self:stretch">Ring</h4>${ring(.6,110,'#FFDF00','#1C2948',12,'<b class="num" style="font-size:40px">6</b><small style="font-size:10px;font-weight:800;color:var(--t3)">OF 10</small>')}</div>
    <div class="panel"><h4>Streak</h4><div class="wk">${[1,1,1,1,0,0,0].map(o=>`<i class="${o?'on':''}" style="height:30px"></i>`).join('')}</div><div class="num" style="font-size:48px;color:var(--y);margin-top:14px;display:flex;align-items:center;gap:6px">${I('fire','','font-size:36px')}4 weeks</div></div>
    <div class="panel"><h4>Steps</h4><div style="background:var(--y);border-radius:16px;padding:8px;color:var(--ink)"><div class="steps" style="margin:0"><div class="done">${I('check-circle')}Predict</div><div class="cur">${I('question-circle')}Quiz</div><div class="lock">${I('lock-keyhole')}Vote</div></div></div></div>
   </div>`)}

  ${sec('08',T('Achievement badges','الأوسمة'),T('Flat, bold, collectible. Shield, hex and medal shapes; lock state at 35%.','أوسمة مسطحة وجريئة.'),
   `<div class="panel" style="display:flex;flex-wrap:wrap;gap:28px;justify-content:space-around">
    ${badge('shield','#FFDF00','#080D20','target','Predictor','10 correct guesses')}
    ${badge('hex','#1746C7','#FFDF00','fire','On fire','4-week streak')}
    ${badge('round','#FFF3A0','#080D20','','Matchday','5 matches',{num:'5',rib:'#1746C7'})}
    ${badge('shield','#1746C7','#fff','cup-first','Champion','Season finale')}
    ${badge('hex','#FFDF00','#080D20','users-group-rounded','Squad goals','3 friends joined')}
    ${badge('round','#1C2948','#FFDF00','','Centurion','100 challenges',{num:'100',rib:'#FFDF00'})}
    ${badge('shield','#1C2948','#B6C4E0','flag','Derby day','Attend a derby',{lock:1})}
   </div>`)}

  ${sec('09',T('Player & match cards','بطاقات اللاعب والمباراة'),T('Oversized shirt numbers behind cut-outs; yellow, blue and navy variants.','أرقام ضخمة خلف صور اللاعبين.'),
   `<div class="grid" style="grid-template-columns:repeat(3,200px) 1fr;align-items:start">${[['10','y','Forward'],['7','b','Winger'],['1','n','Goalkeeper']].map(([n,c,p])=>`<div class="pcard ${c} tex-jersey ${c==='y'?'':'lt'}" style="height:260px"><span class="num big" style="font-size:190px">${n}</span>${cut(n,{body:'#080D20',kit:c==='y'?'#1746C7':'#080D20',nc:'#FFDF00'})}<div class="nm"><b class="num" style="font-size:30px">#${n}</b><small>${p}</small></div></div>`).join('')}
    <div class="mc" style="margin:0"><div class="mtop"><span class="lb">Roshn Saudi League · R14</span><span class="tag live">Live 67’</span></div><div class="teams"><div class="team">${crest(56)}Al Nassr</div><div class="num score">2<span>:</span>1</div><div class="team">${opp(56)}Al-Okhdood</div></div><div class="meta">⚽ #7 12’ · #10 54’ — ⚽ 38’</div><div class="acts"><button class="btn y">Match Center</button><button class="btn o">Line-up</button></div></div></div>`)}

  ${sec('10',T('Photography & texture','الصور والملمس'),T('Natural photo crops, cut-outs over numbers, jersey mesh, tonal pitch stripes, subtle grain, colour blocking. Textures only inside featured cards.','قص الصور، الأرقام خلف اللاعبين، ملمس القميص، خطوط الملعب.'),
   `<div class="grid g3">${[
    ['Natural crop',`<div style="position:absolute;inset:0;background:url(${shImg('TUVBhLFPVv4')}) center 30%/cover"></div>`],
    ['Cut-out over number',`<div style="position:absolute;inset:0;background:var(--y)"></div><div class="num" style="position:absolute;inset:0;display:flex;justify-content:center;font-size:260px;color:var(--blue);line-height:.9">10</div>${cut('10',{body:'#080D20',kit:'#080D20'}).replace('<svg','<svg style="position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:70%"')}`],
    ['Jersey mesh','<div class="tex-jersey" style="position:absolute;inset:0;background-color:var(--y)"></div>'],
    ['Tonal pitch','<div class="tex-pitch" style="position:absolute;inset:0;background-color:var(--blue)"></div><svg style="position:absolute;inset:0;width:100%;height:100%" viewBox="0 0 300 200" preserveAspectRatio="none"><g fill="none" stroke="rgba(255,255,255,.12)" stroke-width="2"><rect x="10" y="10" width="280" height="180"/><line x1="150" y1="10" x2="150" y2="190"/><circle cx="150" cy="100" r="30"/></g></svg>'],
    ['Grain','<div class="tex-grain" style="position:absolute;inset:0;background:var(--n2)"></div>'],
    ['Colour blocking','<div style="position:absolute;inset:0;display:grid;grid-template-columns:1.4fr 1fr"><div style="background:var(--blue)"></div><div style="background:var(--y)"></div></div><div class="d1" style="position:absolute;left:16px;bottom:44px;font-size:54px;color:#fff">Nassr</div>']]
    .map(([l,b])=>`<div style="position:relative;height:210px;border-radius:20px;overflow:hidden;border:1px solid var(--bd)">${b}<span class="tag k" style="position:absolute;left:12px;bottom:12px">${l}</span></div>`).join('')}</div>`)}
  `;
}

/* ---------- wiring ---------- */
let hist=[];
function go(k){
  if(k==='back'){S.screen=hist.pop()||'home';return renderStudio()}
  if(k==='sheet'){document.querySelector('#live .scr').classList.add('sheet-on');return}
  const map={matches:'fixtures',play:'challenges',me:'member'};k=map[k]||k;
  if(!R[k]||k===S.screen)return;
  hist.push(S.screen);S.screen=k;renderStudio();
  const _sc=document.querySelector('#live .scroll');if(_sc)_sc.scrollTop=0;
}
function setTheme(t){document.documentElement.dataset.theme=t;document.querySelectorAll('[data-theme-set]').forEach(b=>b.classList.toggle('on',b.dataset.themeSet===t));try{localStorage.setItem('nassrTheme',t)}catch(e){}}
try{setTheme(localStorage.getItem('nassrTheme')||'dark')}catch(e){setTheme('dark')}
document.addEventListener('click',e=>{const th=e.target.closest&&e.target.closest('[data-theme-set]');if(th){setTheme(th.dataset.themeSet);return}});
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-go],[data-s],[data-md],[data-v],[data-lang],[data-g],[data-lock],[data-close],[data-moment],[data-ct],[data-chm],[data-more],[data-fc],[data-mct],[data-lu],[data-pl],[data-pclose],[data-gc],[data-gmore],[data-gvote],[data-fv],[data-fsync],[data-lv],[data-lvstep],[data-lvauto],[data-lvp],[data-lvplay],[data-lvchip],[data-cho],[data-pott],[data-anplay],[data-ansing],[data-chx],[data-lvw],[data-lvwok],[data-lvg],[data-lvlock],[data-shc],[data-lyt],[data-acf],[data-mcf],[data-lbt],[data-mcv],.tabs .chip');
  if(!t)return;
  const inLive=!!t.closest('#live');
  if(t.dataset.v){S.view=t.dataset.v;return view()}
  if(t.dataset.lang){S.lang=t.dataset.lang;document.documentElement.dir=S.lang==='ar'?'rtl':'ltr';document.documentElement.lang=S.lang;return all()}
  if(t.dataset.s){hist.push(S.screen);S.screen=t.dataset.s;if(S.view!=='screens'){S.view='screens';view()}renderStudio();scrollTo({top:0,behavior:'smooth'});return}
  if(t.dataset.md){S.md=t.dataset.md==='1';S.screen='home';renderStudio();renderGallery();return}
  if(t.dataset.lvchip){if(S.lvAuto){clearInterval(S.lvAuto);S.lvAuto=null}const k=t.dataset.lvchip;lvSet(k==='pre'?0:k==='ft'?LV().length-1:S.lvLive);return}
  if(t.dataset.lv){if(S.lvAuto){clearInterval(S.lvAuto);S.lvAuto=null}lvSet(+t.dataset.lv);return}
  if(t.dataset.lvstep){if(S.lvAuto){clearInterval(S.lvAuto);S.lvAuto=null}lvSet(S.lv+ +t.dataset.lvstep);return}
  if(t.dataset.lvauto!==undefined){lvAutoToggle();return}
  if(!inLive)return;
  if(t.dataset.ansing!==undefined){if(_an.sing)anSingFinish();else{if(_an.t>=ANTHEM_LEN-1)_an.t=0;anSingStart()}return}
  if(t.dataset.anplay!==undefined){anToggle();return}
  if(t.dataset.pott){S.potT=t.dataset.pott;chSheetRefresh();return}
  if(t.dataset.cho){chSheet(t.dataset.cho);return}
  if(t.dataset.chx!==undefined){chSheetClose();const qi=S.qCelePend;S.qCelePend=null;if(qi!=null)setTimeout(()=>qCele(document.querySelector('#live .scr'),qi),380);else if(S.lvJust)setTimeout(chFocus,420);return}
  if(t.dataset.lvg){const [i,d]=t.dataset.lvg.split(',').map(Number);const v=S.lvSetG[i]?S.guess[i]:0;S.guess[i]=Math.max(0,Math.min(9,v+d));S.lvSetG[i]=true;if(!document.querySelector('#live .mcin')&&document.querySelector('#live .psheet')){sheetRe();return}mcUpdate();return}
  if(t.dataset.lvlock!==undefined){S.locked=true;mcUpdate();return}
  if(t.dataset.lvw){S.lvWin=t.dataset.lvw;mcUpdate();return}
  if(t.dataset.lvwok!==undefined){if(!S.lvSetG[0]||!S.lvSetG[1]){const w=document.querySelector('#live .psheet .span')||document.querySelector('#live .span');if(w){w.classList.remove('nudge');void w.offsetWidth;w.classList.add('nudge')}return}S.lvWinOk=true;S.locked=true;if(!document.querySelector('#live .mcin')&&document.querySelector('#live .psheet')){sheetRe();return}if(document.querySelector('#live .chl')){chSubmitted('pred');return}mcUpdate();return}
  if(t.dataset.lvp){const [q,v]=t.dataset.lvp.split('|');S.lvPick[q]=v;if(q==='anthem'||q==='ht'){chSubmitted(q==='ht'?'htq':q);return}mcUpdate();lvTick();return}
  if(t.dataset.lvplay){S.lvAudio=S.lvAudio===t.dataset.lvplay?null:t.dataset.lvplay;mcUpdate();lvTick();const b=document.querySelector('#live .mcmiss');if(b){const x=document.createElement('div');x.innerHTML=matchday();const nb=x.querySelector('.mcmiss');if(nb)b.replaceWith(nb)}if(t.closest('.mchero'))document.querySelector('#live .scroll').scrollTo({top:document.querySelector('#live .mcbody').offsetTop-90,behavior:RM()?'auto':'smooth'});return}
  e.preventDefault&&t.tagName==='A'&&false;
  const scr=document.querySelector('#live .scr'),y=document.querySelector('#live .scroll').scrollTop;
  const keep=()=>{const sc=document.querySelector('#live .scroll');sc.scrollTop=y};
  if(t.dataset.g){const [i,d]=t.dataset.g.split(',').map(Number);S.guess[i]=Math.max(0,Math.min(9,S.guess[i]+d));renderStudio();keep();document.querySelector('#live .scr').classList.add('sheet-on');return}
  if(t.dataset.lock!==undefined){S.locked=true;renderStudio();keep();const s=document.querySelector('#live .scr');s.classList.add('sheet-on');return}
  if(t.dataset.close!==undefined){scr.classList.remove('sheet-on');setTimeout(()=>{renderStudio();keep()},300);return}
  if(t.dataset.moment){const mv=t.dataset.moment.split('|');if(mv.length>1){S.momentTm=mv[0];S.moment=mv[1]}else{S.momentTm='nas';S.moment=mv[0]}if(document.querySelector('#live .chl')){chSubmitted('potm');return}if(document.querySelector('#live .mcin')){mcUpdate();return}renderStudio();keep();return}
  if(t.dataset.ct){S.clubTab=t.dataset.ct;renderStudio();keep();return}
  if(t.dataset.mct){S.mcTab=t.dataset.mct;mcUpdate();return}
  if(t.dataset.lu){luGo(t.dataset.lu);return}
  if(t.dataset.pl){const [tm,n]=t.dataset.pl.split('|');luSheet(tm,n);return}
  if(t.dataset.pclose!==undefined){luSheetClose();return}
  if(t.dataset.gc){S.gcTab=t.dataset.gc;S.gcMore={};gcUpdate();const c=t.closest('.fxcomp');if(c){const a=t.getBoundingClientRect(),b=c.getBoundingClientRect();c.scrollBy({left:a.left+a.width/2-(b.left+b.width/2),behavior:'smooth'})}return}
  if(t.dataset.gmore){S.gcMore[t.dataset.gmore]=!S.gcMore[t.dataset.gmore];gcUpdate();return}
  if(t.dataset.gvote){S.gcVote=t.dataset.gvote;gcUpdate();return}
  if(t.dataset.more){S.fxMore[t.dataset.more]=!S.fxMore[t.dataset.more];fxUpdate();return}
  if(t.dataset.lyt){S.lyTab=t.dataset.lyt;const b=document.querySelector('#live #lybody');if(b){b.innerHTML=lyTab();document.querySelectorAll('#live #lytabs [data-lyt]').forEach(x=>x.classList.toggle('on',x.dataset.lyt===S.lyTab));if(!t.closest('#lytabs'))document.querySelector('#live #lytabs').scrollIntoView({behavior:'smooth',block:'start'})}return}
  if(t.dataset.mcf){S.mcF=t.dataset.mcf;t.parentNode.querySelectorAll('[data-mcf]').forEach(b=>b.classList.toggle('on',b===t));document.querySelectorAll('#live #mclist .mcr').forEach(r=>r.hidden=(S.mcF==='act')!==(r.dataset.st==='cur'));return}
  if(t.dataset.mcv){if((S.mcV||'pitch')!==t.dataset.mcv){S.mcV=t.dataset.mcv;renderStudio()}return}
  if(t.dataset.lbt){if(S.lbT!==t.dataset.lbt||(!S.lbT&&t.dataset.lbt!=='season')){S.lbT=t.dataset.lbt;const sc=document.querySelector('#live .scroll'),y=sc.scrollTop;renderStudio();document.querySelector('#live .scroll').scrollTop=y}return}
  if(t.dataset.acf){S.acF=t.dataset.acf;t.parentNode.querySelectorAll('[data-acf]').forEach(b=>b.classList.toggle('on',b===t));document.querySelectorAll('#live #aclist .acr').forEach(r=>r.hidden=!(S.acF==='all'||r.dataset.k===S.acF));return}
  if(t.dataset.shc){S.shCat=t.dataset.shc;t.parentNode.querySelectorAll('[data-shc]').forEach(b=>b.classList.toggle('on',b===t));document.querySelectorAll('#live .shgrid .shp').forEach(c=>c.hidden=!(S.shCat==='all'||c.dataset.cat.includes(S.shCat)));return}
  if(t.dataset.fc){S.fxComp=t.dataset.fc;S.fxMore={};fxUpdate();const c=t.closest('.fxcomp');if(c){const a=t.getBoundingClientRect(),b=c.getBoundingClientRect();c.scrollBy({left:a.left+a.width/2-(b.left+b.width/2),behavior:'smooth'})}return}
  if(t.dataset.fv){S.fxCal=t.dataset.fv==='cal';fxUpdate();return}
  if(t.dataset.fsync!==undefined){S.fxSync=!S.fxSync;t.classList.toggle('on',S.fxSync);t.innerHTML=I(S.fxSync?'calendar-mark':'calendar-add');
    if(typeof ocToast==='function')ocToast(S.fxSync?T('Al Nassr fixtures added to your calendar','أُضيفت مباريات النصر إلى تقويمك'):T('Fixtures removed from your calendar','أُزيلت المباريات من تقويمك'));return}
  if(t.dataset.chm){S.chList=t.dataset.chm==='1';renderStudio();keep();return}
  if(t.classList.contains('chip')){t.parentNode.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===t));return}
  if(t.dataset.mcs){const k=t.dataset.mcs;S.lv=k==='pre'?0:k==='ft'?LV().length-1:S.lvLive;S.mcState=k;S.mcTab='live';S.lvAudio=null}
  if(t.dataset.go)go(t.dataset.go);
});
function view(){
  document.querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===S.view));
  $('v-ds').style.display=S.view==='ds'?'':'none';$('v-sc').style.display=S.view==='screens'?'':'none';
  try{localStorage.setItem('nassrRedesignView',S.view)}catch(e){}
}
function all(){
  document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===S.lang));
  SCREENS.forEach(s=>{s.n={home:T('Home','الرئيسية'),player:T('Player profile','ملف اللاعب'),club:T('Club encyclopedia','موسوعة النادي'),challenges:T('Challenges','التحديات'),shop:T('Shop','المتجر'),loyalty:T('Nassr Club','نادي النصر'),activity:T('Activity','السجل'),mychal:T('Challenges','التحديات'),board:T('Leaderboard','الترتيب'),rewards:T('Rewards','المكافآت'),howto:T('How it works','كيف يشتغل'),member:T('Membership','العضوية'),matchday:T('Match-day','يوم المباراة'),fixtures:T('Matches','المباريات')}[s.k]});
  NAV.forEach(n=>n[2]={home:T('Home','الرئيسية'),matches:T('Matches','المباريات'),play:T('Play','العب'),shop:T('Shop','المتجر'),club:T('Club','النادي'),me:T('Me','حسابي')}[n[0]]);
  renderDS();renderStudio();renderGallery();
}
document.addEventListener('scroll',e=>{const sc=e.target;if(!sc.classList||!sc.classList.contains('scroll'))return;sc.classList.toggle('scd',sc.scrollTop>4);const hh=sc.parentElement&&sc.parentElement.querySelector(':scope>.hero-hd');if(hh)hh.classList.toggle('on',sc.scrollTop>hh._lim());const h=sc.querySelector('.ah.ios,.lyhd,.pfhd2');if(h){if(sc.scrollTop>36)h.classList.add('compact');else if(sc.scrollTop<6)h.classList.remove('compact')}},true);
try{S.view=localStorage.getItem('nassrRedesignView')||'ds'}catch(e){}
{const h=new URLSearchParams(location.hash.slice(1));if(h.get('theme'))setTheme(h.get('theme'));if(h.get('v'))S.view=h.get('v');if(h.get('s')){S._want=h.get('s');S.screen=R[S._want]?S._want:'home'}if(h.get('md'))S.md=true;if(h.get('lv')){S.lv=Math.max(0,Math.min(LV().length-1,+h.get('lv')||0));const p=LV()[S.lv];S.mcState=p.k==='pre'?'pre':p.k==='ft'?'ft':'live'}if(h.get('lang')){S.lang=h.get('lang');document.documentElement.dir=S.lang==='ar'?'rtl':'ltr';document.documentElement.lang=S.lang}}
all();view();

document.addEventListener('input',e=>{const q=e.target.closest&&e.target.closest('[data-potq]');if(!q)return;const v=q.value.trim().toLowerCase(),root=q.closest('.pot');let n=0;
  root.querySelectorAll('.potc').forEach(c=>{const ok=!v||c.dataset.q.includes(v);c.hidden=!ok;if(ok)n++});const no=root.querySelector('.potnone');if(no)no.hidden=n>0});

document.addEventListener('submit',e=>{const f=e.target.closest&&e.target.closest('[data-ask]');if(!f)return;e.preventDefault();const i=f.querySelector('[data-askq]');askAnswer(f,i.value.trim());i.value=''});
document.addEventListener('click',e=>{const m=e.target.closest&&e.target.closest('[data-askmic]');if(!m)return;const f=m.closest('[data-ask]'),i=f.querySelector('[data-askq]');
  if(f.classList.contains('listening'))return;f.classList.add('listening');i.value='';i.placeholder=T('Listening… speak in Arabic or English','أسمعك… تكلّم بالعربي أو الإنجليزي');
  setTimeout(()=>{f.classList.remove('listening');i.placeholder=T('Ask anything about the match…','اسأل أي شي عن المباراة…');askAnswer(f,T('Why did we win?','ليش فزنا؟'))},1800)});

/* tier carousel: open on the current tier; backdrop + dots follow the card in view (every phone copy, any browser) */
const tierSync=w=>{const tiers=[...w.querySelectorAll('.tier')],R=w.getBoundingClientRect(),cx=R.left+R.width/2;
  let i=0,best=1e9;tiers.forEach((c,k)=>{const r=c.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-cx);if(d<best){best=d;i=k}});
  const k=['blue','silver','gold'][i],root=w.closest('.scr')||document,bg=root.querySelector('.lybg');
  if(bg&&bg.dataset.tier!==k)bg.dataset.tier=k;
  const sh=root.querySelector('.lysheet');if(sh&&sh.dataset.tier!==k)sh.dataset.tier=k;
  const dots=w.nextElementSibling;if(dots)dots.querySelectorAll('i').forEach((d,n)=>d.classList.toggle('on',n===i))};
new MutationObserver(()=>{document.querySelectorAll('[data-tiers]:not([data-init])').forEach(w=>{w.dataset.init=1;
  /* skeleton until the display font + icons are ready (min 550ms, max 2.5s), then fade the cards in */
  if(w.hasAttribute('data-ld')){const wt=ms=>new Promise(r=>setTimeout(r,ms));
    window._lyP=window._lyP||Promise.race([Promise.all([document.fonts?document.fonts.ready:0,window.customElements?customElements.whenDefined('iconify-icon'):0,wt(550)]),wt(2500)]).then(()=>{window._lyReady=1});
    window._lyP.then(()=>{w.removeAttribute('data-ld');w.classList.add('tin')})}
  const c=w.querySelector('.tier.cur');if(c)w.scrollLeft+=c.getBoundingClientRect().left+c.offsetWidth/2-(w.getBoundingClientRect().left+w.clientWidth/2);
  const sync=()=>tierSync(w);
  w.addEventListener('scroll',sync,{passive:true});
  if('onscrollend' in w)w.addEventListener('scrollend',sync);
  if(window.IntersectionObserver){const io=new IntersectionObserver(sync,{root:w,threshold:[.5,.75,1]});w.querySelectorAll('.tier').forEach(t=>io.observe(t))}
  w.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;const x0=e.clientX,s0=w.scrollLeft;w.style.scrollSnapType='none';
    const mvF=ev=>{w.scrollLeft=s0-(ev.clientX-x0)},up=()=>{removeEventListener('pointermove',mvF);removeEventListener('pointerup',up);w.style.scrollSnapType='';
      const R=w.getBoundingClientRect(),cx=R.left+R.width/2,cards=[...w.querySelectorAll('.tier')],dx=c=>{const r=c.getBoundingClientRect();return r.left+r.width/2-cx};let b=cards[0];cards.forEach(c=>{if(Math.abs(dx(c))<Math.abs(dx(b)))b=c});w.scrollTo({left:w.scrollLeft+dx(b),behavior:'smooth'})};
    addEventListener('pointermove',mvF);addEventListener('pointerup',up)});
  sync()})
}).observe(document.body,{childList:true,subtree:true});

/* home hero carousel: dots follow the card in view */
document.addEventListener('scroll',e=>{const w=e.target;if(!w.matches||!w.matches('[data-hcar]'))return;
  const cs=[...w.children],R=w.getBoundingClientRect(),cx=R.left+R.width/2;let i=0,bd=1e9;
  cs.forEach((c,k)=>{const r=c.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-cx);if(d<bd){bd=d;i=k}});
  const d=w.nextElementSibling;if(d&&d.matches('[data-hdots]'))d.querySelectorAll('i').forEach((x,k)=>x.classList.toggle('on',k===i))},true);

/* community walk: details live in a sheet, the card stays light */
function hcomSheet(){const inn=S.hcomIn;
  fbSheet(`<span class="tag y">${T('Community challenge','تحدي المجتمع')}</span>
  <h3 class="fbsht" style="margin-top:12px">${T('Nassr Walk · 10,000 steps','مشي النصر · ١٠٬٠٠٠ خطوة')}</h3>
  <p class="hcsp">${T('Walk 10,000 steps a day with Nassr fans across the Kingdom. Together we aim for 10 million steps by Sunday.','امشِ ١٠٬٠٠٠ خطوة يوميًا مع جماهير النصر في كل المملكة. هدفنا مع بعض ١٠ مليون خطوة قبل الأحد.')}</p>
  <div class="hcsg"><div><span>${T('Fans together','الجماهير مع بعض')}</span><span>${T('6.4M of 10M steps','٦٫٤ مليون من ١٠ مليون')}</span></div><i><i style="width:64%"></i></i>
   <div><span>${T('You today','أنت اليوم')}</span><span>${inn?T('6,820 of 10,000','٦٬٨٢٠ من ١٠٬٠٠٠'):T('Not connected yet','ما ربطت بعد')}</span></div>${inn?'<i><i style="width:68%"></i></i>':''}</div>
  <ul class="qbul hcsb"><li>${T('Steps sync from Apple Health','الخطوات تتزامن من Apple Health')}</li><li>${T('Earn 150 points when you hit 10,000 steps on 5 days','اكسب ١٥٠ نقطة لما توصل ١٠٬٠٠٠ خطوة في ٥ أيام')}</li><li>${T('Ends Sunday at midnight','ينتهي الأحد الساعة ١٢ بالليل')}</li></ul>
  <button class="btn ${inn?'':'y'} full tap" style="margin-top:18px" data-hcomgo>${inn?T('Done','تمام'):T('Connect Apple Health','اربط Apple Health')}</button>`,'hc')}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#live [data-hcom],#live [data-hcomgo]');if(!t)return;e.preventDefault();e.stopPropagation();
  if(t.hasAttribute('data-hcom'))return hcomSheet();
  const was=S.hcomIn;S.hcomIn=true;fbSheetClose();
  if(!was){const b=document.querySelector('#live [data-hcom]');if(b)b.textContent=T('You’re in · see progress','أنت مشارك · شوف التقدم');if(window.fbToast)fbToast(T('Apple Health connected · you’re in the walk','تم ربط Apple Health · أنت مشارك'))}},true);

/* HUMAIN floating assistant on Home: opens the Ask sheet (type or speak, same askBar as match centre) */
function hmFab(){return `<button class="hmfab tap" data-hmfab aria-label="${T('Ask HUMAIN','اسأل HUMAIN')}"><span class="hgl" aria-hidden="true"><canvas class="hmfd"></canvas></span><span class="hc"><svg class="hH" viewBox="0 0 532 418" aria-hidden="true"><defs><linearGradient id="hmG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9DFFE0"/><stop offset=".45" stop-color="#00E5A0"/><stop offset="1" stop-color="#00A8E0"/></linearGradient></defs><path fill="url(#hmG)" d="m0 206.6v204h44 44v-43-43h178 178v43 43h44 44v-204-204h-44-44v42 42h-178-178v-42-42h-44-44zm443.6-0.6l0.4 44.6h-178-178v-43.6c0-24 0.6-44.4 1.4-45 0.6-0.8 80.6-1.2 177.4-1l176.2 0.6z"/></svg></span></button>`}
/* HUMAIN is page-aware: shortcuts + greeting follow the section you opened it from */
const HMCLUB=['club','cnews','cart','chist','ctro','cleg','clegp','csquad','cpl','cacad','crec','cident','cstad','csearch'],HMMAT=['fixtures','matchday','tickets','ticket','stadium','scan','bk','bks','bkp','bkok'];
const hmCtx=()=>{const k=S.screen||'home';return k==='shop'?'shop':HMCLUB.includes(k)?'club':HMMAT.includes(k)?'match':'home'};
const HMQ={home:()=>T('How can I help you today?','كيف أقدر أساعدك اليوم؟'),club:()=>T('What do you want to know about the club?','وش تبي تعرف عن النادي؟'),shop:()=>T('What are you shopping for?','وش تدوّر عليه في المتجر؟'),match:()=>T('Ready for matchday?','جاهز ليوم المباراة؟')};
const HMSC={
 home:()=>[['document-text',T('Latest news','آخر الأخبار'),'news'],['cup-star',T('Next challenges','التحديات القادمة'),'chal'],['calendar',T('Next match','المباراة القادمة'),'next'],['play-circle',T('Match recap','ملخص المباراة'),'recap'],['star',T('My points','نقاطي'),'pts'],['user-speak-rounded',T('Know the player','اعرف اللاعب'),'player']],
 club:()=>[['history',T('Club history','تاريخ النادي'),'hist'],['crown-star',T('Legends','الأساطير'),'leg'],['cup-star',T('Trophy cabinet','خزانة البطولات'),'tro'],['users-group-rounded',T('This season’s squad','فريق الموسم'),'sq'],['user-speak-rounded',T('Know the player','اعرف اللاعب'),'player'],['stars',T('Next generation','الجيل القادم'),'acad']],
 shop:()=>[['t-shirt',T('New home kit','طقم الأرض الجديد'),'kit'],['ruler',T('Find my size','اعرف مقاسي'),'size'],['gift',T('Gift ideas','أفكار هدايا'),'gift'],['tag-price',T('Member deals','عروض الأعضاء'),'deal'],['pen-new-square',T('Name & number','الاسم والرقم'),'pers'],['box',T('Track my order','تتبع طلبي'),'ord']],
 match:()=>[['calendar',T('Next match','المباراة القادمة'),'next'],['ticket',T('Best seats left','أفضل المقاعد المتبقية'),'tix'],['ranking',T('League table','جدول الترتيب'),'tbl'],['users-group-two-rounded',T('Predicted line-up','التشكيلة المتوقعة'),'lu'],['play-circle',T('Last match recap','ملخص آخر مباراة'),'recap'],['map-point',T('Getting there','الوصول للملعب'),'get']]};
function hmSheet(){const scr=document.querySelector('#live .scr');if(!scr)return;scr.querySelectorAll('.hmov').forEach(e=>e.remove());
  const cx=hmCtx(),F=HMSC[cx]();
  scr.insertAdjacentHTML('beforeend',`<div class="hmov" data-hmcx="${cx}"><canvas class="hmlb" aria-hidden="true"></canvas><div class="hmglow" aria-hidden="true"></div>
   <div class="hmtop"><button class="icbtn tap" data-hmx aria-label="${T('Close','إغلاق')}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><img class="hmbr" src="img/humain-wordmark-white.svg" alt="HUMAIN"><button class="icbtn tap hmnew" data-hmnew aria-label="${T('New chat','محادثة جديدة')}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>
   <div class="hmmid"><div class="hmorb" aria-hidden="true"><canvas></canvas></div>
     <small>${T('Hello Sara','هلا سارة')}</small><h2>${HMQ[cx]()}</h2>
     <div class="hmf">${F.map(([i,t,g])=>`<button class="tap" data-hmgo="${g}">${I(i,'','font-size:18px')}${t}</button>`).join('')}</div></div>
   ${askBar(T('Ask anything…','اسأل أي شي…'))}</div>`);
  const ov=scr.querySelector('.hmov'),fb=scr.querySelector('.hmfab'),sr=scr.getBoundingClientRect();
  if(fb){const r=fb.getBoundingClientRect();ov.style.setProperty('--ox',(r.left+r.width/2-sr.left)+'px');ov.style.setProperty('--oy',(r.top+r.height/2-sr.top)+'px')}
  if(!S.hmSeen&&!matchMedia('(prefers-reduced-motion: reduce)').matches){S.hmSeen=1;ov.classList.add('hmintro');ov.insertAdjacentHTML('beforeend',`<div class="hmint" aria-hidden="true"><i class="rg"></i><i class="rg r2"></i><img src="img/humain-wordmark-white.svg" alt=""><small>${T('Your Nassr assistant','مساعدك في النصر')}</small></div>`);setTimeout(()=>{const n=ov.querySelector('.hmint');if(n)n.remove()},2600)}
  requestAnimationFrame(()=>requestAnimationFrame(()=>ov.classList.add('on')));hmOrb(scr.querySelector('.hmorb canvas'),{n:2600});hmLight(scr.querySelector('.hmov .hmlb'))}
function hmClose(){const o=document.querySelector('#live .hmov');if(!o)return;o.classList.add('cls');o.classList.remove('on');setTimeout(()=>o.remove(),700)}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#live [data-hmx]')){e.preventDefault();hmClose()}},true);
document.addEventListener('click',e=>{const n=e.target.closest&&e.target.closest('#live [data-hmnew]');if(!n)return;e.preventDefault();e.stopPropagation();const o=n.closest('.hmov');
  const l=o.querySelector('.askl');if(l)l.innerHTML='';const q=o.querySelector('[data-askq]');if(q)q.value='';o.classList.remove('chat')},true);
document.addEventListener('submit',e=>{const o=e.target.closest&&e.target.closest('.hmov');if(o)o.classList.add('chat')},true);
document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('#live [data-hmgo]');if(!g)return;e.preventDefault();e.stopPropagation();
  hmRich(g.dataset.hmgo,g.textContent.trim())},true);
document.addEventListener('click',e=>{const f=e.target.closest&&e.target.closest('#live [data-hmfab]');if(f){e.preventDefault();return hmSheet()}
  const q=e.target.closest&&e.target.closest('#live [data-hmq]');if(q){e.preventDefault();const form=q.closest('.fbsh').querySelector('[data-ask]');q.parentElement.remove();askAnswer(form,q.dataset.hmq)}},true);

/* HUMAIN orb: flowing pixel cloud that morphs into a football (pentagon patches) every few seconds */
function hmOrb(cv,o={}){if(!cv)return;cv.dataset.on=1;const N=o.n||1500,AMP=o.amp||1,MO=o.morph!==false,RS=o.r||.36,JT=o.j==null?1:o.j,SP=o.sp||1,P=[],ga=Math.PI*(3-Math.sqrt(5));
  for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*ga;P.push([Math.cos(a)*r,y,Math.sin(a)*r,Math.random()*6.28])}
  const ph=(1+Math.sqrt(5))/2,V=[[0,1,ph],[0,-1,ph],[0,1,-ph],[0,-1,-ph],[1,ph,0],[-1,ph,0],[1,-ph,0],[-1,-ph,0],[ph,0,1],[-ph,0,1],[ph,0,-1],[-ph,0,-1]].map(v=>{const l=Math.hypot(...v);return v.map(x=>x/l)});
  const HN=140,HL=Array.from({length:HN},()=>[Math.random()*6.283,1.12+Math.random()*.45,(Math.random()<.5?-1:1)*(.15+Math.random()*.35),Math.random()*6.283,.55+Math.random()*.45,Math.random()]);
  /* trophy target: surface-of-revolution bowl + stem + base, two handles (y down = screen) */
  const CUP=(()=>{const out=[],rnd=(i,k)=>{const x=Math.sin(i*12.9898+k*78.233)*43758.5453;return x-Math.floor(x)};
    const rev=(u,r,i)=>{const a=i*ga;return [Math.cos(a)*r,-u,Math.sin(a)*r]};
    for(let i=0;i<N;i++){const f=i/N,q=rnd(i,1);let pt;
      if(f<.5){const u=-.25+1.2*q;const r=.2+.5*Math.pow(Math.max(0,(u+.3)/1.25),.62);pt=rev(u,r,i)}           /* bowl */
      else if(f<.56){pt=rev(.97,.7+.02*rnd(i,2),i)}                                                          /* rim */
      else if(f<.66){const u=-.85+.55*q,r=.09+.05*Math.pow(q,2);pt=rev(u,r,i)}                               /* stem */
      else if(f<.7){pt=rev(-.32,.13+.06*rnd(i,3),i)}                                                         /* knot */
      else if(f<.84){const u=-.98+.12*q,r=u<-.9?.46*Math.sqrt(rnd(i,4)):.44;pt=rev(u,r,i)}                 /* base */
      else{const sd=f<.92?1:-1,th=-Math.PI/2+Math.PI*q,tr=.045*Math.sqrt(rnd(i,5)),ta=rnd(i,6)*6.283,R0=.26,
        cxh=sd*(.62+Math.cos(th)*R0),cyh=.5+Math.sin(th)*R0;pt=[cxh+sd*Math.cos(th)*tr*Math.cos(ta),-(cyh+Math.sin(th)*tr*Math.cos(ta)),tr*Math.sin(ta)]} /* handles */
      out.push([pt[0]*.95,pt[1]*.95+.02,pt[2]*.95])}return out})();
  /* HUMAIN H target: sample the logo path, extrude a little in depth */
  const HT=(()=>{const W=133,Hh=105,oc=document.createElement('canvas');oc.width=W;oc.height=Hh;const g=oc.getContext('2d');g.scale(W/532,Hh/418);g.fill(new Path2D('m0 206.6v204h44 44v-43-43h178 178v43 43h44 44v-204-204h-44-44v42 42h-178-178v-42-42h-44-44zm443.6-0.6l0.4 44.6h-178-178v-43.6c0-24 0.6-44.4 1.4-45 0.6-0.8 80.6-1.2 177.4-1l176.2 0.6z'),'evenodd');
    const d=g.getImageData(0,0,W,Hh).data,px=[];for(let y=0;y<Hh;y+=2)for(let x=0;x<W;x+=2)if(d[(y*W+x)*4+3]>128)px.push([x,y]);
    const out=[];for(let i=0;i<N;i++){const q=px[(i*7919)%px.length],fz=(i%3)-1;const HS=o.hs||1;out.push([((q[0]/W-.5)*1.9+((i*13)%5-2)*.003)*HS,((q[1]/Hh-.5)*1.5+((i*17)%5-2)*.003)*HS,fz*.045*HS])}return out})();
  /* Al Nassr crest target: sample the bright (yellow/white) parts of the crest so the emblem reads in dots */
  let CT=null;if(!o.only){const im=new Image();im.onload=()=>{const W=240,oc=document.createElement('canvas');oc.width=oc.height=W;const g=oc.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,W,W);
    const d=g.getImageData(0,0,W,W).data,px=[];for(let y=0;y<W;y++)for(let x=0;x<W;x++){const k=(y*W+x)*4,lum=.3*d[k]+.59*d[k+1]+.11*d[k+2];if(d[k+3]>140&&lum>120)px.push([x,y])}
    if(px.length){CT=[];const h=W/2,ring=px.filter(q=>Math.hypot(q[0]-h,q[1]-h)>h*.66),core=px.filter(q=>Math.hypot(q[0]-h,q[1]-h)<=h*.66),nr=Math.round(N*.58),
      pick=(arr,n)=>{const o2=[],st=arr.length/n;for(let i=0;i<n;i++)o2.push(arr[Math.floor(i*st)]);return o2},all=[...pick(ring,nr),...pick(core,N-nr)],ord=Array.from({length:N},(_,i)=>i).sort((a,b)=>((a*7919)%N)-((b*7919)%N));
      for(let i=0;i<N;i++){const q=all[ord[i]];CT.push([(q[0]/W-.5)*2.3,(q[1]/W-.5)*2.3,0])}}};im.src='img/al-nassr.svg'}
  const pent=P.map(p=>Math.max(...V.map(v=>v[0]*p[0]+v[1]*p[1]+v[2]*p[2])));
  const rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,ctx=cv.getContext('2d'),t0=performance.now(),CY=o.cy||7000;
  const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  (function fr(now){if(!cv.isConnected)return;const W=cv.clientWidth,dpr=Math.min(2,devicePixelRatio||1);if(cv.width!==W*dpr){cv.width=cv.height=W*dpr}
    const t=(now-t0)/1000*SP,c=((now-t0)%CY)/CY,SH=o.only?o.only[Math.floor((now-t0)/CY)%o.only.length]:[3,1,0][Math.floor((now-t0)/CY)%3];let b=c<.22?0:c<.42?ease((c-.22)/.2):c<.68?1:c<.9?1-ease((c-.68)/.22):0;b*=.92;if(rm||!MO)b=0;if(o.host)o.host.style.setProperty('--hb',(SH===2?b:0).toFixed(3));
    ctx.clearRect(0,0,cv.width,cv.height);const R=cv.width*RS,cx=cv.width/2,cy=cv.height/2,ry=SH>=2?(()=>{const r0=t*.55,tg=Math.round(r0/6.2832)*6.2832+Math.sin(t*.8)*(SH===3?.12:.28);return r0*(1-b)+tg*b})():t*.55,rx=SH>=2?(.35+Math.sin(t*.3)*.15)*(1-b)+Math.sin(t*.6)*(SH===3?.03:.08)*b:SH?(.35+Math.sin(t*.3)*.15)*(1-b)+.18*b:.35+Math.sin(t*.3)*.15,s1=Math.sin(ry),c1=Math.cos(ry),s2=Math.sin(rx),c2=Math.cos(rx),px=Math.max(1.2,cv.width/90);
    for(let i=0;i<N;i++){const p=P[i];let [x,y,z]=p;
      const fl=1+AMP*(.16*Math.sin(3*y+t*1.6+p[3]*.15*JT)*Math.cos(2*x-t*1.1)+.07*Math.sin(5*z+t*2.3)),k=SH?fl:fl*(1-b)+b;x*=k;y*=k;z*=k;
      x+=(1-b)*.05*AMP*JT*Math.sin(t*1.3+p[3]);y+=(1-b)*.05*AMP*JT*Math.cos(t*1.1+p[3]);
      if(SH&&b>0){const q=SH===3?(CT?CT[i]:HT[i]):SH===2?HT[i]:CUP[i],e2=b*b*(3-2*b);x+=(q[0]-x)*e2;y+=(q[1]-y)*e2;z+=(q[2]-z)*e2}
      let X=x*c1+z*s1,Z=-x*s1+z*c1,Y=y*c2-Z*s2;Z=y*s2+Z*c2;
      const d=(Z+1.4)/2.8,inP=!SH&&pent[i]>.935;
      /* flow colour: green (top) → cyan (bottom); football: white panels + dark pentagons */
      const fg=[40,Math.round(200+40*(1-(Y+1)/2)),Math.round(140+90*((Y+1)/2))],fb=inP?[3,40,30]:fg,m=b;
      const col=fg.map((v,j)=>Math.round(v*(1-m)+fb[j]*m));
      const a=(.22+.78*d)*(inP?1-.35*m:1);
      const sz=px*(.6+.8*d)*(SH===3?1-.38*b:1);
      ctx.fillStyle=`rgba(${col[0]},${col[1]},${col[2]},${a.toFixed(3)})`;
      ctx.fillRect(cx+X*R-sz/2,cy+Y*R-sz/2,sz,sz)}
    if(MO&&!rm){for(let h=0;h<HN;h++){const q=HL[h],ang=q[0]+t*q[2],rr=R*(q[1]+.08*Math.sin(t*1.7+q[3])),hx=Math.cos(ang)*rr,hy=Math.sin(ang)*rr*q[4]+Math.sin(t*.9+q[3])*R*.06,
        a=(.15+.55*b)*(.5+.5*Math.sin(t*2.2+q[3]*3)),sz=px*(.5+.6*q[5]);
        ctx.fillStyle=`rgba(${Math.round(40+20*q[5])},${Math.round(215+30*q[5])},${Math.round(160+60*(1-q[5]))},${Math.max(0,a).toFixed(3)})`;ctx.fillRect(cx+hx-sz/2,cy+hy-sz/2,sz,sz)}}
    requestAnimationFrame(fr)})(performance.now())}

/* start the FAB dot cloud whenever the Home phone renders it */
new MutationObserver(()=>document.querySelectorAll('#live .hmfab canvas.hmfd:not([data-on])').forEach(c=>hmOrb(c,{n:1300,amp:.75,r:.38,j:0,sp:.6,only:[2],cy:8000,hs:.56,host:c.closest('.hmfab')}))).observe(document.body,{childList:true,subtree:true});

/* HUMAIN background: port of the portfolio's WBK hero light (WbkLightBg) — soft ribbons of light drifting over black,
   film grain, vignette — recoloured to HUMAIN green/cyan and pooled toward the Ask bar. Stops when the overlay closes. */
function hmLight(cv){if(!cv)return;const gl=cv.getContext('webgl',{antialias:false,premultipliedAlpha:false});if(!gl)return;
  const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const F=`precision highp float;uniform vec2 uRes;uniform float uTime;
  float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int k=0;k<5;k++){v+=a*noise(p);p*=2.02;a*=.5;}return v;}
  float band(vec2 uv,float y0,float tilt,float amp,float freq,float speed,float width,float t){
    float warp=fbm(vec2(uv.x*1.3+t*speed,uv.y*.8-t*speed*.6));
    float c=y0+tilt*uv.x+amp*sin(uv.x*freq+t*speed*2.)+(warp-.5)*.35;
    float w=width*(.75+.5*noise(vec2(uv.x*2.,t*.1)));float d=(uv.y-c)/w;return exp(-d*d);}
  const vec3 G=vec3(0.,.9,.63);const vec3 C=vec3(0.,.71,.85);const vec3 M=vec3(.49,1.,.82);
  void main(){vec2 frag=gl_FragCoord.xy;vec2 uv=frag/uRes;float t=uTime;vec2 q=vec2(uv.x*uRes.x/uRes.y,uv.y);
    float b1=band(q,.18,.10,.08,1.6,.06,.16,t);
    float b2=band(q,.34,-.08,.07,2.3,.05,.10,t+20.);
    float b3=band(q,.10,.14,.05,1.1,.04,.22,t+50.);
    float b4=band(q,.78,.06,.05,1.8,.035,.12,t+80.);
    float side=smoothstep(1.2,-.1,uv.x+.15*sin(t*.08));
    vec3 col=vec3(0.);
    col+=G*b1*(.20+.30*side);
    col+=C*b2*(.10+.16*(1.-side));
    col+=M*b3*.10;
    col+=mix(G,C,.5)*b4*.07;
    col*=.7+.6*fbm(q*3.+vec2(t*.03,-t*.02));
    col+=vec3(.012,.03,.03);
    float ft=fract(t*24.)*100.;vec3 gr=vec3(hash(frag+ft),hash(frag+ft+17.),hash(frag+ft+31.))-.5;col+=mix(vec3(gr.g),gr,.35)*.05;
    vec2 v=uv-vec2(.5,.45);col*=1.-dot(v,v)*.9;
    gl_FragColor=vec4(max(col,0.),1.);}`;
  const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));return null}return o};
  const vs=sh(gl.VERTEX_SHADER,V),fs=sh(gl.FRAGMENT_SHADER,F);if(!vs||!fs)return;const pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);gl.useProgram(pr);
  const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const lc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lc);gl.vertexAttribPointer(lc,2,gl.FLOAT,false,0,0);
  const uR=gl.getUniformLocation(pr,'uRes'),uT=gl.getUniformLocation(pr,'uTime');
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,t0=performance.now()-12000;
  const fit=()=>{const r=Math.min(devicePixelRatio||1,1.5),w=Math.round(cv.clientWidth*r),h=Math.round(cv.clientHeight*r);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}};
  const draw=now=>{fit();gl.uniform2f(uR,cv.width,cv.height);gl.uniform1f(uT,(now-t0)/1000);gl.drawArrays(gl.TRIANGLES,0,3)};
  const fr=now=>{if(!cv.isConnected)return;draw(now);if(!rm)requestAnimationFrame(fr)};requestAnimationFrame(fr)}

/* HUMAIN: shortcuts answer inside the chat (rich cards + follow-up chips); nothing navigates away */
const HMFU=k=>({news:[['recap',T('Match recap','ملخص المباراة')],['next',T('Next match','المباراة القادمة')]],chal:[['pts',T('My points','نقاطي')],['next',T('Next match','المباراة القادمة')]],
  next:[['opp',T('About Al-Okhdood','عن الأخدود')],['get',T('Getting there','الوصول للملعب')]],recap:[['player',T('Know the player','اعرف اللاعب')],['news',T('Latest news','آخر الأخبار')]],
  pts:[['chal',T('Next challenges','التحديات القادمة')],['gold',T('How do I reach Najd Knight?','كيف أوصل لفارس نجد؟')]],player:[['recap',T('Match recap','ملخص المباراة')],['chal',T('Next challenges','التحديات القادمة')]],
  opp:[['next',T('Next match','المباراة القادمة')]],
  hist:[['tro',T('Trophy cabinet','خزانة البطولات')],['leg',T('Legends','الأساطير')]],leg:[['hist',T('Club history','تاريخ النادي')],['player',T('Know the player','اعرف اللاعب')]],tro:[['hist',T('Club history','تاريخ النادي')],['sq',T('This season’s squad','فريق الموسم')]],
  sq:[['player',T('Know the player','اعرف اللاعب')],['acad',T('Next generation','الجيل القادم')]],acad:[['sq',T('This season’s squad','فريق الموسم')]],
  kit:[['size',T('Find my size','اعرف مقاسي')],['pers',T('Name & number','الاسم والرقم')]],size:[['kit',T('New home kit','طقم الأرض الجديد')],['pers',T('Name & number','الاسم والرقم')]],gift:[['deal',T('Member deals','عروض الأعضاء')],['kit',T('New home kit','طقم الأرض الجديد')]],
  deal:[['gold',T('How do I reach Najd Knight?','كيف أوصل لفارس نجد؟')],['gift',T('Gift ideas','أفكار هدايا')]],pers:[['size',T('Find my size','اعرف مقاسي')]],ord:[['gift',T('Gift ideas','أفكار هدايا')]],
  tix:[['get',T('Getting there','الوصول للملعب')],['next',T('Next match','المباراة القادمة')]],tbl:[['next',T('Next match','المباراة القادمة')],['recap',T('Last match recap','ملخص آخر مباراة')]],lu:[['opp',T('About Al-Okhdood','عن الأخدود')],['tix',T('Best seats left','أفضل المقاعد المتبقية')]],get:[['next',T('Next match','المباراة القادمة')]],gold:[['chal',T('Next challenges','التحديات القادمة')]]}[k]||[]);
const HMA=k=>{const row=(th,t,s2,r)=>`<div class="hr">${th}<span><b>${t}</b><small>${s2}</small></span>${r||''}</div>`;
 return ({
 news:`<p>${T('Here’s what’s new at the club today:','هذا الجديد في النادي اليوم:')}</p><div class="hc2">${[
   ['img/sh-18tD5rm3itI.jpg',T('New signing joins the squad for the second half of the season','لاعب جديد ينضم للفريق للنصف الثاني من الموسم'),T('Transfer · 2 h ago','انتقالات · قبل ساعتين')],
   ['img/sh-3nXII-uxsTU.jpg',T('U19 side clinch the league title with two games left','فريق تحت ١٩ يحسم الدوري قبل جولتين'),T('Academy · 5 h ago','الأكاديمية · قبل ٥ ساعات')],
   ['img/sh-57399QkSxrg.jpg',T('Stadium upgrades: what’s new for fans this season','تطويرات الملعب: وش الجديد للجماهير'),T('Club · 1 day ago','النادي · قبل يوم')]].map(([i,t,s2])=>row(`<span class="th" style="background-image:url('${i}')"></span>`,t,s2)).join('')}</div>`,
 chal:`<p>${T('Three challenges are open for you this week:','عندك ٣ تحديات مفتوحة هالأسبوع:')}</p><div class="hc2">${[
   ['target',T('Predict the score','توقّع النتيجة'),T('vs Al-Okhdood · closes at kick-off','ضد الأخدود · يقفل مع بداية المباراة'),'+50',0],
   ['walking',T('10,000 steps. One Nassr.','١٠٬٠٠٠ خطوة. نصر واحد.'),T('Community walk · 64% done','مشي جماعي · ٦٤٪'),'+150',64],
   ['running-round',T('Run 10 km','اركض ١٠ كم'),T('Connect Apple Health to track it','اربط Apple Health عشان نتابع'),'+200',30]].map(([i,t,s2,p,pr])=>row(`<span class="ic">${I(i,'','font-size:18px')}</span>`,t,s2+(pr?`<i class="hbar"><i style="width:${pr}%"></i></i>`:''),`<em>${p}</em>`)).join('')}</div>`,
 next:`<div class="hc2 hmx"><div class="mt">${crest(40)}<span><b>VS</b><small>${T('Tue 23 Dec · 20:00','الثلاثاء ٢٣ ديسمبر · ٨:٠٠ م')}</small></span><img src="img/al-okhdood.svg" width="40" height="40" alt=""></div>
   <div class="kv">${[[T('Kick-off in','تبدأ بعد'),T('2 days','يومين')],[T('Stadium','الملعب'),T('Al-Awwal Park','الأول بارك')],[T('Tickets','التذاكر'),T('78% sold','٧٨٪ مباعة')]].map(([l,v])=>`<div><small>${l}</small><b>${v}</b></div>`).join('')}</div></div>
   <p>${T('Al Nassr lead the head-to-head 6–1 since 2023. Predict the score before kick-off for +50 points.','النصر متفوق ٦–١ في المواجهات منذ ٢٠٢٣. توقّع النتيجة قبل البداية واكسب ٥٠ نقطة.')}</p>`,
 recap:`<div class="hc2 hmx"><small class="cp">${T('Roshn Saudi League · Round 12 · Full time','دوري روشن · الجولة ١٢ · نهاية المباراة')}</small><div class="mt">${crest(40)}<span><b class="sc">5 – 3</b></span><img src="img/clubs/klo.svg" width="40" height="40" alt=""></div>
   <div class="gl">${[["Ronaldo","12’, 67’"],["Mané","34’"],["Félix","58’"],["Wesley","81’"]].map(([n,m])=>`<span>${I('football','','font-size:13px')}${n} <small>${m}</small></span>`).join('')}</div>
   <div class="st">${[[T('Possession','الاستحواذ'),61],[T('Shots','التسديدات'),68],[T('Passes','التمريرات'),64]].map(([l,v])=>`<div><small>${l}</small><i class="hbar"><i style="width:${v}%"></i></i><b>${v}%</b></div>`).join('')}</div></div>
   <p>${T('Eight goals, one winner. Ronaldo scored twice and Wesley sealed it 9 minutes after coming on.','ثمانية أهداف وفائز واحد. رونالدو سجّل هدفين وويسلي حسمها بعد ٩ دقائق من دخوله.')}</p>`,
 pts:`<div class="hc2 hmx"><div class="hpb">${BKPT}<span><b>2,350</b><small>${T('points · Al Alami member','نقطة · عضو العالمي')}</small></span></div>
   <div class="st"><div><small>${T('To Najd Knight','لفارس نجد')}</small><i class="hbar"><i style="width:60%"></i></i><b>6/10</b></div></div></div>
   <p>${T('Attend 4 more matches this season to reach Najd Knight. Scanning your ticket at the gate gives +200 each time.','احضر ٤ مباريات زيادة هالموسم وتوصل لفارس نجد. مسح تذكرتك عند البوابة يعطيك ٢٠٠ نقطة كل مرة.')}</p>`,
 player:`<div class="hc2 hmx hpl"><span class="pa" style="background-image:url('img/players-art/7.png')"></span><span class="pi"><small>#7 · ${T('Forward','مهاجم')}</small><b>Cristiano Ronaldo</b>
   <span class="kv">${[[T('Goals','أهداف'),'14'],[T('Assists','صناعة'),'4'],[T('Apps','مباريات'),'13']].map(([l,v])=>`<div><small>${l}</small><b>${v}</b></div>`).join('')}</span></span></div>
   <p>${T('Top scorer in the league this season. He scored twice in the 5–3 win and has scored in 4 straight matches.','هدّاف الدوري هالموسم. سجّل هدفين في الفوز ٥–٣ وسجّل في ٤ مباريات متتالية.')}</p>`,
 opp:`<p>${T('Al-Okhdood play a 4-4-2 and sit 13th. Bassogog is their main threat with 6 goals.','الأخدود يلعب ٤-٤-٢ وترتيبه ١٣. باسوغوغ أخطر لاعب عندهم بـ٦ أهداف.')}</p>`,
 get:`<p>${T('Take Metro Line 1 to Al-Awwal Park, or park at P3. Gate B opens at 18:00, two hours before kick-off.','خذ المترو الخط ١ إلى الأول بارك، أو اوقف في P3. البوابة B تفتح ٦ مساءً قبل المباراة بساعتين.')}</p>`,
 hist:`<div class="hc2">${[['1955',T('Founded in Riyadh','التأسيس في الرياض'),T('Started by a group of young fans','أسسه مجموعة من الشباب')],['1970s',T('First league crowns','أول ألقاب الدوري'),T('The rise to the top','الصعود للقمة')],['1980s',T('The golden generation','الجيل الذهبي'),T('Majed Abdullah leads the attack','ماجد عبدالله يقود الهجوم')],['2023',T('Ronaldo arrives','وصول رونالدو'),T('A new global era','حقبة عالمية جديدة')]].map(([y,t,s2])=>row(`<span class="ic" style="width:auto;padding:0 10px;border-radius:10px;font-size:12px;font-weight:800">${y}</span>`,t,s2)).join('')}</div><p>${T('Seventy years from a Riyadh neighbourhood team to one of Asia’s biggest clubs.','سبعين سنة من فريق حي في الرياض إلى من أكبر أندية آسيا.')}</p>`,
 leg:`<div class="hc2 hmx hpl"><span class="pa" style="background-image:url('img/club/majed-abdullah-1984.jpg')"></span><span class="pi"><small>${T('Club legend · Striker','أسطورة النادي · مهاجم')}</small><b>Majed Abdullah</b><span class="kv">${[[T('Years','السنوات'),'1977–98'],[T('Goals','أهداف'),'260+'],[T('League','الدوري'),'6']].map(([l,v])=>`<div><small>${l}</small><b>${v}</b></div>`).join('')}</span></span></div><p>${T('“The Arabian Jewel” is still the club’s all-time top scorer.','“جوهرة العرب” لا يزال الهداف التاريخي للنادي.')}</p>`,
 tro:`<div class="hc2 hmx"><div class="hpb"><span class="ic">${I('cup-star','','font-size:20px')}</span><span><b>30</b><small>${T('major honours','بطولة كبرى')}</small></span></div><div class="kv">${[[T('League','الدوري'),'11'],[T('King’s Cup','كأس الملك'),'6'],[T('Arab Cup','البطولة العربية'),'2023']].map(([l,v])=>`<div><small>${l}</small><b>${v}</b></div>`).join('')}</div></div><p>${T('The latest: the 2023 Arab Club Champions Cup, won with two Ronaldo goals in the final.','آخرها: كأس الملك سلمان للأندية ٢٠٢٣ بهدفين من رونالدو في النهائي.')}</p>`,
 sq:`<p>${T('Key players this season:','أبرز لاعبي الموسم:')}</p><div class="hc2">${[['7','Cristiano Ronaldo',T('Forward · 14 goals','مهاجم · ١٤ هدف')],['10','Sadio Mané',T('Winger · 6 goals','جناح · ٦ أهداف')],['11','Marcelo Brozović',T('Midfield · 8 assists','وسط · ٨ صناعة')]].map(([n,t,s2])=>row(`<span class="th" style="background-image:url('img/players-art/${n}.png');background-position:center 15%"></span>`,t,s2,`<em>#${n}</em>`)).join('')}</div>`,
 acad:`${(()=>{const ys=(typeof OC_YOUTH!=='undefined'?OC_YOUTH:[]).filter(y=>y.ag==='u19'),fx=(typeof OC_YFIX!=='undefined'?OC_YFIX.u19[0]:null),tb=(typeof OC_YTAB!=='undefined'?OC_YTAB.u19:[]),me=tb.findIndex(r=>r[2]);
  return `<div class="hc2 hmx hmya"><span class="big num">U19</span><span><b>${T('The future wears yellow','المستقبل أصفر')}</b><small>U19 · U17 · U15 · U13</small></span><img src="img/club/next-gen-angelo.png?v=2" alt=""></div>
  <p>${T('Rising stars in the U19 side:','نجوم صاعدة في فريق تحت ١٩:')}</p><div class="hc2">${ys.map(y=>row(`<span class="ic num" style="font-weight:900">${y.num}</span>`,y.n,`${typeof POS!=='undefined'?POS[y.p]:y.p} · ${T('Age','العمر')} ${y.age}`,`<em>${y.st[1][1]} ${y.st[1][0].toLowerCase()}</em>`)).join('')}</div>
  ${fx?`<div class="hc2 hmx"><div class="kv">${[[T('Next match','المباراة القادمة'),fx[0]],[T('Opponent','الخصم'),fx[1]],[T('League','الدوري'),me>=0?`${me+1}${T('st','')} · ${tb[me][1]} ${T('pts','ن')}`:'']].map(([l,v])=>`<div><small>${l}</small><b>${v}</b></div>`).join('')}</div></div>`:''}`})()}`,
 kit:`<div class="hc2">${row(`<span class="th" style="background-image:url('img/kit-home-front.jpg')"></span>`,T('Home kit 25/26','طقم الأرض ٢٥/٢٦'),T('Yellow with navy trim · in stock','أصفر بحواف كحلية · متوفر'),`<em>SAR 399</em>`)}${row(`<span class="th" style="background-image:url('img/kit-kids.jpg')"></span>`,T('Kids home kit','طقم الأرض للأطفال'),T('Ages 4–14','من ٤ إلى ١٤ سنة'),`<em>SAR 249</em>`)}</div><p>${T('As an Al Alami member you get 10% off and earn +40 points on the home kit.','كعضو العالمي لك خصم ١٠٪ وتكسب ٤٠ نقطة على طقم الأرض.')}</p>`,
 size:`<div class="hc2 hmx"><div class="kv">${[[T('Your usual','مقاسك المعتاد'),'M'],[T('Fit','القصة'),T('Slim','ضيّق')],[T('Suggested','المقترح'),'L']].map(([l,v])=>`<div><small>${l}</small><b>${v}</b></div>`).join('')}</div></div><p>${T('This season’s shirt runs slim. Most fans who wear M in your last order went for L.','قميص هالموسم قصته ضيقة. أغلب اللي يلبسون M أخذوا L.')}</p>`,
 gift:`<p>${T('Popular gifts this week:','أكثر الهدايا طلبًا هالأسبوع:')}</p><div class="hc2">${[['img/kit-kids.jpg',T('Kids home kit','طقم الأرض للأطفال'),'SAR 249'],['img/kit-crest.jpg',T('Crest scarf','وشاح الشعار'),'SAR 89'],['img/kit-home-back.jpg',T('Shirt with their name','قميص باسمه'),'SAR 459']].map(([i,t,p])=>row(`<span class="th" style="background-image:url('${i}')"></span>`,t,T('Gift wrap available','تغليف هدية متوفر'),`<em>${p}</em>`)).join('')}</div>`,
 deal:`<div class="hc2 hmx"><div class="hpb">${BKPT}<span><b>10%</b><small>${T('Al Alami member discount','خصم عضو العالمي')}</small></span></div></div><p>${T('You can also pay with points: 2,350 points covers SAR 117 of your order. Najd Knight members get 20% off.','وتقدر تدفع بالنقاط: ٢٣٥٠ نقطة تغطي ١١٧ ريال من طلبك. أعضاء فارس نجد لهم خصم ٢٠٪.')}</p>`,
 pers:`<div class="hc2">${row(`<span class="th" style="background-image:url('img/kit-home-back.jpg')"></span>`,T('Name & number print','طباعة الاسم والرقم'),T('Official league font · ready in 3 days','الخط الرسمي للدوري · جاهز خلال ٣ أيام'),`<em>+SAR 60</em>`)}</div><p>${T('Most popular this week: SARA 7, then RONALDO 7.','الأكثر طلبًا هالأسبوع: SARA 7 ثم RONALDO 7.')}</p>`,
 ord:`<div class="hc2">${row(`<span class="ic">${I('box','','font-size:18px')}</span>`,T('Order #NS-20418 · Home kit','طلب #NS-20418 · طقم الأرض'),T('Out for delivery · arrives today by 9 pm','في الطريق · يوصل اليوم قبل ٩ م')+`<i class="hbar"><i style="width:80%"></i></i>`)}</div>`,
 tix:`<p>${T('Best seats still open for vs Al-Okhdood:','أفضل المقاعد المتاحة ضد الأخدود:')}</p><div class="hc2">${[[T('West stand · Category 1','المدرج الغربي · فئة ١'),T('Halfway line · 42 left','منتصف الملعب · ٤٢ متبقي'),'SAR 150'],[T('East stand · Category 2','المدرج الشرقي · فئة ٢'),T('Behind the bench · 120 left','خلف الدكة · ١٢٠ متبقي'),'SAR 90'],[T('North curve · Fans','المنحنى الشمالي · الجماهير'),T('With the ultras · 300 left','مع الألتراس · ٣٠٠ متبقي'),'SAR 40']].map(([t,s2,p])=>row(`<span class="ic">${I('ticket','','font-size:18px')}</span>`,t,s2,`<em>${p}</em>`)).join('')}</div>`,
 tbl:`<div class="hc2">${[['1',T('Al Hilal','الهلال'),'31'],['2',T('Al Nassr','النصر'),'29'],['3',T('Al Ittihad','الاتحاد'),'26'],['4',T('Al Ahli','الأهلي'),'24']].map(([n,t,p])=>row(`<span class="ic" style="font-weight:900">${n}</span>`,t,T('12 played','١٢ مباراة'),`<em>${p} ${T('pts','ن')}</em>`)).join('')}</div><p>${T('Two points off the top. A win on Tuesday and a Hilal slip puts Al Nassr first.','نقطتين عن الصدارة. فوز الثلاثاء وتعثر الهلال يحط النصر في الصدارة.')}</p>`,
 lu:`<div class="hc2 hmx"><small class="cp">${T('Predicted 4-2-3-1 · vs Al-Okhdood','المتوقعة ٤-٢-٣-١ · ضد الأخدود')}</small><div class="gl">${['Bento','Laporte','Simakan','Boushal','Telles','Brozović','Al-Khaibari','Mané','Félix','Wesley','Ronaldo'].map(n=>`<span>${n}</span>`).join('')}</div></div><p>${T('Ronaldo leads the line after his double last week.','رونالدو يقود الهجوم بعد هدفيه الأسبوع الماضي.')}</p>`,
 gold:`<p>${T('You need 6 of 10 matches attended — you’re at 6 of 10 this season, so 4 more home matches gets you Najd Knight, plus 48-hour early tickets and 20% off in the shop.','تحتاج تحضر ١٠ مباريات — حضرت ٦، يعني ٤ مباريات زيادة وتصير فارس نجد، مع تذاكر مبكرة ٤٨ ساعة وخصم ٢٠٪ في المتجر.')}</p>`
 })[k]||`<p>${ASKA(k)}</p>`};
function hmRich(k,label){const o=document.querySelector('#live .hmov');if(!o)return;const l=o.querySelector('.askl');o.classList.add('chat');
  l.querySelectorAll('.hfu').forEach(e=>e.remove());
  l.insertAdjacentHTML('beforeend',`<div class="aq">${label}</div><div class="aa typing"><i></i><i></i><i></i></div>`);l.scrollTop=l.scrollHeight;
  setTimeout(()=>{const t=l.querySelector('.aa.typing');if(!t)return;t.classList.remove('typing');t.classList.add('rich');t.innerHTML=`<div class="rb">${HMA(k)}</div>`;
    const fu=HMFU(k);if(fu.length)t.insertAdjacentHTML('afterend',`<div class="hfu">${fu.map(([kk,ll])=>`<button class="tap" data-hmgo="${kk}">${ll}</button>`).join('')}</div>`);
    l.scrollTop=l.scrollHeight},850)}
