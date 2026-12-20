# Сайн уу Улаанбаатар — Next.js + MongoDB Atlas

UBS TV-ийн «Сайн уу Улаанбаатар» нэвтрүүлгийн вебсайт. Нийтийн 6 хуудас одоо MongoDB Atlas-ийн `pages` collection-оос серверээр уншина. Анхны контент болон зураг repository-д хэвээр. Админаас хадгалсан өөрчлөлт шинэ deploy хийлгүйгээр вебд харагдана.

## 1. MongoDB Atlas тохируулах

1. [MongoDB Atlas](https://cloud.mongodb.com/) → New Project → `HELLO ULAANBAATAR`.
2. Create cluster → Free (M0) → нэр `hello-ub`. Sample dataset хэрэггүй.
3. Database Access → database user (жишээ нь `hello_ub_app`) үүсгэнэ. `hello_ulaanbaatar` өгөгдлийн санд readWrite эрх өгнө. Atlas бүртгэлийн нууц үг биш, давтагдашгүй database password ашиглана.
4. Network Access → локал туршилтад **Add My Current IP Address**. Vercel дээр ажиллуулахдаа Vercel-ийн гарах IP-г зөвшөөрнө. Vercel-ийн динамик IP ашиглаж, fixed egress IP боломжгүй үед 0.0.0.0/0 нь бүх IP-д сүлжээний хандалт нээдэг тул зөвхөн зайлшгүй шаардлагатай үед хүчтэй давтагдашгүй нууц үг болон хязгаарласан database эрхтэйгээр ашиглана. Боломжтой бол fixed egress IP эсвэл private networking сонгоно.
5. Cluster → Connect → Drivers → Node.js. Connection string-ийг хуулаад зөвхөн серверийн environment variable-д тавина. Нууц үгийн тусгай тэмдэгтийг percent-encode хийнэ.

## 2. Локал ажиллуулах

Node.js 22+ болон Git суулгана.

```bash
npm ci
```

`.env.example`-ийг `.env.local` нэрээр хуулж, өөрийн бодит тохиргоогоор бөглөнө:

| Нэр | Утга |
|---|---|
| MONGODB_URI | Atlas-ийн нууц connection string |
| MONGODB_DB | hello_ulaanbaatar |
| ADMIN_PASSWORD | Өөрийн хүчтэй, дор хаяж 12 тэмдэгттэй нууц үг; зөвхөн хувийн туршилтад санамсаргүй 8 оронтой PIN |
| ADMIN_SESSION_SECRET | Дор хаяж 32 тэмдэгт бүхий санамсаргүй secret |

Session secret үүсгэх:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Анхны 6 хуудасны мэдээллийг import хийх (байгаа контентыг дарж бичихгүй, олон удаа ажиллуулж болно):

```bash
npm run db:seed
npm run dev
```

- Веб: http://localhost:3000
- Админ: http://localhost:3000/admin/

Seed командыг заавал локал ажиллуулахгүй: зөв тохиргоотой анхны амжилттай админ нэвтрэлтээр мөн энэ import хийгдэнэ. DB холболт тохируулаагүй үед нийтийн сайт анхны JSON контентоо харуулна, админ нэвтрэлт идэвхгүй байна.

## 3. Vercel-д байрлуулах

1. [Vercel](https://vercel.com/) → Add New → Project → GitHub repository-г сонгож Import хийнэ.
2. Framework Preset: Next.js, Node.js 22 эсвэл түүнээс дээш.
3. Project → Settings → Environment Variables хэсэгт дээрх 4 утгыг оруулна. Production болон хэрэгтэй Preview орчинд тохируулна; preview-д тусдаа database/нууц ашиглах нь зөв.
4. Deploy (эсвэл тохиргоо нэмсний дараа Redeploy) хийнэ. Нийтийн сайтын URL-ын араас `/admin/` бичээд нэвтэрнэ.
5. Анхны нэвтрэлт 6 хуудасны collection-ийг автоматаар үүсгэнэ.

GitHub Pages нь серверийн API ажиллуулахгүй учраас статик deploy workflow-г энэ хувилбараас хассан. GitHub нь source code, Vercel нь веб сервер, MongoDB Atlas нь өгөгдлийн сан болно.

## 4. Админ

- Нүүр хуудасны танилцуулга; видео ID, текст, одоо байгаа зураг.
- Нэвтрүүлгийн хугацаа, агуулга; 7 хоногийн сэдэв, зочин.
- Компанийн үзүүлэлтүүд, хамт олон, ивээн тэтгэгч, булан, хамтын ажиллагааны мэдээлэл.
- Ивээн тэтгэгч, хөтөлбөрийн мөр, карт нэмэх/засах/устгах.
- Зураг сонгохдоо repository-ийн `public/media/` дотор байгаа зургуудаас сонгоно. Шинэ зураг бүртгэхдээ файл болон `content/media.json` жагсаалтыг GitHub-д шинэчилж deploy хийнэ (энэ хувилбарт шууд upload байхгүй).

Админ нь нэг нууц үгээр хамгаалагдана. Нууц үг болон secret-ийг GitHub-д, `NEXT_PUBLIC_` хувьсагчид болон клиент кодод **битгий** оруул. Хоёр админ нэг хуудсыг зэрэг засвал хамгийн сүүлийн хадгалалт хүчинтэй; нэгэн зэрэг засахаас зайлсхий.

## 5. Шалгалт

```bash
npm test
npm run typecheck
npm run build
npm start
```

8 оронтой PIN ашиглавал 15 минут тутамд нэг IP-ээс 5, бүх IP-ээс нийт 10 нэвтрэх оролдлого зөвшөөрнө. Нийтийн зориулалтын production админд хүчтэй нууц үг болон нэмэлт баталгаажуулалт ашиглахыг зөвлөж байна.
