export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const LOGO_ASSET_PATH = `${import.meta.env.BASE_URL}assets/aistudio/772880575_18090481451545740_7216452106753404731_n_6ae012dd.jpg`;

export const BRAND: BrandConfig = {
  id: 'loya',
  persianName: 'لویا',
  latinName: 'Loya Wear',
  domainTitle: 'پوشاک زنانه و دخترانه',
  slogan: 'استایل روزمره، به لطافت لویا',
  description:
    'پیش‌نمایش فروشگاه اینترنتی لویا (Loya Wear) ویژه عرضه پوشاک زنانه و دخترانه شامل کراپ، تاپ، تیشرت، بلوز و بادی با تمرکز بر استایل‌های اسپرت، روزمره، کژوال و مدل‌های ترند و به‌روز.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و موجودی نمایشی و نمونه هستند.',
  logoUrl: LOGO_ASSET_PATH,
  palette: {
    primary: '#504438',
    primaryHover: '#463b2e',
    primarySoft: 'rgba(80, 68, 56, 0.1)',
    secondary: '#5b5146',
    background: '#f6ece3',
    surface: '#fffdfb',
    surfaceAlt: '#ede1d5',
    text: '#463b2e',
    muted: '#6e6358',
    border: '#dfd2c5',
    dark: '#463b2e',
    darkElevated: '#504438',
  },
  searchKeywords: [
    'کراپ ریب‌شده',
    'تیشرت اورسایز',
    'بادی آستین‌بلند',
    'تاپ کبریتی',
    'بلوز کژوال',
    'کراپ اسپرت',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
