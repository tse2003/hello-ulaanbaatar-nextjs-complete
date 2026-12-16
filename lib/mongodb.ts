import {MongoClient} from 'mongodb';

declare global { var helloMongoPromise: Promise<MongoClient> | undefined; }
export function databaseConfigured() { return Boolean(process.env.MONGODB_URI?.trim()); }
export async function getDb() {
  const uri=process.env.MONGODB_URI?.trim();
  if(!uri) throw new Error('MongoDB тохиргоо байхгүй байна.');
  if(!globalThis.helloMongoPromise) {
    const client=new MongoClient(uri,{maxPoolSize:10,serverSelectionTimeoutMS:5000});
    globalThis.helloMongoPromise=client.connect().catch(async error=>{
      globalThis.helloMongoPromise=undefined;
      await client.close().catch(()=>{});
      throw error;
    });
  }
  return (await globalThis.helloMongoPromise).db(process.env.MONGODB_DB || 'hello_ulaanbaatar');
}
