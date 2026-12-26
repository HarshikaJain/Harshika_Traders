export default {
  name: 'cooler',
  title: 'Air Coolers',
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
      name: 'coolerType',
      type: 'string',
      title: 'Cooler Type',
      options: { list: ['Desert', 'Tower', 'Personal', 'Window'] },
    },
    { name: 'tankCapacity', type: 'string', title: 'Tank Capacity (L)' },
    { name: 'airDelivery', type: 'string', title: 'Air Delivery (CMH)' },
    { name: 'price', type: 'number', title: 'Price', validation: (Rule) => Rule.required() },
    { name: 'image', type: 'image', title: 'Image', options: { hotspot: true } },
    { name: 'description', type: 'text', title: 'Description' },
  ],
};