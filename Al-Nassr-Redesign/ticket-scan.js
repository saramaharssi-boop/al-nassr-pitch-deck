/* Ticket scan moment — vanilla port of the "Al Nassr Ticket Scan" handoff (ticket-scan-v2.jsx),
   fitted into a Home section card. Timeline: Anticipation 0 · Reveal 0.6 · Scan 1.4 · Success 3.4 · Hold 4.1 · end 5.7 */
(function(){
const CUE={Reveal:.6,Scan:1.4,Success:3.4,Hold:4.1,End:5.7};
const C={night:'#030817',navy:'#0A1640',royal:'#1D46C8',yellow:'#FFD100',gold:'#F2B705',green:'#22C55E',mist:'#AFBCE3'};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,prog=(T,a,b)=>clamp((T-a)/(b-a),0,1);
const E={enter:u=>1-Math.pow(1-u,3),draw:u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,pop:u=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2)}};
const TK={w:220,h:330},PERF=196,QR={x:72,y:226,s:76};
const SHIELD='M22,4 H198 Q216,4 216,22 V262 Q216,272 207,277 L118,324 Q110,328 102,324 L13,277 Q4,272 4,262 V22 Q4,4 22,4 Z';
let uid=0;
function qrModules(){const n=21,m=[];let s=42;const r=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646};
  const finder=(x,y)=>(x<7&&y<7)||(x>=n-7&&y<7)||(x<7&&y>=n-7);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){if(finder(x,y)){const fx=x>=n-7?x-(n-7):x,fy=y>=n-7?y-(n-7):y;if(fx===0||fx===6||fy===0||fy===6||(fx>=2&&fx<=4&&fy>=2&&fy<=4))m.push([x,y])}
   else if(x>=6&&x<=14&&y>=6&&y<=14){r()}else if(!(x===7||y===7||x===n-8||y===n-8)&&r()<.5)m.push([x,y])}return m}
const QRM=qrModules();

function html(id,t){
  const W=TK.w,H=TK.h,mod=QR.s/21;
  const foil=`<stop offset="0" stop-color="#9C6B12"/><stop offset=".22" stop-color="#F7DD8A"/><stop offset=".38" stop-color="#FFF6D6"/><stop offset=".55" stop-color="#C99528"/><stop offset=".85" stop-color="#F2CF6B"/><stop offset="1" stop-color="#8A5C0E"/>`;
  const arcs=(cx,cy,n,cls)=>Array.from({length:n},(_,i)=>`<circle class="${cls}" data-i="${i}" cx="${cx}" cy="${cy}" r="${120+i*54}" fill="none" stroke="${C.royal}" stroke-width="24"/>`).join('');
  return `
  <div class="tsc-bg"><svg viewBox="0 0 350 430" preserveAspectRatio="xMidYMid slice"><defs>
    <clipPath id="${id}A"><polygon points="0,0 350,0 350,200 0,400"/></clipPath><clipPath id="${id}B"><polygon points="0,400 350,200 350,430 0,430"/></clipPath>
    <radialGradient id="${id}F" cx=".5" cy=".47" r=".62"><stop offset="0" stop-color="${C.night}" stop-opacity=".92"/><stop offset=".55" stop-color="${C.night}" stop-opacity=".55"/><stop offset="1" stop-color="${C.night}" stop-opacity=".15"/></radialGradient></defs>
    <g clip-path="url(#${id}A)" opacity=".17">${arcs(520,-200,14,'a1')}</g><g clip-path="url(#${id}B)" opacity=".17">${arcs(500,-170,16,'a2')}</g>
    <rect width="350" height="430" fill="url(#${id}F)"/></svg>
    <i class="tsc-glow"></i><i class="tsc-ok"></i><i class="tsc-vig"></i></div>
  <div class="tsc-stage">
    <div class="tsc-side" data-s="-1"><svg viewBox="0 0 190 258" preserveAspectRatio="none"><rect x="2" y="2" width="186" height="254" rx="16" fill="#0A1840" stroke="#8A6A12" stroke-width="3"/></svg></div>
    <div class="tsc-side" data-s="1"><svg viewBox="0 0 190 258" preserveAspectRatio="none"><rect x="2" y="2" width="186" height="254" rx="16" fill="#0A1840" stroke="#8A6A12" stroke-width="3"/></svg></div>
    <i class="tsc-shadow"></i>
    <div class="tsc-card"><div class="tsc-rot">
      <div class="tsc-back"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="overflow:visible"><defs>
        <linearGradient id="${id}bf" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#163680"/><stop offset=".55" stop-color="#0A1A45"/><stop offset="1" stop-color="#040A20"/></linearGradient>
        <linearGradient id="${id}bs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0A0"/><stop offset=".5" stop-color="${C.yellow}"/><stop offset="1" stop-color="${C.gold}"/></linearGradient></defs>
        <mask id="${id}bm"><rect width="${W}" height="${H}" rx="20" fill="#fff"/><circle cx="0" cy="${PERF}" r="13" fill="#000"/><circle cx="${W}" cy="${PERF}" r="13" fill="#000"/></mask>
        <g mask="url(#${id}bm)"><rect width="${W}" height="${H}" fill="url(#${id}bf)"/><path d="M30,16 H120 L60,150 Z" fill="#fff" opacity=".05"/></g>
        <rect x="2.5" y="2.5" width="${W-5}" height="${H-5}" rx="18" fill="none" stroke="url(#${id}bs)" stroke-width="5" mask="url(#${id}bm)"/><rect x="2.5" y="2.5" width="${W-5}" height="${H-5}" rx="18" fill="none" stroke="#FFFBE0" stroke-width="1.2" opacity=".8" mask="url(#${id}bm)"/></svg></div>
      <div class="tsc-front">
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="position:absolute;inset:0;overflow:visible"><defs>
          <linearGradient id="${id}b" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#12276A"/><stop offset=".5" stop-color="#0A1846"/><stop offset="1" stop-color="#050C26"/></linearGradient>
          <radialGradient id="${id}h" cx=".5" cy=".2" r=".5"><stop offset="0" stop-color="#3D6BFF" stop-opacity=".45"/><stop offset="1" stop-color="#3D6BFF" stop-opacity="0"/></radialGradient>
          <linearGradient id="${id}e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A5410"/><stop offset="1" stop-color="#2A1C04"/></linearGradient>
          <linearGradient id="${id}f" x1="0" y1="0" x2="1" y2=".35">${foil}</linearGradient>
          <mask id="${id}m"><rect width="${W}" height="${H}" rx="20" fill="#fff"/><circle cx="0" cy="${PERF}" r="13" fill="#000"/><circle cx="${W}" cy="${PERF}" r="13" fill="#000"/></mask>
          <mask id="${id}d"><rect width="${W}" height="${H}" fill="#fff"/><rect x="${QR.x-14}" y="${QR.y-14}" width="${QR.s+28}" height="${QR.s+28}" rx="14" fill="#000"/></mask>
          <clipPath id="${id}t"><rect width="${W}" height="${PERF}"/></clipPath>
          <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".1"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
          <linearGradient id="${id}w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF3C4" stop-opacity="0"/><stop offset=".5" stop-color="#FFF3C4" stop-opacity=".35"/><stop offset="1" stop-color="#FFF3C4" stop-opacity="0"/></linearGradient></defs>
          <g transform="translate(2 4)" mask="url(#${id}m)"><rect width="${W}" height="${H}" fill="url(#${id}e)"/></g>
          <g mask="url(#${id}m)">
            <rect width="${W}" height="${H}" fill="url(#${id}b)"/><rect width="${W}" height="${PERF}" fill="url(#${id}h)"/>
            <g clip-path="url(#${id}t)" opacity=".16">${Array.from({length:14},(_,i)=>`<circle cx="${W+40}" cy="-60" r="${70+i*16}" fill="none" stroke="url(#${id}f)" stroke-width=".7"/>`).join('')}</g>
            <text x="${W/2}" y="118" text-anchor="middle" font-family="Archivo" font-style="italic" font-weight="900" font-stretch="100%" font-size="31.75" fill="#fff">AL NASSR</text>
            <g transform="translate(${W/2} 140)"><line x1="-58" x2="-10" stroke="#D9B45A"/><rect x="-3.5" y="-3.5" width="7" height="7" transform="rotate(45)" fill="url(#${id}f)"/><line x1="10" x2="58" stroke="#D9B45A"/></g>
            <text x="${W/2}" y="169" text-anchor="middle" font-family="Archivo" font-style="italic" font-weight="900" font-stretch="100%" font-size="10" fill="#fff">${t.pass}</text>
            <line x1="20" y1="${PERF}" x2="${W-20}" y2="${PERF}" stroke="#D9B45A" stroke-opacity=".75" stroke-width="1.2" stroke-dasharray="3 5"/>
            <g class="tsc-qr"><rect x="${QR.x-8}" y="${QR.y-8}" width="${QR.s+16}" height="${QR.s+16}" rx="18" fill="#F6EFD9"/><rect x="${QR.x-8}" y="${QR.y-8}" width="${QR.s+16}" height="${QR.s+16}" rx="18" fill="none" stroke="url(#${id}f)" stroke-width="1.5"/>
              <g transform="translate(${QR.x} ${QR.y})">${QRM.map(([x,y])=>`<rect x="${(x*mod).toFixed(2)}" y="${(y*mod).toFixed(2)}" width="${(mod+.15).toFixed(2)}" height="${(mod+.15).toFixed(2)}" rx=".6" fill="#0A1640"/>`).join('')}
                <rect x="${6.4*mod}" y="${6.4*mod}" width="${8.2*mod}" height="${8.2*mod}" rx="${2*mod}" fill="#F6EFD9"/>
                <image href="img/al-nassr-crest.webp" x="${6.8*mod}" y="${6.8*mod}" width="${7.4*mod}" height="${7.4*mod}" style="filter:grayscale(1) brightness(1.25) contrast(5)"/></g></g>
            <rect class="tsc-dim" width="${W}" height="${H}" fill="#01040E" opacity="0" mask="url(#${id}d)"/>
            <g class="tsc-mark" opacity="0" transform="translate(${QR.x+QR.s/2} ${QR.y+QR.s/2})"><circle class="tsc-pulse" r="32" fill="none" stroke="${C.green}" stroke-width="3" opacity="0"/><circle r="33" fill="${C.green}"/><circle r="33" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/><path class="tsc-check" d="M-14,1 L-4,11 L15,-10" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></g>
            <rect width="${W}" height="${H}" fill="url(#${id}g)"/><rect class="tsc-sweep" x="-140" y="-20" width="80" height="${H+40}" fill="url(#${id}w)" transform="skewX(-18)" opacity="0"/>
          </g>
          <rect x="1" y="1" width="${W-2}" height="${H-2}" rx="19.5" fill="none" stroke="url(#${id}f)" stroke-width="2.2" mask="url(#${id}m)"/>
          <rect x="7" y="7" width="${W-14}" height="${H-14}" rx="14" fill="none" stroke="url(#${id}f)" stroke-opacity=".55" stroke-width=".8" mask="url(#${id}m)"/>
        </svg>
        <img class="tsc-crest" src="img/al-nassr-crest.webp" alt="Al Nassr">
      </div>
      <svg class="tsc-scan" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="position:absolute;inset:0;overflow:visible;opacity:0"><defs>
        <clipPath id="${id}c"><rect x="${QR.x-10}" y="${QR.y-10}" width="${QR.s+20}" height="${QR.s+20}" rx="10"/></clipPath>
        <linearGradient id="${id}td" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1265D8" stop-opacity="0"/><stop offset="1" stop-color="#1A82F0" stop-opacity=".6"/></linearGradient>
        <linearGradient id="${id}tu" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1265D8" stop-opacity="0"/><stop offset="1" stop-color="#1A82F0" stop-opacity=".6"/></linearGradient>
        <linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4FA8FF" stop-opacity=".25"/><stop offset=".5" stop-color="#D6EEFF"/><stop offset="1" stop-color="#4FA8FF" stop-opacity=".25"/></linearGradient>
        <pattern id="${id}p" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".9" fill="#9ED8FF"/></pattern></defs>
        <g class="tsc-beam" clip-path="url(#${id}c)" opacity="0"><rect class="tsc-trail" x="${QR.x-10}" width="${QR.s+20}" height="34" fill="url(#${id}td)"/><rect class="tsc-grid" x="${QR.x-10}" width="${QR.s+20}" height="34" fill="url(#${id}p)" opacity=".5"/><rect class="tsc-line" x="${QR.x-10}" width="${QR.s+20}" height="3" rx="1.5" fill="url(#${id}l)" style="filter:drop-shadow(0 0 7px #1A82F0) drop-shadow(0 0 2px #D6EEFF)"/></g>
        <g class="tsc-corners">${[0,1,2,3].map(()=>`<path fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>
      </svg>
    </div></div>
  </div>
  <div class="tsc-status"><span>${t.s0}</span><i><em></em></i></div>`;
}

function build(root){
  const id='tsc'+(++uid),ar=document.documentElement.lang==='ar';
  const t=ar?{pass:'MATCHDAY PASS',s0:'تذكرة يوم المباراة',s1:'جارٍ مسح التذكرة…',s2:'امسح تذكرتي'}:{pass:'MATCHDAY PASS',s0:'Your matchday ticket',s1:'Scanning ticket…',s2:'Scan my ticket'};
  root.querySelector('.tsc-anim').innerHTML=html(id,t);
  const q=s=>root.querySelector(s),qa=s=>[...root.querySelectorAll(s)];
  const el={a1:qa('.a1'),a2:qa('.a2'),glow:q('.tsc-glow'),ok:q('.tsc-ok'),bg:q('.tsc-bg svg'),sides:qa('.tsc-side'),shadow:q('.tsc-shadow'),card:q('.tsc-card'),rot:q('.tsc-rot'),back:q('.tsc-back'),front:q('.tsc-front'),
    qr:q('.tsc-qr'),dim:q('.tsc-dim'),mark:q('.tsc-mark'),pulse:q('.tsc-pulse'),check:q('.tsc-check'),sweep:q('.tsc-sweep'),scan:q('.tsc-scan'),beam:q('.tsc-beam'),trail:q('.tsc-trail'),grid:q('.tsc-grid'),line:q('.tsc-line'),corners:qa('.tsc-corners path'),
    status:q('.tsc-status'),cta:q('.tsc-cta'),btn:root.querySelector('.scanbtn'),fill:root.querySelector('.scanbtn .fill'),lbl:root.querySelector('.scanbtn .lbl')};
  const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t0=0,raf=0,running=false,lastStatus='';
  function frame(T){
    const S=1e9,SC=CUE.Success;
    const appear=E.enter(prog(T,0,CUE.Reveal)),ok=E.enter(prog(T,S,S+.5));
    el.bg.style.opacity=appear;el.glow.style.opacity=appear;el.ok.style.opacity=ok;
    const drift=(T*10)%54;el.a1.forEach((c,i)=>c.setAttribute('r',120+i*54+drift));el.a2.forEach((c,i)=>c.setAttribute('r',120+i*54+drift));
    // side cards
    const a=E.enter(prog(T,0,CUE.Reveal)),tint=prog(T,CUE.Reveal,CUE.Scan),out=prog(T,CUE.Scan,CUE.Scan+.4),op=a*(1-out*.65);
    el.sides.forEach(s=>{const d=+s.dataset.s,dx=d*(rm?54:lerp(26,56,a)+out*8);s.style.opacity=op*.85;s.style.transform=`translateX(${dx}px) rotate(${d*lerp(2,7,a)}deg) scale(${lerp(1,.96,out)})`;s.style.filter=`blur(${.6+out*1.6}px)`;s.querySelector('rect').setAttribute('stroke',tint>.5?'#2F55C8':'#8A6A12')});
    // card motion
    const wind=E.enter(prog(T,.25,CUE.Reveal)),flipU=E.draw(prog(T,CUE.Reveal-.05,CUE.Scan-.1)),theta=lerp(-12*wind,180,flipU);
    const showFront=rm?T>=CUE.Reveal+.4:theta>=90;
    const live=prog(T,CUE.Scan-.3,CUE.Scan),settle=1-.35*E.draw(prog(T,CUE.Scan,CUE.Scan+.5));
    const swayY=rm?0:(-7+Math.sin((T-CUE.Scan)*1.6)*4)*live*settle,swayX=rm?0:(5+Math.cos((T-CUE.Scan)*1.3)*2)*live*settle;
    const face=rm?0:(showFront?theta-180:theta)+swayY,lift=rm?1:1+.07*Math.sin(flipU*Math.PI),floatY=rm?0:Math.sin((T-CUE.Scan)*2.2)*6*live;
    const impact=rm?0:Math.sin(prog(T,S,S+.25)*Math.PI)*.04,scale=(rm?1:lerp(.9,1,appear))*lift*(1+impact);
    el.card.style.opacity=appear;el.card.style.transform=`translateY(${floatY}px) scale(${scale})`;
    el.rot.style.transform=`perspective(1000px) rotateX(${swayX}deg) rotateY(${face}deg)`;
    el.shadow.style.opacity=appear;el.shadow.style.transform=`translateX(-50%) scaleX(${1-floatY/60})`;
    const glow=.5+.5*Math.sin(T*9)*(1-prog(T,.45,.65)),okGlow=Math.sin(prog(T,S,S+.8)*Math.PI);
    el.back.style.display=showFront?'none':'block';el.front.style.display=showFront?'block':'none';
    el.back.style.filter=`drop-shadow(0 0 ${8+glow*12}px rgba(255,200,0,${.5+glow*.3}))`;
    el.front.style.filter=`drop-shadow(0 0 ${8+okGlow*18}px rgba(230,180,60,${.28+okGlow*.4})) drop-shadow(0 22px 26px rgba(0,0,0,.6))`;
    // face details
    const swap=prog(T,S,S+.18),markIn=prog(T,S+.05,S+.4),pulse=prog(T,S+.05,S+.7),sweepU=prog(T,CUE.Reveal+.5,CUE.Reveal+1.1);
    el.qr.setAttribute('opacity',1-swap);
    el.dim.setAttribute('opacity',.35*E.enter(prog(T,CUE.Scan,CUE.Scan+.35))*(1-prog(T,S+.1,S+.5)));
    el.mark.setAttribute('opacity',swap>0?markIn:0);
    el.mark.setAttribute('transform',`translate(${QR.x+QR.s/2} ${QR.y+QR.s/2}) scale(${rm?1:lerp(.4,1,E.pop(markIn))})`);
    el.pulse.setAttribute('r',lerp(32,84,E.enter(pulse)));el.pulse.setAttribute('opacity',rm?0:(1-pulse)*.8);
    el.check.setAttribute('stroke-dashoffset',1-E.draw(prog(T,S+.12,S+.42)));
    el.sweep.setAttribute('opacity',!rm&&sweepU>0&&sweepU<1?1:0);el.sweep.setAttribute('x',lerp(-140,TK.w+90,E.draw(sweepU)));
    // scanner
    const S0=CUE.Scan,inU=E.enter(prog(T,S0,S0+.4)),lock=E.pop(prog(T,S,S+.25)),sOut=prog(T,S+.35,S+.6),sop=prog(T,S0,S0+.15)*(1-sOut);
    el.scan.style.opacity=sop;
    if(sop>0){const br=rm?0:Math.sin((T-S0)*6)*1.5*(1-prog(T,S-.1,S)),pad=(rm?13:lerp(38,13,inU))+br-lock*6;
      const x0=QR.x-pad,y0=QR.y-pad,x1=QR.x+QR.s+pad,y1=QR.y+QR.s+pad,L=Math.max(4,18+(pad-8))+7,col=T>=S?C.green:'#1677E8';
      const R2=Math.max(4,18+(pad-8));const d=[`M${x0},${y0+L} V${y0+R2} Q${x0},${y0} ${x0+R2},${y0} H${x0+L}`,`M${x1-L},${y0} H${x1-R2} Q${x1},${y0} ${x1},${y0+R2} V${y0+L}`,`M${x0},${y1-L} V${y1-R2} Q${x0},${y1} ${x0+R2},${y1} H${x0+L}`,`M${x1-L},${y1} H${x1-R2} Q${x1},${y1} ${x1},${y1-R2} V${y1-L}`];
      el.corners.forEach((p,i)=>{p.setAttribute('d',d[i]);p.setAttribute('stroke',col)});el.corners[0].parentNode.style.filter=`drop-shadow(0 0 6px ${col}) drop-shadow(0 0 14px ${col}88)`;
      const bu=T>S0+.3?1:0,ph=Math.max(0,(T-S0-.3)/1.5),k=Math.floor(ph),f=E.draw(ph-k),down=k%2===0,top=QR.y-6,bot=QR.y+QR.s+6,by=down?lerp(top,bot,f):lerp(bot,top,f);
      const on=!rm&&bu>0;el.beam.setAttribute('opacity',on?1:0);
      if(on){const ty=down?by-34:by;el.trail.setAttribute('y',ty);el.grid.setAttribute('y',ty);el.trail.setAttribute('fill',`url(#${id}${down?'td':'tu'})`);el.line.setAttribute('y',by-1.5)}}
    // CTA doubles as the progress bar
    if(el.status)el.status.style.display='none';
    if(el.btn){const p=T<S0+.3?0:prog(T,S0+.3,SC-.05),done=T>=SC;
      const lb=done?t.s2:T>=S0?t.s1:t.s0;if(lb!==lastStatus){el.lbl.textContent=lb;lastStatus=lb}
      el.fill.style.width=(done?100:p*100)+'%';el.btn.style.setProperty('--p',(done?100:p*100)+'%');el.btn.classList.toggle('done',done);el.btn.classList.toggle('busy',!done)}
    el.cta.style.opacity=E.enter(prog(T,.3,.8));el.cta.style.transform=`translateY(${(1-E.enter(prog(T,.3,.8)))*12}px)`;
  }
  function tick(now){const T=(now-t0)/1000;frame(T);if(running)raf=requestAnimationFrame(tick)}
  function play(){cancelAnimationFrame(raf);running=true;t0=performance.now();if(rm){frame(4.5);running=false;return}raf=requestAnimationFrame(tick)}
  function reset(){cancelAnimationFrame(raf);running=false;frame(0)}
  frame(0);
  return {play,reset,frame};
}
window.TicketScan={build};
})();
