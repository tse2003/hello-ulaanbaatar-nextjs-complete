import Link from 'next/link';
import type { CSSProperties } from 'react';
import raw from './site-data.json';
import { SiteNav } from './site-nav';

export type Block = {kind:string;src?:string;alt?:string;width?:number;height?:number;href?:string;text?:string;id?:string;title?:string};
export type Section = {heading?:string;columns:Block[][]};
export type SitePage = {slug:string;title:string;eyebrow:string;banner:Block;sections:Section[];sourceFile:string};
const homeSlug = 'about';
export const pages = [...(raw.pages as SitePage[])].sort((a,b)=>Number(b.slug===homeSlug)-Number(a.slug===homeSlug));
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const media = (name?:string) => `${base}/media/${name || ''}`;
export const route = (slug:string) => slug === homeSlug ? '/' : `/${slug}/`;
export const getPage = (slug:string) => pages.find(p=>p.slug===slug);
const channel='https://www.youtube.com/@%D0%A1%D0%B0%D0%B9%D0%BD%D1%83%D1%83%D0%A3%D0%BB%D0%B0%D0%B0%D0%BD%D0%B1%D0%B0%D0%B0%D1%82%D0%B0%D1%80';
const cardArt:Record<string,string> = {company:'3586ef71b6d41b3eb981ff3d92356c6e.jpg',about:'ac40ee34738f132eedd7317da25186a5.jpg',team:'90c43547e6795f5cc2c9ed2caf2aa697.jpg',sponsors:'05cb3a92509049fef542a432fbfad70d.jpg','fashion-fitness':'f03236d07304b63b52875ba31dcde6ae.jpg',partnership:'6f4e95367b4bf17f982e25542ae4fcf6.jpg'};
const captions:Record<string,string> = {company:'UBS телевизийн түүх, үнэт зүйл, зорилго',about:'Нэвтрүүлгийн тухай, зорилго, видео, хөтөлбөрийн бүтэц',team:'Продюсер, найруулагч, хөтлөгчид болон арын алба',sponsors:'Нэвтрүүлгийг дэмжигч байгууллагууд','fashion-fitness':'Нэвтрүүлгийн агуулга, булангууд, хөтөлбөр',partnership:'Хамтын ажиллагааны танилцуулга, материал'};
const numbers=['01','02','03','04','05','06'];

export function Header({active}:{active:string}){
 return <><a className="skip" href="#main">Үндсэн агуулга руу</a><div className="topline"><div className="shell top-inner"><span><span className="tiny-sun"/> UBS TV · HELLO ULAANBAATAR</span><a href={channel} target="_blank" rel="noopener noreferrer">YouTube <span aria-hidden>↗</span></a></div></div><header className="header"><div className="shell header-inner"><Link className="brand" href="/" aria-label="Сайн уу Улаанбаатар — нүүр хуудас"><img src={media(raw.logo.src)} alt="UBS" width="65" height="44"/><span>Сайн уу,<br/><b>Улаанбаатар</b></span></Link><SiteNav active={active} items={pages.map(p=>({slug:p.slug,title:p.slug===homeSlug?'Нүүр':p.title,href:route(p.slug)}))}/><Link href="/partnership/" className="header-cta">Хамтрах <span aria-hidden>↗</span></Link></div></header></>;
}
function Picture({block,label,document=false}:{block:Block;label:string;document?:boolean}){
 const external=Boolean(block.href);
 return <a className={`photo ${document?'doc-photo':''}`} href={block.href || media(block.src)} target="_blank" rel="noopener noreferrer" aria-label={external?'YouTube хуудас нээх':`${label} — зургийг бүтэн хэмжээгээр нээх`}><img src={media(block.src)} width={block.width} height={block.height} alt={block.alt || label} loading="lazy"/><span className="zoom" aria-hidden>{external?'↗':'⤢'}</span></a>;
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
function SectionContent({section,page,index}:{section:Section;page:SitePage;index:number}){
 if(section.heading&&!section.columns.length) return <div className="section-title" id={`section-${index}`}><span className="section-dot"/><h2>{section.heading}</h2></div>;
 const isTeam=page.slug==='team';
 const isDoc=page.slug==='sponsors'||page.slug==='partnership'||(page.slug==='fashion-fitness'&&index===8)||(page.slug==='about'&&index>=13);
 const isGallery=section.columns.every(c=>c.every(b=>b.kind==='image'));
 const isSplit=section.columns.length===2&&!isGallery&&section.columns.some(c=>c.every(b=>b.kind==='image'));
 const quote=page.slug==='about'&&index===1;
 const cn=['section-grid',isTeam?'team-grid':'',isDoc?'document-grid':'',isGallery?'gallery-grid':'',isSplit?'split-grid':'',quote?'quote-grid':'',isTeam&&index===1?'featured-person':'',page.slug==='about'&&index===2?'mission-grid':'',page.slug==='about'&&index===11?'topics-grid':''].filter(Boolean).join(' ');
 return <section id={`section-${index}`} className="content-section">{section.heading&&<h2>{section.heading}</h2>}<div className={cn} style={{'--columns':Math.min(section.columns.length,3)} as CSSProperties}>{section.columns.map((col,i)=><article className={`content-card ${col.every(b=>b.kind==='image')?'image-only':''} ${col.every(b=>b.kind==='text'||b.kind==='heading'||b.kind==='bullet')?'text-only':''}`} key={i}><Blocks blocks={col} page={page} document={isDoc}/></article>)}</div></section>;
}
function NavigationCards({active}:{active:string}){
 return <section className="explore"><div className="section-title"><span className="section-dot"/><h2>Нэвтрүүлэгтэй танилцах</h2></div><div className="explore-grid">{pages.filter(p=>p.slug!==active).map((p,i)=><Link className="explore-card" key={p.slug} href={route(p.slug)}><div className="explore-photo"><img src={media(cardArt[p.slug])} alt="" loading="lazy"/><span>{numbers[pages.indexOf(p)]}</span></div><div className="explore-text"><h3>{p.title}</h3><p>{captions[p.slug]}</p><span className="arrow" aria-hidden>↗</span></div></Link>)}</div></section>;
}
function Hero({page}:{page:SitePage}){
 const home=page.slug===homeSlug;
 if(home)return <section className="home-hero"><div className="shell hero-grid"><div className="hero-copy"><span className="kicker"><span className="sun-mark">✳</span> UBS ТЕЛЕВИЗИЙН ӨГЛӨӨНИЙ ХӨТӨЛБӨР</span><h1>Сайн уу,<br/><span>Улаанбаатар.</span></h1><p>Шинэ өглөө. Шинэ мэдээлэл. Шинэ боломж.</p><p className="hero-intro">Улаанбаатар хотын мэдээ, танин мэдэхүй, сонирхолтой ярилцлага, өдөр тутмын хэрэгтэй зөвлөгөөг нэг дороос.</p><div className="hero-buttons"><a className="button orange" href="#section-0">Нэвтрүүлэгтэй танилцах <span aria-hidden>↓</span></a><a className="button ghost" href={channel} target="_blank" rel="noopener noreferrer"><span className="play-icon">▶</span> Видео үзэх</a></div><div className="hero-caption"><span className="live-dot"/> HELLO ULAANBAATAR · UBS TV <span className="hero-caption-divider"/> ӨДӨР БҮРИЙН МЭДЭЭЛЭЛ</div></div><div className="hero-visual"><img className="hero-image" src={media(page.banner.src)} alt="Hello Ulaanbaatar нэвтрүүлгийн эх баннер" fetchPriority="high"/><div className="hero-tag"><span>ӨГЛӨӨНИЙ ХӨТӨЛБӨР</span><strong>HELLO<br/>ULAANBAATAR</strong></div></div></div></section>;
 return <section className="sub-hero"><div className="shell sub-grid"><div><Link className="breadcrumb" href="/">Нүүр <span> / </span></Link><span className="breadcrumb">{page.title}</span><div className="kicker"><span className="sun-mark">✳</span> HELLO ULAANBAATAR</div><h1>{page.title}</h1><p>{captions[page.slug]}</p></div><img src={media(page.banner.src)} alt={`${page.title} — эх сайтын баннер`} fetchPriority="high"/></div></section>;
}
function Footer(){return <footer className="footer"><div className="shell footer-grid"><div><Link href="/" className="brand footer-brand"><img src={media(raw.logo.src)} alt="UBS" width="62" height="42"/><span>Сайн уу,<br/><b>Улаанбаатар</b></span></Link><p>UBS TV · HELLO ULAANBAATAR</p></div><div><h3>Цэс</h3>{pages.map(p=><Link key={p.slug} href={route(p.slug)}>{p.title}</Link>)}</div><div><h3>Холбоо барих</h3><p>UBS телевизийн байр, Баянгол дүүрэг, 11-р хороо, Хасбаатарын гудамж 47.</p><a href="tel:+97611368108">(976) 11-368108</a><a href="tel:+97611300435">(976) 11-300435</a><a href={channel} target="_blank" rel="noopener noreferrer">YouTube ↗</a></div></div><div className="shell footer-bottom"><span>UBS TV | HELLO ULAANBAATAR</span><a href="https://sites.google.com/view/helloulaanbaatar/" target="_blank" rel="noopener noreferrer">Эх сайт ↗</a></div></footer>}
export function Site({page}:{page:SitePage}){return <><Header active={page.slug}/><main id="main" className={page.slug===homeSlug?'morning-home':undefined}><Hero page={page}/><div className="shell main-content">{page.slug==='company'&&<><div className="stats"><div><strong>1992</strong><span>UBS телевиз байгуулагдсан</span></div><div><strong>34 жил</strong><span>Эх сайтын танилцуулгаар</span></div><div><strong>2021</strong><span>Өглөөний хөтөлбөрийн эхлэл</span></div></div></>}{page.sections.map((s,i)=><SectionContent key={i} page={page} section={s} index={i}/>)}{page.slug===homeSlug&&<section className="next-page" aria-label="Дараагийн хуудас"><div><span className="next-eyebrow">ДАРААГИЙН ХУУДАС · 02</span><h2>Компанийн тухай</h2><p>UBS телевизийн түүх, зорилго, үнэт зүйлстэй танилцаарай.</p></div><Link className="button blue" href={route('company')}>Үргэлжлүүлэн унших <span aria-hidden>→</span></Link></section>}<NavigationCards active={page.slug}/></div></main><Footer/></>}
