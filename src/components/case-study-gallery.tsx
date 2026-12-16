import {useEffect,useState,type CSSProperties} from 'react';
import {Link} from '@tanstack/react-router';
import type {caseStudies} from '@/lib/case-studies';
import {EnquiryBand} from '@/components/studio';
import {useStory} from '@/hooks/use-story';

export function CaseStudyGallery({cs}:{cs:(typeof caseStudies)[number]}){
 const ref=useStory();
 const images=Array.from({length:cs.count},(_,i)=>({src:`/case-studies/${cs.slug}/${String(i+1).padStart(2,'0')}.webp`,alt:cs.alts[i]??`${cs.title} interior view ${i+1}`}));
 // Phones get two columns so every photo sits in one of the two visible tracks.
 const [columnCount,setColumnCount]=useState(4);
 const [animated,setAnimated]=useState(false);
 useEffect(()=>{
  const narrow=window.matchMedia('(max-width:899px)');
  const motion=window.matchMedia('(prefers-reduced-motion:no-preference)');
  const update=()=>{setColumnCount(narrow.matches?2:4);setAnimated(motion.matches);};
  update();
  narrow.addEventListener('change',update);motion.addEventListener('change',update);
  return()=>{narrow.removeEventListener('change',update);motion.removeEventListener('change',update);};
 },[]);
 const columns=Array.from({length:columnCount},(_,c)=>images.filter((_,i)=>i%columnCount===c));
 return <main ref={ref}>
  <div className="page-title"><Link to="/work" className="text-link">Back to work</Link><h1>{cs.title}</h1><p className="eyebrow">{cs.category} · {cs.location}</p></div>
  <div className="case-intro" data-reveal>
   <p className="body-copy case-lead">{cs.summary}</p>
   {cs.story&&<div className="case-story-columns">{cs.story.map((p,i)=><p className="body-copy" key={i}>{p}</p>)}</div>}
   <div className="case-facts">
    <span><b>{cs.scope.split(' · ')[0]}</b>Scope</span>
    <span><b>{cs.material}</b>Materials</span>
    <span><b>{cs.count}</b>Photographs on site</span>
   </div>
  </div>
  <div className="infinite-gallery" aria-label={`${cs.title} photo gallery`}>
   {columns.map((col,ci)=>col.length?
    <div className="gallery-col" key={ci} style={{'--marquee-duration':`${46+ci*9}s`} as CSSProperties}>
     <div className="gallery-track">
      {[...col,...col].map((img,i)=>{
       const clone=i>=col.length;
       // Marquee tiles load eagerly: lazy images clipped by the column would slide in blank.
       return <figure key={i} data-clone={clone||undefined} style={{'--photo-order':(i%col.length)*columnCount+ci} as CSSProperties}><img src={img.src} alt={clone?'':img.alt} aria-hidden={clone} loading={animated||(ci===0&&i<2)?'eager':'lazy'} decoding="async"/></figure>;
      })}
     </div>
    </div>
   :null)}
  </div>
  <p className="text-[18px] text-muted-foreground mt-10" style={{padding:'0 8%'}}>Site photography from the completed space. Columns scroll continuously — hover to pause.</p>
  <EnquiryBand/>
 </main>;
}
