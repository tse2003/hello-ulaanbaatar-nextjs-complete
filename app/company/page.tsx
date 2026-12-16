export const dynamic='force-dynamic';
import {getPageContent} from '../../lib/content';
import type {Metadata} from 'next';
import {Site, type SitePage, PageSections} from '../site';

export const metadata:Metadata={title:"Компанийн тухай | Сайн уу Улаанбаатар"};


// Компанийн тухай
export default async function CompanyPage(){
 const page=await getPageContent('company');
 return <Site page={page}>
  <div className="stats">{page.stats?.map((stat,i)=><div key={i}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>
  <PageSections page={page}/>
 </Site>;
}
