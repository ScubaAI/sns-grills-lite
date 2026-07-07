import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'youtube',
  title: 'Video de YouTube',
  type: 'object',
  fields: [
    defineField({
      name: 'url',
      title: 'URL de YouTube',
      type: 'url',
      validation: (Rule) => Rule.required().uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      description: 'Título descriptivo del video',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      url: 'url',
    },
    prepare(selection) {
      const { title, url } = selection;
      return {
        title: title || 'Video de YouTube',
        subtitle: url,
      };
    },
  },
});
