import { supabaseAdmin } from '@/lib/supabase';
import { AuditService } from './audit-service';
import { KYCStatus } from './types';

export class RiskService {
  /**
   * Initializes default limits for a new user based on KYC status.
   */
  static async initializeUserLimits(userId: string, kycStatus: KYCStatus = 'unverified') {
    const defaultLimits = {
      unverified: { daily: 500, monthly: 2000 },
      partially_verified: { daily: 5000, monthly: 25000 },
      fully_verified: { daily: 25000, monthly: 100000 }
    };

    const limits = defaultLimits[kycStatus as keyof typeof defaultLimits] || defaultLimits.unverified;

    const { error } = await supabaseAdmin.from('risk_limits').upsert([
      { user_id: userId, limit_type: 'daily_transfer', limit_amount: limits.daily },
      { user_id: userId, limit_type: 'monthly_transfer', limit_amount: limits.monthly }
    ]);

    if (error) throw error;
  }

  /**
   * Progressively restricts or relaxes user accounts based on risk profile updates.
   */
  static async updateRiskProfile(userId: string, riskLevel: 'low' | 'medium' | 'high' | 'critical') {
    const { error } = await supabaseAdmin
      .from('profiles')
      .update({ risk_level: riskLevel })
      .eq('id', userId);

    if (error) throw error;

    // If risk is critical, lock the profile
    if (riskLevel === 'critical') {
      await supabaseAdmin.from('profiles').update({ is_locked: true }).eq('id', userId);
      
      await AuditService.log({
        actor_id: 'RISK_SERVICE',
        action: 'PROFILE_LOCKED_CRITICAL_RISK',
        resource_type: 'PROFILE',
        resource_id: userId,
        new_values: { risk_level: riskLevel }
      });
    }
  }

  /**
   * Manually freezes or unfreezes an account (Compliance Override).
   */
  static async setAccountFreeze(accountId: string, isFrozen: boolean, reason: string, actorId: string) {
    const { error } = await supabaseAdmin
      .from('accounts')
      .update({ is_frozen: isFrozen })
      .eq('id', accountId);

    if (error) throw error;

    await AuditService.log({
      actor_id: actorId,
      action: isFrozen ? 'ACCOUNT_FROZEN_MANUAL' : 'ACCOUNT_UNFROZEN_MANUAL',
      resource_type: 'ACCOUNT',
      resource_id: accountId,
      new_values: { reason, isFrozen }
    });
  }
}
