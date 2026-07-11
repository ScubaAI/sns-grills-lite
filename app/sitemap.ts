import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://snsgrills.aceptabitcoin.org';
  const now = new Date();

  // Rutas estáticas principales
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/catalogo`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/asesoria`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/nosotros`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/eventos`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
  ];

  // TODO: Fase 3 - Agregar rutas dinámicas desde Sanity
  // const products = await getAllProducts();
  // const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
  //   url: `${baseUrl}/catalogo/${product.slug}`,
  //   lastModified: new Date(product._updatedAt),
  //   changeFrequency: 'weekly',
  //   priority: 0.8,
  // }));
  //
  // const blogPosts = await getAllBlogPosts();
  // const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
  //   url: `${baseUrl}/blog/${post.slug}`,
  //   lastModified: new Date(post._updatedAt),
  //   changeFrequency: 'monthly',
  //   priority: 0.6,
  // }));

  return [...staticRoutes];
}