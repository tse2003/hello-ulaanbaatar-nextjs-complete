import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { SiteNav } from './site-nav';

export type Block = {kind:string;src?:string;alt?:string;width?:number;height?:number;href?:string;text?:string;id?:string;title?:string};
export type Section = {heading?:string;columns:Block[][]};
export type SitePage = {slug:string;title:string;eyebrow:string;banner:Block;sections:Section[];sourceFile:string};
const homeSlug = 'about';
// Shared menu labels only. Page content is defined in its own route.
const pages = [
  {
    "slug": "about",
    "title": "Танилцуулга"
  },
  {
    "slug": "company",
    "title": "Компанийн тухай"
  },
  {
    "slug": "team",
    "title": "Хамт олон"
  },
  {
    "slug": "sponsors",
    "title": "Ивээн тэтгэгч"
  },
  {
    "slug": "fashion-fitness",
    "title": "Fashion and Fitness"
  },
  {
    "slug": "partnership",
    "title": "Хамтын ажиллагаа"
  }
];
const logo: Block = {
  kind: 'image',
  src: 'logos/0bd64bf3b2eeab610a467af8de5dc8fb.jpg',
  width: 328,
  height: 143,
};
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const media = (name?:string) => `${base}/media/${name || ''}`;
export const route = (slug:string) => slug === homeSlug ? '/' : `/${slug}/`;
const channel='https://www.youtube.com/@%D0%A1%D0%B0%D0%B9%D0%BD%D1%83%D1%83%D0%A3%D0%BB%D0%B0%D0%B0%D0%BD%D0%B1%D0%B0%D0%B0%D1%82%D0%B0%D1%80';
const cardArt:Record<string,string> = {company:'company/3586ef71b6d41b3eb981ff3d92356c6e.jpg',about:'home/ac40ee34738f132eedd7317da25186a5.jpg',team:'banners/90c43547e6795f5cc2c9ed2caf2aa697.jpg',sponsors:'sponsors/05cb3a92509049fef542a432fbfad70d.jpg','fashion-fitness':'banners/f03236d07304b63b52875ba31dcde6ae.jpg',partnership:'banners/6f4e95367b4bf17f982e25542ae4fcf6.jpg'};
const captions:Record<string,string> = {company:'UBS телевизийн түүх, үнэт зүйл, зорилго',about:'Нэвтрүүлгийн тухай, зорилго, видео, хөтөлбөрийн бүтэц',team:'Продюсер, найруулагч, хөтлөгчид болон арын алба',sponsors:'Нэвтрүүлгийг дэмжигч байгууллагууд','fashion-fitness':'Нэвтрүүлгийн агуулга, булангууд, хөтөлбөр',partnership:'Хамтын ажиллагааны танилцуулга, материал'};
const numbers=['01','02','03','04','05','06'];
const homeSections:Record<number,string>={3:'Нэвтрүүлгийн онцлох агшнууд',5:'Онцлох видео, ярилцлага',7:'Мэдээ, сошиал контент',10:'Зөвлөгөө, мэдээллийн булангууд'};
function Sunrise({className=''}:{className?:string}){return <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M11 31a13 13 0 0 1 26 0M5 36h38M12 41h24M24 4v7M5 15l6 5M43 15l-6 5M2 29h6M40 29h6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"/></svg>}
function Brand({footer=false}:{footer?:boolean}){return <Link className={`brand ${footer?'footer-brand':''}`} href="/" aria-label="Сайн уу Улаанбаатар — нүүр хуудас"><span className="brand-logo"><img src={media(logo.src)} alt="UBS телевиз" width={logo.width} height={logo.height}/></span><span className="brand-divider"/><span className="brand-name">Сайн уу, Улаанбаатар<span>HELLO ULAANBAATAR</span></span></Link>}
function SectionHeading({title,label,id}:{title:string;label?:string;id?:string}){return <div className="section-title" id={id}><div><span className="section-overline">{label||'HELLO ULAANBAATAR'}</span><h2>{title}</h2></div><span className="section-rule" aria-hidden="true"/></div>}
export function QuickLinks(){const links=[{n:'01',title:'Танилцуулга',desc:'Нэвтрүүлгийн тухай',href:'#section-0'},{n:'02',title:'Видео, ярилцлага',desc:'Онцлох дугаарууд',href:'#section-5'},{n:'03',title:'Нэвтрүүлгийн булан',desc:'Мэдлэг, зөвлөгөө',href:'#section-10'},{n:'04',title:'Хөтөлбөр',desc:'Бүтэц, төлөвлөгөө',href:'#section-13'}];return <nav className="quick-nav" aria-label="Нүүр хуудасны агуулга">{links.map(l=><a key={l.n} href={l.href}><span className="quick-num">{l.n}</span><span><strong>{l.title}</strong><small>{l.desc}</small></span><span className="quick-arrow" aria-hidden="true">↗</span></a>)}</nav>}

export function Header({active}:{active:string}){
 return <><a className="skip" href="#main">Үндсэн агуулга руу</a>
 <div className="topline"><div className="shell top-inner"><span className="official-label"><span className="tiny-sun"/> UBS ТЕЛЕВИЗИЙН АЛБАН ЁСНЫ ХӨТӨЛБӨР</span><div className="top-links"><span>УЛААНБААТАР, МОНГОЛ</span><a href={channel} target="_blank" rel="noopener noreferrer">YouTube ↗</a></div></div></div>
 <header className="header"><div className="shell header-inner"><Brand/><SiteNav active={active} items={pages.map(p=>({slug:p.slug,title:p.slug===homeSlug?'Нүүр':p.title,href:route(p.slug)}))}/><Link href="/partnership/" className="header-cta">Хамтран ажиллах <span aria-hidden="true">↗</span></Link></div></header></>;
}
function Picture({block,label,document=false}:{block:Block;label:string;document?:boolean}){
 const className=`photo ${document?'doc-photo':''}`;
 const picture=<img src={media(block.src)} width={block.width} height={block.height} alt={block.alt || label} loading="lazy"/>;
 return block.href
  ? <a className={className} href={block.href} target="_blank" rel="noopener noreferrer" aria-label="Гадаад холбоос нээх">{picture}</a>
  : <div className={className}>{picture}</div>;
}
function Blocks({blocks,page,document=false}:{blocks:Block[];page:SitePage;document?:boolean}){
 const label=blocks.find(b=>b.kind==='heading'||b.kind==='text')?.text || page.title;
 return <>{blocks.map((b,i)=>{
 if(b.kind==='image') return <Picture key={i} block={b} label={label} document={document}/>;
 if(b.kind==='video') return <div className="video-wrap" key={i}><iframe loading="lazy" src={`https://www.youtube-nocookie.com/embed/${b.id}`} title={b.title || 'YouTube видео'} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/><a className="watch-link" href={`https://www.youtube.com/watch?v=${b.id}`} target="_blank" rel="noopener noreferrer">YouTube дээр үзэх ↗</a></div>;
 if(b.kind==='link') return <a className="button blue small" key={i} href={b.href} target="_blank" rel="noopener noreferrer">{b.text} <span aria-hidden>↗</span></a>;
 if(b.kind==='heading') return <h3 key={i}>{b.text}</h3>;
 if(b.kind==='bullet') return <p key={i} className="bullet">{b.text}</p>;
 return <p key={i}>{b.text}</p>;
 })}</>;
}
export function SectionContent({section,page,index}:{section:Section;page:SitePage;index:number}){
 if(section.heading&&!section.columns.length) return <SectionHeading id={`section-${index}`} title={page.slug===homeSlug?(homeSections[index]||section.heading):section.heading} label={page.slug===homeSlug?({3:'ГЭРЭЛ ЗУРАГ',5:'ВИДЕО САН',7:'СОШИАЛ МЕДИА',10:'ӨДӨР ТУТМЫН МЭДЛЭГ'} as Record<number,string>)[index]:page.eyebrow}/>;
 const isTeam=page.slug==='team';
 const isDoc=page.slug==='sponsors'||page.slug==='partnership'||(page.slug==='fashion-fitness'&&index===8)||(page.slug==='about'&&index>=13);
 const isGallery=section.columns.every(c=>c.every(b=>b.kind==='image'));
 const isSplit=section.columns.length===2&&!isGallery&&section.columns.some(c=>c.every(b=>b.kind==='image'));
 const quote=page.slug==='about'&&index===1;
 const cn=['section-grid',isTeam?'team-grid':'',isDoc?'document-grid':'',isGallery?'gallery-grid':'',isSplit?'split-grid':'',quote?'quote-grid':'',isTeam&&index===1?'featured-person':'',page.slug==='about'&&index===2?'mission-grid':'',page.slug==='about'&&index===11?'topics-grid':''].filter(Boolean).join(' ');
 return <section id={`section-${index}`} className={`content-section content-${page.slug}-${index}`}>{page.slug===homeSlug&&index===0&&<SectionHeading title="Нэвтрүүлгийн тухай" label="БИДНИЙ ТУХАЙ"/>}{page.slug===homeSlug&&index===13&&<SectionHeading title="Нэвтрүүлгийн хөтөлбөр" label="ЭФИРИЙН БҮТЭЦ"/>}{section.heading&&<h2>{section.heading}</h2>}<div className={cn} style={{'--columns':Math.min(section.columns.length,3)} as CSSProperties}>{section.columns.map((col,i)=><article className={`content-card ${col.every(b=>b.kind==='image')?'image-only':''} ${col.every(b=>b.kind==='text'||b.kind==='heading'||b.kind==='bullet')?'text-only':''}`} key={i}><Blocks blocks={col} page={page} document={isDoc}/></article>)}</div></section>;
}
function NavigationCards({active}:{active:string}){
 return <section className="explore"><SectionHeading title="Цааш үргэлжлүүлэн танилцах" label="ВЕБСАЙТЫН БУСАД ХЭСЭГ"/><div className="explore-grid">{pages.filter(p=>p.slug!==active).map((p,i)=><Link className="explore-card" key={p.slug} href={route(p.slug)}><div className="explore-photo"><img src={media(cardArt[p.slug])} alt="" loading="lazy"/><span>{numbers[pages.indexOf(p)]}</span></div><div className="explore-text"><h3>{p.title}</h3><p>{captions[p.slug]}</p><span className="arrow" aria-hidden>↗</span></div></Link>)}</div></section>;
}
function Hero({page}:{page:SitePage}){
 const home=page.slug===homeSlug;
 if(home)return <section className="home-hero"><div className="shell hero-grid">
 <div className="hero-copy"><div className="hero-edition"><Sunrise/><span>ӨГЛӨӨНИЙ НЭВТРҮҮЛЭГ</span><span className="edition-line"/></div>
 <div className="hero-network">UBS TV <span>•</span> HELLO ULAANBAATAR</div>
 <h1>Сайн уу<br/><span>Улаанбаатар</span></h1>
 <p className="hero-lead">Өглөө бүрийг мэдээлэл, мэдлэгээр эхлүүлээрэй.</p>
 <p className="hero-intro">Нийслэлийн мэдээ, сонирхолтой зочид, танин мэдэхүйн булан, өдөр тутмын хэрэгтэй зөвлөгөөг нэг дороос.</p>
 <div className="hero-buttons"><a className="button primary" href="#section-0">Нэвтрүүлэгтэй танилцах <span aria-hidden="true">→</span></a><a className="button ghost" href={channel} target="_blank" rel="noopener noreferrer"><span className="play-icon" aria-hidden="true">▶</span> Видео үзэх</a></div></div>
 <figure className="hero-visual"><div className="broadcast-frame"><div className="broadcast-top"><span><i/> HELLO ULAANBAATAR</span><span>UBS TV</span></div><img className="hero-image" src={media(page.banner.src)} width={page.banner.width} height={page.banner.height} alt="Сайн уу Улаанбаатар нэвтрүүлгийн албан ёсны баннер" fetchPriority="high"/><figcaption className="broadcast-bottom"><span className="broadcast-sun"><Sunrise/></span><div><strong>Таны өглөөний хөтөлбөр</strong><small>МЭДЭЭЛЭЛ · ТАНИН МЭДЭХҮЙ · ЯРИЛЦЛАГА</small></div></figcaption></div></figure>
 </div><div className="shell hero-bottom"><div><strong>2021</strong><span>Нэвтрүүлгийн эхлэл</span></div><div><strong>Өглөө бүр</strong><span>Мэдээ, мэдээлэл</span></div><div><strong>UBS TV</strong><span>Телевизийн хөтөлбөр</span></div></div></section>;
 return <section className="sub-hero"><div className="shell sub-grid"><div><Link className="breadcrumb" href="/">Нүүр <span> / </span></Link><span className="breadcrumb">{page.title}</span><div className="hero-edition"><Sunrise/><span>HELLO ULAANBAATAR</span><span className="edition-line"/></div><h1>{page.title}</h1><p>{captions[page.slug]}</p></div><div className="sub-art"><img src={media(page.banner.src)} width={page.banner.width} height={page.banner.height} alt={`${page.title} — эх сайтын баннер`} fetchPriority="high"/></div></div></section>;
}
function Footer(){return <footer className="footer"><div className="shell footer-grid"><div><Brand footer/><p>UBS телевизийн өглөөний хөтөлбөрийн албан ёсны вебсайт.</p><a className="footer-channel" href={channel} target="_blank" rel="noopener noreferrer">▶ YouTube сувгаар зочлох ↗</a></div><div><h3>Цэс</h3>{pages.map(p=><Link key={p.slug} href={route(p.slug)}>{p.title}</Link>)}</div><div><h3>Холбоо барих</h3><p>UBS телевизийн байр, Баянгол дүүрэг, 11-р хороо, Хасбаатарын гудамж 47.</p><a href="tel:+97611368108">(976) 11-368108</a><a href="tel:+97611300435">(976) 11-300435</a><a href={channel} target="_blank" rel="noopener noreferrer">YouTube ↗</a></div></div><div className="shell footer-bottom"><span>© UBS TV · HELLO ULAANBAATAR</span><a href="https://sites.google.com/view/helloulaanbaatar/" target="_blank" rel="noopener noreferrer">Эх сайт ↗</a></div></footer>}
// Shared section renderer; each route controls its own content composition.
export function PageSections({page}:{page:SitePage}){
 return <>{page.sections.map((section,index)=><SectionContent key={index} page={page} section={section} index={index}/>)}</>;
}

// Shared site chrome; route-specific content lives in each page.tsx.
export function Site({page,children}:{page:SitePage;children:ReactNode}){
 return <>
  <Header active={page.slug}/>
  <main id="main" className={page.slug===homeSlug?'morning-home':undefined}>
   <Hero page={page}/>
   <div className="shell main-content">
    {children}
    {/* <NavigationCards active={page.slug}/> */}
   </div>
  </main>
  <Footer/>
 </>;
}
