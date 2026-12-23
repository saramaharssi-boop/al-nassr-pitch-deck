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

