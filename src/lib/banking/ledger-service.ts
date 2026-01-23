import { supabaseAdmin } from '@/lib/supabase';

export interface LedgerResult {
  success: boolean;
  transaction_id?: string;
  message?: string;
}

export class LedgerService {
  static async transfer(
    fromAccountId: string,
    toAccountId: string,
    amount: number,
    idempotencyKey: string,
    description?: string
  ): Promise<LedgerResult> {
    const { data, error } = await supabaseAdmin.rpc('process_transfer', {
      p_from_account_id: fromAccountId,
      p_to_account_id: toAccountId,
      p_amount: amount,
      p_idempotency_key: idempotencyKey,
      p_description: description
    });

    if (error) throw error;
    return data as LedgerResult;
  }

  static async deposit(
    accountId: string,
    amount: number,
    idempotencyKey: string,
    description?: string
  ): Promise<LedgerResult> {
    const { data, error } = await supabaseAdmin.rpc('process_deposit', {
      p_account_id: accountId,
      p_amount: amount,
      p_idempotency_key: idempotencyKey,
      p_description: description
    });

    if (error) throw error;
    return data as LedgerResult;
  }

  static async withdraw(
    accountId: string,
    amount: number,
    idempotencyKey: string,
    description?: string
  ): Promise<LedgerResult> {
    const { data, error } = await supabaseAdmin.rpc('process_withdrawal', {
      p_account_id: accountId,
      p_amount: amount,
      p_idempotency_key: idempotencyKey,
      p_description: description
    });

    if (error) throw error;
    return data as LedgerResult;
  }
}
