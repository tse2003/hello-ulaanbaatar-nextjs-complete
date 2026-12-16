export const dynamic='force-dynamic';
import {getPageContent} from '../../lib/content';
import type {Metadata} from 'next';
import {Site, type SitePage, PageSections} from '../site';

export const metadata:Metadata={title:"Хамтын ажиллагаа | Сайн уу Улаанбаатар"};


// Хамтын ажиллагаа
export default async function PartnershipPage(){
 const page=await getPageContent('partnership');
 return <Site page={page}>
  <PageSections page={page}/>
 </Site>;
}
