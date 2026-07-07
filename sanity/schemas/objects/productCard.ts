import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'productCard',
  title: 'Tarjeta de Producto',
  type: 'object',
  fields: [
    defineField({
      name: 'product',
      title: 'Producto',
      type: 'reference',
      to: [{ type: 'product' }],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'product.name',
      media: 'product.images.0',
    },
    prepare(selection) {
      const { title, media } = selection;
      return {
        title: title || 'Producto',
        media,
      };
    },
  },
});
