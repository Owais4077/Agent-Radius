import { NextResponse } from 'next/server';
import { INITIAL_TERRITORIES } from '@/lib/store';
import { Territory } from '@/lib/types';

let territoriesStore: Territory[] = [...INITIAL_TERRITORIES];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const zip = searchParams.get('zip');

  if (zip) {
    const found = territoriesStore.find(t => t.zipCode === zip);
    if (!found) {
      return NextResponse.json({
        success: true,
        available: true,
        message: `ZIP code ${zip} is open for new territory reservation.`,
        territory: {
          zipCode: zip,
          status: 'AVAILABLE',
          activeAgents: 0,
          maxCapacity: 1
        }
      });
    }
    return NextResponse.json({
      success: true,
      available: found.status === 'AVAILABLE',
      territory: found
    });
  }

  return NextResponse.json({
    success: true,
    total: territoriesStore.length,
    territories: territoriesStore
  });
}
