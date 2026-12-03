'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
export function SiteNav({items,active}:{items:{slug:string;title:string;href:string}[];active:string}){
 const [open,setOpen]=useState(false);
 useEffect(()=>{if(!open)return;const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape')setOpen(false)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[open]);
 return <><button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" aria-label={open?'Цэс хаах':'Цэс нээх'} onClick={()=>setOpen(v=>!v)}><span aria-hidden="true">{open?'✕':'☰'}</span><span>Цэс</span></button><nav id="site-navigation" className={`nav ${open?'open':''}`} aria-label="Үндсэн цэс">{items.map(x=><Link key={x.slug} href={x.href} onClick={()=>setOpen(false)} aria-current={active===x.slug?'page':undefined} className={active===x.slug?'active':''}>{x.title}</Link>)}</nav></>;
}
