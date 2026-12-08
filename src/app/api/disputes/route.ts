import { NextResponse } from 'next/server';
import { INITIAL_DISPUTES } from '@/lib/store';
import { DisputeCase } from '@/lib/types';

let disputesStore: DisputeCase[] = [...INITIAL_DISPUTES];

export async function GET() {
  return NextResponse.json({
    success: true,
    total: disputesStore.length,
    disputes: disputesStore
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.leadId || !body.reason || !body.evidence) {
      return NextResponse.json(
        { success: false, error: 'Missing required dispute fields (leadId, reason, evidence).' },
        { status: 400 }
      );
    }

    const newDispute: DisputeCase = {
      id: `disp_${Date.now()}`,
      leadId: body.leadId,
      prospectName: body.prospectName || 'Lead Dispute',
      agentId: body.agentId || 'usr_realtor_1',
      agentName: body.agentName || 'Sarah Jenkins',
      reason: body.reason,
      evidence: body.evidence,
      status: 'SUBMITTED',
      submittedAt: new Date().toISOString()
    };

    disputesStore.unshift(newDispute);

    return NextResponse.json({
      success: true,
      message: 'Dispute submitted for administrator review.',
      dispute: newDispute
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ success: false, error: 'Error submitting dispute.' }, { status: 500 });
  }
}
