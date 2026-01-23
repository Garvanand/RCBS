import { supabaseAdmin } from '@/lib/supabase';
import { Account, AccountStatus, OwnershipRole } from './types';

export class AccountService {
  /**
   * Creates a new banking account and assigns the primary owner.
   */
  static async createAccount(userId: string, type: string = 'CHECKING'): Promise<Account> {
    const accountNumber = this.generateAccountNumber();
    
    const { data, error } = await supabaseAdmin
      .from('accounts')
      .insert({
        user_id: userId,
        account_number: accountNumber,
        account_type: type,
        balance: 0,
        available_balance: 0,
        currency: 'USD',
        status: 'ACTIVE' as AccountStatus,
        interest_rate: type === 'SAVINGS' ? 0.05 : 0.01 // High-yield savings simulation
      })
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to create account: ${error.message}`);
    }

    // Assign primary owner
    await this.addOwner(data.id, userId, 'primary');

    return data as Account;
  }

  private static generateAccountNumber(): string {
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

  /**
   * Adds an owner to an account (Joint or Authorized).
   */
  static async addOwner(accountId: string, userId: string, role: OwnershipRole = 'joint') {
    const { error } = await supabaseAdmin
      .from('account_owners')
      .insert({ account_id: accountId, user_id: userId, role });

    if (error) throw error;
  }

  /**
   * Places a hold on specific funds in an account.
   */
  static async placeHold(accountId: string, amount: number, reason: string, expiresAt?: Date) {
    const { data, error } = await supabaseAdmin
      .from('account_holds')
      .insert({
        account_id: accountId,
        amount,
        reason,
        status: 'active',
        expires_at: expiresAt?.toISOString()
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Releases a hold. The trigger will automatically update available_balance.
   */
  static async releaseHold(holdId: string) {
    const { error } = await supabaseAdmin
      .from('account_holds')
      .update({ status: 'released', updated_at: new Date().toISOString() })
      .eq('id', holdId);

    if (error) throw error;
  }

  /**
   * Adds a beneficiary (Payable on Death).
   */
  static async addBeneficiary(accountId: string, name: string, relationship: string, allocation: number) {
    const { error } = await supabaseAdmin
      .from('beneficiaries')
      .insert({ account_id: accountId, name, relationship, allocation_percentage: allocation });

    if (error) throw error;
  }

  /**
   * Closes an account with a cooling-off period.
   */
  static async initiateAccountClosure(accountId: string) {
    const coolingOffDays = 30;
    const coolingOffUntil = new Date();
    coolingOffUntil.setDate(coolingOffUntil.getDate() + coolingOffDays);

    const { error } = await supabaseAdmin
      .from('accounts')
      .update({ 
        status: 'CLOSED', 
        closed_at: new Date().toISOString(),
        cooling_off_until: coolingOffUntil.toISOString()
      })
      .eq('id', accountId);

    if (error) throw error;
  }
}
