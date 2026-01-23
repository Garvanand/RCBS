import { NextRequest, NextResponse } from 'next/server';
import { LedgerService } from '@/lib/banking/ledger-service';
import { AccountService } from '@/lib/banking/account-service';
import { ComplianceAgent } from '@/lib/banking/compliance-agent';
import { OperationsAgent } from '@/lib/banking/operations-agent';
import { BatchProcessor } from '@/lib/banking/batch-processor';
import { RiskService } from '@/lib/banking/risk-service';

export async function POST(req: NextRequest) {
  const { scenario, userId, accountId, targetAccountId } = await req.json();

  try {
    switch (scenario) {
      case 'duplicate_tx': {
        const key = `sim_key_${Date.now()}`;
        // First attempt
        const res1 = await LedgerService.transfer(accountId, targetAccountId, 10, key, 'Duplicate Test 1');
        // Second attempt with same key
        const res2 = await LedgerService.transfer(accountId, targetAccountId, 10, key, 'Duplicate Test 2');
        return NextResponse.json({ res1, res2, duplicated: res2.duplicated });
      }

      case 'funds_on_hold': {
        // Place a hold of $1000
        await AccountService.placeHold(accountId, 1000, 'Simulated Hold');
        // Attempt to transfer $100 (if balance is < 1100, this should fail)
        const res = await LedgerService.transfer(accountId, targetAccountId, 100, `hold_test_${Date.now()}`);
        return NextResponse.json({ hold_placed: true, transfer_result: res });
      }

      case 'limit_breach': {
        // Attempt to transfer $1,000,000
        const res = await LedgerService.transfer(accountId, targetAccountId, 1000000, `limit_test_${Date.now()}`);
        return NextResponse.json({ transfer_result: res });
      }

      case 'kyc_restriction': {
        // Suspend user
        await ComplianceAgent.verifyKYC(userId, 'suspended');
        // Attempt transfer
        const res = await LedgerService.transfer(accountId, targetAccountId, 10, `kyc_test_${Date.now()}`);
        return NextResponse.json({ user_suspended: true, transfer_result: res });
      }

      case 'load_spike': {
        await OperationsAgent.setReadOnlyMode(true, 'Simulation Load Spike');
        const mode = OperationsAgent.getMode();
        return NextResponse.json({ system_mode: mode });
      }

      case 'nightly_batch': {
        const res = await BatchProcessor.runNightlyBatch();
        return NextResponse.json(res);
      }

      default:
        return NextResponse.json({ error: 'Unknown scenario' }, { status: 400 });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
