import {mediaCollection} from '../../../../lib/content';
import {UPLOAD_ID} from '../../../../lib/content-validation';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(_request:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;
 if(!UPLOAD_ID.test(id))return new Response(null,{status:404});
 try {
  const doc=await (await mediaCollection()).findOne({_id:id});
  if(!doc||!['image/jpeg','image/png','image/webp'].includes(doc.mime))return new Response(null,{status:404});
  const bytes=Uint8Array.from(doc.data.value());
  return new Response(bytes,{headers:{'Content-Type':doc.mime,'Content-Length':String(bytes.length),'Cache-Control':'public, max-age=31536000, immutable','X-Content-Type-Options':'nosniff'}});
 }catch{return new Response(null,{status:503});}
}
