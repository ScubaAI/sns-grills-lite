import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'category',
  title: 'Categoría',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      validation: (Rule) => Rule.required().min(3).max(50),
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
      title: 'Descripción',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: 'image',
      title: 'Imagen',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icono',
      type: 'string',
      options: {
        list: [
          { title: '🔥 Fuego', value: 'flame' },
          { title: '💨 Viento', value: 'wind' },
          { title: '🍴 Utensilios', value: 'utensils' },
          { title: '📦 Paquete', value: 'package' },
        ],
        layout: 'radio',
      },
      initialValue: 'flame',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'image',
    },
  },
});