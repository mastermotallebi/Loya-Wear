import type { CategoryId } from './categories';

import cropTopImg from '../assets/images/product_crop_top_1796560753356.jpg';
import ribbedTankImg from '../assets/images/product_ribbed_tank_1796560752957.jpg';
import oversizeTeeImg from '../assets/images/product_oversize_tee_1796560753781.jpg';
import casualBlouseImg from '../assets/images/product_casual_blouse_1796560754024.jpg';
import sculptBodysuitImg from '../assets/images/product_sculpt_bodysuit_1796560753934.jpg';
import sportCropSvg from '../assets/images/product_sport_crop.svg';
import halterTopSvg from '../assets/images/product_halter_top.svg';
import boxyTeeSvg from '../assets/images/product_boxy_tee.svg';
import linenBlouseSvg from '../assets/images/product_linen_blouse.svg';
import sleevelessBodysuitSvg from '../assets/images/product_sleeveless_bodysuit.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'loya-crop-rib-01',
    title: 'کراپ‌تاپ کبریتی آستین‌کوتاه لویا مدل نِوا',
    englishModel: 'Loya Neva Ribbed Crop',
    brandName: 'Loya Wear',
    categoryId: 'crops',
    categoryLabel: 'کراپ و نیم‌تنه',
    image: cropTopImg,
    gallery: [cropTopImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند فصل',
    bestSellerRank: 1,
    shortDescription:
      'کراپ‌تاپ نخی ریب‌شده با یقه گرد کلاسیک و ایستایی نرم؛ مناسب ست‌های اسپرت و روزمره.',
    fullDescription:
      'کراپ‌تاپ نِوا از کالکشن نمونه لویا با بافت کبریتی لطیف و تنفس‌پذیر طراحی شده است تا در استایل روزمره، پیاده‌روی یا ست شدن با شلوار مام‌فیت و لگ ورزشی فرم مرتبی روی تن داشته باشد. اطلاعات این صفحه برای پیش‌نمایش فروشگاه تنظیم شده‌اند.',
    variants: [
      {
        id: 'neva-cream-s',
        label: 'کرم وانیلی · سایز S (۳۶-۳۸)',
        colorName: 'کرم وانیلی',
        colorHex: '#EDE2D3',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 540000,
        originalPrice: 630000,
        stock: 12,
        image: cropTopImg,
      },
      {
        id: 'neva-cream-m',
        label: 'کرم وانیلی · سایز M (۳۸-۴۰)',
        colorName: 'کرم وانیلی',
        colorHex: '#EDE2D3',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۰)',
        price: 540000,
        originalPrice: 630000,
        stock: 8,
        image: cropTopImg,
      },
      {
        id: 'neva-mocha-l',
        label: 'موکا روشن · سایز L (۴۰-۴۲)',
        colorName: 'موکا روشن',
        colorHex: '#9C7E66',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 560000,
        stock: 0,
        image: cropTopImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'نخ‌پنبه کبریتی ریزبافت با ۵٪ لاکرا (نمونه)' },
      { label: 'تن‌خور (فیت)', value: 'نسبتاً جذب و راحت روی کمر' },
      { label: 'نوع یقه و آستین', value: 'یقه گرد لبه‌دوزی · آستین کوتاه کلاسیک' },
      { label: 'قد لباس', value: 'حدود ۴۳ سانتی‌متر (متناسب با شلوار فاق‌بلند)' },
      { label: 'مناسب استایل', value: 'اسپرت، روزمره، کژوال و زیر کت‌های آزاد' },
      { label: 'شرایط نگهداری', value: 'شست‌وشو با آب سرد و دمای ملایم' },
    ],
    faqs: [
      {
        question: 'آیا پارچه کبریتی پس از شست‌وشو حالت کشسانی خود را حفظ می‌کند؟',
        answer: 'در بافت‌های ریب‌شده ترکیبی نخ و لاکرا، شست‌وشو با آب سرد و خشک‌کردن روی سطح صاف به حفظ فرم یقه و لبه کمک می‌کند.',
      },
      {
        question: 'بین سایز ۳۸ و ۴۰ کدام گزینه را انتخاب کنیم؟',
        answer: 'برای تن‌خور کاملاً جذب سایز S و برای ایستایی کمی آزادتر روی تن سایز M پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'loya-tank-sage-02',
    title: 'تاپ بندپهن یقه مربع لویا مدل سِیج',
    englishModel: 'Loya Sage Square Tank',
    brandName: 'Loya Wear',
    categoryId: 'tops',
    categoryLabel: 'تاپ و بندینک',
    image: ribbedTankImg,
    gallery: [ribbedTankImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'تاپ بدون آستین با یقه مربع ظریف و بندهای پهن؛ ایده‌آل برای زیر شومیز یا استفاده تکی در روزهای گرم.',
    fullDescription:
      'تاپ سِیج یکی از مدل‌های پرکاربرد کالکشن روزمره لویا است که به دلیل بندهای استاندارد و پوشش مناسب حلقه آستین، هم به‌تنهایی و هم زیر مانتو و بلوزهای باز بسیار خوش‌فرم دیده می‌شود.',
    variants: [
      {
        id: 'sage-green-s',
        label: 'سبز مریم‌گلی · سایز S',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#9AA899',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 460000,
        originalPrice: 520000,
        stock: 15,
        image: ribbedTankImg,
      },
      {
        id: 'sage-green-m',
        label: 'سبز مریم‌گلی · سایز M',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#9AA899',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۲)',
        price: 460000,
        originalPrice: 520000,
        stock: 9,
        image: ribbedTankImg,
      },
      {
        id: 'sage-sand-m',
        label: 'بژ شنی · سایز M',
        colorName: 'بژ شنی',
        colorHex: '#D8C9B8',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۲)',
        price: 475000,
        stock: 6,
        image: ribbedTankImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'تریکو نخ ریب نرم و ضدحساسیت (نمونه)' },
      { label: 'تن‌خور (فیت)', value: 'فیت نرمال با کشسانی ملایم' },
      { label: 'یقه', value: 'مربع کم‌عمق با دوخت تمیز داخلی' },
      { label: 'قد لباس', value: 'حدود ۵۴ سانتی‌متر' },
      { label: 'مناسب استایل', value: 'روزمره، لایه‌بندی زیر شومیز، باشگاه و تابستان' },
    ],
    faqs: [
      {
        question: 'آیا بندهای تاپ ضخامت کافی دارند؟',
        answer: 'بله، عرض بندها طوری طراحی شده که پوشش مرتب روی شانه ایجاد کند.',
      },
    ],
  },
  {
    id: 'loya-tee-oversize-03',
    title: 'تیشرت اورسایز سرشانه افتاده لویا مدل کوکو',
    englishModel: 'Loya Coco Oversized Tee',
    brandName: 'Loya Wear',
    categoryId: 'tshirts',
    categoryLabel: 'تیشرت کژوال و اسپرت',
    image: oversizeTeeImg,
    gallery: [oversizeTeeImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب‌ترین',
    bestSellerRank: 3,
    shortDescription:
      'تیشرت کژوال با پارچه پنبه سنگین، یقه ریب ضخیم و برش سرشانه افتاده مطابق ترند استریت‌استایل.',
    fullDescription:
      'تیشرت کوکو با الهام از استایل اسپرت و کژوال روز، تن‌خور ریلکس و آزاد دارد. پارچه سنگین‌وزن آن ایستایی شق‌ورق و مرتبی روی شانه می‌سازد و با لگ، شلوار جین بگ یا دامن اسپرت به‌راحتی ست می‌شود.',
    variants: [
      {
        id: 'coco-cocoa-free1',
        label: 'کاکائویی دودی · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'کاکائویی دودی',
        colorHex: '#5C504A',
        optionGroupLabel: 'سایز و فیت',
        optionValue: 'Size 1 · آزاد (۳۶-۴۰)',
        price: 690000,
        originalPrice: 780000,
        stock: 14,
        image: oversizeTeeImg,
      },
      {
        id: 'coco-cocoa-free2',
        label: 'کاکائویی دودی · سایز ۲ (۴۰ تا ۴۶)',
        colorName: 'کاکائویی دودی',
        colorHex: '#5C504A',
        optionGroupLabel: 'سایز و فیت',
        optionValue: 'Size 2 · اورسایز (۴۰-۴۶)',
        price: 690000,
        originalPrice: 780000,
        stock: 7,
        image: oversizeTeeImg,
      },
      {
        id: 'coco-charcoal-free1',
        label: 'ذغالی شسته · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'ذغالی شسته',
        colorHex: '#3A3634',
        optionGroupLabel: 'سایز و فیت',
        optionValue: 'Size 1 · آزاد (۳۶-۴۰)',
        price: 710000,
        stock: 5,
        image: oversizeTeeImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'پنبه ۱۰۰٪ سوپرکامپکت ۲۴۰ گرم (نمونه)' },
      { label: 'تن‌خور (فیت)', value: 'اورسایز واقعی با سرشانه افتاده' },
      { label: 'یقه', value: 'گرد ریب‌شده ضخیم مقاوم در برابر تغییر فرم' },
      { label: 'قد لباس', value: 'حدود ۶۸ سانتی‌متر' },
      { label: 'مناسب استایل', value: 'کژوال، اسپرت، دانشگاه و استریت‌استایل' },
    ],
    faqs: [
      {
        question: 'آیا سایز ۱ برای فرم اورسایز افراد سایز ۳۸ مناسب است؟',
        answer: 'بله، الگوی این تیشرت به‌صورت استاندارد آزاد طراحی شده و سایز ۱ روی سایزهای ۳۶ تا ۴۰ کاملاً حالت اورسایز دارد.',
      },
    ],
  },
  {
    id: 'loya-blouse-poplin-04',
    title: 'بلوز شومیز پاپلین کژوال لویا مدل وِرا',
    englishModel: 'Loya Vera Poplin Shirt',
    brandName: 'Loya Wear',
    categoryId: 'blouses',
    categoryLabel: 'بلوز و شومیز',
    image: casualBlouseImg,
    gallery: [casualBlouseImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شومیز روزمره با یقه برگردان، جیب سینه و سرآستین تاشو؛ سبک، خنک و مناسب تمام فصل‌ها.',
    fullDescription:
      'بلوز وِرا با برش ریلکس و پشت کمی بلندتر، انتخابی همه‌کاره برای کمد کپسولی بانوان و دختران جوان است. می‌توان آن را دکمه‌بسته در استایل روزمره یا دکمه‌باز روی تاپ و کراپ‌تاپ پوشید.',
    variants: [
      {
        id: 'vera-ivory-s',
        label: 'شیری شنی · سایز S/M (۳۶-۴۰)',
        colorName: 'شیری شنی',
        colorHex: '#EFE4D4',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (۳۶ تا ۴۰)',
        price: 920000,
        originalPrice: 1050000,
        stock: 10,
        image: casualBlouseImg,
      },
      {
        id: 'vera-ivory-l',
        label: 'شیری شنی · سایز L/XL (۴۰-۴۴)',
        colorName: 'شیری شنی',
        colorHex: '#EFE4D4',
        optionGroupLabel: 'سایز',
        optionValue: 'L / XL (۴۰ تا ۴۴)',
        price: 920000,
        originalPrice: 1050000,
        stock: 6,
        image: casualBlouseImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'پاپلین نخی سبک و تنفس‌پذیر (نمونه)' },
      { label: 'تن‌خور (فیت)', value: 'ریلکس و نیمه‌آزاد' },
      { label: 'جزئیات طراحی', value: 'یقه کلاسیک، جیب کاربردی سینه و لبه هلالی' },
      { label: 'قد لباس', value: 'جلو ۶۸ سانتی‌متر · پشت ۷۲ سانتی‌متر' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشو با دمای ۳۰ درجه و اتوکشی بخار ملایم' },
    ],
    faqs: [
      {
        question: 'آیا این بلوز بدن‌نما است؟',
        answer: 'خیر، تراکم بافت پاپلین در این مدل نمونه طوری انتخاب شده که در رنگ روشن نیز دید اضافی ایجاد نکند.',
      },
    ],
  },
  {
    id: 'loya-body-sculpt-05',
    title: 'بادی آستین‌بلند یقه مربع لویا مدل اِلِنا',
    englishModel: 'Loya Elena Sculpt Bodysuit',
    brandName: 'Loya Wear',
    categoryId: 'bodysuits',
    categoryLabel: 'بادی و مدل‌های جذب',
    image: sculptBodysuitImg,
    gallery: [sculptBodysuitImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'بادی جذب و لطیف با یقه مربع، قزن راحت پایین‌تنه و ایستایی یکدست بدون چروک روی کمر.',
    fullDescription:
      'بادی اِلِنا از پارچه مودال کشسان دوخته شده تا بدون بیرون‌زدن از شلوار یا دامن، خط کمر را کاملاً صاف و مرتب نگه دارد. یقه مربع آن جلوه‌ای شیک و مدرن برای استایل کژوال و مهمانی‌های دوستانه می‌سازد.',
    variants: [
      {
        id: 'elena-espresso-s',
        label: 'قهوه‌ای اسپرسو · سایز S',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#3B2F28',
        optionGroupLabel: 'سایز',
        optionValue: 'S (۳۶ تا ۳۸)',
        price: 780000,
        originalPrice: 890000,
        stock: 11,
        image: sculptBodysuitImg,
      },
      {
        id: 'elena-espresso-m',
        label: 'قهوه‌ای اسپرسو · سایز M',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#3B2F28',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۲)',
        price: 780000,
        originalPrice: 890000,
        stock: 8,
        image: sculptBodysuitImg,
      },
      {
        id: 'elena-black-m',
        label: 'مشکی کلاسیک · سایز M',
        colorName: 'مشکی کلاسیک',
        colorHex: '#1F1B18',
        optionGroupLabel: 'سایز',
        optionValue: 'M (۳۸ تا ۴۲)',
        price: 780000,
        stock: 4,
        image: sculptBodysuitImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'مودال نخ نرم با ۸٪ الاستین کشسان (نمونه)' },
      { label: 'تن‌خور (فیت)', value: 'جذب و خوش‌فرم (Sculpt Fit)' },
      { label: 'نوع بسته شدن', value: 'دو ردیف قزن تنظیم‌پذیر راحت در قسمت پایین' },
      { label: 'یقه و آستین', value: 'یقه مربع جلو و پشت · آستین بلند جذب' },
      { label: 'مناسب استایل', value: 'کژوال شیک، زیر بلیزر و ست با شلوار پارچه‌ای یا جین' },
    ],
    faqs: [
      {
        question: 'آیا برای افراد قدبلند قزن پایین‌تنه قابل تنظیم است؟',
        answer: 'بله، طراحی دو ردیف دکمه فشاری همراه با کشسانی عمودی پارچه مودال راحتی حرکت را حفظ می‌کند.',
      },
    ],
  },
  {
    id: 'loya-crop-zip-06',
    title: 'کراپ اسپرت نیم‌زیپ لویا مدل آکتیو',
    englishModel: 'Loya Active Zip Crop',
    brandName: 'Loya Wear',
    categoryId: 'crops',
    categoryLabel: 'کراپ و نیم‌تنه',
    image: sportCropSvg,
    gallery: [sportCropSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 6,
    shortDescription:
      'کراپ ورزشی و روزمره با یقه ایستاده نیم‌زیپ، کمر کشباف و برش رگلان آزاد در سرشانه.',
    fullDescription:
      'مدل آکتیو مخصوص استایل‌های اسپرت، باشگاه، پیاده‌روی و ترکیب با شلوار جاگر طراحی شده است. نیم‌زیپ جلوی یقه امکان تنظیم بسته یا باز بودن یقه را مطابق سلیقه شما فراهم می‌کند.',
    variants: [
      {
        id: 'active-olive-s',
        label: 'زیتونی مات · سایز S/M',
        colorName: 'زیتونی مات',
        colorHex: '#5D6B58',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (۳۶ تا ۴۰)',
        price: 620000,
        originalPrice: 700000,
        stock: 13,
        image: sportCropSvg,
      },
      {
        id: 'active-olive-l',
        label: 'زیتونی مات · سایز L',
        colorName: 'زیتونی مات',
        colorHex: '#5D6B58',
        optionGroupLabel: 'سایز',
        optionValue: 'L (۴۰ تا ۴۴)',
        price: 620000,
        stock: 6,
        image: sportCropSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'دورس نخ‌پنبه سبک با کشباف کمر (نمونه)' },
      { label: 'تن‌خور (فیت)', value: 'اسپرت ریلکس با کمر جمع‌شونده' },
      { label: 'نوع یقه', value: 'یقه ایستاده همراه با زیپ مخفی هم‌رنگ' },
      { label: 'قد لباس', value: '۴۵ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا کمر لباس کش محکمی دارد؟',
        answer: 'کشباف کمر حالت نرم و منعطف دارد تا در فعالیت‌های روزانه و ورزشی روی کمر ثابت بماند.',
      },
    ],
  },
  {
    id: 'loya-top-halter-07',
    title: 'تاپ یقه هالتر کبریتی لویا مدل مِلیا',
    englishModel: 'Loya Melia Halter Top',
    brandName: 'Loya Wear',
    categoryId: 'tops',
    categoryLabel: 'تاپ و بندینک',
    image: halterTopSvg,
    gallery: [halterTopSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'تاپ دخترانه یقه هالتر با برش ظریف سرشانه و بافت لطیف ریب؛ سبک و متناسب با ترندهای روز.',
    fullDescription:
      'تاپ مِلیا با یقه بسته هالتر و حاشیه ظریف حلقه آستین، یکی از پرطرفدارترین انتخاب‌ها برای دختران جوان در استایل تابستانی، دورهمی‌ها و ترکیب با شلوار کتان یا جین فاق‌بلند است.',
    variants: [
      {
        id: 'melia-terracotta-free',
        label: 'کرم خاکی · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'کرم خاکی',
        colorHex: '#C9A88F',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (۳۶ تا ۴۲)',
        price: 440000,
        originalPrice: 495000,
        stock: 18,
        image: halterTopSvg,
      },
      {
        id: 'melia-espresso-free',
        label: 'قهوه‌ای تیره · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'قهوه‌ای تیره',
        colorHex: '#4E3E33',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (۳۶ تا ۴۲)',
        price: 440000,
        stock: 9,
        image: halterTopSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'نخ ریب لطیف با کشسانی عرضی بالا (نمونه)' },
      { label: 'تن‌خور (فیت)', value: 'جذب راحت و متناسب با فرم شانه' },
      { label: 'یقه', value: 'هالتر (Halter Neck)' },
      { label: 'مناسب استایل', value: 'کژوال، روزمره و ست با کت لینن' },
    ],
    faqs: [],
  },
  {
    id: 'loya-tee-boxy-08',
    title: 'تیشرت باکسی جیب‌دار نخی لویا مدل دِیلی',
    englishModel: 'Loya Daily Boxy Tee',
    brandName: 'Loya Wear',
    categoryId: 'tshirts',
    categoryLabel: 'تیشرت کژوال و اسپرت',
    image: boxyTeeSvg,
    gallery: [boxyTeeSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'تیشرت نخی با برش باکسی کوتاه‌تر از مدل‌های کلاسیک، جیب روی سینه و رنگ کرم لته.',
    fullDescription:
      'تیشرت دِیلی برای افرادی طراحی شده که قد کمی جمع‌وجورتر نسبت به تیشرت‌های اورسایز بلند می‌خواهند تا بدون جمع‌کردن داخل شلوار، روی کمر بایستد.',
    variants: [
      {
        id: 'daily-latte-free',
        label: 'کرم لته · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'کرم لته',
        colorHex: '#EAE0D5',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size · باکسی (۳۶ تا ۴۴)',
        price: 590000,
        originalPrice: 670000,
        stock: 20,
        image: boxyTeeSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'یکرو پنبه خالص تنفس‌پذیر (نمونه)' },
      { label: 'تن‌خور (فیت)', value: 'باکسی آزاد با قد استاندارد روی کمر' },
      { label: 'قد لباس', value: '۵۸ سانتی‌متر' },
      { label: 'جزئیات', value: 'جیب کاربردی سینه و دوخت دوبل لبه آستین' },
    ],
    faqs: [],
  },
  {
    id: 'loya-blouse-linen-09',
    title: 'بلوز لینن نخی یقه انگلیسی لویا مدل سولین',
    englishModel: 'Loya Solin Linen Blouse',
    brandName: 'Loya Wear',
    categoryId: 'blouses',
    categoryLabel: 'بلوز و شومیز',
    image: linenBlouseSvg,
    gallery: [linenBlouseSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'بلوز لطیف با بافت شبه‌لینن خنک، سرآستین پاکتی و دکمه‌های هم‌رنگ؛ مناسب استایل کژوال شیک.',
    fullDescription:
      'بلوز سولین با ایستایی ریزش‌دار و الیاف خنک نخی، برای روزهای پرمشغله شهری و قرارهای دوستانه طراحی شده و با شلوار لینن هم‌رنگ یا جین آبی روشن ترکیب بی‌دردسری می‌سازد.',
    variants: [
      {
        id: 'solin-ecru-1',
        label: 'نباتی طبیعی · سایز ۱ (۳۶-۴۰)',
        colorName: 'نباتی طبیعی',
        colorHex: '#F7F3ED',
        optionGroupLabel: 'سایز',
        optionValue: 'Size 1 (۳۶ تا ۴۰)',
        price: 880000,
        stock: 9,
        image: linenBlouseSvg,
      },
      {
        id: 'solin-ecru-2',
        label: 'نباتی طبیعی · سایز ۲ (۴۰-۴۴)',
        colorName: 'نباتی طبیعی',
        colorHex: '#F7F3ED',
        optionGroupLabel: 'سایز',
        optionValue: 'Size 2 (۴۰ تا ۴۴)',
        price: 880000,
        stock: 5,
        image: linenBlouseSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'لینن و نخ‌پنبه خنک (نمونه)' },
      { label: 'تن‌خور (فیت)', value: 'آزاد و ریزش‌دار' },
      { label: 'یقه و آستین', value: 'یقه برگردان ظریف · آستین بلند پاکتی' },
      { label: 'قد لباس', value: '۶۶ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'loya-body-mock-10',
    title: 'بادی بدون آستین یقه ایستاده لویا مدل نورا',
    englishModel: 'Loya Nora Mock-Neck Body',
    brandName: 'Loya Wear',
    categoryId: 'bodysuits',
    categoryLabel: 'بادی و مدل‌های جذب',
    image: sleevelessBodysuitSvg,
    gallery: [sleevelessBodysuitSvg],
    hasVariants: false,
    shortDescription:
      'بادی مجلسی-کژوال یقه نیمه‌اسکی بدون آستین با فرم‌دهی مرتب و رنگ اسپرسو تیره.',
    fullDescription:
      'بادی نورا با یقه ایستاده کوتاه و برش تمیز سرشانه، گزینه‌ای مینیمال برای زیر کت‌های کژوال یا ست شدن مستقیم با شلوار وایدلگ در تمام فصول سال است.',
    variants: [
      {
        id: 'nora-espresso-std',
        label: 'اسپرسو تیره · سایز S/M',
        colorName: 'اسپرسو تیره',
        colorHex: '#332B24',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (۳۶ تا ۴۰)',
        price: 670000,
        originalPrice: 740000,
        stock: 11,
        image: sleevelessBodysuitSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ویسکوز پنبه کشسان دو لایه در بالاتنه (نمونه)' },
      { label: 'تن‌خور (فیت)', value: 'جذب و یکدست' },
      { label: 'نوع یقه', value: 'ایستاده کوتاه (Mock Neck)' },
      { label: 'بسته شدن', value: 'قزن مخفی دوحالته' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
