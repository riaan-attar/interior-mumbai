import {createFileRoute} from '@tanstack/react-router';
import {centurionWagleEstate as cs} from '@/lib/case-studies';
import {pageHead} from '@/lib/portfolio';
import {CaseStudyGallery} from '@/components/case-study-gallery';

export const Route=createFileRoute('/work/centurion-wagle-estate')({head:()=>pageHead(cs.title,cs.summary),component:()=> <CaseStudyGallery cs={cs}/>});
