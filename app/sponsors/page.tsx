import type {Metadata} from 'next';
import {Site, type SitePage, media} from '../site';

export const metadata:Metadata={title:"Ивээн тэтгэгч | Сайн уу Улаанбаатар"};

// Тухайн хуудасны бүх эх контент: текст, зураг, видео, холбоос.
const page: SitePage = {
  "slug": "sponsors",
  "title": "Ивээн тэтгэгч",
  "eyebrow": "Хамтран ажиллагчид",
  "banner": {
    "kind": "image",
    "src": "banners/90c43547e6795f5cc2c9ed2caf2aa697.jpg",
    "width": 1920,
    "height": 1080
  },
  "sections": [],
  "sourceFile": "_.html"
};

// Ивээн тэтгэгч тус бүрийн зураг болон нэрийг эндээс шууд солино.
// Зургийг public/media/sponsors/ хавтаст хийж, media('sponsors/зургийн-нэр.png') гэж бичнэ.
export default function SponsorsPage(){
 return <Site page={page}>
  <section className="sponsors-section" aria-labelledby="general-sponsors-title">
   <div className="sponsors-heading">
    <span>HELLO ULAANBAATAR · ХАМТЫН АЖИЛЛАГАА</span>
    <h2 id="general-sponsors-title">Ерөнхий ивээн тэтгэгч</h2>
   </div>
   <div className="sponsors-grid sponsors-grid-featured">
    {/* Ерөнхий ивээн тэтгэгч 1 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card sponsor-card-featured">
     <div className="sponsor-logo">
      <img src={media('sponsors/sponsor-placeholder.svg')} alt="" width={320} height={180} loading="lazy"/>
     </div>
     <h3>Гэгээнтэн корпораци</h3>
    </div>

    {/* Ерөнхий ивээн тэтгэгч 2 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card sponsor-card-featured">
     <div className="sponsor-logo">
      <img src={media('sponsors/sponsor-placeholder.svg')} alt="" width={320} height={180} loading="lazy"/>
     </div>
     <h3>Гэгээн өргөө хотхон</h3>
    </div>
   </div>
  </section>

  <section className="sponsors-section" aria-labelledby="sponsors-title">
   <div className="sponsors-heading">
    <span>HELLO ULAANBAATAR · ТҮНШ БАЙГУУЛЛАГУУД</span>
    <h2 id="sponsors-title">Ивээн тэтгэгчид</h2>
   </div>
   <div className="sponsors-grid">
    {/* Ивээн тэтгэгч 1 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card">
     <div className="sponsor-logo">
      <img src={media('sponsors/sponsor-placeholder.svg')} alt="" width={320} height={180} loading="lazy"/>
     </div>
     <h3>Набажим ХХК</h3>
    </div>

    {/* Ивээн тэтгэгч 2 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card">
     <div className="sponsor-logo">
      <img src={media('sponsors/sponsor-placeholder.svg')} alt="" width={320} height={180} loading="lazy"/>
     </div>
     <h3>Gobidara</h3>
    </div>

    {/* Ивээн тэтгэгч 3 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card">
     <div className="sponsor-logo">
      <img src={media('sponsors/sponsor-placeholder.svg')} alt="" width={320} height={180} loading="lazy"/>
     </div>
     <h3>Эээн амар</h3>
    </div>

    {/* Ивээн тэтгэгч 4 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card">
     <div className="sponsor-logo">
      <img src={media('sponsors/sponsor-placeholder.svg')} alt="" width={320} height={180} loading="lazy"/>
     </div>
     <h3>Баянгол дүүргийн Иргэдийн Төлөөлөгчдийн Хурал</h3>
    </div>

    {/* Ивээн тэтгэгч 5 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card">
     <div className="sponsor-logo">
      <img src={media('sponsors/sponsor-placeholder.svg')} alt="" width={320} height={180} loading="lazy"/>
     </div>
     <h3>Mind Tech</h3>
    </div>

    {/* Ивээн тэтгэгч 6 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card">
     <div className="sponsor-logo">
      <img src={media('sponsors/sponsor-placeholder.svg')} alt="" width={320} height={180} loading="lazy"/>
     </div>
     <h3>Хаан хониг</h3>
    </div>

    {/* Ивээн тэтгэгч 7 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card">
     <div className="sponsor-logo">
      <img src={media('sponsors/sponsor-placeholder.svg')} alt="" width={320} height={180} loading="lazy"/>
     </div>
     <h3>Үр ундарх</h3>
    </div>
   </div>
  </section>
 </Site>;
}
