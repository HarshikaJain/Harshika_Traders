export default {
  name: 'ac',
  title: 'Air Conditioners',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', title: 'AC Model' },
    { name: 'brand', type: 'string', title: 'Brand', initialValue: 'Samsung' },
    { name: 'price', type: 'number', title: 'Price' },
    { name: 'image', type: 'image', title: 'Image', options: { hotspot: true } }
  ]
}