import { createHash } from 'node:crypto';
import { getDatabase } from './mongodb';

const WINDOW = 15 * 60 * 1000;
const LIMIT = 10;
type Attempt = { _id: string; count: number; expiresAt: Date };

export async function allowLogin(request: Request) {
  const db = await getDatabase();
  const attempts = db.collection<Attempt>('admin_login_attempts');
  await attempts.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  // Use Vercel's platform-provided forwarded IP; elsewhere use one shared bucket.
  const ip = process.env.VERCEL ? request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim() || 'unknown' : 'local';
  const bucket = Math.floor(Date.now() / WINDOW);
  const key = createHash('sha256').update(`${ip}:${bucket}`).digest('hex');
  const update = { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((bucket + 2) * WINDOW) } };
  const result = await attempts.findOneAndUpdate({ _id: key }, update, { upsert: true, returnDocument: 'after' })
    .catch(async (error: { code?: number }) => {
      if (error.code !== 11000) throw error;
      return attempts.findOneAndUpdate({ _id: key }, update, { returnDocument: 'after' });
    });
  return Boolean(result && result.count <= LIMIT);
}
