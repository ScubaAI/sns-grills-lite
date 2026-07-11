// app/(marketing)/blog/page.tsx
import Link from 'next/link';
import { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import { getAllBlogPosts } from '@/sanity/lib/queries/blog';
import { SanityImage } from '@/components/sanity/SanityImage';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { Badge } from '@/components/ui/Badge';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export const metadata: Metadata = {
  title: 'Blog | SnS Grills Mérida',
  description:
    'Consejos, técnicas y recetas para dominar el arte de la parrilla. Aprende de los mejores grillmasters.',
};

export const revalidate = 3600; // ISR 1 hora

export default async function BlogPage() {
  const posts = await client.fetch(getAllBlogPosts);

  return (
    <main className="min-h-screen bg-limestone-light dark:bg-charcoal-dark">
      {/* ═══════ HERO SECTION ═══════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-earth-sand via-limestone-light to-earth-sand dark:from-charcoal-dark dark:via-charcoal-light dark:to-charcoal-dark py-20 md:py-32">
        <div className="container-sns relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl">
              <Badge variant="featured" className="mb-6">
                🔥 Conocimiento Asadero
              </Badge>
              <h1 className="font-oswald text-5xl md:text-7xl font-bold text-charcoal-dark dark:text-limestone-light mb-6 leading-tight">
                El Blog de los
                <span className="block text-fire-orange">Grillmasters</span>
              </h1>
              <p className="font-inter text-xl md:text-2xl text-earth-brown dark:text-limestone-medium leading-relaxed">
                Técnicas, recetas y secretos para llevar tu parrilla al siguiente
                nivel. Directo de los expertos.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Decoración de fondo */}
        <div className="absolute inset-0 opacity-10 dark:opacity-5">
          <div className="absolute top-20 right-10 w-96 h-96 bg-fire-orange rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-fire-red rounded-full blur-3xl" />
        </div>
      </section>

      {/* ═══════ GRID DE ARTÍCULOS ═══════ */}
      <section className="py-16 md:py-24">
        <div className="container-sns">
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-inter text-xl text-earth-stone dark:text-limestone-dark">
                Próximamente publicaremos nuevos artículos. ¡Vuelve pronto!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <ScrollReveal key={post._id} delay={index * 0.1}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block h-full"
                  >
                    <article className="h-full bg-limestone-light dark:bg-charcoal-dark rounded-2xl overflow-hidden border border-limestone-dark/30 dark:border-charcoal-light/30 shadow-lg hover:shadow-2xl hover:shadow-fire-orange/20 transition-all duration-500 hover:-translate-y-2">
                      {/* Imagen */}
                      {post.mainImage && (
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <SanityImage
                            source={post.mainImage}
                            alt={post.title}
                            fill
                            className="group-hover:scale-110 transition-transform duration-700 ease-out"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                          {post.categories && post.categories.length > 0 && (
                            <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                              {post.categories.slice(0, 2).map((cat) => (
                                <Badge
                                  key={cat._id}
                                  variant="heritage"
                                  className="backdrop-blur-sm bg-earth-clay/90 text-white"
                                >
                                  {cat.title}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Contenido */}
                      <div className="p-6 flex flex-col h-full">
                        <h2 className="font-oswald text-2xl font-bold text-charcoal-dark dark:text-limestone-light mb-3 group-hover:text-fire-orange transition-colors duration-300 line-clamp-2">
                          {post.title}
                        </h2>

                        <p className="font-inter text-base text-earth-stone dark:text-limestone-medium mb-4 line-clamp-3 flex-grow">
                          {post.excerpt}
                        </p>

                        {/* Meta info */}
                        <div className="flex items-center gap-4 text-sm text-earth-stone dark:text-limestone-dark mb-4">
                          <div className="flex items-center gap-1.5">
                            <Calendar size={14} />
                            <time>
                              {format(new Date(post.publishedAt), 'd MMM yyyy', {
                                locale: es,
                              })}
                            </time>
                          </div>
                          {post.readingTime && (
                            <div className="flex items-center gap-1.5">
                              <Clock size={14} />
                              <span>{post.readingTime} min</span>
                            </div>
                          )}
                        </div>

                        {/* CTA */}
                        <div className="flex items-center gap-2 font-oswald text-sm font-semibold uppercase tracking-wider text-fire-orange group-hover:text-fire-red transition-colors duration-300">
                          Leer artículo
                          <ArrowRight
                            size={16}
                            className="group-hover:translate-x-1 transition-transform duration-300"
                          />
                        </div>
                      </div>
                    </article>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}