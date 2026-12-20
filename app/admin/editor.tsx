'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { PAGE_LABELS, PAGE_SLUGS, type Block, type PageSlug, type SitePage } from '../../lib/content-types';

type PageMap = Record<PageSlug, SitePage>;
type Mutate = (change: (draft: SitePage) => void) => void;

async function send(url: string, method: string, value?: unknown) {
  const response = await fetch(url, {
    method,
    headers: value === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: value === undefined ? undefined : JSON.stringify(value),
    credentials: 'same-origin',
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || 'Үйлдэл амжилтгүй боллоо.');
  return result;
}

export function LogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function logout() {
    setBusy(true); setError('');
    try { await send('/api/admin/session/', 'DELETE'); router.refresh(); }
    catch { setError('Гарч чадсангүй. Дахин оролдоно уу.'); }
    finally { setBusy(false); }
  }
  return <span><button type="button" className="admin-btn outline" onClick={logout} disabled={busy}>Гарах</button>{error && <span role="alert" className="admin-error">{error}</span>}</span>;
}

export function LoginPanel({ configured, pinMode }: { configured: boolean; pinMode: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError('');
    try { await send('/api/admin/session/', 'POST', { password }); setPassword(''); router.refresh(); }
    catch (err) { setError(err instanceof Error ? err.message : 'Нэвтэрч чадсангүй.'); }
    finally { setBusy(false); }
  }
  return <main className="admin-login">
    <div className="admin-login-card">
      <img src="/media/logos/0bd64bf3b2eeab610a467af8de5dc8fb.jpg" width={104} height={46} alt="UBS TV"/>
      <h1>Админ нэвтрэх</h1>
      <p>Сайн уу, Улаанбаатар — контент удирдлага</p>
      {!configured ? <p className="admin-error" role="alert">Админ тохиргоо идэвхгүй байна. MONGODB_URI, ADMIN_PASSWORD, ADMIN_SESSION_SECRET-ийг серверт тохируулна уу.</p> :
        <form onSubmit={login}>
          <label className="admin-field">{pinMode ? '8 оронтой PIN код' : 'Нууц үг'}<input type="password" autoComplete="current-password" inputMode={pinMode ? "numeric" : undefined} maxLength={pinMode ? 8 : undefined} pattern={pinMode ? "[0-9]{8}" : undefined} required value={password} onChange={e => setPassword(pinMode ? e.target.value.replace(/[^0-9]/g, '') : e.target.value)} disabled={busy}/></label>
          <button className="admin-btn" type="submit" disabled={busy}>{busy ? 'Нэвтэрч байна…' : 'Нэвтрэх'}</button>
        </form>}
      {error && <p className="admin-error" role="alert">{error}</p>}
      <Link href="/" className="admin-return">← Вебсайт руу буцах</Link>
    </div>
  </main>;
}

function Field({ label, value, change, multiline = false }: { label: string; value?: string; change: (value: string) => void; multiline?: boolean }) {
  return <label className="admin-field">{label}{multiline ? <textarea rows={3} value={value ?? ''} onChange={e => change(e.target.value)}/> : <input value={value ?? ''} onChange={e => change(e.target.value)}/>}</label>;
}

function MediaField({ value, paths, change }: { value?: string; paths: string[]; change: (value: string) => void }) {
  return <div className="admin-media">
    {value && <img src={'/media/' + value} alt="Сонгосон зураг" loading="lazy"/>}
    <label className="admin-field">Зураг сонгох<select value={value || ''} onChange={e => change(e.target.value)}>
      <option value="" disabled>Зураг сонгоно уу</option>
      {paths.map(path => <option value={path} key={path}>{path}</option>)}
    </select></label>
  </div>;
}

function BlockFields({ block, paths, change }: { block: Block; paths: string[]; change: (value: Block) => void }) {
  const set = (patch: Partial<Block>) => change({ ...block, ...patch });
  if (block.kind === 'image') return <div className="admin-block-fields">
    <MediaField value={block.src} paths={paths} change={src => set({ src })}/>
    <Field label="Зургийн тайлбар" value={block.alt} change={alt => set({ alt })}/>
    <Field label="Зургийн холбоос (заавал биш)" value={block.href} change={href => set({ href })}/>
  </div>;
  if (block.kind === 'video') return <div className="admin-block-fields">
    <Field label="YouTube видео ID (11 тэмдэгт)" value={block.id} change={id => set({ id })}/>
    <Field label="Видеоны гарчиг" value={block.title} change={title => set({ title })}/>
  </div>;
  return <div className="admin-block-fields">
    <Field label={block.kind === 'heading' ? 'Гарчиг' : block.kind === 'link' ? 'Товчийн текст' : 'Текст'} value={block.text} change={text => set({ text })} multiline={block.kind === 'text' || block.kind === 'bullet'}/>
    {block.kind === 'link' && <Field label="Холбоос" value={block.href} change={href => set({ href })}/>}
  </div>;
}

function Panel({ title, children, open = false }: { title: string; children: ReactNode; open?: boolean }) {
  return <details className="admin-panel" open={open || undefined}><summary>{title}</summary><div className="admin-panel-content">{children}</div></details>;
}

function RowCard({ title, remove, children }: { title: string; remove?: () => void; children: ReactNode }) {
  return <div className="admin-row-card"><div className="admin-row-top"><strong>{title}</strong>{remove && <button type="button" onClick={remove} className="admin-remove">Устгах</button>}</div>{children}</div>;
}

function ContentFields({ page, mutate, mediaPaths }: { page: SitePage; mutate: Mutate; mediaPaths: string[] }) {
  return <>
    <Panel title="Хуудасны үндсэн мэдээлэл" open>
      <Field label="Хуудасны нэр" value={page.title} change={title => mutate(d => { d.title = title; })}/>
      <Field label="Дэд гарчиг" value={page.eyebrow} change={eyebrow => mutate(d => { d.eyebrow = eyebrow; })}/>
      <BlockFields block={page.banner} paths={mediaPaths} change={banner => mutate(d => { d.banner = banner; })}/>
      {page.hero && <>
        <Field label="Нүүрний үндсэн гарчиг" value={page.hero.heading} change={value => mutate(d => { d.hero!.heading = value; })}/>
        <Field label="Нүүрний онцлох гарчиг" value={page.hero.accent} change={value => mutate(d => { d.hero!.accent = value; })}/>
        <Field label="Товч тайлбар" value={page.hero.lead} change={value => mutate(d => { d.hero!.lead = value; })}/>
        <Field label="Танилцуулга" value={page.hero.intro} change={value => mutate(d => { d.hero!.intro = value; })} multiline/>
      </>}
    </Panel>

    {page.programRows && <Panel title="Нэвтрүүлгийн хөтөлбөр">
      {page.programRows.map((row, i) => <RowCard key={i} title={row.name || 'Шинэ булан'} remove={() => mutate(d => { d.programRows!.splice(i, 1); })}>
        <div className="admin-two">
          <Field label="Булангийн нэр" value={row.name} change={name => mutate(d => { d.programRows![i].name = name; })}/>
          <label className="admin-field">Хугацаа (минут)<input type="number" min={1} max={1440} value={row.minutes || ''} onChange={e => mutate(d => { d.programRows![i].minutes = Number(e.target.value); })}/></label>
        </div>
        <Field label="Агуулга" value={row.description} change={description => mutate(d => { d.programRows![i].description = description; })} multiline/>
      </RowCard>)}
      <div className="admin-row-top"><button className="admin-btn outline" type="button" onClick={() => mutate(d => { d.programRows!.push({ name: 'Шинэ булан', minutes: 5, description: '' }); })}>+ Булан нэмэх</button><strong>Нийт: {page.programRows.reduce((sum, r) => sum + r.minutes, 0)} минут</strong></div>
    </Panel>}

    {page.weeklyRows && <Panel title="7 хоногийн хөтөлбөр">
      {page.weeklyRows.map((row, i) => <RowCard key={i} title={row.day || 'Шинэ өдөр'} remove={() => mutate(d => { d.weeklyRows!.splice(i, 1); })}>
        <Field label="Гараг" value={row.day} change={day => mutate(d => { d.weeklyRows![i].day = day; })}/>
        <Field label="Сэдвүүд (нэг мөрөнд нэг сэдэв)" value={row.topics.join('\n')} change={topics => mutate(d => { d.weeklyRows![i].topics = topics.split('\n'); })} multiline/>
        <Field label="Агуулга" value={row.description} change={description => mutate(d => { d.weeklyRows![i].description = description; })} multiline/>
        <Field label="Зочин" value={row.guest} change={guest => mutate(d => { d.weeklyRows![i].guest = guest; })} multiline/>
        <label className="admin-check"><input type="checkbox" checked={row.repeat} onChange={e => mutate(d => { d.weeklyRows![i].repeat = e.target.checked; })}/> Давталтын хөтөлбөр</label>
      </RowCard>)}
      <button className="admin-btn outline" type="button" onClick={() => mutate(d => { d.weeklyRows!.push({ day: 'Шинэ өдөр', topics: ['Шинэ сэдэв'], description: '', guest: '', repeat: false }); })}>+ Өдөр нэмэх</button>
    </Panel>}

    {page.sponsors && <Panel title="Ивээн тэтгэгчид">
      {page.sponsors.map((row, i) => <RowCard title={row.name || 'Шинэ ивээн тэтгэгч'} key={i} remove={() => mutate(d => { d.sponsors!.splice(i, 1); })}>
        <Field label="Байгууллагын нэр" value={row.name} change={name => mutate(d => { d.sponsors![i].name = name; })}/>
        <MediaField value={row.src} paths={mediaPaths} change={src => mutate(d => { d.sponsors![i].src = src; })}/>
        <label className="admin-check"><input type="checkbox" checked={row.featured} onChange={e => mutate(d => { d.sponsors![i].featured = e.target.checked; })}/> Ерөнхий ивээн тэтгэгч</label>
      </RowCard>)}
      <button className="admin-btn outline" type="button" onClick={() => mutate(d => { d.sponsors!.push({ name: 'Шинэ ивээн тэтгэгч', src: mediaPaths[0], featured: false }); })}>+ Ивээн тэтгэгч нэмэх</button>
    </Panel>}

    {page.stats && <Panel title="Компанийн үзүүлэлтүүд">
      {page.stats.map((row, i) => <RowCard key={i} title={row.label || 'Үзүүлэлт'} remove={() => mutate(d => { d.stats!.splice(i, 1); })}>
        <div className="admin-two"><Field label="Утга" value={row.value} change={value => mutate(d => { d.stats![i].value = value; })}/><Field label="Нэр" value={row.label} change={label => mutate(d => { d.stats![i].label = label; })}/></div>
      </RowCard>)}
      <button className="admin-btn outline" type="button" onClick={() => mutate(d => { d.stats!.push({ value: '0', label: 'Шинэ үзүүлэлт' }); })}>+ Үзүүлэлт нэмэх</button>
    </Panel>}

    {page.slug !== 'sponsors' && page.sections.map((section, i) => {
      const special = page.slug === 'about' && i >= 12;
      const firstText = section.columns.flat().find(block => block.kind === 'heading' || block.kind === 'text')?.text;
      const heading = section.heading || (firstText ? firstText.slice(0, 65) : '') || 'Зураг, видео';
      return <Panel key={i} title={`Хэсэг ${i + 1} · ${heading}`}>
        <Field label="Хэсгийн гарчиг" value={section.heading} change={value => mutate(d => { d.sections[i].heading = value; })}/>
        {section.columns.map((column, j) => <RowCard key={j} title={`Карт ${j+1}`} remove={!special && section.columns.length > 1 ? () => mutate(d => { d.sections[i].columns.splice(j, 1); }) : undefined}>
          {column.map((block, k) => <BlockFields key={k} block={block} paths={mediaPaths} change={value => mutate(d => { d.sections[i].columns[j][k] = value; })}/>)}
          {!special && <button className="admin-btn outline" type="button" onClick={() => mutate(d => { d.sections[i].columns.splice(j+1, 0, structuredClone(d.sections[i].columns[j])); })}>+ Картыг хувилах</button>}
        </RowCard>)}
        {!special && section.columns.length === 0 && <button type="button" className="admin-btn outline" onClick={() => mutate(d => { d.sections[i].columns.push([{kind:'text',text:'Шинэ мэдээлэл'}]); })}>+ Текстэн карт нэмэх</button>}
      </Panel>;
    })}
  </>;
}

export function AdminEditor({ initial, mediaPaths }: { initial: PageMap; mediaPaths: string[] }) {
  const [saved, setSaved] = useState(initial);
  const [drafts, setDrafts] = useState(initial);
  const [slug, setSlug] = useState<PageSlug>('about');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const page = drafts[slug];
  const dirty = (key: PageSlug) => JSON.stringify(drafts[key]) !== JSON.stringify(saved[key]);
  const hasChanges = PAGE_SLUGS.some(dirty);
  useEffect(() => {
    if (!hasChanges) return;
    function warn(event: BeforeUnloadEvent) { event.preventDefault(); event.returnValue = ''; }
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [hasChanges]);

  const mutate: Mutate = (change) => {
    setDrafts(previous => { const draft = structuredClone(previous[slug]); change(draft); return { ...previous, [slug]: draft }; });
    setMessage(''); setError('');
  };
  async function save() {
    setBusy(true); setError(''); setMessage('');
    try {
      const result = await send(`/api/admin/content/${slug}/`, 'PUT', page) as { page: SitePage };
      setSaved(previous => ({ ...previous, [slug]: result.page }));
      setDrafts(previous => ({ ...previous, [slug]: result.page }));
      setMessage('MongoDB-д хадгаллаа. Вебсайтад шинэчлэгдсэн.');
    } catch (err) { setError(err instanceof Error ? err.message : 'Хадгалж чадсангүй.'); }
    finally { setBusy(false); }
  }
  const discard = () => { if (!dirty(slug) || window.confirm('Энэ хуудасны хадгалаагүй өөрчлөлтийг цуцлах уу?')) { setDrafts(previous => ({ ...previous, [slug]: structuredClone(saved[slug]) })); setMessage(''); setError(''); } };
  return <div className="admin-app">
    <header className="admin-header"><Link href="/admin/" className="admin-brand">UBS TV <span>Контент удирдлага</span></Link><div className="admin-actions"><Link href="/" target="_blank" className="admin-btn outline">Вебсайт үзэх ↗</Link><LogoutButton/></div></header>
    <div className="admin-layout">
      <aside className="admin-sidebar"><h2>Хуудас</h2><nav aria-label="Админ хуудас">{PAGE_SLUGS.map(key => <button className={key === slug ? 'selected' : ''} aria-current={key === slug ? 'page' : undefined} key={key} disabled={busy} onClick={() => { setSlug(key); setMessage(''); setError(''); }}>{PAGE_LABELS[key]} {dirty(key) ? '•' : ''}</button>)}</nav></aside>
      <main className="admin-main">
        <div className="admin-page-header"><div><h1>{PAGE_LABELS[slug]}</h1><p>{dirty(slug) ? 'Хадгалаагүй өөрчлөлт байна.' : 'MongoDB контент'}</p></div><div className="admin-actions"><button type="button" className="admin-btn outline" disabled={busy || !dirty(slug)} onClick={discard}>Цуцлах</button><button type="button" className="admin-btn" onClick={save} disabled={busy || !dirty(slug)}>{busy ? 'Хадгалж байна…' : 'Хадгалах'}</button></div></div>
        {message && <p className="admin-success" role="status">{message}</p>}
        {error && <p className="admin-error" role="alert">{error}</p>}
        <fieldset className="admin-content" disabled={busy} key={slug}>
          <ContentFields page={page} mutate={mutate} mediaPaths={mediaPaths}/>
        </fieldset>
      </main>
    </div>
  </div>;
}
