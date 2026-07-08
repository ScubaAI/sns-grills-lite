import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'event',
  title: 'Evento / Taller',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (Rule) => Rule.required().min(10).max(100),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().min(50).max(500),
    }),
    defineField({
      name: 'longDescription',
      title: 'Descripción Larga',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Descripción completa con formato rico (Portable Text)',
    }),
    defineField({
      name: 'date',
      title: 'Fecha',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'Fecha de Fin (opcional)',
      type: 'datetime',
      description: 'Para eventos de varios días',
    }),
    defineField({
      name: 'time',
      title: 'Horario',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'Ej: "10:00 AM - 2:00 PM"',
    }),
    defineField({
      name: 'location',
      title: 'Ubicación',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'Ej: "Showroom SnS Grills, Mérida"',
    }),
    defineField({
      name: 'locationDetails',
      title: 'Detalles de Ubicación',
      type: 'text',
      rows: 2,
      description: 'Dirección completa y referencias',
    }),
    defineField({
      name: 'image',
      title: 'Imagen Principal',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Galería',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
        },
      ],
      validation: (Rule) => Rule.max(6),
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          { title: 'Taller', value: 'taller' },
          { title: 'Cata', value: 'cata' },
          { title: 'Masterclass', value: 'masterclass' },
          { title: 'Evento Especial', value: 'especial' },
          { title: 'Demostración', value: 'demostracion' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Precio',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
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
      name: 'maxAttendees',
      title: 'Máximo de Asistentes',
      type: 'number',
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'currentAttendees',
      title: 'Asistentes Actuales',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'instructor',
      title: 'Instructor',
      type: 'reference',
      to: [{ type: 'grillmaster' }],
      description: 'Quien imparte el taller',
    }),
    defineField({
      name: 'includes',
      title: 'Incluye',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Lista de lo que incluye el evento (alimentos, materiales, etc.)',
    }),
    defineField({
      name: 'requirements',
      title: 'Requisitos',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Lo que debe traer el asistente',
    }),
    defineField({
      name: 'isFeatured',
      title: 'Evento Destacado',
      type: 'boolean',
      initialValue: false,
      description: 'Mostrar en la sección principal de eventos',
    }),
    defineField({
      name: 'status',
      title: 'Estado',
      type: 'string',
      options: {
        list: [
          { title: 'Próximo', value: 'upcoming' },
          { title: 'En Venta', value: 'onsale' },
          { title: 'Agotado', value: 'soldout' },
          { title: 'Cancelado', value: 'cancelled' },
          { title: 'Completado', value: 'completed' },
        ],
        layout: 'radio',
      },
      initialValue: 'upcoming',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'calLink',
      title: 'Link de Cal.com',
      type: 'url',
      description: 'URL para agendar este evento específico',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      date: 'date',
      media: 'image',
      subtitle: 'category',
    },
    prepare(selection) {
      const { title, date, media, subtitle } = selection;
      const formattedDate = date ? new Date(date).toLocaleDateString('es-MX') : 'Sin fecha';
      return {
        title,
        subtitle: `${subtitle} · ${formattedDate}`,
        media,
      };
    },
  },
  orderings: [
    {
      title: 'Fecha Ascendente',
      name: 'dateAsc',
      by: [{ field: 'date', direction: 'asc' }],
    },
    {
      title: 'Fecha Descendente',
      name: 'dateDesc',
      by: [{ field: 'date', direction: 'desc' }],
    },
  ],
});
