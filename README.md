# Сайн уу Улаанбаатар — Next.js + MongoDB

UBS TV-ийн «Сайн уу Улаанбаатар» сайтын локал, database-тэй хувилбар.
Нийтийн хуудаснуудын анхны загвар, зураг, хөтөлбөрийн хүснэгт болон 9 ивээн тэтгэгчийг хадгалсан.

## 1. Локал MongoDB суулгах

Компьютерт **Node.js 22+**, Git, MongoDB Community Server суулгана.
MongoDB Community Server-ийг localhost дээр ажиллуулна. MongoDB Compass-аар
`mongodb://127.0.0.1:27017` хаягт холбогдон өгөгдлийг үзэж болно.

- MongoDB Community Server: https://www.mongodb.com/try/download/community
- Windows суулгалтын заавар: https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-windows/

Админ нэвтрэх нууц үгийг MongoDB серверийн сүлжээний хамгаалалттай андуурч болохгүй.
Локал MongoDB-г интернэтэд шууд нээхгүй, зөвхөн өөрийн компьютерт ажиллуулна.

## 2. Код татах, dependency суулгах

```bash
git clone -b feature/local-mongodb-admin https://github.com/tse2003/hello-ulaanbaatar-nextjs-complete.git
cd hello-ulaanbaatar-nextjs-complete
npm install
```

Хэрэв repository-г өмнө нь татсан бол `git fetch origin` дараа нь
`git switch feature/local-mongodb-admin` (эсвэл
`git switch --track origin/feature/local-mongodb-admin`) ашиглана.

## 3. Environment тохируулах

Windows PowerShell дээр:

```powershell
Copy-Item .env.example .env.local
npm run admin:hash
```

macOS/Linux дээр:

```bash
cp .env.example .env.local
npm run admin:hash
```

Локал туршилтад 4–8 цифртэй PIN код ашиглаж болно. Мөн 12–512 тэмдэгттэй нууц үгийг дэмжинэ. Нийтэд байршуулбал богино PIN ашиглахгүй, урт өвөрмөц нууц үг сонгоно.
Команд нууц үгийн
scrypt hash-ийг хэвлэнэ. Гарсан `ADMIN_PASSWORD_HASH=...` мөрийг
`.env.local` файлд хуулна. Бодит нууц үгийг GitHub болон кодод оруулахгүй.

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017
MONGODB_DB=hello_ulaanbaatar
ADMIN_USERNAME=admin
ADMIN_PASSWORD_HASH=<npm run admin:hash командаас үүссэн утга>
ADMIN_COOKIE_SECURE=false
```

Админы нэрийг өөрчлөх бол `ADMIN_USERNAME` утгыг солино.
`.env.local` нь Git-д орохгүй. Хэш эсвэл MongoDB холбоосыг олон нийтэд нийтлэхгүй.
HTTPS-д байршуулбал `ADMIN_COOKIE_SECURE=true` болон `ADMIN_ORIGIN=https://өөрийн-домэйн` тохируулж, MongoDB-д authentication
болон нөөцлөлт хийх шаардлагатай. Одоогийн хувилбар локал хэрэглээнд зориулагдсан.

## 4. Ажиллуулах

```bash
npm run dev
```

- Сайт: http://localhost:3000
- Админ: http://localhost:3000/admin/
- Нэвтрэх нэр: өөрийн тохируулсан `ADMIN_USERNAME`
- Нууц үг: hash үүсгэхдээ оруулсан нууц үг

Админ хэсэгт анх нэвтрэхэд бүх зургаан хуудасны анхны контент MongoDB-д
автоматаар үүснэ. Seed нь өмнө хадгалсан контентыг дарж бичихгүй.

## 5. Админ хэсэг

- Нүүр, компанийн тухай, хамт олон, ивээн тэтгэгч, Fashion & Fitness, хамтын ажиллагаа гэсэн 6 хуудасны баннер, нэр, текст, зураг, блок, видео болон холбоос.
- Багийн гишүүний карт нэмэх, зураг, нэр, албан тушаал засах, устгах.
- Ивээн тэтгэгч нэмэх, засах, устгах, ерөнхий эсвэл энгийн ангилал сонгох.
- Нүүр хуудасны эфирийн болон долоо хоногийн хөтөлбөрийн хүснэгт, компанийн тоо баримт засах.
- Зураг сонгох эсвэл JPG, PNG, WebP (4 MB хүртэл) хуулах. Upload хийсэн зураг MongoDB-д хадгалагдана.
- Өөрчлөлт хийсний дараа **Хадгалах** товч дарна. Хуудасны шинэчлэл сайт руу дахин ороход харагдана.
- Нүүр хуудасны эхний 15 хэсгийн дарааллыг тогтмол хадгалсан (тусгай загвар болон quick link-үүдтэй холбогддог). Эдгээрийн агуулгыг засах боломжтой; нэмэлт хэсгийг нэмэх болон устгах боломжтой.
- Нийтлэг navbar, footer, дизайн, програмын layout кодод хэвээр. Upload хийсэн зургийг контентоос салгаж болно, харин файлыг MongoDB-с бүрмөсөн устгах тусдаа функц ороогүй.

## 6. MongoDB collections

| Collection | Зориулалт |
|---|---|
| site_pages | 6 хуудасны контент, sponsors, багийн карт, хүснэгт |
| media_assets | Админаар оруулсан зургийн бинар өгөгдөл |
| admin_sessions | Хэшэлсэн admin session token, хугацаа (TTL) |
| admin_login_attempts | Нэвтрэх оролдлогын хязгаарлалт |

Админ нууц үгийн хэш нь серверийн environment-д хадгалагдана. Browser-д дамжихгүй.
Session нь 8 цагийн хугацаатай, HttpOnly, SameSite=Strict cookie ашиглана.
Нэвтрэх оролдлогыг 10 минутын цонхонд 8 хүртэл хязгаарласан. Admin API бүр серверийн
session болон нэг origin-оос ирсэн хүсэлтийг шалгана.
Өөрчлөлт хадгалсан хувилбарын дугаар нь зэрэгцээ засварын мэдээллийг дарж бичихээс хамгаална.

## 7. Файлын бүтэц

```text
app/
  admin/                   # Нэвтрэх дэлгэц ба админ удирдлага
  api/admin/               # Session, контент, зураг хуулах хамгаалагдсан API
  api/media/[id]/          # MongoDB-д хадгалсан зургийг унших
  page.tsx, */page.tsx     # Нийтийн 6 хуудас, DB-аас уншина
  site.tsx                # Нийтлэг сайт layout
content/                  # Анхны seed JSON, зургийн замын жагсаалт
lib/                      # MongoDB, authentication, өгөгдөл шалгалт
public/media/             # Ангилсан анхны зургууд, өөрчлөгдөөгүй
scripts/hash-password.mjs # Нууц үгийн хэш үүсгэх
```

Хэрэглэгчийн өгөгдлийг өөрчилсөн үед `content/` доторх JSON файл шинэчлэгдэхгүй:
өгөгдлийн жинхэнэ эх нь MongoDB дахь `site_pages` юм.
Database тохиргоогүй эсвэл database түр тасарсан тохиолдолд нийтийн хуудсууд
bundle-д хадгалсан анхны контентыг үзүүлнэ. Админ засвар хийх боломжгүй болно.

## 8. Build болон шалгалтууд

```bash
npm run test
npm run typecheck
npm run build
npm run start
```

### GitHub Pages тухай

Энэ branch-ийн `output: 'export'` тохиргоог арилгасан, учир нь MongoDB болон
админ API-д Node.js сервер шаардлагатай. GitHub Pages статик хостинг дээр энэ
серверийн хувилбар ажиллахгүй. Одоогийн GitHub Pages сайтаа хэвээр үлдээхийн тулд
локал branch-ийг **main руу нэгтгэхгүйгээр** ажиллуулна. Серверийн хостинг руу
шилжихээр шийдсэн үед deployment-ийг тусад нь тохируулна.
