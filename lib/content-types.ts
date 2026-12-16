export const PAGE_LABELS = {
  about: 'Нүүр хуудас', company: 'Компанийн тухай', team: 'Хамт олон',
  sponsors: 'Ивээн тэтгэгч', 'fashion-fitness': 'Fashion & Fitness', partnership: 'Хамтын ажиллагаа',
} as const;
export type PageSlug = keyof typeof PAGE_LABELS;
export const PAGE_SLUGS = Object.keys(PAGE_LABELS) as PageSlug[];
export type Block = {kind:string;src?:string;alt?:string;width?:number;height?:number;href?:string;text?:string;id?:string;title?:string};
export type Section = {heading?:string;columns:Block[][]};
export type Sponsor = { name:string; src:string; featured:boolean };
export type ProgramRow = {name:string;minutes:number;description:string};
export type WeeklyRow = {day:string;topics:string[];description:string;guest:string;repeat:boolean};
export type Stat = {value:string;label:string};
export type HeroCopy = {heading:string;accent:string;lead:string;intro:string};
export type SitePage = {
  slug:PageSlug; title:string; eyebrow:string; banner:Block; sections:Section[]; sourceFile:string;
  sponsors?:Sponsor[]; programRows?:ProgramRow[]; weeklyRows?:WeeklyRow[]; stats?:Stat[]; hero?:HeroCopy;
};
export type EditablePage = { content:SitePage; revision:number };
export type MediaOption = {src:string;name:string};
export function isPageSlug(value:string):value is PageSlug {
  return Object.prototype.hasOwnProperty.call(PAGE_LABELS,value);
}
