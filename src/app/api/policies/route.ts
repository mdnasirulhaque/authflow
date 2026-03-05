import { NextResponse } from 'next/server';
import { Policy } from '@/lib/types';

// In a real app, this would be a database. 
// For this mock, we return static data or handle requests.
export const GET = async () => {
  return NextResponse.json({
    success: true,
    data: [] // Initial mock state
  });
};

export const POST = async (request: Request) => {
  try {
    const policy = await request.json() as Policy;
    // Mock success response
    return NextResponse.json({
      success: true,
      message: `Policy ${policy.id} created successfully (Mock)`,
      data: policy
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create policy' }, { status: 400 });
  }
};
