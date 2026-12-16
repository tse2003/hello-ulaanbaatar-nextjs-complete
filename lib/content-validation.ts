import {defaultPage} from './default-content';
import type {Block,PageSlug,SitePage} from './content-types';
import staticPaths from '../content/media.json';
const knownMedia=new Set(staticPaths);
export const UPLOAD_ID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
export class ValidationError extends Error {}
function fail(message:string):never {throw new ValidationError(message);}
function obj(v:unknown):Record<string,unknown> {
  if(!v || typeof v!=='object' || Array.isArray(v)) fail('Өгөгдлийн бүтэц буруу байна.');
  return v as Record<string,unknown>;
}
function arr(v:unknown,max:number,min=0):unknown[] {
  if(!Array.isArray(v)||v.length>max||v.length<min) fail('Жагсаалтын хэмжээ буруу байна.');
  return v;
}
function str(v:unknown,max=10000,required=false):string {
  if(typeof v!=='string'||v.length>max||(required&&!v.trim())) fail('Текстийн утга буруу эсвэл дутуу байна.');
  return v;
}
function integer(v:unknown,min:number,max:number) {
  if(typeof v!=='number'||!Number.isInteger(v)||v<min||v>max) fail('Тоон утга буруу байна.');
  return v;
}
function boolean(v:unknown) {if(typeof v!=='boolean') fail('Сонголтын утга буруу.');return v;}
function url(v:unknown) {
  const value=str(v,2000,true);
  try { const parsed=new URL(value); if(!['https:','http:'].includes(parsed.protocol)) fail('Зөвхөн HTTP(S) холбоос оруулна.'); }
  catch {fail('Холбоос буруу байна.');}
  return value;
}
export function imagePath(v:unknown) {
  const value=str(v,300,true);
  if(!knownMedia.has(value)&&!(value.startsWith('uploads/')&&UPLOAD_ID.test(value.slice(8)))) fail('Зургийн файлыг жагсаалтаас сонгоно уу.');
  return value;
}
function block(v:unknown):Block {
  const b=obj(v),kind=str(b.kind,20,true);
  if(kind==='image') return {kind,src:imagePath(b.src),width:integer(b.width??640,1,10000),height:integer(b.height??640,1,10000),alt:str(b.alt??'',500),...(b.href?{href:url(b.href)}:{})};
  if(kind==='link') return {kind,text:str(b.text,500,true),href:url(b.href)};
  if(kind==='video'){
    const id=str(b.id,11,true);if(!/^[A-Za-z0-9_-]{11}$/.test(id))fail('YouTube видеоны ID 11 тэмдэгт байх ёстой.');
    return {kind,id,title:str(b.title??'',500)};
  }
  if(!['text','heading','bullet'].includes(kind)) fail('Контентын төрөл буруу байна.');
  return {kind,text:str(b.text,15000,true)};
}
export function validatePage(slug:PageSlug,input:unknown):SitePage {
  const p=obj(input),original=defaultPage(slug);
  const banner=block(p.banner);if(banner.kind!=='image')fail('Баннер нь зураг байна.');
  const sections=arr(p.sections,60,slug==='about'?15:0).map(v=>{
    const s=obj(v);
    return {heading:str(s.heading??'',500),columns:arr(s.columns,30).map(col=>arr(col,50,1).map(block))};
  });
  const result:SitePage={slug,title:str(p.title,200,true),eyebrow:str(p.eyebrow,200),sourceFile:original.sourceFile,banner,sections};
  if(slug==='about'){
    const youtube=sections[12];
    if(youtube.columns.length!==2||youtube.columns[0][0]?.kind!=='image'||!youtube.columns[1].some(b=>b.kind==='heading')||!youtube.columns[1].some(b=>b.kind==='text')||!youtube.columns[1].some(b=>b.kind==='link')) fail('YouTube тусгай хэсгийн зураг, гарчиг, текст, холбоос шаардлагатай.');
    const hero=obj(p.hero);
    result.hero={heading:str(hero.heading,100,true),accent:str(hero.accent,100,true),lead:str(hero.lead,500,true),intro:str(hero.intro,1500,true)};
    result.programRows=arr(p.programRows,40).map(v=>{const r=obj(v);return {name:str(r.name,200,true),minutes:integer(r.minutes,1,1440),description:str(r.description,1500)};});
    result.weeklyRows=arr(p.weeklyRows,20).map(v=>{const r=obj(v);return {day:str(r.day,100,true),topics:arr(r.topics,20,1).map(t=>str(t,300,true)),description:str(r.description,1500),guest:str(r.guest,1500),repeat:boolean(r.repeat)};});
  }
  if(slug==='company') result.stats=arr(p.stats,10).map(v=>{const r=obj(v);return {value:str(r.value,100,true),label:str(r.label,200,true)};});
  if(slug==='sponsors') result.sponsors=arr(p.sponsors,100).map(v=>{const r=obj(v);return {name:str(r.name,200,true),src:imagePath(r.src),featured:boolean(r.featured)};});
  return result;
}
export function uploadedIds(page:SitePage) {
  const values=[page.banner.src,...page.sections.flatMap(s=>s.columns.flatMap(c=>c.map(b=>b.src))),...(page.sponsors??[]).map(s=>s.src)];
  return [...new Set(values.filter((v):v is string=>Boolean(v?.startsWith('uploads/'))).map(v=>v.slice(8)))];
}
