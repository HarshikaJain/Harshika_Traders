import { NextResponse } from 'next/server';
import { createClient } from '@sanity/client';

const serverClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

export async function GET(request) {
  try {
    const isAdmin = request.cookies.get('admin_authenticated')?.value === 'true';
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const query = `*[_type == "order"] | order(coalesce(bookingDate, _createdAt) desc) {
      _id,
      productName,
      customerName,
      customerPhone,
      status,
      paymentStatus,
      expectedAmountPaise,
      paymentId,
      razorpayOrderId,
      bookingDate,
      _createdAt
    }`;

    const orders = await serverClient.fetch(query);
    return NextResponse.json({ orders: orders || [] });
  } catch (error) {
    console.error('Admin orders fetch error:', error);
    return NextResponse.json({ error: 'Failed to load orders' }, { status: 500 });
  }
}