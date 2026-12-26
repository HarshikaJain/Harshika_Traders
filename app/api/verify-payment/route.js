import { NextResponse } from 'next/server';
import { createClient as createSanityClient } from '@sanity/client';

const writeClient = createSanityClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

export async function POST(request) {
  try {
    const body = await request.json();

    const formattedProducts =
      Array.isArray(body.items) && body.items.length > 0
        ? body.items
            .map((i) => {
              const meta = [i.variant, i.color].filter(Boolean).join(', ');
              return `${i.title}${meta ? ` (${meta})` : ''} × ${i.qty}`;
            })
            .join(' | ')
        : body.productTitle || 'N/A';

    const orderData = {
      _type: 'order',
      customerName: body.customerName || 'N/A',
      customerPhone: body.customerPhone || 'N/A',
      productName: formattedProducts,
      model: body.model || 'N/A',
      color: body.color || 'N/A',
      storage: body.storage || 'N/A',
      status: 'Confirmed',
      paymentId: body.razorpay_payment_id || 'N/A',
      bookingDate: new Date().toISOString(),
    };

    const result = await writeClient.create(orderData);
    return NextResponse.json({ success: true, orderId: result._id });
  } catch (error) {
    console.error('API ROUTE ERROR:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}