import { supabaseAdmin } from '@/lib/supabase';
import { Account, AccountStatus } from './types';

export class AccountService {
  static async createAccount(userId: string, type: string = 'CHECKING'): Promise<Account> {
    const accountNumber = this.generateAccountNumber();
    
    const { data, error } = await supabaseAdmin
      .from('accounts')
      .insert({
        user_id: userId,
        account_number: accountNumber,
        account_type: type,
        balance: 0,
        currency: 'USD',
        status: 'ACTIVE' as AccountStatus
      })
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create account: ${error.message}`);
    }

    return data as Account;
  }

  private static generateAccountNumber(): string {
    // Basic simulation: 10 digit number
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
  }

  static async getAccountByUserId(userId: string): Promise<Account | null> {
    const { data, error } = await supabaseAdmin
      .from('accounts')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) throw error;
    return data as Account | null;
  }
}
