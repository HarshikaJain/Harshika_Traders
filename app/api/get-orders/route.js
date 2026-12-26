import { NextResponse } from 'next/server';
import { createClient } from '@sanity/client';

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const phone = searchParams.get('phone')?.trim();
    const paymentId = searchParams.get('payment_id')?.trim();

    let query = `*[_type == "order"] | order(bookingDate desc)`;
    let params = {};

    if (paymentId) {
      query = `*[_type == "order" && paymentId == $paymentId] | order(bookingDate desc)`;
      params = { paymentId };
    } else if (phone) {
      query = `*[_type == "order" && customerPhone == $phone] | order(bookingDate desc)`;
      params = { phone };
    }

    const docs = await client.fetch(query, params);

    const orders = docs.map((d) => ({
      id: d._id,
      product_name: d.productName || 'N/A',
      razorpay_payment_id: d.paymentId || 'N/A',
      customer_name: d.customerName || 'N/A',
      customer_phone: d.customerPhone || 'N/A',
      status: d.status || 'Confirmed',
      booking_date: d.bookingDate || null,
    }));

    return NextResponse.json({
      orders,
      order: paymentId ? orders[0] || null : undefined,
    });
  } catch (error) {
    console.error('GET ORDERS ERROR:', error);
    return NextResponse.json(
      { orders: [], order: null, error: error?.message || 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}