export type Language = 'vi' | 'en';

export type PageId = 'home' | 'about' | 'products' | 'office' | 'contact';

export interface NavItem {
  id: PageId;
  href?: string;
  label: {
    vi: string;
    en: string;
  };
}

export type ProductCategory = 'all' | 'matcha-pure' | 'matcha-latte' | 'herbal-tea' | 'dried-fruit';

export interface Product {
  id: string;
  category: ProductCategory;
  name: {
    vi: string;
    en: string;
  };
  subtitle: {
    vi: string;
    en: string;
  };
  description: {
    vi: string;
    en: string;
  };
  weight: string;
  accentColor: string;
  accentTextColor?: string;
  image: string;
  shopeeUrl: string;
  origin: {
    vi: string;
    en: string;
  };
  brewing: {
    vi: string;
    en: string;
  };
  features: {
    vi: string[];
    en: string[];
  };
  ingredients?: {
    vi: string;
    en: string;
  };
  shelfLife?: {
    vi: string;
    en: string;
  };
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: 'retail' | 'wholesale' | 'visit' | 'other';
  message: string;
}
