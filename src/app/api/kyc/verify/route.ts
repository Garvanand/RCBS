import { NextRequest, NextResponse } from 'next/server';
import { KYCService } from '@/lib/banking/kyc-service';
import { AuditService } from '@/lib/banking/audit-service';

export async function POST(req: NextRequest) {
  try {
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    await KYCService.verifyKYC(userId);

    await AuditService.log({
      actor_id: 'SYSTEM_ADMIN', // Simulation
      action: 'KYC_VERIFIED',
      resource_type: 'PROFILE',
      resource_id: userId,
      ip_address: req.headers.get('x-forwarded-for') || 'unknown',
      user_agent: req.headers.get('user-agent') || 'unknown'
    });

    return NextResponse.json({ success: true, message: 'KYC verified and account created' });
  } catch (error: any) {
    console.error('KYC Verification Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
