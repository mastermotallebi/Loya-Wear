export type CategoryId =
  | 'all'
  | 'crops'
  | 'tops'
  | 'tshirts'
  | 'blouses'
  | 'bodysuits';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه پوشاک',
    shortTitle: 'همه',
    description: 'نمایش تمام مدل‌های کالکشن زنانه و دخترانه لویا (نمونه)',
  },
  {
    id: 'crops',
    title: 'کراپ و نیم‌تنه',
    shortTitle: 'کراپ',
    description: 'کراپ‌تاپ‌های کبریتی، اسپرت زیپ‌دار و مدل‌های ترند روزمره',
  },
  {
    id: 'tops',
    title: 'تاپ و بندینک',
    shortTitle: 'تاپ',
    description: 'تاپ‌های یقه مربع، هالتر و بافت نرم برای ست‌های کژوال',
  },
  {
    id: 'tshirts',
    title: 'تیشرت کژوال و اسپرت',
    shortTitle: 'تیشرت',
    description: 'تیشرت‌های اورسایز نخ‌پنبه و باکسی با تن‌خور راحت روزانه',
  },
  {
    id: 'blouses',
    title: 'بلوز و شومیز',
    shortTitle: 'بلوز',
    description: 'بلوزهای نخی پاپلین و لینن خنک مناسب استایل روزمره و کژوال',
  },
  {
    id: 'bodysuits',
    title: 'بادی و مدل‌های جذب',
    shortTitle: 'بادی',
    description: 'بادی‌های آستین‌بلند و یقه ایستاده با کشسانی بالا و فرم‌دهی مرتب',
  },
];
