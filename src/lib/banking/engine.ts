import { supabaseAdmin } from '../supabase';

export interface TransferRequest {
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  idempotencyKey: string;
  metadata?: any;
}

export class BankingEngine {
  /**
   * Processes a transfer between two accounts with idempotency and atomicity via RPC.
   */
  static async transfer(req: TransferRequest) {
    const { fromAccountId, toAccountId, amount, idempotencyKey, metadata } = req;

    const { data, error } = await supabaseAdmin.rpc('process_transfer', {
      p_from_account_id: fromAccountId,
      p_to_account_id: toAccountId,
      p_amount: amount,
      p_idempotency_key: idempotencyKey,
      p_metadata: metadata || {}
    });

    if (error) {
      console.error('Transfer RPC error:', error.message);
      return { success: false, error: error.message };
    }

    return data;
  }

  /**
   * Deposits money into an account.
   */
  static async deposit(accountId: string, amount: number, idempotencyKey: string) {
    const { data, error } = await supabaseAdmin.from('transactions').insert({
      to_account_id: accountId,
      amount,
      transaction_type: 'deposit',
      status: 'completed',
      idempotency_key: idempotencyKey
    }).select().single();

    if (error && error.code === '23505') { // Unique violation
      return { success: true, duplicated: true };
    }

    if (!error) {
      await supabaseAdmin.rpc('increment_balance', { p_account_id: accountId, p_amount: amount });
      return { success: true, data };
    }

    return { success: false, error: error?.message };
  }
}
