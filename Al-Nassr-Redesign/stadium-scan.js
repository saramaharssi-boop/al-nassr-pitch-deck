/* Scan ticket → Fill the stadium.
   Port of the Al-Nassr-Stadium-Scan concept into the redesign brand:
   Archivo, navy surfaces, Signature Yellow / Royal Blue, Solar icons, flat (no glass, no glow).
   Screens: tkscan (camera) → tkstad (Three.js stadium filling with fans who scanned). */
(function(){
const MATCH={en:'Al Nassr vs Al-Okhdood',ar:'النصر ضد الأخدود'};
const BLOCKS=['110','111','112','113','114','115','116','117'];
const ME_BLK=2, AWAY_BLK=5, ME_ROW=12, ROW_L='F', SEAT_N=9;
const TARGET=78, CAP=25000;
const qr=()=>`<svg viewBox="0 0 21 21" shape-rendering="crispEdges"><path fill="#080D20" d="M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2zM14 0h7v7h-7zM15 1v5h5V1zM16 2h3v3h-3zM0 14h7v7H0zM1 15v5h5v-5zM2 16h3v3H2zM8 0h2v2H8zM11 1h2v3h-2zM8 4h2v2H8zM9 8h3v2H9zM13 9h2v3h-2zM8 11h2v3H8zM11 13h3v2h-3zM15 14h2v2h-2zM18 15h3v2h-3zM14 17h3v4h-3zM18 19h3v2h-3zM0 8h2v3H0zM3 9h3v2H3zM16 8h3v2h-3zM19 11h2v2h-2zM8 16h4v2H8zM9 19h3v2H9z"/></svg>`;

/* ---------- screen 1 · camera ---------- */
window.tkscan=function(){
  return `${sb()}
  <div class="tkx">
    <div class="tkx-bar"><button class="icbtn" data-go="back" aria-label="${T('Close','إغلاق')}">${CH('l',20)}</button><h1 class="pt">${T('Scan ticket','امسح التذكرة')}</h1><span style="width:40px;flex:none"></span></div>
    <div class="tkx-tip"><b class="st">${T('Scan your match ticket','امسح تذكرة المباراة')}</b><span>${T('Point at the QR on your Webook ticket to win <b>+200 pts</b>','وجّه الكاميرا على رمز QR في تذكرة ويبوك واربح <b>٢٠٠+ نقطة</b>')}</span></div>
    <div class="tkx-cam">
      <div class="tkx-vf"><i class="fr"><i></i><i></i><i></i><i></i></i><i class="laser"></i><i class="ok">${I('check-circle')}</i></div>
    </div>
    <div class="tkx-bot">
      <p class="tkx-st" data-stx-st></p>
      <button class="btn y full tap" data-stx="scan">${I('scanner')}${T('Scan ticket','امسح التذكرة')}</button>
      <button class="btn o full tap" data-stx="code">${I('keyboard')}${T('Enter ticket code','أدخل رمز التذكرة')}</button>
    </div>
    <div class="tkx-shbg" data-stx="codeclose"></div>
    <div class="tkx-sh"><div class="grab"></div>
      <div class="tkx-form"><h2 class="pt">${T('Enter ticket code','أدخل رمز التذكرة')}</h2>
      <p>${T('You’ll find the code under the QR on your Webook ticket, or in your Webook email.','تلقى الرمز تحت رمز QR في تذكرة ويبوك أو في إيميل ويبوك.')}</p>
      <label class="tkx-in"><span class="lb">${T('Ticket code','رمز التذكرة')}</span><input data-stx-code maxlength="14" autocomplete="off" spellcheck="false" placeholder="WBK-0000-0000" dir="ltr"></label>
      <small class="tkx-err" data-stx-err></small>
      <button class="btn y full tap" data-stx="codeok">${T('Confirm code','تأكيد الرمز')}</button>
      <button class="tkx-demo tap" data-stx="demo">${T('Prototype: fill a sample code','نموذج: عبّي رمز تجريبي')}</button></div>
      <div class="tkx-done"><div class="ok">${I('check-circle')}</div><h2 class="pt">${T('Ticket found','تم إيجاد التذكرة')}</h2>
        <p>${T(`${MATCH.en} · Tue 23 Dec`,`${MATCH.ar} · الثلاثاء ٢٣ ديسمبر`)}</p>
        <div class="mtk-gr">${[[T('Gate','البوابة'),'B'],[T('Block','بلوك'),BLOCKS[ME_BLK]],[T('Row','الصف'),ROW_L],[T('Seat','المقعد'),SEAT_N]].map(([l,v])=>`<div><span class="lb">${l}</span><b class="num">${v}</b></div>`).join('')}</div>
        <div class="pts"><b class="num">+200</b><span>${T('pts pending · added after the gate scan','نقطة معلّقة · تنضاف بعد مسح البوابة')}</span></div>
        <button class="btn y full" disabled>${T('Taking you to your seat…','نوديك لمقعدك…')}</button></div>
    </div>
    <i class="tkx-flash"></i>
  </div>`;
};

/* ---------- screen 2 · stadium ---------- */
window.tkstad=function(){
  return `<div class="stx-3d"></div>${sb()}
  <div class="stx">
    <div class="stx-top"><button class="icbtn" data-stx="close" aria-label="${T('Close','إغلاق')}">${CH('l',20)}</button>
      <div class="stx-m">${crest(28)}<div><b>${T('vs Al-Okhdood','ضد الأخدود')}</b><small>${T('Al-Awwal Park · Tue 23 Dec','الأول بارك · الثلاثاء ٢٣ ديسمبر')}</small></div></div></div>
    <div class="stx-fill">
      <div class="r"><div class="num stx-pct"><span data-stx-pct>0</span><small>%</small></div><div class="lab"><b class="num" data-stx-fans>0</b><span>${T('Nassr fans coming','مشجع نصراوي جاي')}</span></div></div>
      <div class="stx-meter"><i data-stx-bar></i></div>
      <div class="stx-msg" data-stx-msg>${I('users-group-rounded','','font-size:14px')}<span>${T('Counting fans who scanned…','نعدّ المشجعين اللي مسحوا…')}</span></div>
    </div>
    <div class="stx-you" data-stx-you><b>${T('YOU','أنت')} · ${BLOCKS[ME_BLK]} ${ROW_L}${SEAT_N}</b></div>
    <div class="stx-hint" data-stx-hint>${I('gps','','font-size:14px')}${T('Drag to turn the stadium','اسحب عشان تلف الملعب')}</div>
    ${S.stxPeek?`<div class="stx-card" data-stx-card>
      <div class="seat"><div class="ic">${I('ticket')}</div><div><b class="st">${T('Going to the match?','رايح المباراة؟')}</b><span>${T('Scan your ticket to light up your seat','امسح تذكرتك عشان ينور مقعدك')}</span></div></div>
      <div class="two"><button class="btn o sm tap" data-stx="close">${T('Close','إغلاق')}</button><button class="btn y sm tap" data-stx="toscan">${I('scanner','','font-size:18px')}${T('Scan ticket','امسح التذكرة')}</button></div>
    </div>`:`<div class="stx-card" data-stx-card>
      <div class="seat"><div class="ic">${I('armchair-2')}</div><div><b class="st">${T(`Block ${BLOCKS[ME_BLK]} · Row ${ROW_L} · Seat ${SEAT_N}`,`بلوك ${BLOCKS[ME_BLK]} · صف ${ROW_L} · مقعد ${SEAT_N}`)}</b><span>${T('Gate B · ticket scanned','بوابة B · تم مسح التذكرة')}</span></div></div>
      <div class="two"><button class="btn o sm tap" data-stx="find">${I('map-point','','font-size:18px')}${T('Find my seat','وين مقعدي')}</button><button class="btn o sm tap" data-stx="invite">${I('user-plus-rounded','','font-size:18px')}${T('Invite friends','ادعُ أصدقاءك')}</button></div>
      <button class="btn y full tap" data-stx="done">${T('Done','تم')}</button>
    </div>`}
  </div>`;
};

/* ---------- Three.js loader ---------- */
let threeP=null;
function loadThree(){if(window.THREE)return Promise.resolve();if(threeP)return threeP;
  threeP=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});return threeP}

/* ---------- 3D stadium ---------- */
let cur=null;
function build(host,ui,peek){
  const W=host.clientWidth,H=host.clientHeight;
  const renderer=new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setSize(W,H);host.appendChild(renderer.domElement);
  /* ---- scene: original first-mockup stadium (Al-Nassr-Stadium-Scan) ---- */
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x050b1f);scene.fog=new THREE.Fog(0x050b1f,220,420);
  const cam=new THREE.PerspectiveCamera(58,W/H,.5,900);
  scene.add(new THREE.HemisphereLight(0x9bb8ff,0x0a1633,.6));
  const sun=new THREE.DirectionalLight(0xffffff,.7);sun.position.set(30,80,20);scene.add(sun);
  // night sky stars
  const sg=new THREE.BufferGeometry(),sp=[];for(let i=0;i<500;i++){const r=220,t=Math.random()*Math.PI*2,p=Math.random()*Math.PI*.45;sp.push(r*Math.sin(p)*Math.cos(t),r*Math.cos(p)+10,r*Math.sin(p)*Math.sin(t))}
  sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));scene.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.9,transparent:true,opacity:.7})));
  // pitch
  const c=document.createElement('canvas');c.width=1024;c.height=660;const x=c.getContext('2d');
  for(let i=0;i<12;i++){x.fillStyle=i%2?'#176a36':'#1c7a3f';x.fillRect(i*1024/12,0,1024/12,660)}
  x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=5;x.strokeRect(20,20,984,620);x.beginPath();x.moveTo(512,20);x.lineTo(512,640);x.stroke();
  x.beginPath();x.arc(512,330,86,0,Math.PI*2);x.stroke();x.strokeRect(20,180,150,300);x.strokeRect(854,180,150,300);x.strokeRect(20,260,55,140);x.strokeRect(949,260,55,140);
  const pitch=new THREE.Mesh(new THREE.PlaneGeometry(64,41),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(c),roughness:.9}));pitch.rotation.x=-Math.PI/2;scene.add(pitch);
  const apron=new THREE.Mesh(new THREE.PlaneGeometry(82,58),new THREE.MeshStandardMaterial({color:0x123a22}));apron.rotation.x=-Math.PI/2;apron.position.y=-.05;scene.add(apron);
  const glow=new THREE.Mesh(new THREE.CircleGeometry(5,40),new THREE.MeshBasicMaterial({color:0xFFC72C,transparent:true,opacity:.18}));glow.rotation.x=-Math.PI/2;glow.position.y=.05;scene.add(glow);
  // seats
  const ROWS=22,seats=[];
  for(let r=0;r<ROWS;r++){const a=38+r*1.25,b=26+r*1.25,y=.6+r*.62,n=Math.floor(2*Math.PI*Math.sqrt((a*a+b*b)/2)/1.15);
    for(let k=0;k<n;k++){const t=k/n*Math.PI*2,ang=(t+Math.PI*2)%(Math.PI*2),blk=Math.floor(ang/(Math.PI*2)*8),loc=(ang/(Math.PI*2)*8)%1;if(loc<.035||loc>.965)continue;
      const ct=Math.cos(t),st=Math.sin(t),pw=.55,px=a*Math.sign(ct)*Math.pow(Math.abs(ct),pw),pz=b*Math.sign(st)*Math.pow(Math.abs(st),pw);
      seats.push({x:px,y,z:pz,blk,row:r,ang:Math.atan2(-pz,-px)})}}
  const NS=seats.length,mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(.85,.55,.75),new THREE.MeshStandardMaterial({roughness:.6,metalness:.05}),NS);
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),one=new THREE.Vector3(1,1,1),pv=new THREE.Vector3();
  const EMPTY=new THREE.Color(0x26345c),Y=new THREE.Color(0xFFC72C),YL=new THREE.Color(0xFFE08A),AWAY=new THREE.Color(0x2f6bff),ME=new THREE.Color(0xffffff);
  seats.forEach((s,i)=>{e.set(0,s.ang+Math.PI/2,0);q.setFromEuler(e);pv.set(s.x,s.y,s.z);m4.compose(pv,q,one);mesh.setMatrixAt(i,m4);mesh.setColorAt(i,EMPTY)});
  mesh.instanceMatrix.needsUpdate=true;scene.add(mesh);
  // roof ring + yellow band
  {const a=38+ROWS*1.25,b=26+ROWS*1.25,pts=[];for(let k=0;k<=120;k++){const t=k/120*Math.PI*2,ct=Math.cos(t),st=Math.sin(t);pts.push([a*Math.sign(ct)*Math.pow(Math.abs(ct),.55),b*Math.sign(st)*Math.pow(Math.abs(st),.55)])}
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([px,pz])=>new THREE.Vector3(px,.6+ROWS*.62+3,pz)),true),200,.7,8,true),new THREE.MeshStandardMaterial({color:0xdfe6f7,emissive:0x223366,emissiveIntensity:.3})));
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([px,pz])=>new THREE.Vector3(px*1.02,.3+ROWS*.62,pz*1.02)),true),200,.35,6,true),new THREE.MeshBasicMaterial({color:0xFFC72C})))}
  // floodlights
  [[-50,-36],[50,-36],[-50,36],[50,36]].forEach(([fx,fz])=>{const pole=new THREE.Mesh(new THREE.CylinderGeometry(.35,.5,34,8),new THREE.MeshStandardMaterial({color:0x8fa0c8}));pole.position.set(fx,17,fz);scene.add(pole);
    const head=new THREE.Mesh(new THREE.BoxGeometry(5,2.2,1),new THREE.MeshBasicMaterial({color:0xfff6d8}));head.position.set(fx,34,fz);head.lookAt(0,0,0);scene.add(head);
    const sl=new THREE.SpotLight(0xfff2cc,.25,160,Math.PI/5,.5);sl.position.set(fx,34,fz);sl.target.position.set(0,0,0);scene.add(sl);scene.add(sl.target)});
  // my seat (same spot as the first mockup)
  let meIdx=0,best=1e9;seats.forEach((s,i)=>{if(s.blk===ME_BLK&&s.row===ME_ROW){const d=Math.abs(Math.atan2(s.z,s.x)-2.0);if(d<best){best=d;meIdx=i}}});
  const me=seats[meIdx];
  const pinMat=new THREE.MeshBasicMaterial({color:0xFFC72C,transparent:true,opacity:.35,depthWrite:false});
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.6,1.4,40,16,1,true),pinMat);beam.position.set(me.x,me.y+20,me.z);scene.add(beam);
  const halo=new THREE.Mesh(new THREE.RingGeometry(1.1,1.6,32),new THREE.MeshBasicMaterial({color:0xFFC72C,side:THREE.DoubleSide,transparent:true}));halo.rotation.x=-Math.PI/2;halo.position.set(me.x,me.y+.4,me.z);scene.add(halo);
  beam.visible=halo.visible=false;
  // fill plan
  const bf=[.82,.74,.91,.80,.69,.0,.77,.71];
  const plan=[];seats.forEach((s,i)=>{if(i===meIdx)return;if(s.blk===AWAY_BLK){if(Math.random()<.72)plan.push([i,AWAY])}else if(Math.random()<bf[s.blk])plan.push([i,Math.random()<.5?Y:YL])});
  plan.sort(()=>Math.random()-.5);
  const nassrTotal=plan.filter(p=>p[1]!==AWAY).length;
  // fireworks
  const fw=[];function burst(){const g=new THREE.BufferGeometry(),n=90,pos=new Float32Array(n*3),vel=[];const cx=(Math.random()-.5)*90,cz=(Math.random()-.5)*60,cy=38+Math.random()*16;
    for(let i=0;i<n;i++){pos[i*3]=cx;pos[i*3+1]=cy;pos[i*3+2]=cz;const t=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1),sp=.35+Math.random()*.25;vel.push([sp*Math.sin(p)*Math.cos(t),sp*Math.cos(p),sp*Math.sin(p)*Math.sin(t)])}
    g.setAttribute('position',new THREE.BufferAttribute(pos,3));const pts=new THREE.Points(g,new THREE.PointsMaterial({color:[0xFFC72C,0xffffff,0x5f8cff,0xFFE08A][Math.floor(Math.random()*4)],size:1.1,transparent:true,opacity:1,depthWrite:false}));scene.add(pts);fw.push({pts,vel,life:1})}

  // orbit camera
  const st={az:.25,el:1.35,r:260,tAz:.25,tEl:.78,tR:150,tg:new THREE.Vector3(0,4,0),tT:new THREE.Vector3(0,4,0),auto:true};
  const el=renderer.domElement;let drag=null,resume=null;
  const scale=()=>el.getBoundingClientRect().width/el.clientWidth||1;
  el.addEventListener('pointerdown',ev=>{drag={x:ev.clientX,y:ev.clientY,az:st.tAz,el:st.tEl,s:scale()};st.auto=false;clearTimeout(resume);ui.hint.style.opacity=0;el.setPointerCapture(ev.pointerId)});
  el.addEventListener('pointermove',ev=>{if(!drag)return;st.tAz=drag.az+(ev.clientX-drag.x)/drag.s*.008;st.tEl=Math.max(.25,Math.min(1.2,drag.el+(ev.clientY-drag.y)/drag.s*.005))});
  el.addEventListener('pointerup',()=>{drag=null;resume=setTimeout(()=>st.auto=true,2500)});

  let filled=0,nf=0,extra=0,fillStart=null,done=false,raf=0,lastPct=-1,hit90=false;
  const blkFill=new Array(8).fill(0),blkCap=new Array(8).fill(0);seats.forEach(s=>blkCap[s.blk]++);
  const setSeat=(i,col)=>{mesh.setColorAt(i,col);mesh.instanceColor.needsUpdate=true};
  const pctNow=()=>Math.min(100,(nf+extra)/nassrTotal*TARGET);
  function updateUI(){const p=pctNow(),ip=Math.round(p);if(ip===lastPct)return;lastPct=ip;
    ui.pct.textContent=ip;ui.fans.textContent=N(Math.round(Math.min(p,TARGET)/TARGET*19388));ui.bar.style.width=p+'%';}
  function toast(a,b,ic='check-circle'){if(!ui.msg)return;ui.msg.innerHTML=`${I(ic,'','font-size:14px')}<span><b>${a}</b>${b?` · ${b}`:''}</span>`;ui.msg.classList.remove('pop');void ui.msg.offsetWidth;ui.msg.classList.add('pop')}

  const proj=new THREE.Vector3(),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function frame(t){raf=requestAnimationFrame(frame);
    if(st.auto&&!still)st.tAz+=.0009;
    st.az+=(st.tAz-st.az)*.06;st.el+=(st.tEl-st.el)*.05;st.r+=(st.tR-st.r)*.05;st.tg.lerp(st.tT,.06);
    cam.position.set(st.tg.x+st.r*Math.cos(st.el)*Math.cos(st.az),st.tg.y+st.r*Math.sin(st.el),st.tg.z+st.r*Math.cos(st.el)*Math.sin(st.az));cam.lookAt(st.tg);
    if(fillStart!==null&&!done&&t>=fillStart){const k=still?1:Math.min(1,(t-fillStart)/2000),want=Math.floor((1-Math.pow(1-k,3))*plan.length);
      while(filled<want){const [i,col]=plan[filled];setSeat(i,col);if(col!==AWAY){blkFill[seats[i].blk]++;nf++}filled++}
      updateUI();if(k>=1){done=true;onFilled()}}
    const s=(Math.sin(t*.005)+1)/2;halo.scale.setScalar(1+s*.6);halo.material.opacity=.9-s*.6;pinMat.opacity=.22+s*.2;glow.material.opacity=.12+s*.1;
    if(beam.visible)setSeat(meIdx,s>.5?ME:Y);
    for(let i=fw.length-1;i>=0;i--){const f=fw[i],p=f.pts.geometry.attributes.position;f.vel.forEach((v,j)=>{p.array[j*3]+=v[0];p.array[j*3+1]+=v[1];p.array[j*3+2]+=v[2];v[1]-=.008});
      p.needsUpdate=true;f.life-=.012;f.pts.material.opacity=f.life;if(f.life<=0){scene.remove(f.pts);f.pts.geometry.dispose();fw.splice(i,1)}}
    if(done&&!still&&Math.random()<.025)burst();
    if(beam.visible){proj.set(me.x,me.y+3,me.z).project(cam);if(proj.z<1){ui.you.style.display='block';ui.you.style.left=((proj.x+1)/2*100)+'%';ui.you.style.top=((1-proj.y)/2*100)+'%'}else ui.you.style.display='none'}
    renderer.render(scene,cam)}
  raf=requestAnimationFrame(frame);

  function onFilled(){ui.pct.textContent=TARGET;ui.fans.textContent=N(19388);ui.bar.style.width=TARGET+'%';for(let i=0;i<4;i++)setTimeout(burst,i*250);
    toast(T(`${TARGET}% full`,`ممتلئ ${TARGET}٪`),T('fans who scanned their tickets','مشجعين مسحوا تذاكرهم'),'users-group-rounded');ui.card.classList.add('on')}
  const timers=[];
  // start
  updateUI();
  if(!peek)timers.push(setTimeout(()=>{beam.visible=halo.visible=true;setSeat(meIdx,ME);toast(T('Ticket scanned','تم مسح التذكرة'),T('your seat is lit up','مقعدك منوّر'))},350));
  fillStart=performance.now()+700;
  return {
    find(){st.auto=false;clearTimeout(resume);st.tAz=Math.atan2(me.z,me.x);st.tEl=.45;st.tR=58;st.tT.set(me.x*.6,me.y*.6,me.z*.6);ui.hint.style.opacity=0;
      resume=setTimeout(()=>{st.tR=150;st.tEl=.78;st.tT.set(0,4,0);st.auto=true},4200)},
    invite(){toast(T('Invite link copied','تم نسخ رابط الدعوة'),T('share it with friends','شاركه مع أصحابك'),'link')},
    dispose(){cancelAnimationFrame(raf);clearTimeout(resume);timers.forEach(clearTimeout);renderer.dispose();try{renderer.forceContextLoss()}catch(e){}renderer.domElement.remove()}
  };
}

/* ---------- lifecycle: called after every studio render ---------- */
window.stxSync=function(){
  if(cur){cur.dispose();cur=null}
  const host=document.querySelector('#live .stx-3d');if(!host)return;
  const scr=host.closest('.scr'),q=s=>scr.querySelector(s);
  const ui={pct:q('[data-stx-pct]'),fans:q('[data-stx-fans]'),bar:q('[data-stx-bar]'),you:q('[data-stx-you]'),hint:q('[data-stx-hint]'),msg:q('[data-stx-msg]'),card:q('[data-stx-card]')};
  loadThree().then(()=>{if(!host.isConnected)return;cur=build(host,ui,!!S.stxPeek)}).catch(err=>{console.error('stadium',err&&err.stack||err);host.innerHTML=`<p class="stx-err">${T('3D view needs an internet connection','العرض ثلاثي الأبعاد يحتاج اتصال بالإنترنت')}</p>`;ui.card.classList.add('on')});
};

/* ---------- screen 3 · My tickets ---------- */
const TKKEY='nassrTicketScanned';
window.tkScanned=()=>{try{return localStorage.getItem(TKKEY)==='1'}catch(e){return false}};
function setTkScanned(v){try{v?localStorage.setItem(TKKEY,'1'):localStorage.removeItem(TKKEY)}catch(e){}}
/* ticket wallet: season seat Gate B · Block 112 · F9; Al-Okhdood is the one the scan flow links */
const TKS=()=>[
 {id:'okh',o:'okh',c:T('Roshn Saudi League · Round 14','دوري روشن · الجولة ١٤'),d:[T('Tue','الثلاثاء'),'23',T('Dec','ديسمبر')],t:'20:00',code:'WBK-4821-7730',st:tkScanned()?'scanned':'scan'},
 {id:'sad',o:'sad',c:T('AFC Champions League Elite','دوري أبطال آسيا للنخبة'),d:[T('Tue','الثلاثاء'),'30',T('Dec','ديسمبر')],t:'19:30',code:'WBK-5530-1194',st:'soon'},
 {id:'hil',o:'hil',c:T('Roshn Saudi League · Round 16 · Derby','دوري روشن · الجولة ١٦ · الديربي'),d:[T('Fri','الجمعة'),'9',T('Jan','يناير')],t:'20:00',code:'WBK-6012-8841',st:'soon'},
 {id:'klo',o:'klo',c:T('Roshn Saudi League · Round 12','دوري روشن · الجولة ١٢'),d:[T('Sun','الأحد'),'14',T('Dec','ديسمبر')],t:'20:00',code:'WBK-3307-2260',st:'used',res:'5–3'},
 {id:'qad',o:'qad',c:T("King's Cup · Round of 16",'كأس الملك · دور ١٦'),d:[T('Fri','الجمعة'),'5',T('Dec','ديسمبر')],t:'21:00',code:'WBK-2918-0453',st:'used',res:'3–1'}];
const tkTag=k=>({scanned:`<span class="tag y tkt">${I('check-circle','','font-size:13px')}${T('Scanned','ممسوحة')}</span>`,scan:`<span class="tkt o">${I('scanner','','font-size:13px')}${T('Scan for +200','امسح واربح ٢٠٠+')}</span>`,soon:`<span class="tkt g">${T('Upcoming','قادمة')}</span>`,used:`<span class="tkt g">${I('check-circle','','font-size:13px')}${T('Attended','حضرت')}</span>`})[k];
const vsL=k=>T(`Al Nassr vs ${OPP[k][0]}`,`النصر ضد ${OPP[k][1]}`);
const seatGr=()=>`<div class="mtk-gr">${[[T('Gate','البوابة'),'B'],[T('Block','بلوك'),BLOCKS[ME_BLK]],[T('Row','الصف'),ROW_L],[T('Seat','المقعد'),SEAT_N]].map(([l,v])=>`<div><span class="lb">${l}</span><b class="num">${v}</b></div>`).join('')}</div>`;
window.tkmine=function(){
  const L=TKS(),up=L.filter(x=>x.st!=='used'),past=L.filter(x=>x.st==='used');
  const card=x=>`<button class="tkl tap ${x.st==='used'?'past':''}" data-stx="tk" data-id="${x.id}">
    <span class="dt"><small>${x.d[0]}</small><b class="num">${x.d[1]}</b><small>${x.d[2]}</small></span>
    <span class="m"><span class="vs">${crest(22)}<i>${T('vs','ضد')}</i>${oCrest(x.o,22)}</span><b class="st">${vsL(x.o)}</b><small>${x.c}</small><small>${x.t} · ${T('Al-Awwal Park','الأول بارك')} · ${T(`Block ${BLOCKS[ME_BLK]} · ${ROW_L}${SEAT_N}`,`بلوك ${BLOCKS[ME_BLK]} · ${ROW_L}${SEAT_N}`)}</small>${tkTag(x.st)}</span>${CH('r',18)}</button>`;
  return `${sb()}${back(T('My tickets','تذاكري'))}
  <div class="px"><span class="lb mtk-h">${T('Upcoming','القادمة')} · ${up.length}</span><div class="tkls">${up.map(card).join('')}</div>
  <span class="lb mtk-h" style="margin-top:22px">${T('Past','السابقة')} · ${past.length}</span><div class="tkls">${past.map(card).join('')}</div>
  <button class="btn o full tap mtk-more" data-go="scan">${I('scanner')}${T('Scan a ticket','امسح تذكرة')}</button>
  ${tkScanned()?`<button class="tkx-demo tap" data-stx="tkreset">${T('Prototype: clear scanned ticket','نموذج: امسح التذكرة المحفوظة')}</button>`:''}</div>`;
};
window.tkone=function(){
  const x=TKS().find(t=>t.id===S.tkSel)||TKS()[0],used=x.st==='used';
  const foot={
    scanned:`<div class="mtk-pts"><b class="num">+200</b><span>${T('Points pending · added after the gate scan','نقاط معلّقة · تنضاف بعد مسح البوابة')}</span></div><button class="btn o full tap" data-stx="mine">${I('map-point','','font-size:18px')}${T('See my seat in the stadium','شوف مقعدي في الملعب')}</button>`,
    scan:`<button class="btn y full tap" data-go="scan">${I('scanner')}${T('Scan ticket · +200','امسح التذكرة · ٢٠٠+')}</button>`,
    soon:`<p class="mtk-note">${I('clock-circle','','font-size:16px')}${T('Scanning for points opens 48 h before kick-off.','مسح التذكرة للنقاط يفتح قبل المباراة بـ٤٨ ساعة.')}</p>`,
    used:`<p class="mtk-note ok">${I('check-circle','','font-size:16px')}${T(`Attended · Al Nassr won ${x.res} · +200 added`,`حضرت · فاز النصر ${x.res} · أُضيفت ٢٠٠`)}</p>`}[x.st];
  return `${sb()}${back(T('Ticket','التذكرة'))}
  <div class="px"><div class="mtk ${used?'used':''}">
    <div class="mtk-top">${crest(40)}<div><b class="st">${vsL(x.o)}</b><small>${x.d.join(' ')} · ${x.t} · ${T('Al-Awwal Park','الأول بارك')}</small><small>${x.c}</small>${tkTag(x.st)}</div>${oCrest(x.o,40)}</div>
    ${seatGr()}
    <div class="mtk-perf"></div>
    <div class="mtk-bigqr">${qr()}${used?`<span class="stamp">${T('Used','مستخدمة')}</span>`:''}</div>
    <p class="mtk-code">${used?'':T('Show this QR at Gate B','اعرض الرمز عند البوابة B')+' · '}<span dir="ltr">webook · ${x.code}</span></p>
    ${foot}
  </div></div>`;
};

/* ---------- interactions ---------- */
function found(scr){if(scr.classList.contains('scanning'))return;scr.classList.add('scanning');
  const st=scr.querySelector('[data-stx-st]'),b=scr.querySelector('[data-stx="scan"]');
  setTimeout(()=>{scr.classList.add('found');st.innerHTML=`${I('check-circle','','color:var(--y)')}<span>${T(`Ticket found · Block ${BLOCKS[ME_BLK]} · ${ROW_L}${SEAT_N}`,`تم إيجاد التذكرة · بلوك ${BLOCKS[ME_BLK]} · ${ROW_L}${SEAT_N}`)}</span>`;b.innerHTML=T('Taking you to your seat…','نوديك لمقعدك…')},650);
  setTimeout(()=>scr.classList.add('flash'),1500);
  setTimeout(()=>{S.stxPeek=0;S.screen='stadium';renderStudio()},1750);
  setTkScanned(1)}
document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('#live [data-stx-code]');if(!i)return;
  const v=i.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,11);i.value=[v.slice(0,3),v.slice(3,7),v.slice(7,11)].filter(Boolean).join('-');
  const er=i.closest('.scr').querySelector('[data-stx-err]');if(er)er.textContent=''});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.closest&&e.target.closest('#live [data-stx-code]')){e.preventDefault();e.target.closest('.scr').querySelector('[data-stx="codeok"]').click()}});
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('#live [data-stx]');if(!b)return;
  const a=b.dataset.stx,scr=b.closest('.scr');
  if(a==='scan'){found(scr);return}
  if(a==='code'){scr.classList.add('code');setTimeout(()=>{const i=scr.querySelector('[data-stx-code]');i&&i.focus()},350);return}
  if(a==='codeclose'){if(scr.classList.contains('codeok'))return;scr.classList.remove('code');return}
  if(a==='demo'){const i=scr.querySelector('[data-stx-code]');i.value='WBK-4821-7730';scr.querySelector('[data-stx-err]').textContent='';return}
  if(a==='codeok'){const i=scr.querySelector('[data-stx-code]'),er=scr.querySelector('[data-stx-err]'),v=i.value.replace(/[^A-Z0-9]/gi,'');
    if(v.length<11){er.textContent=T('Check the code and try again.','تأكد من الرمز وحاول مرة ثانية.');i.focus();return}
    i.blur();if(scr.classList.contains('scanning'))return;scr.classList.add('scanning','codeok');setTkScanned(1);
    setTimeout(()=>scr.classList.add('flash'),1900);
    setTimeout(()=>{S.stxPeek=0;S.screen='stadium';renderStudio()},2150);return}
  if(a==='tk'){hist.push(S.screen);S.tkSel=b.dataset.id;S.screen='ticket';renderStudio();return}
  if(a==='mine'){hist.push(S.screen);S.stxPeek=0;S.screen='stadium';renderStudio();return}
  if(a==='tkreset'){setTkScanned(0);renderStudio();return}
  if(a==='peek'){hist.push(S.screen);S.stxPeek=1;S.screen='stadium';renderStudio();return}
  if(a==='toscan'){S.screen='scan';renderStudio();return}
  if(a==='close'){S.screen=hist.pop()||'home';renderStudio();return}
  if(a==='done'){hist=[];S.screen='home';renderStudio();return}
  if(a==='find'&&cur)cur.find();
  if(a==='invite'&&cur)cur.invite();
});
})();
