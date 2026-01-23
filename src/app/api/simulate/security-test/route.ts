import { NextRequest, NextResponse } from 'next/server';
import { TransactionOrchestrator } from '@/lib/banking/transaction-orchestrator';
import { SecurityControlPlane } from '@/lib/banking/security-control-plane';
import { v4 as uuidv4 } from 'uuid';

export async function POST(req: NextRequest) {
  try {
    const { scenario, fromAccountId, toAccountId, amount } = await req.json();

    switch (scenario) {
      case 'idempotency': {
        const key = `test_idem_${Date.now()}`;
        const res1 = await TransactionOrchestrator.executeTransfer({
          fromAccountId, toAccountId, amount, idempotencyKey: key, userId: 'test_user'
        });
        const res2 = await TransactionOrchestrator.executeTransfer({
          fromAccountId, toAccountId, amount, idempotencyKey: key, userId: 'test_user'
        });
        return NextResponse.json({ res1, res2, success: res2.duplicated === true });
      }

      case 'lock_contention': {
        const key1 = `test_lock_1_${Date.now()}`;
        const key2 = `test_lock_2_${Date.now()}`;
        
        // Start two concurrent transfers for the same account
        const p1 = TransactionOrchestrator.executeTransfer({
          fromAccountId, toAccountId, amount, idempotencyKey: key1, userId: 'test_user'
        });
        const p2 = TransactionOrchestrator.executeTransfer({
          fromAccountId, toAccountId, amount, idempotencyKey: key2, userId: 'test_user'
        });

        const results = await Promise.allSettled([p1, p2]);
        return NextResponse.json({ results });
      }

      case 'kill_switch': {
        await SecurityControlPlane.activateKillSwitch('Manual testing of kill switch');
        try {
          await TransactionOrchestrator.executeTransfer({
            fromAccountId, toAccountId, amount, idempotencyKey: uuidv4(), userId: 'test_user'
          });
          return NextResponse.json({ success: false, error: 'Kill switch did not block transaction' });
        } catch (e: any) {
          return NextResponse.json({ success: true, message: e.message });
        }
      }

      default:
        return NextResponse.json({ error: 'Unknown scenario' }, { status: 400 });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
