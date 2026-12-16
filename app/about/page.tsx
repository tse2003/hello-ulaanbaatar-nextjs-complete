export const dynamic='force-dynamic';
import type {Metadata} from 'next';
import HomePage from '../page';

// Хуучин /about/ холбоосыг хадгална.
export const metadata:Metadata={
 title:'Танилцуулга | Сайн уу Улаанбаатар',
 robots:{index:false,follow:true},
};
export default function AboutPage(){return <HomePage/>;}
