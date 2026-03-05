import { NextResponse } from 'next/server';
import { CallbackRegistration } from '@/lib/types';

export const PUT = async (request: Request, { params }: { params: { id: string } }) => {
  try {
    const callback = await request.json() as CallbackRegistration;
    return NextResponse.json({
      success: true,
      message: `Callback ${params.id} updated successfully (Mock)`,
      data: callback
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update callback' }, { status: 400 });
  }
};

export const DELETE = async (request: Request, { params }: { params: { id: string } }) => {
  return NextResponse.json({
    success: true,
    message: `Callback ${params.id} removed successfully (Mock)`
  });
};
