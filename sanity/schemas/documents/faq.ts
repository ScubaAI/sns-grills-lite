import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'faq',
  title: 'Pregunta Frecuente',
  type: 'document',
  fields: [
    defineField({
      name: 'question',
      title: 'Pregunta',
      type: 'string',
      validation: (Rule) => Rule.required().min(10).max(150),
    }),
    defineField({
      name: 'answer',
      title: 'Respuesta',
      type: 'array',
      of: [{ type: 'block' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          { title: 'Productos', value: 'productos' },
          { title: 'Pagos', value: 'pagos' },
          { title: 'Envíos', value: 'envios' },
          { title: 'Garantía', value: 'garantia' },
          { title: 'General', value: 'general' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Orden',
      type: 'number',
      initialValue: 0,
      description: 'Número para ordenar las preguntas (menor = primero)',
    }),
  ],
  preview: {
    select: {
      title: 'question',
      subtitle: 'category',
    },
  },
  orderings: [
    {
      title: 'Orden Personalizado',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
});