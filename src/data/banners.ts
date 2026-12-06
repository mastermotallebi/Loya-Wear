import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_loya_editorial_1796560752686.jpg';
import cropTopImg from '../assets/images/product_crop_top_1796560753356.jpg';
import ribbedTankImg from '../assets/images/product_ribbed_tank_1796560752957.jpg';
import oversizeTeeImg from '../assets/images/product_oversize_tee_1796560753781.jpg';
import casualBlouseImg from '../assets/images/product_casual_blouse_1796560754024.jpg';
import sculptBodysuitImg from '../assets/images/product_sculpt_bodysuit_1796560753934.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-collection',
    eyebrow: 'کالکشن تازه پوشاک زنانه و دخترانه لویا',
    title: 'ساده، راحت و مطابق ترند روز',
    subtitle: 'مجموعه کراپ، تاپ، تیشرت اورسایز، بلوز و بادی برای استایل‌های اسپرت و کژوال — Loya Wear',
    ctaLabel: 'مشاهده کراپ نِوا',
    targetProductId: 'loya-crop-rib-01',
    image: heroEditorialImg,
    gradientBg: 'from-[#463B2E] via-[#504438] to-[#5B5146]',
  },
  {
    id: 'slide-oversize',
    eyebrow: 'استریت‌استایل و راحتی روزانه',
    title: 'تیشرت‌های اورسایز نخ‌پنبه',
    subtitle: 'پارچه سنگین تنفس‌پذیر با یقه ضخیم و برش سرشانه افتاده برای ست‌های کژوال و اسپرت',
    ctaLabel: 'بررسی تیشرت‌ها',
    targetCategory: 'tshirts',
    image: oversizeTeeImg,
    gradientBg: 'from-[#463B2E] via-[#5B5146] to-[#6E6358]',
  },
  {
    id: 'slide-bodysuits',
    eyebrow: 'ایستایی یکدست و خوش‌فرم',
    title: 'بادی‌ها و بلوزهای کژوال شیک',
    subtitle: 'بافت‌های نرم مودال و پاپلین نخی برای لایه‌بندی بی‌دردسر در تمام فصل‌های سال',
    ctaLabel: 'مشاهده بادی اِلِنا',
    targetProductId: 'loya-body-sculpt-05',
    image: casualBlouseImg,
    gradientBg: 'from-[#504438] via-[#463B2E] to-[#5B5146]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-crops',
    tag: 'استایل اسپرت و ترند',
    title: 'کراپ و نیم‌تنه‌ها',
    subtitle: 'کبریتی، زیپ‌دار و روزمره',
    categoryId: 'crops',
    image: cropTopImg,
    surfaceGradient: 'from-[#463B2E] via-[#504438] to-[#5B5146]',
  },
  {
    id: 'quad-tops',
    tag: 'خنک و کاربردی',
    title: 'تاپ‌های یقه مربع و هالتر',
    subtitle: 'مناسب لایه‌بندی و تابستان',
    categoryId: 'tops',
    image: ribbedTankImg,
    surfaceGradient: 'from-[#504438] via-[#5B5146] to-[#6E6358]',
  },
  {
    id: 'quad-tshirts',
    tag: 'راحتی هر روز',
    title: 'تیشرت‌های اورسایز و باکسی',
    subtitle: 'پنبه خالص با تن‌خور ریلکس',
    categoryId: 'tshirts',
    image: oversizeTeeImg,
    surfaceGradient: 'from-[#463B2E] via-[#5B5146] to-[#776B5F]',
  },
  {
    id: 'quad-bodysuits',
    tag: 'فرم‌دهی مرتب',
    title: 'بادی‌ها و بلوزهای کژوال',
    subtitle: 'بافت مودال و شومیز پاپلین',
    categoryId: 'bodysuits',
    image: sculptBodysuitImg,
    surfaceGradient: 'from-[#5B5146] via-[#504438] to-[#463B2E]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'st-basics', name: 'Loya Basics', subtitle: 'بیسیک‌های روزمره و کپسولی' },
  { id: 'st-sport', name: 'Loya Sport', subtitle: 'کراپ و نیم‌تنه ورزشی' },
  { id: 'st-casual', name: 'Loya Casual', subtitle: 'استایل ریلکس شهری' },
  { id: 'st-ribbed', name: 'Ribbed Edit', subtitle: 'بافت کبریتی نرم و کشسان' },
  { id: 'st-cotton', name: 'Pure Cotton', subtitle: 'تیشرت‌های نخ‌پنبه تنفس‌پذیر' },
  { id: 'st-linen', name: 'Linen Breeze', subtitle: 'بلوزهای خنک و تابستانی' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'st-sculpt', name: 'Body Sculpt', subtitle: 'بادی‌های خوش‌فرم مودال' },
  { id: 'st-oversize', name: 'Oversize Cut', subtitle: 'برش سرشانه افتاده ترند' },
  { id: 'st-weekend', name: 'Weekend Fit', subtitle: 'ست‌های راحت دورهمی' },
  { id: 'st-minimal', name: 'Minimal Chic', subtitle: 'پالت رنگی خنثی و اصیل' },
  { id: 'st-layer', name: 'Layering', subtitle: 'تاپ و زیرشومیز روزانه' },
  { id: 'st-teen', name: 'Young Trend', subtitle: 'طراحی جوان‌پسند و به‌روز' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-blouses',
    title: 'بلوز و شومیزهای کژوال',
    subtitle: 'پارچه‌های نخی، پاپلین و لینن برای تمام فصل‌ها',
    categoryId: 'blouses',
    image: casualBlouseImg,
  },
  {
    id: 'spot-bodysuits',
    title: 'بادی‌های جذب و خوش‌فرم',
    subtitle: 'ایستایی تمیز و بدون چروک همراه با قزن راحت',
    categoryId: 'bodysuits',
    image: sculptBodysuitImg,
  },
];
