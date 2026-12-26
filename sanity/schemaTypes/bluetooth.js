export default {
  name: 'bluetooth',
  title: 'Bluetooth Devices',
  type: 'document',
  fields: [
    { name: 'name', type: 'string', title: 'Product Name' },
    { name: 'type', type: 'string', title: 'Device Type', options: { list: ['Airpods', 'Neckband', 'Earbuds'] } },
    { name: 'price', type: 'number', title: 'Price' },
    { name: 'image', type: 'image', title: 'Image', options: { hotspot: true } }
  ]
}