import { NextResponse } from 'next/server';
import { Policy } from '@/lib/types';

// Mock in-memory storage for the prototype session
const MOCK_POLICIES: Policy[] = [
  {
    id: "POL_STD_01",
    name: "Standard Application",
    description: "Default approval flow for internal apps",
    workflowRule: "single",
    roles: ["Application Manager"],
    csiId: "100201",
    createdAt: new Date().toISOString(),
    createdBy: "SYSTEM",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM"
  }
];

export const GET = async () => {
  return NextResponse.json({
    success: true,
    data: MOCK_POLICIES
  });
};

export const POST = async (request: Request) => {
  try {
    const policy = await request.json() as Policy;
    // In a real scenario, this would persist to Firestore
    return NextResponse.json({
      success: true,
      message: `Policy ${policy.id} created successfully`,
      data: policy
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create policy' }, { status: 400 });
  }
};
