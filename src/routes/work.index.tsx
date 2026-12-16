import {createFileRoute,Link} from '@tanstack/react-router';
import {ArrowUpRight} from 'lucide-react';
import {caseStudies} from '@/lib/case-studies';
import {pageHead} from '@/lib/portfolio';
import {EnquiryBand} from '@/components/studio';
import {useStory} from '@/hooks/use-story';
export const Route=createFileRoute('/work/')({head:()=>pageHead('Selected work','Explore Sangvi Contractors’ completed residential and commercial interiors.'),component:Work});
function Work(){const ref=useStory();return <main ref={ref}><div className="page-title"><p className="eyebrow">Our portfolio</p><h1>A sense of <em>place.</em></h1><p className="body-copy">Completed spaces, photographed on site.</p></div><section className="section pt-4"><div className="project-grid">{caseStudies.map((cs,i)=><Link to={`/work/${cs.slug}` as '/work/sanghvi-nesta-bramhand'} className="project-item" data-reveal key={cs.slug}><div className="project-image"><img src={cs.cover} alt={`${cs.title} cover photo`} width={1536} height={1024} loading="lazy"/></div><div className="project-meta"><div><h3>{cs.title}</h3><p>{cs.category} · {cs.location}</p></div><span className="project-arrow"><ArrowUpRight size={17}/></span></div><span className="sr-only">View project {i+1}</span></Link>)}</div></section><EnquiryBand/></main>;}
