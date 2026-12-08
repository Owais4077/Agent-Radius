import { NextResponse } from 'next/server';
import { INITIAL_PLANS } from '@/lib/store';
import { PlanConfig } from '@/lib/types';

let plansStore: PlanConfig[] = [...INITIAL_PLANS];

export async function GET() {
  return NextResponse.json({
    success: true,
    plans: plansStore
  });
}

export async function PUT(request: Request) {
  try {
    const updatedPlan: PlanConfig = await request.json();

    const index = plansStore.findIndex(p => p.id === updatedPlan.id);
    if (index === -1) {
      return NextResponse.json({ success: false, error: 'Plan not found.' }, { status: 404 });
    }

    plansStore[index] = {
      ...updatedPlan,
      updatedAt: new Date().toISOString()
    };

    return NextResponse.json({
      success: true,
      message: `Plan ${updatedPlan.name} updated successfully.`,
      plan: plansStore[index]
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update plan configuration.' }, { status: 500 });
  }
}
