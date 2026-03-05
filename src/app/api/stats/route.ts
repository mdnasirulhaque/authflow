import { NextResponse } from 'next/server';

export const GET = async () => {
  // Mock statistics for the dashboard
  return NextResponse.json({
    success: true,
    data: {
      policies: 4,
      callbacks: 12,
      latency: '42ms',
      requests24h: '1.2k'
    }
  });
};
