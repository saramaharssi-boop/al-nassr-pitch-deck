/* Arabic: shrink inline px font sizes by 10% (stylesheet sizes are handled in ar-text.css) */
(()=>{
  const F=.9,root=document.documentElement;
  const isAr=()=>root.lang==='ar';
  const fix=el=>{
    if(el.tagName==='ICONIFY-ICON')return;
    const ar=isAr();
    if(ar&&!el.dataset.fs0){
      const v=el.style.fontSize;
      if(!/^\d*\.?\d+px$/.test(v))return;
      el.dataset.fs0=v;el.style.fontSize=(parseFloat(v)*F).toFixed(2).replace(/\.?0+$/,'')+'px';
    }else if(!ar&&el.dataset.fs0){
      el.style.fontSize=el.dataset.fs0;delete el.dataset.fs0;
    }
  };
  const scan=n=>{if(n.nodeType!==1)return;if(n.style&&n.style.fontSize)fix(n);n.querySelectorAll('[style*="font-size"],[data-fs0]').forEach(fix)};
  new MutationObserver(ms=>{
    for(const m of ms){
      if(m.type==='attributes'&&m.target===root&&m.attributeName==='lang'){scan(document.body);continue}
      m.addedNodes.forEach(scan);
    }
  }).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['lang']});
  if(document.body)scan(document.body);else addEventListener('DOMContentLoaded',()=>scan(document.body));
})();
