import type {Metadata} from 'next';
import {authConfigured,getAdminSession} from '../../lib/auth';
import {getAdminPages,getMediaOptions} from '../../lib/content';
import {AdminLogin,AdminEditor} from './editor';
export const metadata:Metadata={title:'Админ удирдлага | Сайн уу Улаанбаатар',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export default async function AdminPage(){
 const configured=authConfigured();
 if(!configured)return <AdminLogin configured={false}/>;
 try {
  const session=await getAdminSession();
  if(!session)return <AdminLogin configured/>;
  const [pages,images]=await Promise.all([getAdminPages(),getMediaOptions()]);
  return <AdminEditor username={session.username} initialPages={pages} initialImages={images}/>;
 }catch {
  return <AdminLogin configured notice="MongoDB холболт эсвэл өгөгдөл унших үед алдаа гарлаа. Тохиргоогоо шалгаад дахин оролдоно уу."/>;
 }
}
