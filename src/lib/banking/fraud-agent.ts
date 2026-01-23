import { supabaseAdmin } from '@/lib/supabase';
import { AuditService } from './audit-service';

export class FraudAgent {
  /**
   * Institutional-grade fraud analysis.
   * Performs deep inspection of transactions and user behavior.
   */
  static async analyzeTransaction(transactionId: string): Promise<void> {
    const { data: tx, error: txError } = await supabaseAdmin
      .from('transactions')
      .select('*, from_account_id, to_account_id')
      .eq('id', transactionId)
      .single();

    if (txError || !tx) return;

    const reasons: string[] = [];
    let severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';

    // Rule 1: High Amount (Single)
    if (tx.amount > 10000) {
      reasons.push('High value transaction exceeding $10,000 threshold');
      severity = 'HIGH';
    }

    // Rule 2: Hourly Velocity Check
    const oneHourAgo = new Date(Date.now() - 3600000).toISOString();
    const { count: hourlyCount } = await supabaseAdmin
      .from('transactions')
      .select('*', { count: 'exact', head: true })
      .or(`from_account_id.eq.${tx.from_account_id},to_account_id.eq.${tx.to_account_id}`)
      .gte('created_at', oneHourAgo);

    if (hourlyCount && hourlyCount > 5) {
      reasons.push(`Rapid fire transactions detected (${hourlyCount} in 60 mins)`);
      severity = severity === 'HIGH' ? 'CRITICAL' : 'HIGH';
    }

    // Rule 3: Daily Velocity Check
    const oneDayAgo = new Date(Date.now() - 86400000).toISOString();
    const { count: dailyCount } = await supabaseAdmin
      .from('transactions')
      .select('*', { count: 'exact', head: true })
      .or(`from_account_id.eq.${tx.from_account_id},to_account_id.eq.${tx.to_account_id}`)
      .gte('created_at', oneDayAgo);

    if (dailyCount && dailyCount > 20) {
      reasons.push(`Abnormal daily transaction volume (${dailyCount} in 24 hrs)`);
      severity = 'HIGH';
    }

    if (reasons.length > 0) {
      await this.flagTransaction(tx, reasons.join('; '), severity);
    }
  }

  private static async flagTransaction(tx: any, reason: string, severity: string): Promise<void> {
    const { data: account } = await supabaseAdmin
      .from('accounts')
      .select('user_id')
      .eq('id', tx.from_account_id || tx.to_account_id)
      .single();

    const userId = account?.user_id;

    await supabaseAdmin.from('fraud_alerts').insert({
      transaction_id: tx.id,
      user_id: userId,
      reason: reason,
      severity: severity,
      status: 'OPEN'
    });

    await AuditService.log({
      actor_id: 'FRAUD_AGENT',
      action: 'FRAUD_ALERT_GENERATED',
      resource_type: 'TRANSACTION',
      resource_id: tx.id,
      new_values: { reason, severity }
    });

    // If critical, auto-freeze source account
    if (severity === 'CRITICAL' && tx.from_account_id) {
      await supabaseAdmin.from('accounts').update({ is_frozen: true }).eq('id', tx.from_account_id);
      
      await AuditService.log({
        actor_id: 'FRAUD_AGENT',
        action: 'ACCOUNT_HARD_FROZEN',
        resource_type: 'ACCOUNT',
        resource_id: tx.from_account_id,
        new_values: { reason: 'Autonomous freeze due to critical fraud signal' }
      });
    }
  }
}
