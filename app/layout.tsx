import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 title: 'Сайн уу, Улаанбаатар | UBS TV',
 description: 'Өглөөг мэдээлэл, урам зориг, шинэ санаагаар эхлүүлэх UBS телевизийн өглөөний хөтөлбөр.',
 applicationName: 'Сайн уу, Улаанбаатар',
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="mn"><body>{children}</body></html>;
}
