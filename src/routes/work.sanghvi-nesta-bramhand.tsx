import {createFileRoute} from '@tanstack/react-router';
import {sanghviNestaBramhand as cs} from '@/lib/case-studies';
import {pageHead} from '@/lib/portfolio';
import {CaseStudyGallery} from '@/components/case-study-gallery';

export const Route=createFileRoute('/work/sanghvi-nesta-bramhand')({head:()=>pageHead(cs.title,cs.summary),component:()=> <CaseStudyGallery cs={cs}/>});
