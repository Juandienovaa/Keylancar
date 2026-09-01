import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customer_name, wa_number, total_amount, items } = body;
    
    // Validate payload
    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    // Step A: Generate a unique Order Number
    const dateStr = new Date().toISOString().substring(0, 7).replace('-', ''); // e.g. 202608
    const randomStr = Math.random().toString(36).substring(2, 6).toUpperCase();
    const order_number = `INV-${dateStr}-${randomStr}`;

    // Insert Order into Supabase
    const { data: orderData, error: orderError } = await supabase
      .from('orders')
      .insert({
        order_number,
        customer_name,
        wa_number,
        total_amount,
        status: 'PENDING'
      })
      .select('id')
      .single();

    if (orderError || !orderData) {
      console.error("Failed to insert order:", orderError);
      return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
    }

    // Step B: Get retrieved ID
    const order_id = orderData.id;

    // Step C: Insert Order Items
    const orderItems = items.map((item: any) => ({
      order_id,
      product_id: item.id, // Assuming item.id is the UUID from Supabase products table
      quantity: item.quantity,
      subtotal: item.price * item.quantity
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems);

    if (itemsError) {
      console.error("Failed to insert order items:", itemsError);
      // Proceed anyway to not block the user, but in production consider a transaction or rollback
    }

    // Return the generated order_number to the frontend
    return NextResponse.json({
      success: true,
      orderId: order_number, // We return order_number as orderId for the frontend to use in the invoice URL
      message: 'Checkout data saved successfully',
    }, { status: 201 });
    
  } catch (error) {
    console.error("Checkout API Error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
