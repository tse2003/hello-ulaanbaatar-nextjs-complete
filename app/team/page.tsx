export const dynamic='force-dynamic';
import {getPageContent} from '../../lib/content';
import type {Metadata} from 'next';
import {Site, type SitePage, PageSections} from '../site';

export const metadata:Metadata={title:"Хамт олон | Сайн уу Улаанбаатар"};


// Хамт олон
export default async function TeamPage(){
 const page=await getPageContent('team');
 return <Site page={page}>
  <PageSections page={page}/>
 </Site>;
}
