import { supabaseAdmin } from '@/lib/supabase';
import { SecurityControlPlane } from './security-control-plane';
import { LedgerService } from './ledger-service';
import { TransactionRiskAgent, CascadeObserverAgent } from './security-agents';

export type TransactionLifecycleState = 
  | 'initiated'
  | 'validated'
  | 'risk_scored'
  | 'locked'
  | 'pending_posting'
  | 'posted'
  | 'reversed'
  | 'failed_safe';

export class TransactionOrchestrator {
  /**
   * Orchestrates a secure transfer using the Redis + Postgres hybrid state machine.
   */
  static async executeTransfer(params: {
    fromAccountId: string;
    toAccountId: string;
    amount: number;
    idempotencyKey: string;
    userId: string;
    description?: string;
  }) {
    const { fromAccountId, toAccountId, amount, idempotencyKey, userId, description } = params;

    // 1. Idempotency Check (Redis + Postgres)
    const cachedResult = await SecurityControlPlane.checkIdempotency(idempotencyKey);
    if (cachedResult) return cachedResult;

    // 2. Global Circuit Breaker Check
    if (!(await SecurityControlPlane.isSystemHealthy())) {
      throw new Error('System is currently in read-only mode due to security maintenance.');
    }

    // 3. Rate Limiting (Per User and Per IP)
    const rateLimit = await SecurityControlPlane.checkRateLimit(`user:${userId}`, 10, 60);
    if (!rateLimit.allowed) {
      throw new Error('Velocity limit exceeded. Please wait before attempting another transaction.');
    }

    // 4. State: initiated (Postgres)
    const { data: tx, error: initError } = await supabaseAdmin
      .from('transactions')
      .insert({
        from_account_id: fromAccountId,
        to_account_id: toAccountId,
        amount,
        transaction_type: 'transfer',
        idempotency_key: idempotencyKey,
        description,
        lifecycle_status: 'initiated' as TransactionLifecycleState,
        status: 'pending'
      })
      .select()
      .single();

    if (initError || !tx) {
      if (initError?.code === '23505') { // Unique constraint (idempotency)
        const { data: existingTx } = await supabaseAdmin
          .from('transactions')
          .select()
          .eq('idempotency_key', idempotencyKey)
          .single();
        return { success: true, transaction_id: existingTx?.id, duplicated: true };
      }
      throw new Error(`Failed to initiate transaction: ${initError?.message}`);
    }

    const txId = tx.id;

    try {
      // 5. Distributed Locks (Redis)
      const lockSource = await SecurityControlPlane.acquireLock(`account:${fromAccountId}`);
      const lockDest = await SecurityControlPlane.acquireLock(`account:${toAccountId}`);
      const lockTx = await SecurityControlPlane.acquireLock(`tx:${txId}`);

      if (!lockSource || !lockDest || !lockTx) {
        await this.failSafe(txId, 'CONCURRENCY_LOCK_FAILURE');
        throw new Error('Unable to secure account locks. Please try again.');
      }

      // Update State: locked
      await this.updateState(txId, 'locked');

      // 6. Risk Scoring (AI Agent)
      const riskScore = await TransactionRiskAgent.score({ amount, userId, fromAccountId });
      if (riskScore > 0.8) {
        await this.failSafe(txId, 'HIGH_RISK_DETECTED');
        throw new Error('Transaction flagged by risk engine for manual review.');
      }
      await this.updateState(txId, 'risk_scored');

      // 7. Core Banking Execution (Postgres Atomic Transaction)
      const result = await LedgerService.transfer(
        fromAccountId,
        toAccountId,
        amount,
        idempotencyKey,
        description,
        userId
      );

      if (!result.success) {
        await CascadeObserverAgent.monitorFailures();
        await this.failSafe(txId, result.error || 'LEDGER_EXECUTION_FAILURE');
        return result;
      }

      // 8. Final States
      await this.updateState(txId, 'pending_posting');
      await this.updateState(txId, 'posted');

      // Cache Success in Redis Idempotency Layer
      await SecurityControlPlane.setIdempotency(idempotencyKey, result);

      return result;

    } catch (error: any) {
      console.error(`Orchestrator Error [${txId}]:`, error.message);
      await CascadeObserverAgent.monitorFailures();
      await this.failSafe(txId, error.message);
      throw error;
    } finally {
      // Always Release Locks
      await SecurityControlPlane.releaseLock(`account:${fromAccountId}`);
      await SecurityControlPlane.releaseLock(`account:${toAccountId}`);
      await SecurityControlPlane.releaseLock(`tx:${txId}`);
    }
  }

  private static async updateState(txId: string, state: TransactionLifecycleState) {
    await SecurityControlPlane.setTransactionState(txId, state);
    await supabaseAdmin
      .from('transactions')
      .update({ lifecycle_status: state })
      .eq('id', txId);
  }

  private static async failSafe(txId: string, reason: string) {
    await this.updateState(txId, 'failed_safe');
    await supabaseAdmin
      .from('transactions')
      .update({ 
        status: 'failed',
        failure_reason: reason 
      })
      .eq('id', txId);
  }
}

