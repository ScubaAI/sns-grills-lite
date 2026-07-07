import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Título SEO',
      type: 'string',
      validation: (Rule) => Rule.max(60),
      description: 'Recomendado: 50-60 caracteres',
    }),
    defineField({
      name: 'description',
      title: 'Descripción SEO',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.max(160),
      description: 'Recomendado: 150-160 caracteres',
    }),
    defineField({
      name: 'image',
      title: 'Imagen OG',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'Imagen para compartir en redes sociales (1200x630px)',
    }),
    defineField({
      name: 'keywords',
      title: 'Palabras Clave',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    }),
  ],
});