// app/(marketing)/blog/[slug]/page.tsx
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { client } from '@/sanity/lib/client';
import { getBlogPostBySlug, getAllBlogPosts } from '@/sanity/lib/queries/blog';
import { SanityImage } from '@/components/sanity/SanityImage';
import { PortableTextRenderer } from '@/components/sanity/PortableTextRenderer';
import { Badge } from '@/components/ui/Badge';
import { Calendar, Clock, ArrowLeft, Share2 } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { motion } from 'framer-motion';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await client.fetch(getAllBlogPosts);
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await client.fetch(getBlogPostBySlug, { slug });

  if (!post) {
    return {
      title: 'Artículo no encontrado',
    };
  }

  return {
    title: `${post.title} | Blog SnS Grills`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.mainImage ? [post.mainImage.asset.url] : [],
      type: 'article',
      publishedTime: post.publishedAt,
      authors: post.author?.name ? [post.author.name] : [],
    },
  };
}

export const revalidate = 3600;

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await client.fetch(getBlogPostBySlug, { slug });

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-limestone-light dark:bg-charcoal-dark">
      {/* ═══════ HERO DEL ARTÍCULO ═══════ */}
      <article className="relative">
        {/* Imagen de portada */}
        {post.mainImage && (
          <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
            <SanityImage
              source={post.mainImage}
              alt={post.title}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/90 via-charcoal-dark/40 to-transparent" />
          </div>
        )}

        {/* Contenido principal */}
        <div className="container-sns relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Botón volver */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 font-oswald text-sm font-semibold uppercase tracking-wider text-fire-orange hover:text-fire-red transition-colors duration-300"
              >
                <ArrowLeft size={16} />
                Volver al blog
              </Link>
            </motion.div>

            {/* Header del artículo */}
            <motion.header
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className={post.mainImage ? '-mt-40 md:-mt-60 pb-12' : 'pt-20 pb-12'}
            >
              {/* Categorías */}
              {post.categories && post.categories.length > 0 && (
                <div className="flex gap-2 flex-wrap mb-6">
                  {post.categories.map((cat) => (
                    <Badge key={cat._id} variant="featured">
                      {cat.title}
                    </Badge>
                  ))}
                </div>
              )}

              {/* Título */}
              <h1 className="font-oswald text-4xl md:text-6xl lg:text-7xl font-bold text-charcoal-dark dark:text-limestone-light mb-6 leading-tight">
                {post.title}
              </h1>

              {/* Excerpt */}
              {post.excerpt && (
                <p className="font-inter text-xl md:text-2xl text-earth-brown dark:text-limestone-medium mb-8 leading-relaxed">
                  {post.excerpt}
                </p>
              )}

              {/* Meta info */}
              <div className="flex flex-wrap items-center gap-6 pb-8 border-b border-limestone-dark/30 dark:border-charcoal-light/30">
                {/* Autor */}
                {post.author && (
                  <div className="flex items-center gap-3">
                    {post.author.image && (
                      <SanityImage
                        source={post.author.image}
                        alt={post.author.name}
                        width={48}
                        height={48}
                        className="rounded-full"
                      />
                    )}
                    <div>
                      <p className="font-oswald text-sm font-semibold text-charcoal-dark dark:text-limestone-light">
                        {post.author.name}
                      </p>
                      <p className="font-inter text-xs text-earth-stone dark:text-limestone-dark">
                        Grillmaster
                      </p>
                    </div>
                  </div>
                )}

                {/* Fecha y lectura */}
                <div className="flex items-center gap-4 text-sm text-earth-stone dark:text-limestone-dark">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={16} />
                    <time>
                      {format(new Date(post.publishedAt), "d 'de' MMMM, yyyy", {
                        locale: es,
                      })}
                    </time>
                  </div>
                  {post.readingTime && (
                    <div className="flex items-center gap-1.5">
                      <Clock size={16} />
                      <span>{post.readingTime} min de lectura</span>
                    </div>
                  )}
                </div>

                {/* Compartir */}
                <button
                  className="ml-auto flex items-center gap-2 font-oswald text-sm font-semibold uppercase tracking-wider text-fire-orange hover:text-fire-red transition-colors duration-300"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: post.title,
                        text: post.excerpt,
                        url: window.location.href,
                      });
                    }
                  }}
                >
                  <Share2 size={16} />
                  Compartir
                </button>
              </div>
            </motion.header>

            {/* ═══════ CONTENIDO DEL ARTÍCULO ═══════ */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pb-20"
            >
              <PortableTextRenderer content={post.body} />
            </motion.div>

            {/* ═══════ FOOTER DEL ARTÍCULO ═══════ */}
            <motion.footer
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border-t border-limestone-dark/30 dark:border-charcoal-light/30 pt-12 pb-20"
            >
              <div className="bg-gradient-to-br from-earth-sand to-limestone-medium dark:from-charcoal-light dark:to-charcoal-dark rounded-2xl p-8 md:p-12 text-center">
                <h3 className="font-oswald text-3xl md:text-4xl font-bold text-charcoal-dark dark:text-limestone-light mb-4">
                  ¿Listo para encender el fuego?
                </h3>
                <p className="font-inter text-lg text-earth-brown dark:text-limestone-medium mb-8 max-w-2xl mx-auto">
                  Explora nuestro catálogo de asadores premium y lleva tu
                  experiencia de parrilla al siguiente nivel.
                </p>
                <Link
                  href="/catalogo"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-fire-orange to-fire-red text-white font-oswald text-lg font-bold uppercase tracking-wider px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:shadow-fire-orange/40 transition-all duration-300 hover:scale-105"
                >
                  Ver Catálogo
                  <ArrowLeft size={20} className="rotate-180" />
                </Link>
              </div>
            </motion.footer>
          </div>
        </div>
      </article>
    </main>
  );
}