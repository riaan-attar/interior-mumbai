import {createFileRoute} from '@tanstack/react-router';
import {crystalHearingSolutionThane as cs} from '@/lib/case-studies';
import {pageHead} from '@/lib/portfolio';
import {CaseStudyGallery} from '@/components/case-study-gallery';

export const Route=createFileRoute('/work/crystal-hearing-solution-thane')({head:()=>pageHead(cs.title,cs.summary),component:()=> <CaseStudyGallery cs={cs}/>});
