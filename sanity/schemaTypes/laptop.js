export default {
  name: 'laptop',
  title: 'Laptops',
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
    { name: 'processor', type: 'string', title: 'Processor' },
    {
      name: 'ram',
      type: 'string',
      title: 'RAM',
      options: { list: ['8 GB', '16 GB', '32 GB', '64 GB'] },
    },
    { name: 'storage', type: 'string', title: 'Storage (SSD)' },
    { name: 'gpu', type: 'string', title: 'Graphics (GPU)' },
    { name: 'display', type: 'string', title: 'Display' },
    { name: 'price', type: 'number', title: 'Price', validation: (Rule) => Rule.required() },
    { name: 'image', type: 'image', title: 'Image', options: { hotspot: true } },
    { name: 'description', type: 'text', title: 'Description' },
  ],
};