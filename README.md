# Сайн уу Улаанбаатар — Next.js

UBS TV-ийн «Сайн уу Улаанбаатар» нэвтрүүлгийн статик вебсайт.
Нэмэлт сервер, өгөгдлийн сан, админ нэвтрэх тохиргоо шаардлагагүй.

## Локал ажиллуулах

Компьютерт Node.js 22+ болон Git суулгана.

```bash
git clone https://github.com/tse2003/hello-ulaanbaatar-nextjs-complete.git
cd hello-ulaanbaatar-nextjs-complete
npm ci
npm run dev
```

Вебсайт: http://localhost:3000

## Контент засах

- `content/about.json` — Нүүр хуудас, хөтөлбөрийн хүснэгт
- `content/company.json` — Компанийн тухай
- `content/team.json` — Хамт олон
- `content/sponsors.json` — Ивээн тэтгэгч
- `content/fashion-fitness.json` — Fashion & Fitness
- `content/partnership.json` — Хамтын ажиллагаа
- `public/media/` — Ангилсан зураг
- `content/media.json` — Зургийн замын жагсаалт (шинэ зураг нэмэхэд мөн энд бүртгэнэ)
- `app/` — Хуудасны загвар, навигаци, CSS

Зураг нэмэхдээ `public/media/` дотор тохирох хавтаст оруулаад,
JSON дахь `src` болон `content/media.json`-д `public/media/`-гүй харьцангуй зам бичнэ.
Жишээлбэл, `public/media/sponsors/example.png` файлын зам нь `sponsors/example.png` байна.

## Шалгалт болон статик build

```bash
npm test
npm run typecheck
npm run build
```

Build-ийн үр дүн `out/` хавтаст гарна. `npm run dev` нь локал хөгжүүлэлтийн сервер.

## GitHub Pages

Repository-ийн Settings → Pages → Build and deployment → Source хэсэгт **GitHub Actions** сонгоно.
Main branch-д өөрчлөлт оруулахад deploy workflow ажиллаж, `out/` хавтсыг нийтэлнэ.
`NEXT_PUBLIC_BASE_PATH`-ийг workflow сайтад тааруулан тохируулна.
