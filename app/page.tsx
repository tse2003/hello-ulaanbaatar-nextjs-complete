export const dynamic='force-dynamic';
import {getPageContent} from '../lib/content';
import Link from 'next/link';
import {Site, type SitePage, SectionContent, QuickLinks, route, media} from './site';


// YouTube сувгийн тусгай загвар — зөвхөн нүүр хуудсанд.
function YouTubeChannel({page}:{page:SitePage}){
 const section=page.sections[12];
 const artwork=section.columns[0][0];
 const heading=section.columns[1].find(block=>block.kind==='heading');
 const description=section.columns[1].find(block=>block.kind==='text');
 const link=section.columns[1].find(block=>block.kind==='link');
 return (
  <section id="section-12" className="youtube-channel" aria-labelledby="youtube-channel-title">
   <div className="youtube-channel-art">
    <img src={media(artwork.src)} width={artwork.width} height={artwork.height}
     alt="Сайн уу Улаанбаатар нэвтрүүлгийн танилцуулгын зураг" loading="lazy"/>
   </div>
   <div className="youtube-channel-copy">
    <div className="youtube-channel-label">
     <span className="youtube-channel-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9 5.5v13l10-6.5z"/></svg>
     </span>
     <span>YOUTUBE · HELLO ULAANBAATAR</span>
    </div>
    <h2 id="youtube-channel-title">{heading?.text}</h2>
    <p>{description?.text}</p>
    <a className="youtube-channel-button" href={link?.href} target="_blank" rel="noopener noreferrer">
     <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M9 5.5v13l10-6.5z"/></svg>
     {link?.text}
     <span aria-hidden="true">↗</span>
    </a>
   </div>
  </section>
 );
}

function ProgramSchedule({page}:{page:SitePage}){
 return (
  <section id="section-13" className="schedule-section" aria-labelledby="program-schedule-title">
   <div className="schedule-heading">
    <span className="schedule-kicker">HELLO ULAANBAATAR · ЭФИРИЙН БҮТЭЦ</span>
    <h2 id="program-schedule-title">{page.sections[13].heading}</h2>
    <p>Нэвтрүүлгийн булангууд, дараалал болон үргэлжлэх хугацаа.</p>
   </div>
   <div className="schedule-card">
    <p className="schedule-scroll-hint">Хүснэгтийг хажуу тийш гүйлгэж үзнэ үү.</p>
    <div className="schedule-scroll" role="region" aria-label="Эфирийн бүтцийн хүснэгт" tabIndex={0}>
     <table className="schedule-table program-table" aria-labelledby="program-schedule-title">
      <thead><tr><th scope="col">Булангийн нэр</th><th scope="col">Хугацаа</th><th scope="col">Агуулга</th></tr></thead>
      <tbody>
       {(page.programRows ?? []).map((row,index)=>(
        <tr key={row.name}>
         <th scope="row"><span className="schedule-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>{row.name}</th>
         <td><span className="schedule-time">{row.minutes} мин</span></td>
         <td>{row.description}</td>
        </tr>
       ))}
      </tbody>
     </table>
    </div>
   </div>
  </section>
 );
}

function WeeklySchedule({page}:{page:SitePage}){
 return (
  <section id="section-14" className="schedule-section" aria-labelledby="weekly-schedule-title">
   <div className="schedule-heading">
    <span className="schedule-kicker">HELLO ULAANBAATAR · 7 ХОНОГ</span>
    <h2 id="weekly-schedule-title">{page.sections[14].heading}</h2>
    <p>Онцгой булан болон зочны хөтөлбөр.</p>
   </div>
   <div className="schedule-card">
    <p className="schedule-scroll-hint">Хүснэгтийг хажуу тийш гүйлгэж үзнэ үү.</p>
    <div className="schedule-scroll" role="region" aria-label="Долоо хоногийн хөтөлбөрийн хүснэгт" tabIndex={0}>
     <table className="schedule-table weekly-table" aria-labelledby="weekly-schedule-title">
      <thead><tr><th scope="col">Гараг</th><th scope="col">Сэдэв</th><th scope="col">Агуулга</th><th scope="col">Зочин</th></tr></thead>
      <tbody>
       {(page.weeklyRows ?? []).map(row=>(
        <tr key={row.day} className={row.repeat?'schedule-repeat':undefined}>
         <th scope="row">{row.day}</th>
         <td>{row.repeat
          ? <span className="schedule-repeat-label">{row.topics[0]}</span>
          : <ul className="schedule-topics">{row.topics.map(topic=><li key={topic}>{topic}</li>)}</ul>
         }</td>
         <td>{row.description || '—'}</td>
         <td>{row.guest || '—'}</td>
        </tr>
       ))}
      </tbody>
     </table>
    </div>
    {/* <div className="schedule-legend"><span aria-hidden="true"/> Давталтын хөтөлбөр</div> */}
   </div>
  </section>
 );
}

// Нүүр — нэвтрүүлгийн танилцуулга.
export default async function HomePage(){
 const page=await getPageContent('about');
 return <Site page={page}>
  <QuickLinks/>
  {page.sections.map((section,index)=>{
   if(index===12)return <YouTubeChannel key={index} page={page}/>;
   if(index===13)return <ProgramSchedule key={index} page={page}/>;
   if(index===14)return <WeeklySchedule key={index} page={page}/>;
   return <SectionContent key={index} page={page} section={section} index={index}/>;
  })}
  {/* <section className="next-page" aria-label="Дараагийн хуудас">
   <div>
    <span className="next-eyebrow">ДАРААГИЙН ХУУДАС · 02</span>
    <h2>Компанийн тухай</h2>
    <p>UBS телевизийн түүх, зорилго, үнэт зүйлстэй танилцаарай.</p>
   </div>
   <Link className="button primary" href={route('company')}>Үргэлжлүүлэн унших <span aria-hidden="true">→</span></Link>
  </section> */}
 </Site>;
}
