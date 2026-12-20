import { createHash } from 'node:crypto';
import { getDatabase } from './mongodb';

const WINDOW = 15 * 60 * 1000;
type Attempt = { _id: string; count: number; expiresAt: Date };

export function loginBuckets(ip: string, now: number, pinMode: boolean) {
  const bucket = Math.floor(now / WINDOW);
  const expiresAt = new Date((bucket + 2) * WINDOW);
  const key = (scope: string) => createHash('sha256').update(`${scope}:${bucket}`).digest('hex');
  const buckets = [{ key: key(`ip:${ip}`), limit: pinMode ? 5 : 10, expiresAt }];
  // A shared budget prevents trying the PIN from many different source IPs.
  if (pinMode) buckets.push({ key: key('admin:pin'), limit: 10, expiresAt });
  return buckets;
}

export async function allowLogin(request: Request, pinMode = false) {
  const db = await getDatabase();
  const attempts = db.collection<Attempt>('admin_login_attempts');
  await attempts.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  // Use Vercel's platform-provided forwarded IP; elsewhere use one shared bucket.
  const ip = process.env.VERCEL ? request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim() || 'unknown' : 'local';
  for (const { key, limit, expiresAt } of loginBuckets(ip, Date.now(), pinMode)) {
    const update = { $inc: { count: 1 }, $setOnInsert: { expiresAt } };
    const result = await attempts.findOneAndUpdate({ _id: key }, update, { upsert: true, returnDocument: 'after' })
      .catch(async (error: { code?: number }) => {
        if (error.code !== 11000) throw error;
        return attempts.findOneAndUpdate({ _id: key }, update, { returnDocument: 'after' });
      });
    if (!result || result.count > limit) return false;
  }
  return true;
}
