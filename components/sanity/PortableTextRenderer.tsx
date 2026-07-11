// components/sanity/PortableTextRenderer.tsx
'use client';

import { PortableText, type PortableTextComponents } from '@portabletext/react';
import type { PortableTextBlock } from '@portabletext/types';
import { SanityImage } from './SanityImage';
import { cn } from '@/lib/utils/cn';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface PortableTextRendererProps {
  content: PortableTextBlock[];
  className?: string;
}

// ============================================
// 🎨 COMPONENTES CUSTOM PARA PORTABLE TEXT
// ============================================

const components: PortableTextComponents = {
  // ═══════ BLOQUES ═══════
  block: {
    h1: ({ children }) => (
      <h1 className="font-oswald text-4xl md:text-5xl font-bold text-charcoal-dark dark:text-limestone-light mb-6 mt-12 leading-tight">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="font-oswald text-3xl md:text-4xl font-bold text-charcoal-dark dark:text-limestone-light mb-4 mt-10 leading-tight"
      >
        {children}
      </motion.h2>
    ),
    h3: ({ children }) => (
      <motion.h3
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
        className="font-oswald text-2xl md:text-3xl font-semibold text-earth-brown dark:text-fire-orange mb-3 mt-8"
      >
        {children}
      </motion.h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-oswald text-xl md:text-2xl font-semibold text-earth-brown dark:text-limestone-medium mb-2 mt-6">
        {children}
      </h4>
    ),
    normal: ({ children }) => (
      <p className="font-inter text-base md:text-lg text-charcoal-light dark:text-limestone-medium mb-6 leading-relaxed">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <motion.blockquote
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="border-l-4 border-fire-orange pl-6 my-8 italic"
      >
        <p className="font-playfair text-xl md:text-2xl text-earth-brown dark:text-fire-yellow leading-relaxed">
          {children}
        </p>
      </motion.blockquote>
    ),
  },

  // ═══════ LISTAS ═══════
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc list-inside space-y-2 mb-6 ml-4 font-inter text-base md:text-lg text-charcoal-light dark:text-limestone-medium">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal list-inside space-y-2 mb-6 ml-4 font-inter text-base md:text-lg text-charcoal-light dark:text-limestone-medium">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="leading-relaxed">
        <span className="text-fire-orange mr-2">•</span>
        {children}
      </li>
    ),
    number: ({ children }) => <li className="leading-relaxed">{children}</li>,
  },

  // ═══════ MARCAS INLINE ═══════
  marks: {
    strong: ({ children }) => (
      <strong className="font-bold text-charcoal-dark dark:text-limestone-light">
        {children}
      </strong>
    ),
    em: ({ children }) => (
      <em className="italic text-earth-brown dark:text-fire-yellow">
        {children}
      </em>
    ),
    code: ({ children }) => (
      <code className="bg-charcoal-dark/10 dark:bg-limestone-light/10 px-2 py-1 rounded font-mono text-sm text-fire-red dark:text-fire-orange">
        {children}
      </code>
    ),
    link: ({ children, value }) => {
      const href = value?.href;
      const isExternal = href?.startsWith('http');
      
      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fire-orange hover:text-fire-red dark:text-fire-orange dark:hover:text-fire-yellow underline decoration-2 underline-offset-4 transition-colors duration-300"
          >
            {children}
          </a>
        );
      }
      
      return (
        <Link
          href={href || '/'}
          className="text-fire-orange hover:text-fire-red dark:text-fire-orange dark:hover:text-fire-yellow underline decoration-2 underline-offset-4 transition-colors duration-300"
        >
          {children}
        </Link>
      );
    },
  },

  // ═══════ TIPOS CUSTOM (imágenes, videos, etc.) ═══════
  types: {
    image: ({ value }) => {
      return (
        <motion.figure
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="my-12 rounded-2xl overflow-hidden shadow-xl shadow-fire-orange/10"
        >
          <SanityImage
            source={value}
            alt={value.alt || 'Imagen del artículo'}
            className="w-full"
            sizes="(max-width: 768px) 100vw, 800px"
          />
          {value.caption && (
            <figcaption className="text-center text-sm text-earth-stone dark:text-limestone-dark mt-3 italic font-inter">
              {value.caption}
            </figcaption>
          )}
        </motion.figure>
      );
    },
    youtube: ({ value }) => {
      const videoId = value.url?.match(
        /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
      )?.[1];

      if (!videoId) return null;

      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="my-12 aspect-video rounded-2xl overflow-hidden shadow-xl shadow-fire-orange/10"
        >
          <iframe
            src={`https://www.youtube.com/embed/${videoId}`}
            title="YouTube video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </motion.div>
      );
    },
  },

  // ═══════ HARD BREAKS ═══════
  hardBreak: () => <br className="my-4" />,
};

export function PortableTextRenderer({
  content,
  className,
}: PortableTextRendererProps) {
  if (!content || content.length === 0) return null;

  return (
    <div className={cn('prose prose-lg max-w-none', className)}>
      <PortableText value={content} components={components} />
    </div>
  );
}