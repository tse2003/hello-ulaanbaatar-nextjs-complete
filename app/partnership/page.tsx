import {getPageContent} from '../../lib/content';
import type {Metadata} from 'next';
import {Site, type SitePage, PageSections} from '../site';

export const metadata:Metadata={title:"Хамтын ажиллагаа | Сайн уу Улаанбаатар"};


// Хамтын ажиллагаа
export default function PartnershipPage(){
 const page=getPageContent('partnership');
 return <Site page={page}>
  <PageSections page={page}/>
 </Site>;
}
