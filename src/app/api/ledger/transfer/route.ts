import { NextRequest, NextResponse } from 'next/server';
import { TransactionOrchestrator } from '@/lib/banking/transaction-orchestrator';
import { AuditService } from '@/lib/banking/audit-service';

export async function POST(req: NextRequest) {
  try {
    const { fromAccountId, toAccountId, amount, idempotencyKey, description, userId } = await req.json();

    if (!fromAccountId || !toAccountId || !amount || !idempotencyKey) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Execute transfer via the Secure Transaction Orchestrator
    const result = await TransactionOrchestrator.executeTransfer({
      fromAccountId,
      toAccountId,
      amount,
      idempotencyKey,
      userId: userId || 'unknown',
      description
    });

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    // Log the transaction in audit logs
    await AuditService.log({
      actor_id: userId || 'unknown',
      action: 'SECURE_TRANSFER_COMPLETED',
      resource_type: 'TRANSACTION',
      resource_id: result.transaction_id!,
      new_values: { fromAccountId, toAccountId, amount, idempotencyKey, security: 'REDIS_POSTGRES_HYBRID' },
      ip_address: req.headers.get('x-forwarded-for') || 'unknown',
      user_agent: req.headers.get('user-agent') || 'unknown'
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Transfer Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

