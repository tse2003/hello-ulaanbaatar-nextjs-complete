import { defaultPage } from './default-content';
import { PAGE_SLUGS, type PageSlug, type SitePage } from './content-types';
import { validatePage } from './content-validation';
import { databaseConfigured, getDatabase } from './mongodb';

type ContentDocument = { _id: PageSlug; page: SitePage; updatedAt: Date };
const COLLECTION = 'pages';

export function isPageSlug(value: unknown): value is PageSlug {
  return typeof value === 'string' && PAGE_SLUGS.includes(value as PageSlug);
}

/** Keep the original content available before a database is configured or seeded. */
export async function getPageContent(slug: PageSlug): Promise<SitePage> {
  if (!databaseConfigured()) return defaultPage(slug);
  const db = await getDatabase();
  const doc = await db.collection<ContentDocument>(COLLECTION).findOne({ _id: slug });
  return doc ? validatePage(slug, doc.page) : defaultPage(slug);
}

/** Idempotent import: never replace a page already edited in Atlas. */
export async function seedContent() {
  const db = await getDatabase();
  const collection = db.collection<ContentDocument>(COLLECTION);
  for (const slug of PAGE_SLUGS) {
    const page = validatePage(slug, defaultPage(slug));
    await collection.updateOne({ _id: slug }, {
      $setOnInsert: { page, updatedAt: new Date() },
    }, { upsert: true });
  }
}

export async function savePageContent(slug: PageSlug, input: unknown): Promise<SitePage> {
  const page = validatePage(slug, input);
  const db = await getDatabase();
  await db.collection<ContentDocument>(COLLECTION).updateOne(
    { _id: slug },
    { $set: { page, updatedAt: new Date() } },
    { upsert: true }
  );
  return page;
}
