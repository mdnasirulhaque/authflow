import { NextResponse } from 'next/server';
import { ApprovalRequest, ApprovalResponse } from '@/lib/types';

export const POST = async (request: Request) => {
  try {
    const body = await request.json() as ApprovalRequest;

    if (!body.clientId || !body.policyId) {
      return NextResponse.json(
        { error: 'Missing mandatory fields: clientId and policyId' },
        { status: 400 }
      );
    }

    // Mock forwarding to "One Approval" system
    // In a real scenario, this would be a fetch to the external system
    const mockGatewayResponse: ApprovalResponse = {
      status: 'PENDING',
      message: `Approval request ${body.requestId} successfully queued via Gateway for client ${body.clientId} under policy ${body.policyId}.`,
      timestamp: new Date().toISOString(),
      gatewayRef: `GW-${Math.random().toString(36).substring(2, 9).toUpperCase()}`
    };

    return NextResponse.json(mockGatewayResponse);
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid payload or server error' },
      { status: 500 }
    );
  }
};
