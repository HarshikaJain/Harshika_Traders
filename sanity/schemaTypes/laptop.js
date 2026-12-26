export default {
  name: 'laptop',
  title: 'Laptops',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', title: 'Laptop Model' },
    { name: 'brand', type: 'string', title: 'Brand', initialValue: 'HP' },
    { name: 'price', type: 'number', title: 'Price' },
    { name: 'image', type: 'image', title: 'Image', options: { hotspot: true } }
  ]
}