import Link from 'next/link';
import {Site, type SitePage, SectionContent, QuickLinks, route, media} from './site';

// Тухайн хуудасны бүх эх контент: текст, зураг, видео, холбоос.
const page: SitePage = {
  "slug": "about",
  "title": "Танилцуулга",
  "eyebrow": "Сайн уу Улаанбаатар",
  "banner": {
    "kind": "image",
    "src": "banners/2kh.jpg",
    "width": 1920,
    "height": 1080
  },
  "sections": [
    {
      "columns": [
        [
          {
            "kind": "image",
            "src": "home/ac40ee34738f132eedd7317da25186a5.jpg",
            "width": 1379,
            "height": 510,
            "alt": ""
          }
        ],
        [
          {
            "kind": "heading",
            "text": "НЭВТРҮҮЛГИЙН ТОВЧ ТАНИЛЦУУЛГА"
          },
          {
            "kind": "text",
            "text": "2021 оны UBS телевизийн санаачлагаар НЗДТГ-тай хамтран үйл ажиллагааг амжилттайгаар явуулж ирсэн. 2025 оны 3-р сарын 1-ний өдрөөс эхлэн нэвтрүүлэг болоод студийн өөрчлөлт хийж 8-р сарын 18-ны өдрөөс шинэ эфирээ үзэгчиддээ толилуулсан билээ."
          },
          {
            "kind": "text",
            "text": "Сайн уу? Улаанбаатар хөтөлбөр нь өдөр бүр эх сурвалжтай шинэхэн мэдээлэл, сэргэг мэдрэмжээр дүүрэн өглөөний танин мэдэхүйн нэвтрүүлэг бөгөөд өглөө бүр бид үзэгчддээ Улаанбаатар хотод болж буй мэдээ мэдээллийг сорчлон хүргэж, дэлхий дахинд өрнөж буй сонин хачин, хууль эрх зүй, боловсрол, соёл, шинжлэх ухаан, эрүүл мэнд, гоо сайхан зэрэг сонирхолтой булангуудаа хүргэж мөн зочинтой ярилцагыг хүргэдэг."
          }
        ]
      ]
    },
    {
      "columns": [
        [
          {
            "kind": "text",
            "text": "Бидний уриа"
          },
          {
            "kind": "text",
            "text": "\"Үргэлж шинийг эрэлхийлж өөрийгөө хөгжүүлэн бүтээлчээр ажиллах\""
          }
        ]
      ]
    },
    {
      "columns": [
        [
          {
            "kind": "image",
            "src": "home/f1ef67499c23945c6904408ff24f35ec.jpg",
            "width": 642,
            "height": 428,
            "alt": ""
          },
          {
            "kind": "heading",
            "text": "ЭРХЭМ ЗОРИЛГО"
          },
          {
            "kind": "text",
            "text": "Өглөө бүр үзэгчдэд бодит ойлголт өгч, мэдлэгийг нэмэгдүүлэх, танин мэдэхүйн сонирхлыг өдөөх, өдөр тутмын амьдралд хэрэглэхүйц мэдээллийг хүртээмжтэй, ойлгомжтой хэлбэрээр хүргэх."
          }
        ],
        [
          {
            "kind": "image",
            "src": "home/a8ed8bb904beefdf90ee33352dbe5564.jpg",
            "width": 736,
            "height": 552,
            "alt": ""
          },
          {
            "kind": "heading",
            "text": "АЛСЫН ХАРАА"
          },
          {
            "kind": "text",
            "text": "Монголын хамгийн найдвартай, чанартай, шинжлэх ухаанд суурилсан өглөөний контентийг бүтээдэг, олон нийтийн танин мэдэхүйн соёлд эерэг өөрчлөлт авчирсан нэвтрүүлэг болох."
          }
        ],
        [
          {
            "kind": "image",
            "src": "home/c9193a5dcdb21e218a1c0e8c3a4f0eea.jpg",
            "width": 626,
            "height": 626,
            "alt": ""
          },
          {
            "kind": "heading",
            "text": "ҮНЭ ЦЭНЭ"
          },
          {
            "kind": "text",
            "text": "1. Бодит мэдээлэл"
          },
          {
            "kind": "text",
            "text": "2. Хүртээмжтэй байдал"
          },
          {
            "kind": "text",
            "text": "3. Бүтээлч байдал"
          },
          {
            "kind": "text",
            "text": "4. Нээлттэй байдлаар харилцах"
          },
          {
            "kind": "text",
            "text": "5. Боловсролыг дэмжих"
          },
          {
            "kind": "text",
            "text": "6. Эерэг уур амьсгал"
          }
        ]
      ]
    },
    {
      "columns": [],
      "heading": "Hello Ulaanbaatar"
    },
    {
      "columns": [
        [
          {
            "kind": "image",
            "src": "home/aa31c6a0c469205cd97607bc42dc546a.jpg",
            "width": 998,
            "height": 562,
            "alt": ""
          }
        ],
        [
          {
            "kind": "image",
            "src": "home/cd50da2c9a4cb91cbbd4fed4b4ea12eb.jpg",
            "width": 998,
            "height": 562,
            "alt": ""
          }
        ],
        [
          {
            "kind": "image",
            "src": "home/4c8c1c806a708f5b8170f877a4d24a9a.jpg",
            "width": 998,
            "height": 562,
            "alt": ""
          }
        ],
        [
          {
            "kind": "image",
            "src": "home/8de07bbcb33aabf19034b1a805841bd2.jpg",
            "width": 998,
            "height": 562,
            "alt": ""
          }
        ],
        [
          {
            "kind": "image",
            "src": "home/af7222c699c1f8249a4d80818a55c0ea.jpg",
            "width": 998,
            "height": 562,
            "alt": ""
          }
        ],
        [
          {
            "kind": "image",
            "src": "home/c64fda8e9b550c2ccb4e8d2511f9bf1e.jpg",
            "width": 998,
            "height": 562,
            "alt": ""
          }
        ]
      ]
    },
    {
      "columns": [],
      "heading": "Youtube"
    },
    {
      "columns": [
        [
          {
            "kind": "video",
            "id": "6ZfOmaA7H8I",
            "title": "Сайн уу Улаанбаатар Хөтөлбөр – Ахан дүүс хамтлагийн гишүүд"
          },
          {
            "kind": "heading",
            "text": "Ахан дүүс хамтлагийн гишүүд"
          }
        ],
        [
          {
            "kind": "video",
            "id": "9465y6_a__8",
            "title": "Сайн уу Улаанбаатар Хөтөлбөр – Уртын дуучин Д. Жавхаасайхан Д. Үүрийнтуяа"
          },
          {
            "kind": "heading",
            "text": "Д. Жавхаасайхан Д. Үүрийнтуяа"
          }
        ],
        [
          {
            "kind": "video",
            "id": "crB_2VJm_DU",
            "title": "Сайн уу Улаанбаатар Хөтөлбөр – Б. Отгонсүх"
          },
          {
            "kind": "heading",
            "text": "Дангина УСК-ны зургийн дарга Б. Отгонсүх"
          }
        ]
      ]
    },
    {
      "columns": [],
      "heading": "Facebook"
    },
    {
      "columns": [
        [
          {
            "kind": "image",
            "src": "home/75e72d9ae8ea64e98dea1b06130e2ef1.jpg",
            "width": 1598,
            "height": 888,
            "alt": ""
          }
        ],
        [
          {
            "kind": "heading",
            "text": "UB NEWS"
          },
          {
            "kind": "text",
            "text": "UB news мэдээллийн хөтөлбөрөөр хотын мэдээлллийг иргэддээ цаг тухайн үед нь хүргэдэг."
          }
        ]
      ]
    },
    {
      "columns": [
        [
          {
            "kind": "image",
            "src": "home/93b580746f193233114e895deff7e9e0.jpg",
            "width": 1261,
            "height": 707,
            "alt": ""
          },
          {
            "kind": "link",
            "href": "https://www.facebook.com/reel/2005756853393038",
            "text": "ҮЗЭХ"
          }
        ],
        [
          {
            "kind": "image",
            "src": "home/52c6362ba83609690d0cb6d6bca9a895.jpg",
            "width": 1254,
            "height": 697,
            "alt": ""
          },
          {
            "kind": "link",
            "href": "https://www.facebook.com/reel/2390192705082778",
            "text": "ҮЗЭХ"
          }
        ],
        [
          {
            "kind": "image",
            "src": "home/a6ea0a3d185f9774a24a28ce6e741305.jpg",
            "width": 1252,
            "height": 694,
            "alt": ""
          },
          {
            "kind": "link",
            "href": "https://www.facebook.com/reel/1594925955395665",
            "text": "ҮЗЭХ"
          }
        ]
      ]
    },
    {
      "columns": [],
      "heading": "Зөвлөгөө мэдээллийн булангууд"
    },
    {
      "columns": [
        [
          {
            "kind": "image",
            "src": "home/520df82eedaa2373aed58016a5dffb81.jpg",
            "width": 1919,
            "height": 1079,
            "alt": ""
          },
          {
            "kind": "text",
            "text": "Хуулийн булан"
          }
        ],
        [
          {
            "kind": "image",
            "src": "home/dc684789cb8691dc6d714f4249a098f9.jpg",
            "width": 1919,
            "height": 1079,
            "alt": ""
          },
          {
            "kind": "text",
            "text": "Эрүүл мэндийн булан"
          }
        ],
        [
          {
            "kind": "image",
            "src": "home/fc5db7130b2cc024287bfd0c0d3b1952.jpg",
            "width": 1571,
            "height": 891,
            "alt": ""
          },
          {
            "kind": "text",
            "text": "Боловсролын булан"
          }
        ],
        [
          {
            "kind": "image",
            "src": "home/6873f007ac7991de15ca36d66076fb0a.jpg",
            "width": 1919,
            "height": 1079,
            "alt": ""
          },
          {
            "kind": "text",
            "text": "Гоо сайхны булан"
          }
        ],
        [
          {
            "kind": "image",
            "src": "home/639d3fadb55581a7537c2eec1429cc9f.jpg",
            "width": 1919,
            "height": 1077,
            "alt": ""
          },
          {
            "kind": "text",
            "text": "Бяцхан багш"
          }
        ]
      ]
    },
    {
      "columns": [
        [
          {
            "kind": "image",
            "src": "home/d0135718e07ff296fb0adfdc87eb7ee5.jpg",
            "width": 1919,
            "height": 1079,
            "alt": ""
          }
        ],
        [
          {
            "kind": "heading",
            "text": "Өглөөний нэвтрүүлгээ хүссэн үедээ үзээрэй"
          },
          {
            "kind": "text",
            "text": "Зочдын ярилцага болон онцлох булангуудыг бүх дугааруудыг цаг алдахгүй хүссэн үедээ манай YouTube сувгаас үзээрэй."
          },
          {
            "kind": "link",
            "text": "YouTube сувгаар зочлох",
            "href": "https://www.youtube.com/@%D0%A1%D0%B0%D0%B9%D0%BD%D1%83%D1%83%D0%A3%D0%BB%D0%B0%D0%B0%D0%BD%D0%B1%D0%B0%D0%B0%D1%82%D0%B0%D1%80"
          }
        ]
      ]
    },
    {
      "heading": "Нэвтрүүлгийн хөтөлбөрийн бүтэц",
      "columns": []
    },
    {
      "heading": "Долоо хоногийн хөтөлбөр",
      "columns": []
    }
  ],
  "sourceFile": "page.html"
};

// YouTube сувгийн тусгай загвар — зөвхөн нүүр хуудсанд.
function YouTubeChannel(){
 const section=page.sections[12];
 const artwork=section.columns[0][0];
 const heading=section.columns[1].find(block=>block.kind==='heading');
 const description=section.columns[1].find(block=>block.kind==='text');
 const link=section.columns[1].find(block=>block.kind==='link');
 return (
  <section id="section-12" className="youtube-channel" aria-labelledby="youtube-channel-title">
   <div className="youtube-channel-art">
    <img src={media(artwork.src)} width={artwork.width} height={artwork.height}
     alt="Сайн уу Улаанбаатар нэвтрүүлгийн танилцуулгын зураг" loading="lazy"/>
   </div>
   <div className="youtube-channel-copy">
    <div className="youtube-channel-label">
     <span className="youtube-channel-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M9 5.5v13l10-6.5z"/></svg>
     </span>
     <span>YOUTUBE · HELLO ULAANBAATAR</span>
    </div>
    <h2 id="youtube-channel-title">{heading?.text}</h2>
    <p>{description?.text}</p>
    <a className="youtube-channel-button" href={link?.href} target="_blank" rel="noopener noreferrer">
     <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true"><path d="M9 5.5v13l10-6.5z"/></svg>
     {link?.text}
     <span aria-hidden="true">↗</span>
    </a>
   </div>
  </section>
 );
}

// Хөтөлбөрийн хүснэгтүүд — эх зураг дахь мэдээллийг HTML хүснэгтэд буулгав.
const programRows = [
 { name: 'Нээлтийн хөтлөлт', minutes: 10, description: 'Цаг үеийн мэдээлэл болон цаг агаар, сэрэмжлүүлэг, ямар өдөр болох талаар мэдээлэл хүргэнэ' },
 { name: 'UB News / World news', minutes: 15, description: 'Улаанбаатар хотод болж буй мэдээ мэдээлэл' },
 { name: 'Дэлхийд өнөөдөр', minutes: 5, description: 'Дэлхийд энэ өдөр болж байсан мэдээлэл' },
 { name: 'Онцгой булан', minutes: 10, description: 'Тухайн сарын сэдэвтэй холбоотой мэдээлэл' },
 { name: 'Viral', minutes: 10, description: 'Тухайн сарын сэдэвтэй холбоотой Viral болж буй мэдээлэл' },
 { name: 'Зочин', minutes: 20, description: 'Тухайн сарын сэдэвтэй холбоотой зочин мөн цаг үеийн холбогдолтой зочин' },
];

const monthlyTopic = 'Тухайн сарын сэдэвтэй холбоотой мэдээлэл';
const weeklyRows = [
 { day: 'Даваа', topics: ['Хууль эрх зүй', 'Банк санхүү', 'Татвар', 'Сонгууль'], description: monthlyTopic, guest: 'Хуульч, санхүүч, татварын байцаагч, төрийн албан хаагч, сонгуулийн мэдээлэл', repeat: false },
 { day: 'Мягмар', topics: ['Давталт (Бямба)'], description: '', guest: '', repeat: true },
 { day: 'Лхагва', topics: ['Боловсрол', 'Хувь хүний хөгжил'], description: monthlyTopic, guest: 'Доктор, профессор багш, сурагч, Couch', repeat: false },
 { day: 'Пүрэв', topics: ['Давталт (Ням)'], description: '', guest: '', repeat: true },
 { day: 'Баасан', topics: ['World life', 'Entertainment'], description: monthlyTopic, guest: 'Монгол хэлтэй гадаад зочин, урлаг соёл', repeat: false },
 { day: 'Бямба', topics: ['Эрүүл мэнд', 'Сэтгэл зүй', 'Хоол зүй'], description: monthlyTopic, guest: 'Эмч, сэтгэл зүйч, тогооч, хоол зүйч', repeat: false },
 { day: 'Ням', topics: ['Гоо сайхан'], description: monthlyTopic, guest: 'Гоо сайхны эмч, гоо сайханч, арьс арчилгаа', repeat: false },
];

function ProgramSchedule(){
 return (
  <section id="section-13" className="schedule-section" aria-labelledby="program-schedule-title">
   <div className="schedule-heading">
    <span className="schedule-kicker">HELLO ULAANBAATAR · ЭФИРИЙН БҮТЭЦ</span>
    <h2 id="program-schedule-title">{page.sections[13].heading}</h2>
    <p>Нэвтрүүлгийн булангууд, дараалал болон үргэлжлэх хугацаа.</p>
   </div>
   <div className="schedule-card">
    <p className="schedule-scroll-hint">Хүснэгтийг хажуу тийш гүйлгэж үзнэ үү.</p>
    <div className="schedule-scroll" role="region" aria-label="Эфирийн бүтцийн хүснэгт" tabIndex={0}>
     <table className="schedule-table program-table" aria-labelledby="program-schedule-title">
      <thead><tr><th scope="col">Булангийн нэр</th><th scope="col">Хугацаа</th><th scope="col">Агуулга</th></tr></thead>
      <tbody>
       {programRows.map((row,index)=>(
        <tr key={row.name}>
         <th scope="row"><span className="schedule-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>{row.name}</th>
         <td><span className="schedule-time">{row.minutes} мин</span></td>
         <td>{row.description}</td>
        </tr>
       ))}
      </tbody>
     </table>
    </div>
   </div>
  </section>
 );
}

function WeeklySchedule(){
 return (
  <section id="section-14" className="schedule-section" aria-labelledby="weekly-schedule-title">
   <div className="schedule-heading">
    <span className="schedule-kicker">HELLO ULAANBAATAR · 7 ХОНОГ</span>
    <h2 id="weekly-schedule-title">{page.sections[14].heading}</h2>
    <p>Онцгой булан болон зочны хөтөлбөр.</p>
   </div>
   <div className="schedule-card">
    <p className="schedule-scroll-hint">Хүснэгтийг хажуу тийш гүйлгэж үзнэ үү.</p>
    <div className="schedule-scroll" role="region" aria-label="Долоо хоногийн хөтөлбөрийн хүснэгт" tabIndex={0}>
     <table className="schedule-table weekly-table" aria-labelledby="weekly-schedule-title">
      <thead><tr><th scope="col">Гараг</th><th scope="col">Сэдэв</th><th scope="col">Агуулга</th><th scope="col">Зочин</th></tr></thead>
      <tbody>
       {weeklyRows.map(row=>(
        <tr key={row.day} className={row.repeat?'schedule-repeat':undefined}>
         <th scope="row">{row.day}</th>
         <td>{row.repeat
          ? <span className="schedule-repeat-label">{row.topics[0]}</span>
          : <ul className="schedule-topics">{row.topics.map(topic=><li key={topic}>{topic}</li>)}</ul>
         }</td>
         <td>{row.description || '—'}</td>
         <td>{row.guest || '—'}</td>
        </tr>
       ))}
      </tbody>
     </table>
    </div>
    {/* <div className="schedule-legend"><span aria-hidden="true"/> Давталтын хөтөлбөр</div> */}
   </div>
  </section>
 );
}

// Нүүр — нэвтрүүлгийн танилцуулга.
export default function HomePage(){
 return <Site page={page}>
  <QuickLinks/>
  {page.sections.map((section,index)=>{
   if(index===12)return <YouTubeChannel key={index}/>;
   if(index===13)return <ProgramSchedule key={index}/>;
   if(index===14)return <WeeklySchedule key={index}/>;
   return <SectionContent key={index} page={page} section={section} index={index}/>;
  })}
  {/* <section className="next-page" aria-label="Дараагийн хуудас">
   <div>
    <span className="next-eyebrow">ДАРААГИЙН ХУУДАС · 02</span>
    <h2>Компанийн тухай</h2>
    <p>UBS телевизийн түүх, зорилго, үнэт зүйлстэй танилцаарай.</p>
   </div>
   <Link className="button primary" href={route('company')}>Үргэлжлүүлэн унших <span aria-hidden="true">→</span></Link>
  </section> */}
 </Site>;
}
