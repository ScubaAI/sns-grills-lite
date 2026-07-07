import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'product',
  title: 'Producto',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      validation: (Rule) => Rule.required().min(3).max(100),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Descripción Corta',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().min(20).max(300),
      description: 'Descripción breve para tarjetas de producto y SEO',
    }),
    defineField({
      name: 'longDescription',
      title: 'Descripción Larga',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Descripción completa con formato rico (Portable Text)',
    }),
    defineField({
      name: 'price',
      title: 'Precio',
      type: 'number',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: 'currency',
      title: 'Moneda',
      type: 'string',
      options: {
        list: [
          { title: 'MXN', value: 'MXN' },
          { title: 'USD', value: 'USD' },
        ],
        layout: 'radio',
      },
      initialValue: 'MXN',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sku',
      title: 'SKU',
      type: 'string',
      description: 'Código de inventario único',
    }),
    defineField({
      name: 'stock',
      title: 'Stock',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'images',
      title: 'Imágenes',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1).max(6),
      description: 'Sube hasta 6 imágenes del producto',
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'reference',
      to: [{ type: 'category' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'specs',
      title: 'Especificaciones Técnicas',
      type: 'array',
      of: [{ type: 'productSpec' }],
      description: 'Agrega las especificaciones técnicas del producto',
    }),
    defineField({
      name: 'isFeatured',
      title: 'Producto Destacado',
      type: 'boolean',
      initialValue: false,
      description: 'Marcar para mostrar en la sección de destacados',
    }),
    defineField({
      name: 'relatedProducts',
      title: 'Productos Relacionados',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'product' }],
        },
      ],
      validation: (Rule) => Rule.max(6),
      description: 'Selecciona hasta 6 productos relacionados',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'images.0',
      subtitle: 'category.name',
    },
    prepare(selection) {
      const { title, media, subtitle } = selection;
      return {
        title,
        media,
        subtitle: subtitle || 'Sin categoría',
      };
    },
  },
});