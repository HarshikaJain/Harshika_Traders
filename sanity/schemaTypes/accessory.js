export default {
  name: 'accessory',
  title: 'Accessories',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', title: 'Product Name' },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: {
        source: 'name',
        maxLength: 96
      },
      validation: (Rule) => Rule.required()
    },
    { name: 'category', type: 'string', title: 'Type', options: { list: ['Cable', 'Dock'] } },
    { name: 'price', type: 'number', title: 'Price' },
    { name: 'image', type: 'image', title: 'Image', options: { hotspot: true } }
  ]
}