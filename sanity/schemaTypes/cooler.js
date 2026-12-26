export default {
  name: 'cooler',
  title: 'Coolers',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', title: 'Cooler Model' },
    { name: 'price', type: 'number', title: 'Price' },
    { name: 'image', type: 'image', title: 'Image', options: { hotspot: true } }
  ]
}