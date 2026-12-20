import Link from 'next/link';
import {Header} from '../site';
import './videos.css';

const channel='https://www.youtube.com/@СайнууУлаанбаатар';
type Item={id:string;snippet:{title:string;description:string;thumbnails?:Record<string,{url:string}>;resourceId?:{videoId:string}};contentDetails?:{itemCount:number}};
async function all(resource:string,params:Record<string,string>){
 const key=process.env.YOUTUBE_API_KEY;
 if(!key) throw new Error('Missing YouTube configuration');
 const items:Item[]=[];let token='';
 do{
  const query=new URLSearchParams({...params,key,maxResults:'50',...(token?{pageToken:token}:{})});
  const response=await fetch('https://www.googleapis.com/youtube/v3/'+resource+'?'+query,{next:{revalidate:900}});
  if(!response.ok) throw new Error('YouTube unavailable');
  const data=await response.json() as {items:Item[];nextPageToken?:string};
  items.push(...data.items);token=data.nextPageToken||'';
 }while(token);
 return items;
}
async function playlists(){
 const id=process.env.YOUTUBE_CHANNEL_ID||(await all('channels',{part:'id',forHandle:'@СайнууУлаанбаатар'}))[0]?.id;
 if(!id)throw new Error('Channel unavailable');
 return all('playlists',{part:'snippet,contentDetails',channelId:id});
}
function thumb(item:Item){const t=item.snippet.thumbnails;return t?.maxres?.url||t?.high?.url||t?.medium?.url||t?.default?.url}
export const metadata={title:'Видео сан | Сайн уу Улаанбаатар'};
export default async function Videos({searchParams}:{searchParams:Promise<{playlist?:string}>}){
 const {playlist}=await searchParams;
 let lists:Item[]=[];let videos:Item[]=[];let error=false;
 try{lists=await playlists();if(playlist&&lists.some(p=>p.id===playlist))videos=await all('playlistItems',{part:'snippet',playlistId:playlist});}catch{error=true}
 const selected=lists.find(p=>p.id===playlist);
 return <><Header active="videos"/><main id="main" className="video-library"><div className="shell">
 <div className="vl-hero"><span className="vl-kicker">UBS TV • HELLO ULAANBAATAR</span><h1>Видео сан</h1><p>Дуртай нэвтрүүлэг, ярилцлага, булангаа нэг дороос үзээрэй.</p><a className="vl-action" href={channel} target="_blank" rel="noreferrer">▶ YouTube суваг ↗</a></div>
 {error&&<p role="status" className="vl-notice">Видео сан түр ачаалагдахгүй байна. <a href={channel}>YouTube сувгаар үзэх ↗</a></p>}
 {selected?<><Link className="vl-back" href="/videos">← Бүх булан</Link><h2>{selected.snippet.title}</h2><div className="vl-grid">{videos.filter(v=>v.snippet.resourceId?.videoId&&v.snippet.title!=='Private video'&&v.snippet.title!=='Deleted video').map(v=><article className="vl-card" key={v.id}><div className="vl-media"><iframe loading="lazy" src={'https://www.youtube-nocookie.com/embed/'+encodeURIComponent(v.snippet.resourceId!.videoId)} title={v.snippet.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div><div className="vl-copy"><h3>{v.snippet.title}</h3><a href={'https://www.youtube.com/watch?v='+encodeURIComponent(v.snippet.resourceId!.videoId)} target="_blank" rel="noreferrer">YouTube дээр үзэх ↗</a></div></article>)}</div></>:<><div className="vl-heading"><h2>Нэвтрүүлгийн булангууд</h2><span>{lists.length} булан</span></div><div className="vl-grid">{lists.map(p=><Link className="vl-card" key={p.id} href={'/videos?playlist='+encodeURIComponent(p.id)}><div className="vl-media">{thumb(p)&&<img src={thumb(p)} alt="" loading="lazy"/>}<span className="vl-play" aria-hidden="true">▶</span><span className="vl-count">{p.contentDetails?.itemCount??0} видео</span></div><div className="vl-copy"><h3>{p.snippet.title}</h3><span>Бүх бичлэгийг үзэх →</span></div></Link>)}</div></>}
 {!error&&!(selected?videos.length:lists.length)&&<p className="vl-notice">Одоогоор бичлэг байхгүй байна.</p>}
 </div></main></>;
}
