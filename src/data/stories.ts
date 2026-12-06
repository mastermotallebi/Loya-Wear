import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'crop'
  | 'tank'
  | 'tshirt'
  | 'blouse'
  | 'bodysuit'
  | 'sport'
  | 'trend'
  | 'care';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-crops',
    title: 'کراپ نِوا',
    icon: 'crop',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کراپ‌تاپ کبریتی نِوا با بافت لطیف نخ‌پنبه',
        caption: 'انتخابی محبوب برای ست شدن با شلوار مام‌فیت، جین بگ و استایل اسپرت روزانه.',
        accentLabel: 'کالکشن کراپ',
        targetProductId: 'loya-crop-rib-01',
        gradientClass: 'from-[#463B2E] via-[#504438] to-[#5B5146]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ خنثی و سایزبندی دقیق',
        caption: 'امکان انتخاب رنگ و بررسی جدول سایز و موجودی نمونه در صفحه هر پوشاک.',
        accentLabel: 'انتخاب سایز',
        targetProductId: 'loya-crop-rib-01',
        gradientClass: 'from-[#504438] via-[#463B2E] to-[#5B5146]',
      },
    ],
  },
  {
    id: 'story-oversize',
    title: 'تیشرت کوکو',
    icon: 'tshirt',
    badge: 'ترند',
    slides: [
      {
        id: 'st-2-1',
        headline: 'تیشرت اورسایز سرشانه افتاده',
        caption: 'پارچه پنبه ۲۴۰ گرم با یقه ریب ضخیم که در شست‌وشوهای روزمره فرم خود را حفظ می‌کند.',
        accentLabel: 'استایل کژوال',
        targetProductId: 'loya-tee-oversize-03',
        gradientClass: 'from-[#463B2E] via-[#5B5146] to-[#463B2E]',
      },
    ],
  },
  {
    id: 'story-bodysuit',
    title: 'بادی اِلِنا',
    icon: 'bodysuit',
    slides: [
      {
        id: 'st-3-1',
        headline: 'بادی یقه مربع با پارچه مودال کشسان',
        caption: 'ایستایی کاملاً مرتب بدون جمع شدن زیر کت و شلوار، مناسب استایل مینیمال و کژوال.',
        accentLabel: 'کالکشن بادی',
        targetProductId: 'loya-body-sculpt-05',
        gradientClass: 'from-[#463B2E] via-[#504438] to-[#463B2E]',
      },
    ],
  },
  {
    id: 'story-tank',
    title: 'تاپ سِیج',
    icon: 'tank',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'تاپ بندپهن یقه مربع برای هر چهار فصل',
        caption: 'خنک و ضدحساسیت؛ مناسب پوشیدن تکی یا زیر شومیز و مانتوهای کژوال.',
        accentLabel: 'بیسیک کاربردی',
        targetProductId: 'loya-tank-sage-02',
        gradientClass: 'from-[#504438] via-[#5B5146] to-[#463B2E]',
      },
    ],
  },
  {
    id: 'story-blouse',
    title: 'شومیز وِرا',
    icon: 'blouse',
    slides: [
      {
        id: 'st-5-1',
        headline: 'بلوز پاپلین کژوال با تن‌خور ریلکس',
        caption: 'لباس پایه کمد کپسولی بانوان با دوخت تمیز سرآستین و جیب سینه.',
        accentLabel: 'بلوز و شومیز',
        targetProductId: 'loya-blouse-poplin-04',
        gradientClass: 'from-[#463B2E] via-[#5B5146] to-[#504438]',
      },
    ],
  },
  {
    id: 'story-sport',
    title: 'کراپ اسپرت',
    icon: 'sport',
    slides: [
      {
        id: 'st-6-1',
        headline: 'کراپ نیم‌زیپ آکتیو برای استایل ورزشی',
        caption: 'آستین رگلان، کمر کشباف منعطف و رنگ زیتونی مات هماهنگ با جاگر و لگ.',
        accentLabel: 'استایل اسپرت',
        targetProductId: 'loya-crop-zip-06',
        gradientClass: 'from-[#504438] via-[#6E6358] to-[#463B2E]',
      },
    ],
  },
  {
    id: 'story-halter',
    title: 'تاپ هالتر',
    icon: 'trend',
    slides: [
      {
        id: 'st-7-1',
        headline: 'تاپ هالتر مِلیا با برش ظریف سرشانه',
        caption: 'طراحی دخترانه و به‌روز با بافت کبریتی نرم در رنگ‌های گرم خاکی و اسپرسو.',
        accentLabel: 'مدل ترند',
        targetProductId: 'loya-top-halter-07',
        gradientClass: 'from-[#463B2E] via-[#5B5146] to-[#504438]',
      },
    ],
  },
  {
    id: 'story-linen',
    title: 'بلوز لینن',
    icon: 'care',
    slides: [
      {
        id: 'st-8-1',
        headline: 'بلوز لینن نخی سولین خنک و سبک',
        caption: 'الیاف طبیعی تنفس‌پذیر با آستین پاکتی برای روزهای گرم و قرارهای کژوال.',
        accentLabel: 'الیاف خنک',
        targetProductId: 'loya-blouse-linen-09',
        gradientClass: 'from-[#5B5146] via-[#504438] to-[#463B2E]',
      },
    ],
  },
];
