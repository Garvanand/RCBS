import { supabaseAdmin } from '@/lib/supabase';
import { KYCStatus, AccountStatus } from './types';
import { AccountService } from './account-service';

export class KYCService {
  static async submitKYC(userId: string, metadata: any = {}): Promise<void> {
    const { error } = await supabaseAdmin
      .from('profiles')
      .update({
        kyc_status: 'SUBMITTED' as KYCStatus,
        metadata: metadata
      })
      .eq('id', userId);

    if (error) throw error;
  }

  static async verifyKYC(userId: string): Promise<void> {
    // 1. Update profile status
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .update({
        kyc_status: 'VERIFIED' as KYCStatus,
        user_state: 'ACTIVE' as AccountStatus
      })
      .eq('id', userId);

    if (profileError) throw profileError;

    // 2. Create initial account
    try {
      await AccountService.createAccount(userId);
    } catch (e) {
      // In a real system, we might queue this or have a retry mechanism
      console.error('Failed to create account during KYC verification:', e);
      throw e;
    }
  }

  static async rejectKYC(userId: string, reason: string): Promise<void> {
    const { error } = await supabaseAdmin
      .from('profiles')
      .update({
        kyc_status: 'REJECTED' as KYCStatus,
        metadata: { rejection_reason: reason }
      })
      .eq('id', userId);

    if (error) throw error;
  }
}
