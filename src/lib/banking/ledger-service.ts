import { supabaseAdmin } from '@/lib/supabase';

export type TransactionType = 'transfer' | 'deposit' | 'withdrawal' | 'adjustment' | 'interest' | 'fee';

export interface LedgerResult {
  success: boolean;
  transaction_id?: string;
  error?: string;
  duplicated?: boolean;
}

export class LedgerService {
  /**
   * Processes a transaction using the institutional-grade engine.
   * Handles idempotency, double-entry ledger, risk checks, and audit logging.
   */
  private static async process(
    fromAccountId: string | null,
    toAccountId: string | null,
    amount: number,
    type: TransactionType,
    idempotencyKey: string,
    description?: string,
    metadata: any = {},
    actorId?: string
  ): Promise<LedgerResult> {
    const { data, error } = await supabaseAdmin.rpc('process_institutional_transaction', {
      p_from_account_id: fromAccountId,
      p_to_account_id: toAccountId,
      p_amount: amount,
      p_transaction_type: type,
      p_idempotency_key: idempotencyKey,
      p_description: description,
      p_metadata: metadata,
      p_actor_id: actorId
    });

    if (error) {
      console.error(`Ledger Error [${type}]:`, error.message);
      return { success: false, error: error.message };
    }
    
    return data as LedgerResult;
  }

  static async transfer(
    fromAccountId: string,
    toAccountId: string,
    amount: number,
    idempotencyKey: string,
    description?: string,
    actorId?: string
  ): Promise<LedgerResult> {
    return this.process(fromAccountId, toAccountId, amount, 'transfer', idempotencyKey, description, {}, actorId);
  }

  static async deposit(
    accountId: string,
    amount: number,
    idempotencyKey: string,
    description?: string,
    actorId?: string
  ): Promise<LedgerResult> {
    return this.process(null, accountId, amount, 'deposit', idempotencyKey, description, {}, actorId);
  }

  static async withdraw(
    accountId: string,
    amount: number,
    idempotencyKey: string,
    description?: string,
    actorId?: string
  ): Promise<LedgerResult> {
    return this.process(accountId, null, amount, 'withdrawal', idempotencyKey, description, {}, actorId);
  }

  /**
   * Nightly Batch: Posts all pending transactions.
   */
  static async runNightlyPostingBatch() {
    const { data, error } = await supabaseAdmin.rpc('post_pending_transactions');
    if (error) throw error;
    return data;
  }

  /**
   * Interest Job: Accrues interest for all eligible accounts.
   */
  static async runInterestAccrualJob() {
    const { data, error } = await supabaseAdmin.rpc('accrue_daily_interest');
    if (error) throw error;
    return data;
  }
}
