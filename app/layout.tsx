import type { Metadata } from 'next';
import './globals.css';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const metadata: Metadata = {
 title: 'Сайн уу, Улаанбаатар | UBS TV',
 description: 'Өглөөг мэдээлэл, урам зориг, шинэ санаагаар эхлүүлэх UBS телевизийн өглөөний хөтөлбөр.',
 applicationName: 'Сайн уу, Улаанбаатар',
 openGraph: {title:'Сайн уу, Улаанбаатар | UBS TV',description:'UBS телевизийн өглөөний хөтөлбөрийн албан ёсны вебсайт.',locale:'mn_MN',type:'website'},
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="mn"><body>{children}</body></html>;
}
