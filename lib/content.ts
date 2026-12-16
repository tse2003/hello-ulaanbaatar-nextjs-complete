import {getDb,databaseConfigured} from './mongodb';
import {defaultPage} from './default-content';
import {PAGE_SLUGS,type PageSlug,type SitePage,type EditablePage,type MediaOption} from './content-types';
import staticPaths from '../content/media.json';
import {uploadedIds,ValidationError} from './content-validation';
import {type Binary} from 'mongodb';

type PageDocument={_id:PageSlug;content:SitePage;revision:number;updatedAt:Date};
export type MediaDocument={_id:string;name:string;mime:string;data:Binary;createdAt:Date};
async function pages() {return (await getDb()).collection<PageDocument>('site_pages');}
export async function getPageContent(slug:PageSlug):Promise<SitePage> {
  if(!databaseConfigured()) return defaultPage(slug);
  try {return (await (await pages()).findOne({_id:slug}))?.content ?? defaultPage(slug);}
  catch {console.error('Could not read site content from MongoDB; displaying bundled defaults.');return defaultPage(slug);}
}
export async function getAdminPages():Promise<EditablePage[]> {
  const collection=await pages();
  await collection.bulkWrite(PAGE_SLUGS.map(slug=>({updateOne:{filter:{_id:slug},update:{$setOnInsert:{content:defaultPage(slug),revision:0,updatedAt:new Date()}},upsert:true}})),{ordered:false});
  const docs=await collection.find({_id:{$in:PAGE_SLUGS}}).toArray();
  return PAGE_SLUGS.map(slug=>{
    const doc=docs.find(d=>d._id===slug);
    return {content:doc?.content??defaultPage(slug),revision:doc?.revision??0};
  });
}
export async function savePage(slug:PageSlug,content:SitePage,revision:number) {
  const ids=uploadedIds(content);
  if(ids.length && await (await mediaCollection()).countDocuments({_id:{$in:ids}})!==ids.length) throw new ValidationError('Сонгосон зураг олдсонгүй.');
  const result=await (await pages()).updateOne({_id:slug,revision},{$set:{content,updatedAt:new Date()},$inc:{revision:1}});
  return result.matchedCount===1;
}
export async function mediaCollection(){return (await getDb()).collection<MediaDocument>('media_assets');}
export async function getMediaOptions():Promise<MediaOption[]> {
  const assets=await (await mediaCollection()).find({}, {projection:{_id:1,name:1}}).sort({createdAt:-1}).limit(1000).toArray();
  return [...assets.map(a=>({src:'uploads/'+a._id,name:a.name})),...staticPaths.map(src=>({src,name:src}))];
}
