import { supabaseAdmin } from '@/lib/supabase';
import { AuditService } from './audit-service';
import { RiskService } from './risk-service';
import { KYCStatus } from './types';

export class ComplianceAgent {
  /**
   * Enforces KYC requirements and manages transitions.
   */
  static async verifyKYC(userId: string, level: KYCStatus) {
    const { error } = await supabaseAdmin
      .from('profiles')
      .update({ kyc_status: level })
      .eq('id', userId);

    if (error) throw error;

    await AuditService.log({
      actor_id: 'COMPLIANCE_AGENT',
      action: 'KYC_LEVEL_UPDATED',
      resource_type: 'PROFILE',
      resource_id: userId,
      new_values: { level }
    });

    // Automatically initialize limits for the new KYC level
    await RiskService.initializeUserLimits(userId, level);
  }

  /**
   * Simulated Suspicious Activity Report (SAR) flagging.
   */
  static async flagForManualReview(resourceType: string, resourceId: string, reason: string) {
    await AuditService.log({
      actor_id: 'COMPLIANCE_AGENT',
      action: 'SAR_FLAG_PENDING_REVIEW',
      resource_type: resourceType,
      resource_id: resourceId,
      new_values: { reason, status: 'manual_review_required' }
    });

    // If it's an account, place a temporary hold
    if (resourceType === 'ACCOUNT') {
      await RiskService.setAccountFreeze(resourceId, true, 'Compliance review pending', 'COMPLIANCE_AGENT');
    }
  }

  /**
   * Generates a compliance audit report for regulators.
   */
  static async generateRegulatoryReport(days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const { data: transactions } = await supabaseAdmin
      .from('transactions')
      .select('*')
      .gte('created_at', startDate.toISOString())
      .gt('amount', 5000); // Only report large transactions for this simulation

    const { data: alerts } = await supabaseAdmin
      .from('fraud_alerts')
      .select('*')
      .gte('created_at', startDate.toISOString());

    return {
      period_days: days,
      large_transactions_count: transactions?.length || 0,
      fraud_alerts_count: alerts?.length || 0,
      generated_at: new Date().toISOString()
    };
  }
}
