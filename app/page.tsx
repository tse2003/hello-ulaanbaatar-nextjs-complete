import Link from 'next/link';
import {Site, getPage, PageSections, QuickLinks, route} from './site';

// Нүүр — нэвтрүүлгийн танилцуулга.
export default function HomePage(){
 const page=getPage('about')!;
 return <Site page={page}>
  <QuickLinks/>
  <PageSections page={page}/>
  <section className="next-page" aria-label="Дараагийн хуудас">
   <div>
    <span className="next-eyebrow">ДАРААГИЙН ХУУДАС · 02</span>
    <h2>Компанийн тухай</h2>
    <p>UBS телевизийн түүх, зорилго, үнэт зүйлстэй танилцаарай.</p>
   </div>
   <Link className="button primary" href={route('company')}>Үргэлжлүүлэн унших <span aria-hidden="true">→</span></Link>
  </section>
 </Site>;
}
