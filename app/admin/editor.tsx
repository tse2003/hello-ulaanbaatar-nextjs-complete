'use client';
import {useState,type ReactNode,type FormEvent} from 'react';
import {useRouter} from 'next/navigation';
import {PAGE_LABELS,PAGE_SLUGS,type PageSlug,type SitePage,type EditablePage,type MediaOption,type Block,type Section} from '../../lib/content-types';
import {media,apiPath} from '../../lib/media';
import './admin.css';
const names:Record<string,string>={text:'Текст',heading:'Гарчиг',bullet:'Жагсаалт',image:'Зураг',video:'YouTube бичлэг',link:'Холбоос'};
async function requestJson(path:string,options:RequestInit){
 const response=await fetch(apiPath(path),options);
 const data=await response.json().catch(()=>({error:'Серверээс хариу ирсэнгүй.'}));
 if(!response.ok)throw new Error(data.error||'Алдаа гарлаа.');
 return data;
}
const errorMessage=(e:unknown)=>e instanceof Error?e.message:'Алдаа гарлаа.';
function button(label:string,onClick:()=>void,kind='secondary',disabled=false){return <button type="button" className={'adm-button '+kind} onClick={onClick} disabled={disabled}>{label}</button>;}
function Field({label,children}:{label:string;children:ReactNode}){return <label className="adm-field"><span>{label}</span>{children}</label>;}
function TextField({label,value,onChange,multi=false}:{label:string;value:string;onChange:(v:string)=>void;multi?:boolean}){
 return <Field label={label}>{multi?<textarea rows={3} value={value} onChange={e=>onChange(e.target.value)}/>:<input value={value} onChange={e=>onChange(e.target.value)}/>}</Field>;
}
function Numeric({label,value,onChange}:{label:string;value:number;onChange:(v:number)=>void}){
 return <Field label={label}><input type="number" min={1} max={10000} value={value} onChange={e=>onChange(Number(e.target.value))}/></Field>;
}
export function AdminLogin({configured,notice}:{configured:boolean;notice?:string}){
 const router=useRouter(),[username,setUsername]=useState(''),[password,setPassword]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(notice||'');
 async function login(e:FormEvent){
  e.preventDefault();setBusy(true);setError('');
  try{await requestJson('/api/admin/session/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username,password})});setPassword('');router.refresh();}
  catch(e){setError(errorMessage(e));}finally{setBusy(false);}
 }
 return <main className="adm-login"><div className="adm-login-card">
  <div className="adm-lock" aria-hidden="true">UBS</div><p className="adm-overline">HELLO ULAANBAATAR</p>
  <h1>Админ нэвтрэх</h1><p className="adm-muted">Вебсайтын контентоо удирдах хэсэг.</p>
  {!configured&&<p className="adm-alert" role="alert">Админ нууц үг болон MongoDB тохиргоог .env.local файлд тохируулна уу. README-д алхмуудыг оруулсан.</p>}
  {error&&<p className="adm-alert" role="alert">{error}</p>}
  <form onSubmit={login} className="adm-stack">
   <Field label="Нэвтрэх нэр"><input autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} required disabled={!configured||busy}/></Field>
   <Field label="Нууц үг"><input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required disabled={!configured||busy}/></Field>
   <button className="adm-button primary" disabled={!configured||busy}>{busy?'Нэвтэрч байна…':'Нэвтрэх'}</button>
  </form>
  <a className="adm-back" href={apiPath('/')}>← Вебсайт руу буцах</a>
 </div></main>;
}
type PickerProps={value:string;onChange:(value:string)=>void;images:MediaOption[];onUpload:(a:MediaOption)=>void};
function ImagePicker({value,onChange,images,onUpload}:PickerProps){
 const [busy,setBusy]=useState(false),[error,setError]=useState('');
 async function upload(file:File){
  if(file.size>4*1024*1024){setError('Зураг 4 MB-аас бага байх ёстой.');return;}
  setBusy(true);setError('');
  try{const form=new FormData();form.set('file',file);const uploaded=await requestJson('/api/admin/upload/',{method:'POST',body:form}) as MediaOption;onUpload(uploaded);onChange(uploaded.src);}
  catch(e){setError(errorMessage(e));}finally{setBusy(false);}
 }
 return <div className="adm-image">
  <div className="adm-preview">{value?<img src={media(value)} alt="Сонгосон зураг"/>:<span>Зураг сонгоогүй</span>}</div>
  <div className="adm-stack">
   <Field label="Зураг сонгох"><select value={value} onChange={e=>onChange(e.target.value)}><option value="">Зураг сонгоно уу</option>{value&&!images.some(i=>i.src===value)&&<option value={value}>{value}</option>}{images.map(i=><option key={i.src} value={i.src}>{i.name}</option>)}</select></Field>
   <Field label={busy?'Хуулж байна…':'Шинэ зураг оруулах (JPG, PNG, WebP · 4 MB хүртэл)'}><input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e=>{const file=e.target.files?.[0];if(file)void upload(file);e.target.value='';}}/></Field>
   {error&&<p className="adm-alert" role="alert">{error}</p>}
  </div>
 </div>;
}
type ImageProps={images:MediaOption[];onUpload:(a:MediaOption)=>void};
function ImageBlock({block,onChange,images,onUpload}:{block:Block;onChange:(b:Block)=>void}&ImageProps){
 return <div className="adm-stack">
  <ImagePicker value={block.src||''} onChange={src=>onChange({...block,src})} images={images} onUpload={onUpload}/>
  <TextField label="Зургийн тайлбар" value={block.alt||''} onChange={alt=>onChange({...block,alt})}/>
  <div className="adm-two"><Numeric label="Өргөн (px)" value={block.width??640} onChange={width=>onChange({...block,width})}/><Numeric label="Өндөр (px)" value={block.height??640} onChange={height=>onChange({...block,height})}/></div>
  <TextField label="Зураг дээр дарах холбоос (сонголттой)" value={block.href||''} onChange={href=>onChange({...block,href})}/>
 </div>;
}
function BlockFields({block,onChange,images,onUpload}:{block:Block;onChange:(b:Block)=>void}&ImageProps){
 if(block.kind==='image')return <ImageBlock {...{block,onChange,images,onUpload}}/>;
 if(block.kind==='video')return <div className="adm-stack"><TextField label="YouTube видео ID (11 тэмдэгт)" value={block.id||''} onChange={id=>onChange({...block,id})}/><TextField label="Гарчиг" value={block.title||''} onChange={title=>onChange({...block,title})}/></div>;
 return <div className="adm-stack"><TextField label={names[block.kind]||'Текст'} value={block.text||''} onChange={text=>onChange({...block,text})} multi={block.kind==='text'||block.kind==='bullet'}/>{block.kind==='link'&&<TextField label="URL" value={block.href||''} onChange={href=>onChange({...block,href})}/>}</div>;
}
const newBlock=(kind:string):Block=>kind==='image'?{kind,src:'',width:640,height:640,alt:''}:kind==='video'?{kind,id:'',title:''}:kind==='link'?{kind,text:'',href:''}:{kind,text:''};
function AddBlock({onAdd}:{onAdd:(b:Block)=>void}){
 const [kind,setKind]=useState('text');
 return <div className="adm-inline"><select aria-label="Контентын төрөл" value={kind} onChange={e=>setKind(e.target.value)}>{Object.entries(names).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>{button('+ Контент нэмэх',()=>onAdd(newBlock(kind)))}</div>;
}
function SectionFields({section,index,home,team,onChange,onRemove,images,onUpload}:{section:Section;index:number;home:boolean;team:boolean;onChange:(s:Section)=>void;onRemove?:()=>void}&ImageProps){
 const locked=home&&index>=12&&index<=14;
 const replaceCol=(i:number,col:Block[])=>onChange({...section,columns:section.columns.map((c,j)=>j===i?col:c)});
 return <details className="adm-section">
  <summary><span>{index+1}. {section.heading||((team?'Багийн гишүүд':'Контентын хэсэг')+' · '+section.columns.length+' карт')}</span><span className="adm-muted">Засах</span></summary>
  <div className="adm-section-content">
   {!(home&&index===12)&&<TextField label="Хэсгийн гарчиг (сонголттой)" value={section.heading||''} onChange={heading=>onChange({...section,heading})}/>}
   {section.columns.map((col,ci)=><div className="adm-column" key={ci}>
    <div className="adm-row"><strong>{team?'Гишүүн / карт':'Багана / карт'} {ci+1}</strong>{!locked&&button('Карт устгах',()=>onChange({...section,columns:section.columns.filter((_,i)=>i!==ci)}),'danger')}</div>
    {col.map((block,bi)=><div key={bi} className="adm-block">
     <div className="adm-row"><span className="adm-tag">{names[block.kind]||block.kind}</span>{!locked&&button('Устгах',()=>{const next=col.filter((_,i)=>i!==bi);if(next.length)replaceCol(ci,next);else onChange({...section,columns:section.columns.filter((_,i)=>i!==ci)});},'danger')}</div>
     <BlockFields block={block} onChange={b=>replaceCol(ci,col.map((v,i)=>i===bi?b:v))} {...{images,onUpload}}/>
    </div>)}
    {!locked&&<AddBlock onAdd={b=>replaceCol(ci,[...col,b])}/>}
   </div>)}
   {!locked&&button(team?'+ Гишүүн / карт нэмэх':'+ Карт нэмэх',()=>onChange({...section,columns:[...section.columns,team?[newBlock('image'),newBlock('heading'),newBlock('text')]:[newBlock('text')]]}))}
   {onRemove&&button('Хэсэг устгах',onRemove,'danger')}
  </div>
 </details>;
}
function SpecialFields({page,change,images,onUpload}:{page:SitePage;change:(fn:(p:SitePage)=>void)=>void}&ImageProps){
 if(page.slug==='sponsors')return <section className="adm-panel"><div className="adm-row"><h2>Ивээн тэтгэгчид</h2>{button('+ Нэмэх',()=>change(p=>{(p.sponsors??=[]).push({name:'',src:'',featured:false});}))}</div>
  <div className="adm-stack">{(page.sponsors??[]).map((s,i)=><div className="adm-column" key={i}>
   <div className="adm-row"><strong>{s.name||'Шинэ ивээн тэтгэгч'}</strong>{button('Устгах',()=>change(p=>{p.sponsors!.splice(i,1);}), 'danger')}</div>
   <TextField label="Байгууллагын нэр" value={s.name} onChange={v=>change(p=>{p.sponsors![i].name=v;})}/>
   <Field label="Ангилал"><select value={String(s.featured)} onChange={e=>change(p=>{p.sponsors![i].featured=e.target.value==='true';})}><option value="true">Ерөнхий ивээн тэтгэгч</option><option value="false">Ивээн тэтгэгч</option></select></Field>
   <ImagePicker value={s.src} onChange={src=>change(p=>{p.sponsors![i].src=src;})} {...{images,onUpload}}/>
  </div>)}</div>
 </section>;
 if(page.slug==='company')return <section className="adm-panel"><div className="adm-row"><h2>Онцлох тоо баримт</h2>{button('+ Нэмэх',()=>change(p=>{(p.stats??=[]).push({value:'',label:''});}))}</div>{(page.stats??[]).map((s,i)=><div className="adm-column" key={i}>
  <TextField label="Утга" value={s.value} onChange={v=>change(p=>{p.stats![i].value=v;})}/><TextField label="Тайлбар" value={s.label} onChange={v=>change(p=>{p.stats![i].label=v;})}/>{button('Устгах',()=>change(p=>{p.stats!.splice(i,1);}), 'danger')}
 </div>)}</section>;
 if(page.slug!=='about')return null;
 return <>
  {page.hero&&<section className="adm-panel"><h2>Нүүр хуудасны толгой хэсэг</h2>{(['heading','accent','lead','intro'] as const).map((key,i)=><TextField key={key} label={['Гарчиг','Онцлох мөр','Товч гарчиг','Тайлбар'][i]} value={page.hero![key]} onChange={v=>change(p=>{p.hero![key]=v;})} multi={key==='intro'}/>)}</section>}
  <section className="adm-panel"><div className="adm-row"><h2>Эфирийн бүтэц</h2>{button('+ Мөр нэмэх',()=>change(p=>{(p.programRows??=[]).push({name:'',minutes:5,description:''});}))}</div>{(page.programRows??[]).map((r,i)=><div className="adm-column" key={i}>
   <div className="adm-two"><TextField label="Булангийн нэр" value={r.name} onChange={name=>change(p=>{p.programRows![i].name=name;})}/><Numeric label="Минут" value={r.minutes} onChange={minutes=>change(p=>{p.programRows![i].minutes=minutes;})}/></div><TextField label="Агуулга" value={r.description} onChange={v=>change(p=>{p.programRows![i].description=v;})}/>{button('Мөр устгах',()=>change(p=>{p.programRows!.splice(i,1);}), 'danger')}
  </div>)}</section>
  <section className="adm-panel"><div className="adm-row"><h2>Долоо хоногийн хөтөлбөр</h2>{button('+ Мөр нэмэх',()=>change(p=>{(p.weeklyRows??=[]).push({day:'',topics:[''],description:'',guest:'',repeat:false});}))}</div>{(page.weeklyRows??[]).map((r,i)=><div className="adm-column" key={i}>
   <TextField label="Гараг" value={r.day} onChange={day=>change(p=>{p.weeklyRows![i].day=day;})}/><TextField label="Сэдвүүд (тус бүр шинэ мөрөнд)" value={r.topics.join('\n')} onChange={v=>change(p=>{p.weeklyRows![i].topics=v.split('\n');})} multi/>
   <TextField label="Агуулга" value={r.description} onChange={v=>change(p=>{p.weeklyRows![i].description=v;})}/><TextField label="Зочин" value={r.guest} onChange={v=>change(p=>{p.weeklyRows![i].guest=v;})}/><label className="adm-inline"><input type="checkbox" checked={r.repeat} onChange={e=>change(p=>{p.weeklyRows![i].repeat=e.target.checked;})}/> Давталт</label>{button('Мөр устгах',()=>change(p=>{p.weeklyRows!.splice(i,1);}), 'danger')}
  </div>)}</section>
 </>;
}
export function AdminEditor({username,initialPages,initialImages}:{username:string;initialPages:EditablePage[];initialImages:MediaOption[]}){
 const router=useRouter(),[records,setRecords]=useState(initialPages),[images,setImages]=useState(initialImages),[selected,setSelected]=useState<PageSlug>('about'),[dirty,setDirty]=useState<PageSlug[]>([]),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[error,setError]=useState('');
 const record=records.find(r=>r.content.slug===selected)!,page=record.content;
 function change(fn:(p:SitePage)=>void){setRecords(prev=>prev.map(rec=>{if(rec.content.slug!==selected)return rec;const next=structuredClone(rec.content);fn(next);return {...rec,content:next};}));setDirty(prev=>prev.includes(selected)?prev:[...prev,selected]);setMessage('');}
 const onUpload=(image:MediaOption)=>setImages(prev=>[image,...prev.filter(i=>i.src!==image.src)]);
 async function save(){
  setBusy(true);setError('');setMessage('');
  try{
   const data=await requestJson('/api/admin/content/'+selected+'/',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(record)});
   setRecords(prev=>prev.map(r=>r.content.slug===selected?{...r,revision:data.revision}:r));setDirty(prev=>prev.filter(s=>s!==selected));setMessage('Амжилттай хадгаллаа. Вебсайтад шинэчлэгдсэн.');
  }catch(e){setError(errorMessage(e));}finally{setBusy(false);}
 }
 async function logout(){
  if(dirty.length&&!window.confirm('Хадгалаагүй өөрчлөлт байна. Гарах уу?'))return;
  try{await requestJson('/api/admin/session/',{method:'DELETE'});router.refresh();}catch(e){setError(errorMessage(e));}
 }
 return <main className="adm-shell">
  <aside className="adm-sidebar"><div className="adm-brand"><span>UBS TV</span><strong>Сайн уу, Улаанбаатар</strong><small>Админ удирдлага</small></div>
   <div className="adm-nav">{PAGE_SLUGS.map(slug=><button type="button" key={slug} disabled={busy} className={selected===slug?'active':''} onClick={()=>{setSelected(slug);setError('');setMessage('');}}>{PAGE_LABELS[slug]}{dirty.includes(slug)&&<span className="adm-dot" title="Хадгалаагүй"/>}</button>)}</div>
   <div className="adm-side-bottom"><span>{username} · Админ</span><a href={apiPath('/')} target="_blank" rel="noopener noreferrer">Сайт үзэх ↗</a>{button('Гарах',()=>void logout(),'secondary',busy)}</div>
  </aside>
  <div className="adm-main">
   <div className="adm-top"><div><p className="adm-overline">КОНТЕНТ УДИРДЛАГА</p><h1>{PAGE_LABELS[selected]}</h1><p className="adm-muted">{dirty.includes(selected)?'Хадгалаагүй өөрчлөлттэй':'Хадгалагдсан контент'}</p></div>{button(busy?'Хадгалж байна…':'Хадгалах',()=>void save(),'primary',busy||!dirty.includes(selected))}</div>
   {message&&<p className="adm-success" role="status">{message}</p>}{error&&<p className="adm-alert" role="alert">{error}</p>}
   <fieldset disabled={busy} className="adm-edit">
    <section className="adm-panel"><h2>Хуудасны мэдээлэл</h2><div className="adm-two"><TextField label="Хуудасны нэр" value={page.title} onChange={v=>change(p=>{p.title=v;})}/><TextField label="Дэд гарчиг" value={page.eyebrow} onChange={v=>change(p=>{p.eyebrow=v;})}/></div><h3>Баннер</h3><ImageBlock block={page.banner} onChange={b=>change(p=>{p.banner=b;})} {...{images,onUpload}}/></section>
    <SpecialFields page={page} change={change} {...{images,onUpload}}/>
    {selected!=='sponsors'&&<section className="adm-panel">
     <div className="adm-row"><h2>{selected==='team'?'Багийн мэдээлэл':'Хуудасны контент'}</h2>{button('+ Хэсэг нэмэх',()=>change(p=>{p.sections.push({heading:'Шинэ хэсэг',columns:[]});}))}</div>
     <p className="adm-muted">Хэсгийг нээж, зураг, текст, бичлэг, холбоос болон картыг засна.</p>
     {page.sections.map((section,index)=><SectionFields key={selected+index} section={section} index={index} home={selected==='about'} team={selected==='team'} onChange={s=>change(p=>{p.sections[index]=s;})} onRemove={selected==='about'&&index<15?undefined:()=>change(p=>{p.sections.splice(index,1);})} {...{images,onUpload}}/>)}
    </section>}
   </fieldset>
  </div>
 </main>;
}
