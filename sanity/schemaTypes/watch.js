export default {
  name: 'watch',
  title: 'Watches',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', title: 'Watch Model' },
    { name: 'brand', type: 'string', title: 'Brand', options: { list: ['Pebble', 'Apple'] } },
    { name: 'price', type: 'number', title: 'Price' },
    { name: 'image', type: 'image', title: 'Image', options: { hotspot: true } }
  ]
}