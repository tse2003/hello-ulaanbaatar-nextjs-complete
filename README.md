# Сайн уу Улаанбаатар — Next.js

Google Sites-ийн 2026-12-01-ний Takeout архивын **PUBLISHED** хувилбарыг ашигласан шинэчлэл. Ноорог болон нийтэлсэн хувилбарын харагдах бичвэр, зургийн лавлагаа адил байсан тул нооргийг тусад нь нийтлээгүй.

## Ажиллуулах

Node.js 20.9+ (22 санал болгож байна).

```bash
npm install
npm run dev
```

`http://localhost:3000` нээнэ. `npm run build` нь `out/` статик сайтыг үүсгэнэ. `npm run start` биш, статик хост эсвэл `npx serve out` ашиглан build-ийг үзнэ.

## Хуудас

- `/` — Нэвтрүүлгийн танилцуулга, зорилго, алсын хараа, контент, YouTube, Facebook, булангууд, хөтөлбөрийн бүтэц ба долоо хоногийн зураг
- `/company/` — Компанийн тухай
- `/about/` — Нүүр хуудасны хуучин холбоос (хэвээр ажиллана)
- `/team/` — Rear office, The team
- `/sponsors/` — Ивээн тэтгэгчийн эх зураг
- `/fashion-fitness/` — Fashion and Fitness-ийн агуулга, хөтөлбөр, зураг, хавсралтууд
- `/partnership/` — Хамтын ажиллагааны эх зураг, материал

## Хуудасны файлын бүтэц

Next.js App Router-ийн тогтмол замуудыг ашиглана. Хуудас бүр тусдаа `page.tsx` файлтай бөгөөд нийтлэг дизайн, контент дүрслэх компонентуудыг дахин ашиглана.

```text
app/
├── page.tsx
├── about/page.tsx
├── company/page.tsx
├── team/page.tsx
├── sponsors/page.tsx
├── fashion-fitness/page.tsx
├── partnership/page.tsx
├── layout.tsx
├── site.tsx
├── site-nav.tsx
└── globals.css
```

Хуудасны зохион байгуулалт болон текст, зураг, видео, холбоосыг тухайн `page.tsx` файлын `page: SitePage` өгөгдөлд засна. Нийтлэг лого, цэсийн нэрс `site.tsx` файлд байна. `/about/` нь нүүр хуудасны хуучин холбоос хэвээр байна.

## Контент засах

`app/page.tsx` болон `app/*/page.tsx` — тухайн хуудасны эх контент; `public/media/` — зориулалтаар нь ангилсан зургийн файлууд; `app/site.tsx` — нийтлэг layout; `app/globals.css` — дизайн, responsive тохиргоо. `migration-report.json` — импортын бүртгэл. Энгийн зургууд томруулах үйлдэлгүй; видео болон гадаад холбоос анхны платформ дээр нээгдэнэ. Видео контентууд гадаад платформоос ачаалагдана, видео файлыг хуулж хадгалаагүй.

### Зургийн хавтасны бүтэц

```text
public/media/
├── logos/            # Нийтлэг лого
├── banners/          # Хуудасны баннер
├── home/             # Нүүр хуудасны зураг
├── company/          # Компанийн зураг
├── team/             # Хамт олны зураг
├── sponsors/         # Ивээн тэтгэгчийн зураг, placeholder
├── fashion-fitness/  # Fashion and Fitness зураг
├── partnership/      # Хамтын ажиллагааны зураг
└── archive/          # Одоогийн кодод лавлагаагүй эх зураг
```

Зураг нэмэхдээ тохирох хавтаст файлаа байрлуулна. Хуудасны өгөгдөлд `src: "home/filename.jpg"` гэх мэт `public/media/`-аас харьцангуй зам бичнэ. JSX-д `media('sponsors/filename.png')` гэж ашиглана. `media()` нь GitHub Pages-ийн base path-ийг автоматаар нэмж өгдөг.

## GitHub Pages

Шинэ repository үүсгээд төслийн үндэс хавтсыг push хийнэ. `.github/workflows/deploy.yml` бэлэн. Settings → Pages → Source → GitHub Actions сонгоно. Workflow нь repository base path-ийг тохируулж, статик export-ыг нийтэлнэ.

```bash
git init
git add .
git commit -m "Migrate Hello Ulaanbaatar website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/hello-ulaanbaatar.git
git push -u origin main
```

## Нийтлэхийн өмнө

- Эх архивт байсан хамтын ажиллагааны болон Fashion & Fitness-ийн баримтын зургуудыг эзэмшигчийн хувьд нийтэд байршуулж болох эсэхийг шалгана уу. Нууц/хувийн мэдээлэл байвал нийтлэхээс өмнө хасах буюу далдлах хэрэгтэй.
- Эх сайтын бичвэрийг баримтаар нь хадгалсан; зарим үг, албан тушаалын бичлэг, огноо, холбоо барих мэдээллийг нийтлэхийн өмнө нягтална уу.
- npm registry DNS хязгаарлалтаас болж энд dependency суулгах, Next.js build ажиллуулах боломжгүй байсан. GitHub Actions эсвэл локал компьютерт build-ээ шалгана уу.
