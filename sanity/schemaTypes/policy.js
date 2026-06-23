export default {
  name: 'policy',
  title: 'Policies',
  type: 'document',
  fields: [
    { name: 'shippingPolicy', title: 'Shipping Policy', type: 'text' },
    { name: 'termsAndConditions', title: 'Terms & Conditions', type: 'text' },
    { name: 'contactEmail', title: 'Contact Email', type: 'string' },
    { name: 'phoneNumber', title: 'Phone Number', type: 'string' },
  ]
}