import {createFileRoute} from '@tanstack/react-router';
import {raunakResidencyVartaknagar as cs} from '@/lib/case-studies';
import {pageHead} from '@/lib/portfolio';
import {CaseStudyGallery} from '@/components/case-study-gallery';

export const Route=createFileRoute('/work/raunak-residency-vartaknagar')({head:()=>pageHead(cs.title,cs.summary),component:()=> <CaseStudyGallery cs={cs}/>});
