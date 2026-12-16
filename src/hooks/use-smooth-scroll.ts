import {useEffect} from 'react';

const clamp=(v:number,min:number,max:number)=>Math.min(max,Math.max(min,v));

/**
 * Site-wide motion: inertial wheel scrolling driven by the GSAP ticker, animated in-page
 * anchors, a header entrance, magnetic call-to-action circles and a staggered mobile menu.
 * Everything is skipped for reduced motion; touch, keyboard and scrollbar scrolling stay native.
 */
export function useSmoothScroll() {
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let disposed=false; let cleanup: (()=>void)|undefined;
  Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}])=>{
   if(disposed) return;
   gsap.registerPlugin(ScrollTrigger);
   ScrollTrigger.config({ignoreMobileResize:true});
   gsap.ticker.lagSmoothing(500,33);
   const root=document.documentElement;
   let current=window.scrollY; let target=current; let moving=false;
   const limit=()=>Math.max(0,root.scrollHeight-window.innerHeight);
   const locked=()=>document.body.style.overflow==='hidden';

   const onWheel=(e:WheelEvent)=>{
    if(e.defaultPrevented||e.ctrlKey||locked()) return;
    if(Math.abs(e.deltaX)>Math.abs(e.deltaY)) return;
    const inner=(e.target as Element|null)?.closest('textarea,select,[data-lenis-prevent],[role="dialog"]');
    if(inner) return;
    e.preventDefault();
    if(!moving){current=window.scrollY;target=current;}
    const delta=e.deltaMode===1?e.deltaY*34:e.deltaMode===2?e.deltaY*window.innerHeight:e.deltaY;
    target=clamp(target+delta,0,limit());
    moving=true;
   };
   const tick=(_t:number,deltaTime:number)=>{
    if(!moving) return;
    const ease=1-Math.exp(-deltaTime*0.0105);
    current+=(target-current)*ease;
    if(Math.abs(target-current)<0.4){current=target;moving=false;}
    window.scrollTo({top:current,behavior:'instant'});
   };
   // Keyboard, scrollbar drags, route changes and browser restoration scroll natively: adopt their position.
   const onScroll=()=>{if(Math.abs(window.scrollY-current)>2){current=target=window.scrollY;moving=false;}};
   const onClick=(e:MouseEvent)=>{
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    const link=(e.target as Element|null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    const id=link?.getAttribute('href')?.slice(1);
    const el=id?document.getElementById(id):null;
    if(!el) return;
    e.preventDefault();
    const header=document.querySelector<HTMLElement>('.site-header')?.offsetHeight??0;
    current=window.scrollY;
    target=clamp(el.getBoundingClientRect().top+window.scrollY-header,0,limit());
    moving=true;
    history.replaceState(null,'',`#${id}`);
   };

   window.addEventListener('wheel',onWheel,{passive:false});
   window.addEventListener('scroll',onScroll,{passive:true});
   document.addEventListener('click',onClick);
   gsap.ticker.add(tick);

   const ctx=gsap.context(()=>{
    gsap.from('.site-header',{yPercent:-100,autoAlpha:0,duration:1,ease:'power3.out',clearProps:'transform,opacity,visibility'});
    gsap.from('.site-header .wordmark, .desktop-nav > *',{y:-14,autoAlpha:0,stagger:.07,duration:.9,delay:.25,ease:'power3.out',clearProps:'transform,opacity,visibility'});
   });

   // Magnetic pull on the large circular call-to-action; pointer-fine devices only.
   const fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
   const magnets=new Map<HTMLElement,{x:gsap.QuickToFunc;y:gsap.QuickToFunc}>();
   const onMove=(e:PointerEvent)=>{
    const el=(e.target as Element|null)?.closest<HTMLElement>('.enquiry-circle');
    if(!el) return;
    let q=magnets.get(el);
    if(!q){q={x:gsap.quickTo(el,'x',{duration:.6,ease:'power3.out'}),y:gsap.quickTo(el,'y',{duration:.6,ease:'power3.out'})};magnets.set(el,q);}
    const r=el.getBoundingClientRect();
    q.x((e.clientX-(r.left+r.width/2))*.35);q.y((e.clientY-(r.top+r.height/2))*.35);
   };
   const onLeave=(e:PointerEvent)=>{
    const el=(e.target as Element|null)?.closest<HTMLElement>('.enquiry-circle');
    const q=el&&magnets.get(el);
    if(q){q.x(0);q.y(0);}
   };
   if(fine){document.addEventListener('pointermove',onMove);document.addEventListener('pointerout',onLeave);}

   // Mobile menu: stagger links in as the dialog mounts.
   const observer=new MutationObserver(records=>{
    for(const r of records) r.addedNodes.forEach(node=>{
     if(node instanceof HTMLElement&&node.classList.contains('mobile-menu')){
      gsap.from(node.querySelectorAll('nav a, p'),{y:40,autoAlpha:0,stagger:.08,duration:.8,delay:.15,ease:'power3.out',clearProps:'transform,opacity,visibility'});
     }
    });
   });
   observer.observe(document.body,{childList:true});

   cleanup=()=>{
    window.removeEventListener('wheel',onWheel);window.removeEventListener('scroll',onScroll);
    document.removeEventListener('click',onClick);document.removeEventListener('pointermove',onMove);document.removeEventListener('pointerout',onLeave);
    gsap.ticker.remove(tick);observer.disconnect();ctx.revert();
    magnets.forEach((_q,el)=>gsap.set(el,{clearProps:'x,y'}));
   };
  });
  return()=>{disposed=true;cleanup?.();};
 },[]);
}
