export {
  getAllProducts,
  getProductBySlug,
  getFeaturedProducts,
  getProductsByCategory,
} from './queries/blog';

export {
  getAllCategories,
  getCategoryBySlug,
} from './queries/blog';

export {
  getAllTestimonials,
  getFeaturedTestimonials,
} from './queries/blog';

export {
  getUpcomingEvents,
  getFeaturedEvents,
  getEventBySlug,
} from './queries/blog';

export {
  getAllBlogPosts,
  getBlogPostBySlug,
  getRecentBlogPosts,
} from './queries/blog';

export {
  getSiteSettings,
} from './queries/blog';

export {
  getAllProductSlugs,
  getAllBlogPostSlugs,
  getAllCategorySlugs,
  getAllEventSlugs,
} from './queries/blog';

export {
  allProductsQuery,
  productBySlugQuery,
  productsByCategoryQuery,
  featuredProductsQuery,
} from './queries/products';

export {
  allBlogPostsQuery,
  blogPostBySlugQuery,
  recentBlogPostsQuery,
} from './queries/blog';

export {
  allCategoriesQuery,
  categoryBySlugQuery,
  categoriesWithFeaturedProductsQuery,
} from './queries/categories';

export {
  allTestimonialsQuery,
  featuredTestimonialsQuery,
  testimonialByIdQuery,
  testimonialsByAuthorQuery,
} from './queries/testimonials';

export {
  upcomingEventsQuery,
  featuredEventsQuery,
  eventBySlugQuery,
  eventsByCategoryQuery,
  pastEventsQuery,
} from './queries/events';

export {
  siteSettingsQuery,
  contactInfoQuery,
  socialLinksQuery,
  globalSeoQuery,
} from './queries/siteSettings';
