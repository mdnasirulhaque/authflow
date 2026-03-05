import { NextResponse } from 'next/server';
import { CallbackRegistration } from '@/lib/types';

export async function GET() {
  return NextResponse.json({
    success: true,
    data: []
  });
}

export async function POST(request: Request) {
  try {
    const callback = await request.json() as CallbackRegistration;
    return NextResponse.json({
      success: true,
      message: `Callback for ${callback.clientId} registered successfully (Mock)`,
      data: callback
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to register callback' }, { status: 400 });
  }
}
