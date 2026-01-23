import { NextRequest, NextResponse } from 'next/server';
import { KYCService } from '@/lib/banking/kyc-service';
import { AuditService } from '@/lib/banking/audit-service';

export async function POST(req: NextRequest) {
  try {
    const { userId, metadata } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    await KYCService.submitKYC(userId, metadata);

    await AuditService.log({
      actor_id: userId,
      action: 'KYC_SUBMITTED',
      resource_type: 'PROFILE',
      resource_id: userId,
      new_values: metadata,
      ip_address: req.headers.get('x-forwarded-for') || 'unknown',
      user_agent: req.headers.get('user-agent') || 'unknown'
    });

    return NextResponse.json({ success: true, message: 'KYC submitted successfully' });
  } catch (error: any) {
    console.error('KYC Submission Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
