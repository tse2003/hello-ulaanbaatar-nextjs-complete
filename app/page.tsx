import {Site,getPage} from './site';
export default function Home(){return <Site page={getPage('about')!}/>;}
