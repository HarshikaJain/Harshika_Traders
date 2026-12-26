import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { client } from '@/lib/sanity'; 

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export async function POST(request) {
  try {
    const body = await request.json();
    console.log("DEBUG: Received Payload from Frontend:", body);
    
    // 1. Prepare the data object
    const orderData = {
      _type: 'order',
      customerName: body.customerName || "N/A", 
      customerPhone: body.customerPhone || "N/A",
      productName: body.productTitle || "N/A",
      model: body.model || "N/A",
      color: body.color || "N/A",
      storage: body.storage || "N/A",
      status: 'Confirmed',
      paymentId: body.razorpay_payment_id || "N/A",
      bookingDate: new Date().toISOString(),
    };

    // 2. Save to Sanity
    const result = await client.create(orderData);

    return NextResponse.json({ success: true, orderId: result._id });
  } catch (error) {
    console.error("API ROUTE ERROR:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}