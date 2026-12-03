'use client';
import {useState} from 'react';
import Link from 'next/link';
export function SiteNav({items,active}:{items:{slug:string;title:string;href:string}[];active:string}){
 const [open,setOpen]=useState(false);
 return <><button className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" aria-label={open?'Цэс хаах':'Цэс нээх'} onClick={()=>setOpen(!open)}>{open?'✕':'☰'}</button><nav id="site-navigation" className={`nav ${open?'open':''}`} aria-label="Үндсэн цэс">{items.map(x=><Link key={x.slug} href={x.href} onClick={()=>setOpen(false)} aria-current={active===x.slug?'page':undefined} className={active===x.slug?'active':''}>{x.title}</Link>)}</nav></>;
}
