import type {CSSProperties} from 'react';
import {Link} from '@tanstack/react-router';
import type {caseStudies} from '@/lib/case-studies';
import {EnquiryBand} from '@/components/studio';
import {useStory} from '@/hooks/use-story';

export function CaseStudyGallery({cs}:{cs:(typeof caseStudies)[number]}){
 const ref=useStory();
 const images=Array.from({length:cs.count},(_,i)=>({src:`/case-studies/${cs.slug}/${String(i+1).padStart(2,'0')}.webp`,alt:cs.alts[i]??`${cs.title} interior view ${i+1}`}));
 const columns=[0,1,2,3].map(c=>images.filter((_,i)=>i%4===c));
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
      {[...col,...col].map((img,i)=><figure key={i}><img src={img.src} alt={i<col.length?img.alt:''} aria-hidden={i>=col.length} loading={ci===0&&i<2?undefined:'lazy'} decoding="async"/></figure>)}
     </div>
    </div>
   :null)}
  </div>
  <p className="text-xs text-muted-foreground mt-10" style={{padding:'0 8%'}}>Site photography from the completed space. Columns scroll continuously — hover to pause.</p>
  <EnquiryBand/>
 </main>;
}
