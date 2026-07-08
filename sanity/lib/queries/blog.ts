import { groq } from 'next-sanity';

export const allBlogPostsQuery = groq`
  *[_type == "blogPost"] | order(publishedAt desc) {
    _id,
    _createdAt,
    title,
    "slug": slug.current,
    excerpt,
    mainImage,
    publishedAt,
    author->{
      name,
      avatar
    },
    category,
    tags,
    seo
  }
`;

export const blogPostBySlugQuery = groq`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    _createdAt,
    title,
    "slug": slug.current,
    excerpt,
    body,
    mainImage,
    publishedAt,
    author->{
      name,
      "slug": slug.current,
      bio,
      avatar,
      socialLinks
    },
    category,
    tags,
    seo
  }
`;

export const recentBlogPostsQuery = groq`
  *[_type == "blogPost"] | order(publishedAt desc) [0...3] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    mainImage,
    publishedAt,
    author->{
      name,
      avatar
    },
    category
  }
`;

import { client, previewClient } from '../client';
import type { 
  ProductsResponse, 
  CategoriesResponse, 
  TestimonialsResponse, 
  EventsResponse, 
  BlogPostsResponse,
  SiteSettingsResponse,
  Product,
  Category,
  Event,
  BlogPost,
  Testimonial,
  FAQ
} from '../types';

// ============================================
// 🏗️ HELPER PARA EJECUTAR QUERIES CON TAGS
// ============================================

async function fetchSanity<T>(
  query: string,
  params: Record<string, any> = {},
  preview: boolean = false,
  tags?: string[]
): Promise<T> {
  const clientToUse = preview ? previewClient : client;
  
  return await clientToUse.fetch<T>(query, params, {
    next: {
      revalidate: 3600,
      tags: tags || ['sanity-content'],
    },
  } as any);
}

// ============================================
// 🛍️ PRODUCTS
// ============================================

export async function getAllProducts(preview = false): Promise<ProductsResponse> {
  const { allProductsQuery } = await import('./products');
  return fetchSanity<ProductsResponse>(allProductsQuery, {}, preview, ['products', 'sanity-content']);
}

export async function getProductBySlug(slug: string, preview = false): Promise<Product | null> {
  const { productBySlugQuery } = await import('./products');
  return fetchSanity<Product | null>(productBySlugQuery, { slug }, preview, ['products', `product-${slug}`, 'sanity-content']);
}

export async function getFeaturedProducts(preview = false): Promise<ProductsResponse> {
  const { featuredProductsQuery } = await import('./products');
  return fetchSanity<ProductsResponse>(featuredProductsQuery, {}, preview, ['products', 'sanity-content']);
}

export async function getProductsByCategory(categoryId: string, preview = false): Promise<ProductsResponse> {
  const { productsByCategoryQuery } = await import('./products');
  return fetchSanity<ProductsResponse>(productsByCategoryQuery, { categoryId }, preview, ['products', 'sanity-content']);
}

// ============================================
// 📂 CATEGORIES
// ============================================

export async function getAllCategories(preview = false): Promise<CategoriesResponse> {
  const { allCategoriesQuery } = await import('./categories');
  return fetchSanity<CategoriesResponse>(allCategoriesQuery, {}, preview, ['categories', 'sanity-content']);
}

export async function getCategoryBySlug(slug: string, preview = false): Promise<Category | null> {
  const { categoryBySlugQuery } = await import('./categories');
  return fetchSanity<Category | null>(categoryBySlugQuery, { slug }, preview, ['categories', `category-${slug}`, 'sanity-content']);
}

// ============================================
// ⭐ TESTIMONIALS
// ============================================

export async function getAllTestimonials(preview = false): Promise<TestimonialsResponse> {
  const { allTestimonialsQuery } = await import('./testimonials');
  return fetchSanity<TestimonialsResponse>(allTestimonialsQuery, {}, preview, ['testimonials', 'sanity-content']);
}

export async function getFeaturedTestimonials(preview = false): Promise<TestimonialsResponse> {
  const { featuredTestimonialsQuery } = await import('./testimonials');
  return fetchSanity<TestimonialsResponse>(featuredTestimonialsQuery, {}, preview, ['testimonials', 'sanity-content']);
}

// ============================================
// 📅 EVENTS
// ============================================

export async function getUpcomingEvents(preview = false): Promise<EventsResponse> {
  const { upcomingEventsQuery } = await import('./events');
  return fetchSanity<EventsResponse>(upcomingEventsQuery, {}, preview, ['events', 'sanity-content']);
}

export async function getFeaturedEvents(preview = false): Promise<EventsResponse> {
  const { featuredEventsQuery } = await import('./events');
  return fetchSanity<EventsResponse>(featuredEventsQuery, {}, preview, ['events', 'sanity-content']);
}

export async function getEventBySlug(slug: string, preview = false): Promise<Event | null> {
  const { eventBySlugQuery } = await import('./events');
  return fetchSanity<Event | null>(eventBySlugQuery, { slug }, preview, ['events', `event-${slug}`, 'sanity-content']);
}

// ============================================
// 📝 BLOG
// ============================================

export async function getAllBlogPosts(preview = false): Promise<BlogPostsResponse> {
  const { allBlogPostsQuery } = await import('./blog');
  return fetchSanity<BlogPostsResponse>(allBlogPostsQuery, {}, preview, ['blog', 'sanity-content']);
}

export async function getBlogPostBySlug(slug: string, preview = false): Promise<BlogPost | null> {
  const { blogPostBySlugQuery } = await import('./blog');
  return fetchSanity<BlogPost | null>(blogPostBySlugQuery, { slug }, preview, ['blog', `blog-${slug}`, 'sanity-content']);
}

export async function getRecentBlogPosts(preview = false): Promise<BlogPostsResponse> {
  const { recentBlogPostsQuery } = await import('./blog');
  return fetchSanity<BlogPostsResponse>(recentBlogPostsQuery, {}, preview, ['blog', 'sanity-content']);
}

// ============================================
// ️ SITE SETTINGS
// ============================================

export async function getSiteSettings(preview = false): Promise<SiteSettingsResponse> {
  const { siteSettingsQuery } = await import('./siteSettings');
  return fetchSanity<SiteSettingsResponse>(siteSettingsQuery, {}, preview, ['site-settings', 'sanity-content']);
}

// ============================================
// 📊 HELPER PARA GENERATE STATIC PARAMS
// ============================================

export async function getAllProductSlugs(): Promise<string[]> {
  const query = `*[_type == "product" && defined(slug.current)].slug.current`;
  return fetchSanity<string[]>(query);
}

export async function getAllBlogPostSlugs(): Promise<string[]> {
  const query = `*[_type == "blogPost" && defined(slug.current)].slug.current`;
  return fetchSanity<string[]>(query);
}

export async function getAllCategorySlugs(): Promise<string[]> {
  const query = `*[_type == "category" && defined(slug.current)].slug.current`;
  return fetchSanity<string[]>(query);
}

export async function getAllEventSlugs(): Promise<string[]> {
  const query = `*[_type == "event" && defined(slug.current)].slug.current`;
  return fetchSanity<string[]>(query);
}
