import {NextResponse} from 'next/server';
import {allowLogin,authConfigured,createSession,endSession,sameOrigin,validateCredentials} from '../../../../lib/auth';
export const runtime='nodejs';
export async function POST(request:Request){
 if(!sameOrigin(request))return NextResponse.json({error:'Зөвшөөрөгдөөгүй хүсэлт.'},{status:403});
 if(!authConfigured())return NextResponse.json({error:'Админ эсвэл MongoDB тохиргоо дутуу байна.'},{status:503});
 try {
  const body=await request.json();
  if(typeof body?.username!=='string'||typeof body?.password!=='string'||body.username.length>256||body.password.length>512)return NextResponse.json({error:'Нэвтрэх мэдээлэл буруу.'},{status:400});
  if(!await allowLogin())return NextResponse.json({error:'Хэт олон оролдлого. 10 минутын дараа дахин оролдоно уу.'},{status:429});
  if(!await validateCredentials(body.username,body.password))return NextResponse.json({error:'Нэвтрэх нэр эсвэл нууц үг буруу.'},{status:401});
  await createSession(body.username);
  return NextResponse.json({ok:true});
 } catch {
  return NextResponse.json({error:'Нэвтрэх боломжгүй байна. MongoDB тохиргоог шалгана уу.'},{status:503});
 }
}
export async function DELETE(request:Request){
 if(!sameOrigin(request))return NextResponse.json({error:'Зөвшөөрөгдөөгүй хүсэлт.'},{status:403});
 try{await endSession();return NextResponse.json({ok:true});}
 catch{return NextResponse.json({error:'Гарах үед алдаа гарлаа.'},{status:503});}
}
