import { NextRequest, NextResponse } from 'next/server';
import { LedgerService } from '@/lib/banking/ledger-service';
import { AuditService } from '@/lib/banking/audit-service';

export async function POST(req: NextRequest) {
  try {
    const { fromAccountId, toAccountId, amount, idempotencyKey, description, userId } = await req.json();

    if (!fromAccountId || !toAccountId || !amount || !idempotencyKey) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const result = await LedgerService.transfer(
      fromAccountId,
      toAccountId,
      amount,
      idempotencyKey,
      description
    );

    if (!result.success) {
      return NextResponse.json({ error: result.message }, { status: 400 });
    }

    // Log the transaction in audit logs
    await AuditService.log({
      actor_id: userId || 'unknown',
      action: 'TRANSFER_COMPLETED',
      resource_type: 'TRANSACTION',
      resource_id: result.transaction_id!,
      new_values: { fromAccountId, toAccountId, amount, idempotencyKey },
      ip_address: req.headers.get('x-forwarded-for') || 'unknown',
      user_agent: req.headers.get('user-agent') || 'unknown'
    });

    // Run Fraud Detection (Asynchronous simulation)
    import('@/lib/banking/fraud-agent').then(({ FraudAgent }) => {
      FraudAgent.analyzeTransaction(result.transaction_id!).catch(console.error);
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Transfer Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
