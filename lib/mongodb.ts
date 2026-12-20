import { MongoClient } from 'mongodb';

type CachedMongo = { uri: string; promise: Promise<MongoClient> };
const globalMongo = globalThis as typeof globalThis & { morningMongo?: CachedMongo };

export function databaseConfigured() {
  return Boolean(process.env.MONGODB_URI?.trim());
}

export function databaseName() {
  return process.env.MONGODB_DB?.trim() || 'hello_ulaanbaatar';
}

export async function getDatabase() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) throw new Error('MONGODB_URI is not configured');
  if (!globalMongo.morningMongo || globalMongo.morningMongo.uri !== uri) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 8000,
      maxPoolSize: 10,
      maxIdleTimeMS: 60000,
    });
    const promise = client.connect().catch(async error => {
      if (globalMongo.morningMongo?.promise === promise) delete globalMongo.morningMongo;
      await client.close().catch(() => undefined);
      throw error;
    });
    globalMongo.morningMongo = { uri, promise };
  }
  const client = await globalMongo.morningMongo.promise;
  return client.db(databaseName());
}

export async function closeDatabase() {
  const cached = globalMongo.morningMongo;
  delete globalMongo.morningMongo;
  if (cached) await (await cached.promise).close();
}
