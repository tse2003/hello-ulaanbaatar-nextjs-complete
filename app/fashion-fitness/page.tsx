import type {Metadata} from 'next';
import {Site, getPage, PageSections} from '../site';

export const metadata:Metadata={title:"Fashion and Fitness | Сайн уу Улаанбаатар"};

// Fashion and Fitness
export default function FashionFitnessPage(){
 const page=getPage('fashion-fitness')!;
 return <Site page={page}>
  <PageSections page={page}/>
 </Site>;
}
