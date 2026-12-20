import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, adminConfigured, pinLoginEnabled, validSession } from '../../lib/admin-auth';
import { databaseConfigured } from '../../lib/mongodb';
import { getPageContent } from '../../lib/content';
import { PAGE_SLUGS, type PageSlug, type SitePage } from '../../lib/content-types';
import paths from '../../content/media.json';
import { AdminEditor, LoginPanel, LogoutButton } from './editor';
import Link from 'next/link';
import './admin.css';

export const metadata: Metadata = {
  title: 'Админ | Сайн уу Улаанбаатар',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const ready = adminConfigured() && databaseConfigured();
  const cookie = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!ready || !validSession(cookie)) return <LoginPanel configured={ready} pinMode={pinLoginEnabled()} />;
  let pages: Record<PageSlug, SitePage>;
  try {
    pages = Object.fromEntries(await Promise.all(PAGE_SLUGS.map(async slug => [slug, await getPageContent(slug)]))) as Record<PageSlug, SitePage>;
  } catch {
    return <main className="admin-login"><div className="admin-login-card">
      <h1>Database холболт алдаатай</h1>
      <p>MongoDB Atlas-ийн Network Access, хэрэглэгчийн эрх болон MONGODB_URI тохиргоог шалгана уу.</p>
      <Link href="/admin/" className="admin-btn">Дахин ачаалах</Link> <LogoutButton/>
    </div></main>;
  }
  return <AdminEditor initial={pages} mediaPaths={paths} />;
}
