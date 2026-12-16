import type {Metadata} from 'next';
import {Site, type SitePage, PageSections} from '../site';

export const metadata:Metadata={title:"Хамтын ажиллагаа | Сайн уу Улаанбаатар"};

// Тухайн хуудасны бүх эх контент: текст, зураг, видео, холбоос.
const page: SitePage = {
  "slug": "partnership",
  "title": "Хамтын ажиллагаа",
  "eyebrow": "Хамтран ажиллах",
  "banner": {
    "kind": "image",
    "src": "banners/90c43547e6795f5cc2c9ed2caf2aa697.jpg",
    "width": 1920,
    "height": 1080
  },
  "sections": [
    {
      "columns": [],
      "heading": "ХАМТЫН АЖИЛЛАГАА"
    },
    {
      "columns": [
        [
          {
            "kind": "image",
            "src": "partnership/70dfc4d796fd7471c9076dea1bbd7663.jpg",
            "width": 794,
            "height": 1123,
            "alt": ""
          }
        ],
        [
          {
            "kind": "image",
            "src": "partnership/ae3ebc3eb7e4c344656fb5022758238e.jpg",
            "width": 1448,
            "height": 2048,
            "alt": ""
          }
        ]
      ]
    }
  ],
  "sourceFile": " _2.html"
};

// Хамтын ажиллагаа
export default function PartnershipPage(){
 return <Site page={page}>
  <PageSections page={page}/>
 </Site>;
}
