export default {
  name: 'ac',
  title: 'Air Conditioners',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', title: 'Product Name', validation: (Rule) => Rule.required() },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    { name: 'brand', type: 'string', title: 'Brand' },
    {
      name: 'acType',
      type: 'string',
      title: 'AC Type',
      options: { list: ['Split', 'Window', 'Portable'] },
    },
    {
      name: 'capacity',
      type: 'string',
      title: 'Capacity (Ton)',
      options: { list: ['1 Ton', '1.5 Ton', '2 Ton'] },
    },
    {
      name: 'starRating',
      type: 'number',
      title: 'Star Rating',
      options: { list: [3, 4, 5] },
    },
    { name: 'price', type: 'number', title: 'Price', validation: (Rule) => Rule.required() },
    { name: 'image', type: 'image', title: 'Image', options: { hotspot: true } },
    { name: 'description', type: 'text', title: 'Description' },
  ],
};