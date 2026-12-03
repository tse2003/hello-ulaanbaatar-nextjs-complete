import type {Metadata} from 'next';
import {Site, getPage, PageSections} from '../site';

export const metadata:Metadata={title:"Ивээн тэтгэгч | Сайн уу Улаанбаатар"};

// Ивээн тэтгэгч
export default function SponsorsPage(){
 const page=getPage('sponsors')!;
 return <Site page={page}>
  <PageSections page={page}/>
 </Site>;
}
