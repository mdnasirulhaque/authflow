import { NextResponse } from 'next/server';
import { CallbackRegistration } from '@/lib/types';

const MOCK_CALLBACKS: CallbackRegistration[] = [
  {
    id: "CB_001",
    clientId: "APP_CORP_GLOBAL",
    policyId: "POL_STD_01",
    callbackUrl: "https://api.corp.com/v1/approval",
    csiId: "202399",
    createdAt: new Date().toISOString()
  }
];

export const GET = async () => {
  return NextResponse.json({
    success: true,
    data: MOCK_CALLBACKS
  });
};

export const POST = async (request: Request) => {
  try {
    const callback = await request.json() as CallbackRegistration;
    return NextResponse.json({
      success: true,
      message: `Callback for ${callback.clientId} registered successfully`,
      data: callback
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to register callback' }, { status: 400 });
  }
};
