import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate payload (mock)
    if (!body || !body.items || body.items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    // Generate a unique Order ID
    const dateStr = new Date().toISOString().substring(0, 7).replace('-', ''); // e.g. 202608
    const randomStr = Math.random().toString(36).substring(2, 6).toUpperCase();
    const orderId = `ORD-${dateStr}-${randomStr}`;

    // In a real app, save the order to the database here

    return NextResponse.json({
      success: true,
      orderId,
      message: 'Checkout data saved successfully',
    }, { status: 201 });
    
  } catch (error) {
    console.error("Checkout API Error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
