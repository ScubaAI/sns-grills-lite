import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

// ============================================
//  TIPOS BASE
// ============================================

export interface SanityDocument {
  _id: string;
  _createdAt: string;
  _updatedAt: string;
  _rev: string;
  _type: string;
}

export interface Slug {
  current: string;
  _type: 'slug';
}

export interface SEO {
  title?: string;
  description?: string;
  image?: SanityImageSource;
  keywords?: string[];
}

// ============================================
// 🛍️ PRODUCT
// ============================================

export interface ProductSpec {
  _key: string;
  label: string;
  value: string;
}

export interface Product extends SanityDocument {
  _type: 'product';
  name: string;
  slug: Slug;
  description: string;
  longDescription?: any[]; // Portable Text
  price: number;
  currency: 'MXN' | 'USD';
  sku?: string;
  stock: number;
  images: SanityImageSource[];
  category: Category;
  specs?: ProductSpec[];
  isFeatured: boolean;
  relatedProducts?: Product[];
  seo?: SEO;
}

// ============================================
// 📂 CATEGORY
// ============================================

export interface Category extends SanityDocument {
  _type: 'category';
  name: string;
  slug: Slug;
  description?: string;
  image: SanityImageSource;
  icon: 'flame' | 'wind' | 'utensils' | 'package';
  productCount?: number;
  featuredProduct?: Product;
  products?: Product[];
}

// ============================================
// 📝 BLOG POST
// ============================================

export interface BlogPost extends SanityDocument {
  _type: 'blogPost';
  title: string;
  slug: Slug;
  excerpt: string;
  body: any[]; // Portable Text
  mainImage: SanityImageSource;
  publishedAt: string;
  author: Grillmaster;
  category: 'tecnicas' | 'recetas' | 'equipamiento' | 'eventos' | 'noticias';
  tags?: string[];
  seo?: SEO;
}

// ============================================
// 👥 GRILLMASTER
// ============================================

export interface Grillmaster extends SanityDocument {
  _type: 'grillmaster';
  name: string;
  slug: Slug;
  bio?: string;
  avatar: SanityImageSource;
  socialLinks?: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
}

// ============================================
// ⭐ TESTIMONIAL
// ============================================

export interface Testimonial extends SanityDocument {
  _type: 'testimonial';
  quote: string;
  author: Grillmaster;
  rating: 1 | 2 | 3 | 4 | 5;
  location: string;
  featured: boolean;
}

// ============================================
// 📅 EVENT
// ============================================

export interface Event extends SanityDocument {
  _type: 'event';
  title: string;
  slug: Slug;
  description: string;
  longDescription?: any[]; // Portable Text
  date: string;
  endDate?: string;
  time: string;
  location: string;
  locationDetails?: string;
  image: SanityImageSource;
  gallery?: SanityImageSource[];
  category: 'taller' | 'cata' | 'masterclass' | 'especial' | 'demostracion';
  price: number;
  currency: 'MXN' | 'USD';
  maxAttendees: number;
  currentAttendees: number;
  instructor?: Grillmaster;
  includes?: string[];
  requirements?: string[];
  isFeatured: boolean;
  status: 'upcoming' | 'onsale' | 'soldout' | 'cancelled' | 'completed';
  calLink?: string;
  seo?: SEO;
  spotsLeft?: number;
  isSoldOut?: boolean;
}

// ============================================
// ❓ FAQ
// ============================================

export interface FAQ extends SanityDocument {
  _type: 'faq';
  question: string;
  answer: any[]; // Portable Text
  category: 'productos' | 'pagos' | 'envios' | 'garantia' | 'general';
  order: number;
}

// ============================================
// ⚙️ SITE SETTINGS
// ============================================

export interface SiteSettings extends SanityDocument {
  _type: 'siteSettings';
  siteName: string;
  logo?: SanityImageSource;
  heroTitle?: string;
  heroSubtitle?: string;
  heroImage?: SanityImageSource;
  contactInfo?: {
    phone?: string;
    email?: string;
    whatsapp?: string;
    address?: string;
  };
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
    youtube?: string;
  };
  seo?: SEO;
}

// ============================================
// 🎯 TIPOS DE QUERIES (Respuestas)
// ============================================

export type ProductsResponse = Product[];
export type CategoriesResponse = Category[];
export type TestimonialsResponse = Testimonial[];
export type EventsResponse = Event[];
export type BlogPostsResponse = BlogPost[];
export type SiteSettingsResponse = SiteSettings | null;
