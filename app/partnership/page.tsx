import type {Metadata} from 'next';
import {Site, getPage, PageSections} from '../site';

export const metadata:Metadata={title:"Хамтын ажиллагаа | Сайн уу Улаанбаатар"};

// Хамтын ажиллагаа
export default function PartnershipPage(){
 const page=getPage('partnership')!;
 return <Site page={page}>
  <PageSections page={page}/>
 </Site>;
}
