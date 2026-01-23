import { supabaseAdmin } from '@/lib/supabase';
import { AuditService } from './audit-service';

export class FraudAgent {
  static async analyzeTransaction(transactionId: string): Promise<void> {
    const { data: tx, error: txError } = await supabaseAdmin
      .from('transactions')
      .select('*, from_account_id, to_account_id')
      .eq('id', transactionId)
      .single();

    if (txError || !tx) return;

    const reasons: string[] = [];
    let severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'LOW';

    // Rule 1: High Amount
    if (tx.amount > 10000) {
      reasons.push('High value transaction (> $10,000)');
      severity = 'HIGH';
    }

    // Rule 2: Velocity Check (Simplified)
    const oneMinuteAgo = new Date(Date.now() - 60000).toISOString();
    const { count, error: countError } = await supabaseAdmin
      .from('transactions')
      .select('*', { count: 'exact', head: true })
      .or(`from_account_id.eq.${tx.from_account_id},to_account_id.eq.${tx.to_account_id}`)
      .gte('created_at', oneMinuteAgo);

    if (!countError && count && count > 5) {
      reasons.push('High transaction velocity (> 5 tx/min)');
      severity = 'MEDIUM';
    }

    if (reasons.length > 0) {
      await this.flagTransaction(tx, reasons.join(', '), severity);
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

    // If critical, auto-suspend profile
    if (severity === 'CRITICAL' && userId) {
      await supabaseAdmin.from('profiles').update({ user_state: 'SUSPENDED' }).eq('id', userId);
      await AuditService.log({
        actor_id: 'FRAUD_AGENT',
        action: 'ACCOUNT_AUTO_SUSPENDED',
        resource_type: 'PROFILE',
        resource_id: userId,
        new_values: { reason: 'Critical fraud alert' }
      });
    }
  }
}
