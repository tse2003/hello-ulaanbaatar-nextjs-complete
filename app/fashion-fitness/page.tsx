export const dynamic='force-dynamic';
import {getPageContent} from '../../lib/content';
import type {Metadata} from 'next';
import {Site, type SitePage, PageSections} from '../site';

export const metadata:Metadata={title:"Fashion and Fitness | Сайн уу Улаанбаатар"};


// Fashion and Fitness
export default async function FashionFitnessPage(){
 const page=await getPageContent('fashion-fitness');
 return <Site page={page}>
  <PageSections page={page}/>
 </Site>;
}
