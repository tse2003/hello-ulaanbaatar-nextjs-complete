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
      <img src={media('sponsors/304025566_430215665874594_4719658661208738507_n.jpg')} alt="Гэгээнтэн корпораци" width={320} height={320} loading="lazy"/>
     </div>
     <h3>Гэгээнтэн корпораци</h3>
    </div>

    {/* Ерөнхий ивээн тэтгэгч 2 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card sponsor-card-featured">
     <div className="sponsor-logo">
      <img src={media('sponsors/477029569_593111343566082_6850332361150009249_n.jpg')} alt="Гэгээн өргөө хотхон" width={320} height={320} loading="lazy"/>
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
      <img src={media('sponsors/Picture1.png')} alt="Набажим ХХК" width={320} height={320} loading="lazy"/>
     </div>
     <h3>Набажим ХХК</h3>
    </div>

    {/* Ивээн тэтгэгч 2 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card">
     <div className="sponsor-logo">
      <img src={media('sponsors/Picture2.png')} alt="Gobidara" width={320} height={320} loading="lazy"/>
     </div>
     <h3>Gobidara</h3>
    </div>

    {/* Ивээн тэтгэгч 3 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card">
     <div className="sponsor-logo">
      <img src={media('sponsors/Picture4.png')} alt="Эзэн амар" width={320} height={320} loading="lazy"/>
     </div>
     <h3>Эзэн амар</h3>
    </div>

    {/* Ивээн тэтгэгч 4 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card">
     <div className="sponsor-logo">
      <img src={media('sponsors/904615239_1485531657052602_2935833894494711122_n.jpg')} alt="Баянгол дүүргийн Иргэдийн Төлөөлөгчдийн Хурал" width={320} height={320} loading="lazy"/>
     </div>
     <h3>Баянгол дүүргийн Иргэдийн Төлөөлөгчдийн Хурал</h3>
    </div>

    {/* Ивээн тэтгэгч 5 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card">
     <div className="sponsor-logo">
      <img src={media('sponsors/431873084_122131481804155760_1925758288651999938_n.jpg')} alt="Mind Tech" width={320} height={320} loading="lazy"/>
     </div>
     <h3>Mind Tech</h3>
    </div>

    {/* Ивээн тэтгэгч 6 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card">
     <div className="sponsor-logo">
      <img src={media('sponsors/Picture5.png')} alt="Хаан хөшиг" width={320} height={320} loading="lazy"/>
     </div>
     <h3>Хаан хөшиг</h3>
    </div>

    {/* Ивээн тэтгэгч 7 — src болон h3 доторх нэрийг солино. */}
    <div className="sponsor-card">
     <div className="sponsor-logo">
      <img src={media('sponsors/6b0962af-2fff-4a80-a061-21143eb208c8.png')} alt="Үр ундарх" width={320} height={320} loading="lazy"/>
     </div>
     <h3>Үр ундарх</h3>
    </div>
   </div>
  </section>
 </Site>;
}
