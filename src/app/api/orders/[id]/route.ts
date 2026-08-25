import { NextResponse } from 'next/server';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const body = await request.json();
    const { id: orderId } = await params;

    // Validate payload
    if (!body || !body.status) {
      return NextResponse.json({ error: 'Status is required to update order' }, { status: 400 });
    }

    // In a real app, update the order status in the database here
    
    return NextResponse.json({
      success: true,
      orderId,
      status: body.status,
      message: 'Order status updated successfully',
    });
    
  } catch (error) {
    console.error("Update Order API Error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
