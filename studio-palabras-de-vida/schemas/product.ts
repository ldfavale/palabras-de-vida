import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'product',
  title: 'Producto',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (Rule) => Rule.required(),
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
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
        name: 'price',
        title: 'Precio',
        type: 'number',
    }),
    defineField({
        name: 'stock',
        title: 'Stock',
        type: 'number',
    }),
    defineField({
        name: 'sku',
        title: 'SKU',
        type: 'string',
    }),
    defineField({
      name: 'images',
      title: 'Imágenes',
      type: 'array',
      of: [{type: 'image', options: {hotspot: true}}],
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'reference',
      to: [{type: 'category'}],
    }),
    defineField({
        name: 'status',
        title: 'Estado',
        type: 'string',
        options: {
            list: [
                {title: 'Activo', value: 'active'},
                {title: 'Archivado', value: 'archived'},
            ],
            layout: 'radio',
        },
        initialValue: 'active',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'images.0.asset',
    },
  },
})
