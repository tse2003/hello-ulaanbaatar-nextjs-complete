import {createHash,randomBytes,scrypt,timingSafeEqual} from 'node:crypto';
import {cookies} from 'next/headers';
import {getDb,databaseConfigured} from './mongodb';
const COOKIE='hello_admin_session';
const SESSION_SECONDS=8*60*60;
type Session={_id:string;username:string;role:'admin';expiresAt:Date};
type Attempt={_id:string;count:number;expiresAt:Date};
let indexes:Promise<void>|undefined;
async function setupIndexes(){
 if(!indexes) indexes=(async()=>{
  const db=await getDb();
  await db.collection<Session>('admin_sessions').createIndex({expiresAt:1},{expireAfterSeconds:0});
  await db.collection<Attempt>('admin_login_attempts').createIndex({expiresAt:1},{expireAfterSeconds:0});
 })().catch(error=>{indexes=undefined;throw error;});
 return indexes;
}
export function authConfigured(){
 return databaseConfigured()&&Boolean(process.env.ADMIN_USERNAME?.trim())&&/^scrypt:[a-f0-9]{32}:[a-f0-9]{128}$/.test(process.env.ADMIN_PASSWORD_HASH??'');
}
const hashToken=(token:string)=>createHash('sha256').update(token).digest('hex');
export function sameOrigin(request:Request) {
 const origin=request.headers.get('origin');
 if(!origin)return false;
 if(process.env.ADMIN_ORIGIN)return origin===process.env.ADMIN_ORIGIN;
 try{
  const parsed=new URL(origin),url=new URL(request.url);
  return parsed.host===(request.headers.get('host')||url.host)&&parsed.protocol===url.protocol;
 }catch{return false;}
}
export async function allowLogin(){
 await setupIndexes();
 const duration=10*60*1000,now=Date.now(),windowId=Math.floor(now/duration);
 const attempts=(await getDb()).collection<Attempt>('admin_login_attempts');
 const row=await attempts.findOneAndUpdate({_id:'admin:'+windowId},{$inc:{count:1},$setOnInsert:{expiresAt:new Date((windowId+1)*duration)}},{upsert:true,returnDocument:'after'});
 return Boolean(row&&row.count<=8);
}
export async function validateCredentials(username:string,password:string) {
 if(!authConfigured()||password.length>512||username.length>256) return false;
 const [algorithm,salt,expected]=process.env.ADMIN_PASSWORD_HASH!.split(':');
 if(algorithm!=='scrypt')return false;
 const actual=await new Promise<Buffer>((resolve,reject)=>scrypt(password,Buffer.from(salt,'hex'),64,{N:65536,r:8,p:2,maxmem:96*1024*1024},(error,key)=>error?reject(error):resolve(key)));
 const passwordMatches=timingSafeEqual(actual,Buffer.from(expected,'hex'));
 return passwordMatches&&username===process.env.ADMIN_USERNAME;
}
export async function createSession(username:string) {
 await setupIndexes();
 const token=randomBytes(32).toString('hex'),expiresAt=new Date(Date.now()+SESSION_SECONDS*1000);
 await (await getDb()).collection<Session>('admin_sessions').insertOne({_id:hashToken(token),username,role:'admin',expiresAt});
 const jar=await cookies();
 jar.set(COOKIE,token,{httpOnly:true,sameSite:'strict',secure:process.env.ADMIN_COOKIE_SECURE==='true',maxAge:SESSION_SECONDS,path:'/'});
}
export async function getAdminSession(){
 if(!authConfigured())return null;
 const token=(await cookies()).get(COOKIE)?.value;
 if(!token||!/^[0-9a-f]{64}$/.test(token))return null;
 return (await getDb()).collection<Session>('admin_sessions').findOne({_id:hashToken(token),username:process.env.ADMIN_USERNAME!,role:'admin',expiresAt:{$gt:new Date()}});
}
export async function endSession(){
 const jar=await cookies(),token=jar.get(COOKIE)?.value;
 if(token&&databaseConfigured())await (await getDb()).collection<Session>('admin_sessions').deleteOne({_id:hashToken(token)});
 jar.set(COOKIE,'',{httpOnly:true,sameSite:'strict',secure:process.env.ADMIN_COOKIE_SECURE==='true',maxAge:0,path:'/'});
}
