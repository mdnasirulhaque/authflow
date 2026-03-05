import { NextResponse } from 'next/server';
import { Policy } from '@/lib/types';

export const PUT = async (request: Request, { params }: { params: { id: string } }) => {
  try {
    const policy = await request.json() as Policy;
    return NextResponse.json({
      success: true,
      message: `Policy ${params.id} updated successfully (Mock)`,
      data: policy
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update policy' }, { status: 400 });
  }
};

export const DELETE = async (request: Request, { params }: { params: { id: string } }) => {
  return NextResponse.json({
    success: true,
    message: `Policy ${params.id} deleted successfully (Mock)`
  });
};
