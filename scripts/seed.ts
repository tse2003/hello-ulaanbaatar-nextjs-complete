import { seedContent } from '../lib/content';
import { closeDatabase } from '../lib/mongodb';

async function main() {
  try {
    await seedContent();
    console.log('6 хуудасны анхны контент бэлэн. Байгаа мэдээллийг дараагүй.');
  } catch {
    console.error('Seed амжилтгүй. MONGODB_URI, database user болон Network Access-ийг шалгана уу.');
    process.exitCode = 1;
  } finally {
    await closeDatabase().catch(() => undefined);
  }
}
void main();
