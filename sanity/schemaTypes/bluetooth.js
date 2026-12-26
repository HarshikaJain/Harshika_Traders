export default {
  name: 'bluetooth',
  title: 'Bluetooth Devices',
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
      name: 'deviceType',
      type: 'string',
      title: 'Device Type',
      options: { list: ['Earbuds', 'Neckband', 'Headphones', 'Speaker', 'Soundbar'] },
    },
    { name: 'batteryLife', type: 'string', title: 'Battery Life' },
    { name: 'anc', type: 'boolean', title: 'Active Noise Cancellation (ANC)' },
    { name: 'price', type: 'number', title: 'Price', validation: (Rule) => Rule.required() },
    { name: 'image', type: 'image', title: 'Image', options: { hotspot: true } },
    { name: 'description', type: 'text', title: 'Description' },
  ],
};