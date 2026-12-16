import {NextResponse} from 'next/server';
import {randomUUID} from 'node:crypto';
import {Binary} from 'mongodb';
import {getAdminSession,sameOrigin} from '../../../../lib/auth';
import {mediaCollection} from '../../../../lib/content';
export const runtime='nodejs';
const MAX=4*1024*1024;
function detectMime(bytes:Buffer){
 if(bytes.length<12)return null;
 if(bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff)return 'image/jpeg';
 if(bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return 'image/png';
 if(bytes.subarray(0,4).toString('ascii')==='RIFF'&&bytes.subarray(8,12).toString('ascii')==='WEBP')return 'image/webp';
 return null;
}
export async function POST(request:Request){
 if(!sameOrigin(request))return NextResponse.json({error:'Зөвшөөрөгдөөгүй хүсэлт.'},{status:403});
 try{
  if(!await getAdminSession())return NextResponse.json({error:'Админ эрх шаардлагатай.'},{status:401});
  const length=Number(request.headers.get('content-length')||0);
  if(length>MAX+64*1024)return NextResponse.json({error:'Зураг 4 MB-аас бага байна.'},{status:413});
  const form=await request.formData(),file=form.get('file');
  if(!(file instanceof File)||file.size===0||file.size>MAX)return NextResponse.json({error:'4 MB хүртэлх зураг сонгоно уу.'},{status:400});
  const data=Buffer.from(await file.arrayBuffer()),mime=detectMime(data);
  if(!mime)return NextResponse.json({error:'Зөвхөн JPG, PNG, WebP зураг оруулна.'},{status:400});
  const id=randomUUID(),name=file.name.slice(0,180);
  await (await mediaCollection()).insertOne({_id:id,name,mime,data:new Binary(data),createdAt:new Date()});
  return NextResponse.json({src:'uploads/'+id,name},{status:201});
 }catch{return NextResponse.json({error:'Зураг хуулах үед алдаа гарлаа.'},{status:503});}
}
