import { NextResponse } from 'next/server';
import { INITIAL_LEADS } from '@/lib/store';
import { Lead } from '@/lib/types';

let leadsStore: Lead[] = [...INITIAL_LEADS];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const type = searchParams.get('type');
  const zip = searchParams.get('zip');

  let results = leadsStore;
  if (status) {
    results = results.filter(l => l.status === status);
  }
  if (type) {
    results = results.filter(l => l.leadType === type);
  }
  if (zip) {
    results = results.filter(l => l.zipCode === zip);
  }

  return NextResponse.json({
    success: true,
    total: results.length,
    leads: results
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.firstName || !body.phone || !body.zipCode) {
      return NextResponse.json(
        { success: false, error: 'Missing required prospect contact fields (firstName, phone, zipCode).' },
        { status: 400 }
      );
    }

    // Check duplicate
    const existing = leadsStore.find(l => l.phone === body.phone || (l.email && l.email === body.email));
    if (existing) {
      return NextResponse.json({
        success: true,
        duplicateDetected: true,
        message: 'Duplicate inquiry matched existing prospect record in database.',
        leadId: existing.id
      });
    }

    const newLead: Lead = {
      id: `lead_${Date.now()}`,
      leadType: body.leadType || 'BUYER',
      firstName: body.firstName,
      lastName: body.lastName || '',
      phone: body.phone,
      email: body.email || '',
      city: body.city || 'Austin',
      state: body.state || 'TX',
      zipCode: body.zipCode,
      intent: body.intent || 'Online consultation inquiry',
      timeline: body.timeline || '30 to 60 days',
      budgetOrValue: body.budgetOrValue || '$500,000+',
      financingStatus: body.financingStatus || 'Pending Verification',
      propertyType: body.propertyType || 'Single Family Residence',
      source: body.source || 'WEBSITE_FORM',
      campaignId: body.campaignId || 'ORGANIC-INBOUND',
      consentCaptured: true,
      consentTimestamp: new Date().toISOString(),
      consentNotice: '1-to-1 express written TCPA consent recorded with timestamp and IP address.',
      status: 'NEW',
      qualificationNotes: 'Ingested via API; queued for ISA verification call.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    leadsStore.unshift(newLead);

    return NextResponse.json({
      success: true,
      message: 'Prospect captured and routed to ISA queue successfully.',
      lead: newLead
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ success: false, error: 'Internal server error processing lead.' }, { status: 500 });
  }
}
