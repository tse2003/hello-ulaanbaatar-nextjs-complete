import type {Metadata} from 'next';
import {Site, getPage, PageSections} from '../site';

export const metadata:Metadata={title:"Компанийн тухай | Сайн уу Улаанбаатар"};

// Компанийн тухай
export default function CompanyPage(){
 const page=getPage('company')!;
 return <Site page={page}>
  <div className="stats">
   <div><strong>1992</strong><span>UBS телевиз байгуулагдсан</span></div>
   <div><strong>34 жил</strong><span>Эх сайтын танилцуулгаар</span></div>
   <div><strong>2021</strong><span>Өглөөний хөтөлбөрийн эхлэл</span></div>
  </div>
  <PageSections page={page}/>
 </Site>;
}
