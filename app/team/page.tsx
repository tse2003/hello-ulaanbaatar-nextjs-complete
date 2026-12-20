import {getPageContent} from '../../lib/content';
import type {Metadata} from 'next';
import {Site, type SitePage, PageSections} from '../site';

export const metadata:Metadata={title:"Хамт олон | Сайн уу Улаанбаатар"};


// Хамт олон
export default function TeamPage(){
 const page=getPageContent('team');
 return <Site page={page}>
  <PageSections page={page}/>
 </Site>;
}
