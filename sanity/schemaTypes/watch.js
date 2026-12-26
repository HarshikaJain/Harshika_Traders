export default {
  name: 'watch',
  title: 'Smartwatches & Watches',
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
      name: 'watchType',
      type: 'string',
      title: 'Watch Type',
      options: { list: ['Smartwatch', 'Fitness Band', 'Analog', 'Hybrid'] },
    },
    { name: 'displayType', type: 'string', title: 'Display Type' },
    { name: 'batteryLife', type: 'string', title: 'Battery Life' },
    { name: 'waterResistance', type: 'string', title: 'Water Resistance' },
    { name: 'callingSupport', type: 'boolean', title: 'Bluetooth Calling' },
    { name: 'price', type: 'number', title: 'Price', validation: (Rule) => Rule.required() },
    { name: 'image', type: 'image', title: 'Image', options: { hotspot: true } },
    { name: 'description', type: 'text', title: 'Description' },
  ],
};