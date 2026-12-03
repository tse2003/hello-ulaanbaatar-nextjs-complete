import type {Metadata} from 'next';
import {Site, type SitePage, PageSections} from '../site';

export const metadata:Metadata={title:"Ивээн тэтгэгч | Сайн уу Улаанбаатар"};

// Тухайн хуудасны бүх эх контент: текст, зураг, видео, холбоос.
const page: SitePage = {
  "slug": "sponsors",
  "title": "Ивээн тэтгэгч",
  "eyebrow": "Хамтран ажиллагчид",
  "banner": {
    "kind": "image",
    "src": "90c43547e6795f5cc2c9ed2caf2aa697.jpg",
    "width": 1920,
    "height": 1080
  },
  "sections": [
    {
      "columns": [
        [
          {
            "kind": "image",
            "src": "05cb3a92509049fef542a432fbfad70d.jpg",
            "width": 1086,
            "height": 1448,
            "alt": ""
          }
        ]
      ]
    }
  ],
  "sourceFile": "_.html"
};

// Ивээн тэтгэгч
export default function SponsorsPage(){
 return <Site page={page}>
  <PageSections page={page}/>
 </Site>;
}
