export default {
  name: 'order',
  title: 'Orders',
  type: 'document',
  fields: [
    { name: 'productName', title: 'Product Name', type: 'string' },
    { name: 'customerName', title: 'Customer Name', type: 'string' },
    { name: 'customerPhone', title: 'Customer Phone', type: 'string' },
    {
      name: 'status',
      title: 'Order Status',
      type: 'string',
      initialValue: 'Pending',
      options: {
        list: [
          'Pending',
          'Confirmed',
          'Processing',
          'Packed',
          'Shipped',
          'Out for Delivery',
          'Delivered',
          'Cancelled',
        ],
      },
    },
    {
      name: 'paymentStatus',
      title: 'Payment Status',
      type: 'string',
      initialValue: 'Pending',
      options: {
        list: ['Pending', 'Paid', 'Failed', 'Refunded'],
      },
    },
    { name: 'expectedAmountPaise', title: 'Expected Amount (Paise)', type: 'number' },
    { name: 'currency', title: 'Currency', type: 'string', initialValue: 'INR' },
    { name: 'razorpayOrderId', title: 'Razorpay Order ID', type: 'string' },
    { name: 'paymentId', title: 'Razorpay Payment ID', type: 'string' },
    { name: 'bookingDate', title: 'Booking Date', type: 'datetime' },
  ],
};