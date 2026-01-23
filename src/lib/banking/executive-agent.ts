import { supabaseAdmin } from '@/lib/supabase';

export class ExecutiveAgent {
  /**
   * Provides executive-level metrics on bank health and exposure.
   */
  static async getExecutiveSummary() {
    const { data: accounts } = await supabaseAdmin.from('accounts').select('balance, is_frozen');
    const { data: alerts } = await supabaseAdmin.from('fraud_alerts').select('severity').eq('status', 'OPEN');

    const totalDeposits = accounts?.reduce((sum, acc) => sum + Number(acc.balance), 0) || 0;
    const frozenAccountsCount = accounts?.filter(acc => acc.is_frozen).length || 0;
    const criticalAlertsCount = alerts?.filter(a => a.severity === 'CRITICAL').length || 0;

    return {
      total_deposits: totalDeposits,
      active_accounts: accounts?.length || 0,
      frozen_accounts: frozenAccountsCount,
      open_critical_alerts: criticalAlertsCount,
      risk_posture: criticalAlertsCount > 5 ? 'HIGH' : 'STABLE',
      generated_at: new Date().toISOString()
    };
  }
}
