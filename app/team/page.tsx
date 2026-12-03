import type {Metadata} from 'next';
import {Site, getPage, PageSections} from '../site';

export const metadata:Metadata={title:"Хамт олон | Сайн уу Улаанбаатар"};

// Хамт олон
export default function TeamPage(){
 const page=getPage('team')!;
 return <Site page={page}>
  <PageSections page={page}/>
 </Site>;
}
