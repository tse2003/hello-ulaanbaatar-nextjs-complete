'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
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

const icons = {
  about: 'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
  company: 'M3 21h18M5 21V3h10v18m0-13h4v13M9 7h2m-2 4h2m-2 4h2',
  team: 'M3 21v-2a6 6 0 0 1 12 0v2M9 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8m7-8a4 4 0 0 1 0 8m2 3q4 1 3 7',
  sponsors: 'm12 2 3 6.5 7 1-5 5 1 7-6-3.5L6 21.5l1-7-5-5 7-1Z',
  'fashion-fitness': 'M2 12h5l3-9 4 18 3-9h5',
  partnership: 'M10 13a5 5 0 0 1 0-7l2-2a5 5 0 1 1 7 7l-2 2M14 11a5 5 0 0 1 0 7l-2 2a5 5 0 1 1-7-7l2-2',
  sun: 'M2 17h20M6 21h12M6 17a6 6 0 0 1 12 0M12 3v4M3 8l3 3M21 8l-3 3',
  external: 'M14 3h7v7M21 3 10 14M9 5H4v15h15v-5',
  exit: 'M10 4H4v16h6m5-13 5 5-5 5m5-5H9',
  save: 'M4 3h13l4 4v14H4ZM8 3v6h8V3M8 21v-8h9v8',
  down: 'm6 9 6 6 6-6',
  edit: 'M4 4h8M4 10h5M4 16h3m3 4 1-5L20 6l3 3-9 9Z',
  close: 'M6 6l12 12M18 6 6 18',
  arrow: 'M3 12h18m-7-7 7 7-7 7',
};

function Icon({ name }: { name: keyof typeof icons }) {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]}/></svg>;
}

export function LogoutButton({ warn = false, disabled = false }: { warn?: boolean; disabled?: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function logout() {
    if (warn && !window.confirm('Хадгалаагүй өөрчлөлтүүд устах болно. Гарах уу?')) return;
    setBusy(true); setError('');
    try { await send('/api/admin/session/', 'DELETE'); router.refresh(); }
    catch { setError('Гарч чадсангүй. Дахин оролдоно уу.'); }
    finally { setBusy(false); }
  }
  return <span><button type="button" className="admin-btn outline" onClick={logout} disabled={busy || disabled}><Icon name="exit"/>Гарах</button>{error && <span role="alert" className="admin-error">{error}</span>}</span>;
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
    <div className="admin-welcome">
      <div className="admin-studio">
        <span><Icon name="sun"/> UBS TV</span>
        <h2>Сайн уу,<br/><em>Улаанбаатар</em></h2>
      </div>
      <div className="admin-login-card">
      <img src="/media/logos/0bd64bf3b2eeab610a467af8de5dc8fb.jpg" width={104} height={46} alt="UBS TV"/>
      <h1>Админ нэвтрэх</h1>
      <p>Нэвтрүүлгийн контент удирдах хэсэг</p>
      {!configured ? <p className="admin-error" role="alert">Админ тохиргоо идэвхгүй байна. MONGODB_URI, ADMIN_PASSWORD, ADMIN_SESSION_SECRET-ийг серверт тохируулна уу.</p> :
        <form onSubmit={login}>
          <label className="admin-field">{pinMode ? '8 оронтой PIN код' : 'Нууц үг'}<input type="password" placeholder={pinMode ? "••••••••" : "Нууц үгээ оруулна уу"} autoComplete="current-password" inputMode={pinMode ? "numeric" : undefined} maxLength={pinMode ? 8 : undefined} pattern={pinMode ? "[0-9]{8}" : undefined} required value={password} onChange={e => setPassword(pinMode ? e.target.value.replace(/[^0-9]/g, '') : e.target.value)} disabled={busy}/></label>
          <button className="admin-btn" type="submit" disabled={busy}>{busy ? 'Нэвтэрч байна…' : 'Нэвтрэх'}<Icon name="arrow"/></button>
        </form>}
      {error && <p className="admin-error" role="alert">{error}</p>}
      <Link href="/" className="admin-return">← Вебсайт руу буцах</Link>
    </div></div>
  </main>;
}

function Field({ label, value, change, multiline = false }: { label: string; value?: string; change: (value: string) => void; multiline?: boolean }) {
  return <label className="admin-field">{label}{multiline ? <textarea rows={3} value={value ?? ''} onChange={e => change(e.target.value)}/> : <input value={value ?? ''} onChange={e => change(e.target.value)}/>}</label>;
}

function MediaField({ value, paths, change }: { value?: string; paths: string[]; change: (value: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [folder, setFolder] = useState('');
  const [opened, setOpened] = useState(false);
  const folders = Array.from(new Set(paths.map(path => path.split('/')[0])));
  return <div className="admin-media">
    {value && <img src={'/media/' + value} alt="Сонгосон зураг" loading="lazy"/>}
    <button type="button" className="admin-btn outline" onClick={() => {
      setOpened(true);
      dialog.current?.showModal();
    }}>{value ? 'Зураг солих' : 'Зураг сонгох'}</button>
    <dialog ref={dialog} aria-label="Зургийн сан" onClose={() => setOpened(false)}>
      <div className="admin-row-top">
        <h2>Зургийн сан</h2>
        <select aria-label="Хавтас" value={folder} onChange={e => setFolder(e.target.value)}>
          <option value="">Бүх зураг</option>
          {folders.map(name => <option key={name}>{name}</option>)}
        </select>
        <button type="button" className="admin-btn outline" aria-label="Хаах" onClick={() => dialog.current?.close()}><Icon name="close"/></button>
      </div>
      <div className="admin-gallery">
        {opened && paths.filter(path => !folder || path.startsWith(folder + '/')).map(path =>
          <button type="button" key={path} aria-pressed={value === path} title={path} onClick={() => {
            change(path);
            dialog.current?.close();
          }}>
            <img loading="lazy" src={'/media/' + path} alt={path}/>
            <span>{path}</span>
          </button>)}
      </div>
    </dialog>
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
  return <details className="admin-panel" open={open || undefined}><summary><Icon name="edit"/><span>{title}</span><Icon name="down"/></summary><div className="admin-panel-content">{children}</div></details>;
}

function RowCard({ title, remove, children }: { title: string; remove?: () => void; children: ReactNode }) {
  return <div className="admin-row-card"><div className="admin-row-top"><strong>{title}</strong>{remove && <button type="button" onClick={() => { if (window.confirm('Энэ мөрийг устгах уу?')) remove(); }} className="admin-remove">Устгах</button>}</div>{children}</div>;
}

function ContentFields({ page, mutate, mediaPaths }: { page: SitePage; mutate: Mutate; mediaPaths: string[] }) {
  return <>
    <Panel title="Хуудасны үндсэн мэдээлэл" open>
      <div className="admin-two">
      <Field label="Хуудасны нэр" value={page.title} change={title => mutate(d => { d.title = title; })}/>
      <Field label="Дэд гарчиг" value={page.eyebrow} change={eyebrow => mutate(d => { d.eyebrow = eyebrow; })}/>
      </div>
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
      setMessage('Хадгаллаа. Сайт шинэчлэгдлээ.');
    } catch (err) { setError(err instanceof Error ? err.message : 'Хадгалж чадсангүй.'); }
    finally { setBusy(false); }
  }
  const discard = () => { if (!dirty(slug) || window.confirm('Энэ хуудасны хадгалаагүй өөрчлөлтийг цуцлах уу?')) { setDrafts(previous => ({ ...previous, [slug]: structuredClone(saved[slug]) })); setMessage(''); setError(''); } };
  const changed = dirty(slug);
  const status = busy ? 'Хадгалж байна…' : changed ? 'Хадгалаагүй өөрчлөлттэй' : 'Хадгалагдсан';
  return <div className="admin-app">
    <aside className="admin-sidebar">
      <div className="admin-brand"><Icon name="sun"/><div>Сайн уу, <br/>Улаанбаатар</div></div>
      <h2>Хуудсууд</h2>
      <nav aria-label="Админ хуудас">
        {PAGE_SLUGS.map(key => <button aria-current={key === slug ? 'page' : undefined}
          key={key} disabled={busy} onClick={() => {
            setSlug(key); setMessage(''); setError('');
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}>
          <Icon name={key}/>{PAGE_LABELS[key]}
          {dirty(key) && <span aria-label="Хадгалаагүй" role="img">●</span>}
        </button>)}
      </nav>
      <div className="admin-station">UBS TV</div>
    </aside>
    <main className="admin-main">
      <header className="admin-header">
        <strong>Контент удирдлага</strong>
        <Link href="/" target="_blank" className="admin-btn outline">Вебсайт үзэх<Icon name="external"/></Link>
        <LogoutButton warn={hasChanges} disabled={busy}/>
      </header>
      <div className="admin-toolbar">
        <div className="admin-page-header">
          <div><h1>{PAGE_LABELS[slug]}</h1>
            <p role="status" data-changed={changed}>{message || status}</p>
          </div>
          <div className="admin-actions">
            <button type="button" className="admin-btn outline" disabled={busy || !changed} onClick={discard}>Цуцлах</button>
            <button type="button" className="admin-btn" onClick={save} disabled={busy || !changed}><Icon name="save"/>Хадгалах</button>
          </div>
        </div>
        {error && <p className="admin-error" role="alert">{error}</p>}
      </div>
      <div className="admin-workspace">
        <fieldset className="admin-content" disabled={busy} key={slug}>
          <ContentFields page={page} mutate={mutate} mediaPaths={mediaPaths}/>
        </fieldset>
        <aside className="admin-preview">
          <h2>Баннерын тойм</h2>
          {page.banner.src && <img src={'/media/' + page.banner.src} alt={page.banner.alt || 'Баннер'}/>}
          <div>
            <small>UBS TV</small>
            <h3>{page.hero ? <>{page.hero.heading} <em>{page.hero.accent}</em></> : page.title}</h3>
            {page.hero && <p>{page.hero.lead}</p>}
          </div>
          <Link href={slug === 'about' ? '/' : '/' + slug + '/'} target="_blank">Нийтэлсэн хуудсыг үзэх<Icon name="external"/></Link>
        </aside>
      </div>
    </main>
  </div>;
}
