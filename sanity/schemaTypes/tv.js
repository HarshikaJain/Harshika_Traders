export default {
  name: 'tv',
  title: 'Televisions',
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
      name: 'screenSize',
      type: 'string',
      title: 'Screen Size',
      options: { list: ['32"', '43"', '50"', '55"', '65"', '75"'] },
    },
    {
      name: 'resolution',
      type: 'string',
      title: 'Resolution',
      options: { list: ['HD Ready', 'Full HD', '4K Ultra HD', '8K'] },
    },
    {
      name: 'panelType',
      type: 'string',
      title: 'Display / Panel Type',
      options: { list: ['LED', 'QLED', 'Mini-LED', 'OLED'] },
    },
    { name: 'refreshRate', type: 'string', title: 'Refresh Rate' },
    { name: 'smartOs', type: 'string', title: 'Smart OS' },
    { name: 'price', type: 'number', title: 'Price', validation: (Rule) => Rule.required() },
    { name: 'image', type: 'image', title: 'Image', options: { hotspot: true } },
    { name: 'description', type: 'text', title: 'Description' },
  ],
};