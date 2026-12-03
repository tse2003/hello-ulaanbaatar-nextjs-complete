import {notFound} from 'next/navigation';
import type {Metadata} from 'next';
import {Site,pages,getPage} from '../site';
export const dynamicParams=false;
// Keep /about/ available as a legacy alias for existing links.
export function generateStaticParams(){return pages.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params; const p=getPage(slug);
 return {title:p?`${p.title} | Сайн уу Улаанбаатар`:'Сайн уу Улаанбаатар',...(slug==='about'?{robots:{index:false,follow:true}}:{})};
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const p=getPage(slug); if(!p)notFound(); return <Site page={p}/>;
}
