export default {
  name: 'order',
  title: 'Orders',
  type: 'document',
  fields: [
    { name: 'productName', title: 'Product Name', type: 'string' },
    { name: 'customerPhone', title: 'Customer Phone', type: 'string' },
    { name: 'status', title: 'Status', type: 'string', options: { list: ['Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'] } },
    { name: 'paymentId', title: 'Payment ID', type: 'string' },
    { name: 'bookingDate', title: 'Booking Date', type: 'datetime' },
  ],
};