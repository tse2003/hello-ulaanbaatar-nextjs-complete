import {NextResponse} from 'next/server';
import {getAdminSession,sameOrigin} from '../../../../../lib/auth';
import {isPageSlug} from '../../../../../lib/content-types';
import {savePage} from '../../../../../lib/content';
import {validatePage,ValidationError} from '../../../../../lib/content-validation';
export const runtime='nodejs';
export async function PUT(request:Request,{params}:{params:Promise<{slug:string}>}){
 if(!sameOrigin(request))return NextResponse.json({error:'Зөвшөөрөгдөөгүй хүсэлт.'},{status:403});
 try {
  if(!await getAdminSession())return NextResponse.json({error:'Админ эрх шаардлагатай.'},{status:401});
  const {slug}=await params;
  if(!isPageSlug(slug))return NextResponse.json({error:'Хуудас олдсонгүй.'},{status:404});
  const raw=await request.text();
  if(Buffer.byteLength(raw)>1_000_000)return NextResponse.json({error:'Контент хэт их байна.'},{status:413});
  let body;try{body=JSON.parse(raw);}catch{return NextResponse.json({error:'JSON бүтэц буруу байна.'},{status:400});}
  if(typeof body?.revision!=='number'||!Number.isInteger(body.revision)||body.revision<0)return NextResponse.json({error:'Хувилбар буруу байна.'},{status:400});
  const page=validatePage(slug,body.content);
  if(!await savePage(slug,page,body.revision))return NextResponse.json({error:'Хуудас өөрчлөгдсөн байна. Дахин ачаалж засна уу.'},{status:409});
  return NextResponse.json({ok:true,revision:body.revision+1});
 }catch(error){
  if(error instanceof ValidationError)return NextResponse.json({error:error.message},{status:400});
  return NextResponse.json({error:'Хадгалах үед серверийн алдаа гарлаа.'},{status:503});
 }
}
