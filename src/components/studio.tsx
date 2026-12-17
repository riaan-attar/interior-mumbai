import {Link,useLocation} from '@tanstack/react-router';
import {useEffect,useState} from 'react';
import {ArrowUp,ArrowUpRight,Menu,Plus,X} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {projects,process,services} from '@/lib/portfolio';
import logoMark from '@/assets/brand/logo-mark-trimmed.png';
const navigation=[['Work','/work'],['Studio','/studio'],['Services','/services'],['Contact','/contact']] as const;
function Wordmark({className=''}:{className?:string}){return <Link to="/" className={`wordmark ${className}`} aria-label="Sangvi Contractors home"><img src={logoMark} alt="" aria-hidden="true" width={57} height={80} className="wordmark-mark"/><span className="wordmark-text">SANGVI<span>CONTRACTORS</span></span></Link>;}
export function Header(){
 const [open,setOpen]=useState(false);const {pathname}=useLocation();
 useEffect(()=>{setOpen(false);},[pathname]);
 useEffect(()=>{if(!open)return;const previous=document.body.style.overflow;document.body.style.overflow='hidden';const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false);if(e.key==='Tab'){const items=document.querySelectorAll<HTMLElement>('.mobile-menu a, .mobile-menu button');const first=items[0];const last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}};document.addEventListener('keydown',key);return()=>{document.body.style.overflow=previous;document.removeEventListener('keydown',key);};},[open]);
 return <><header className={`site-header ${pathname==='/'?'':'solid'}`}><Wordmark/><nav className="desktop-nav" aria-label="Main navigation">{navigation.map(([label,to])=><Link key={to} to={to} className="nav-item" activeProps={{'aria-current':'page'}}>{label}</Link>)}<Button asChild variant="editorial"><Link to="/contact">Let’s talk <ArrowUpRight/></Link></Button></nav><Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu" onClick={()=>setOpen(true)}><Menu/></Button></header>{open&&<div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu"><div className="flex items-center justify-between"><Wordmark/><Button autoFocus variant="ghost" size="icon" aria-label="Close menu" onClick={()=>setOpen(false)}><X/></Button></div><nav>{navigation.map(([label,to])=><Link to={to} key={to}>{label} <ArrowUpRight className="inline size-6"/></Link>)}</nav><p className="text-[18px]">Considered spaces. Meaningful living.</p></div>}</>;
}
export function ScrollToTop(){
 const [visible,setVisible]=useState(false);
 useEffect(()=>{
  const onScroll=()=>setVisible(window.scrollY>window.innerHeight*0.6);
  onScroll();
  window.addEventListener('scroll',onScroll,{passive:true});
  return()=>window.removeEventListener('scroll',onScroll);
 },[]);
 return <a href="#top" className={`scroll-top ${visible?'is-visible':''}`} aria-label="Scroll to top" tabIndex={visible?0:-1}><ArrowUp size={20}/></a>;
}
export function Footer(){return <footer className="footer">
 <div className="footer-top">
  <div className="footer-brand">
   <Wordmark className="text-deep-foreground"/>
   <p className="footer-tagline">Considered spaces. Meaningful living.</p>
  </div>
  <nav className="footer-groups" aria-label="Footer">
   <div className="footer-group">
    <h2 className="footer-heading">Explore</h2>
    <ul>{navigation.map(([label,to])=><li key={to}><Link to={to}>{label}</Link></li>)}</ul>
   </div>
   <div className="footer-group">
    <h2 className="footer-heading">Start a project</h2>
    <p className="footer-group-copy">Tell us what you’re imagining — a new home, a place to gather, or a fresh perspective.</p>
    <p className="footer-group-copy footer-phone">Omkar Hande · <a href="tel:+918693891717">+91 86938 91717</a></p>
    <Link to="/contact" className="text-link footer-cta">Begin an enquiry <ArrowUpRight size={16}/></Link>
   </div>
  </nav>
 </div>
 <div className="footer-bottom">
  <p>© 2026 Sangvi Contractors. All rights reserved.</p>
  <p className="footer-fine">Interior design · Architecture · Curation</p>
  <p className="footer-fine">Developed by <a href="https://riaanattar.dev" target="_blank" rel="noopener noreferrer">Riaan Attar</a></p>
 </div>
</footer>;}
export function EnquiryBand(){return <section className="enquiry-band"><div data-reveal><p className="eyebrow">The next chapter</p><h2>Let’s make room<br/>for <em>something beautiful.</em></h2></div><Link to="/contact" className="enquiry-circle" aria-label="Start a project enquiry"><ArrowUpRight size={32}/></Link></section>;}
export function ProjectCard({project,index}:{project:typeof projects[number];index:number}){return <Link to="/work/$slug" params={{slug:project.slug}} className="project-item" data-reveal><div className="project-image"><img src={project.image} alt={project.alt} width={1536} height={1024} loading="lazy"/></div><div className="project-meta"><div><h3>{project.title}</h3><p>{project.category} · Concept project</p></div><span className="project-arrow"><ArrowUpRight size={17}/></span></div><span className="sr-only">View project {index+1}</span></Link>;}
export function ServiceList(){return <div className="service-cards">{services.map(([title,description],i)=><article className="service-card" key={title} data-reveal><span className="service-card-number" aria-hidden="true">0{i+1}</span><h3>{title}</h3><p className="body-copy">{description}</p></article>)}</div>;}
export function Process(){return <section className="section process-section" data-stack><div className="process-heading"><p className="eyebrow" data-reveal>From first thought to final detail</p><h2 className="section-heading mt-6" data-reveal>A considered <em>journey.</em></h2></div><div className="process-grid">{process.map(([title,description],i)=><div className="process-step" key={title}><span className="process-number">0{i+1}</span><h3>{title}</h3><p className="body-copy">{description}</p></div>)}</div></section>;}
export function ApproachAccordion(){
 const [openIndex,setOpenIndex]=useState<number|null>(0);
 return <section className="section">
  <div className="section-top"><p className="eyebrow" data-reveal>How we work</p><h2 className="section-heading mt-6" data-reveal>Four stages,<br/><em>one conversation.</em></h2></div>
  <div className="approach-list">
   {process.map(([title,description],i)=>{
    const isOpen=openIndex===i;
    const triggerId=`approach-trigger-${i}`;
    const panelId=`approach-panel-${i}`;
    return <div className="approach-item" key={title} data-reveal>
     <h3><button type="button" id={triggerId} className="approach-trigger" aria-expanded={isOpen} aria-controls={panelId} onClick={()=>setOpenIndex(isOpen?null:i)}>
      <span className="approach-number" aria-hidden="true">0{i+1}</span>
      <span className="approach-title">{title}</span>
      <span className="approach-icon" aria-hidden="true"><Plus style={isOpen?{transform:'rotate(45deg)'}:undefined}/></span>
     </button></h3>
     <div className={`approach-panel${isOpen?' is-open':''}`} id={panelId} role="region" aria-labelledby={triggerId} aria-hidden={!isOpen}>
      <div><p className="body-copy">{description}</p></div>
     </div>
    </div>;
   })}
  </div>
 </section>;
}
