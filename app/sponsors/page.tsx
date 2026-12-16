export const dynamic='force-dynamic';
import {getPageContent} from '../../lib/content';
import type {Metadata} from 'next';
import {Site, type SitePage, media} from '../site';

export const metadata:Metadata={title:"Ивээн тэтгэгч | Сайн уу Улаанбаатар"};


export default async function SponsorsPage(){
 const page=await getPageContent('sponsors');
 return <Site page={page}>
  {[true,false].map(featured=>{
   const id=featured?'general-sponsors-title':'sponsors-title';
   const sponsors=(page.sponsors ?? []).filter(s=>s.featured===featured);
   return <section key={id} className="sponsors-section" aria-labelledby={id}>
    <div className="sponsors-heading"><span>HELLO ULAANBAATAR · ХАМТЫН АЖИЛЛАГАА</span><h2 id={id}>{featured?'Ерөнхий ивээн тэтгэгч':'Ивээн тэтгэгчид'}</h2></div>
    <div className={featured?'sponsors-grid sponsors-grid-featured':'sponsors-grid'}>
     {sponsors.map((s,i)=><div key={i} className={featured?'sponsor-card sponsor-card-featured':'sponsor-card'}>
      <div className="sponsor-logo"><img src={media(s.src)} alt={s.name} width={320} height={320} loading="lazy"/></div><h3>{s.name}</h3>
     </div>)}
    </div>
   </section>
  })}
 </Site>;
}
