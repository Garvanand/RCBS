import { supabaseAdmin } from '@/lib/supabase';
import { LedgerService } from './ledger-service';
import { AuditService } from './audit-service';

export class BatchProcessor {
  /**
   * Executes the nightly banking batch process.
   * Order is critical: Interest Accrual -> Posting -> Dormancy Check -> Reconciliation.
   */
  static async runNightlyBatch() {
    console.log('Starting Nightly Batch Processing...');
    
    try {
      // 1. Accrue Interest
      const interestResult = await LedgerService.runInterestAccrualJob();
      
      // 2. Post Pending Transactions
      const postingResult = await LedgerService.runNightlyPostingBatch();
      
      // 3. Check for Dormancy
      const dormancyResult = await this.checkDormancy();
      
      // 4. Run Reconciliation
      const reconResult = await this.runReconciliation();

      await AuditService.log({
        actor_id: 'SYSTEM_BATCH',
        action: 'NIGHTLY_BATCH_COMPLETED',
        resource_type: 'SYSTEM',
        resource_id: 'BATCH_JOB',
        new_values: { interestResult, postingResult, dormancyResult, reconResult }
      });

      return { success: true, interestResult, postingResult, dormancyResult, reconResult };
    } catch (error: any) {
      console.error('Nightly Batch Failed:', error);
      await AuditService.log({
        actor_id: 'SYSTEM_BATCH',
        action: 'NIGHTLY_BATCH_FAILED',
        resource_type: 'SYSTEM',
        resource_id: 'BATCH_JOB',
        new_values: { error: error.message }
      });
      throw error;
    }
  }

  /**
   * Identifies accounts with no activity for 12 months and marks them DORMANT.
   */
  static async checkDormancy() {
    const twelveMonthsAgo = new Date();
    twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

    const { data, error } = await supabaseAdmin
      .from('accounts')
      .update({ status: 'DORMANT', dormant_since: new Date().toISOString() })
      .lt('last_activity_at', twelveMonthsAgo.toISOString())
      .eq('status', 'ACTIVE')
      .select('id');

    if (error) throw error;
    return { dormant_count: data?.length || 0 };
  }

  /**
   * Ensures that account balances equal the sum of their ledger entries.
   * This is a critical safety check for institutional banking.
   */
  static async runReconciliation() {
    // In a real system, this would be a complex query or a separate service.
    // Here we simulate it by checking if total sum of ledger entries matches sum of balances.
    const { data: ledgerSum } = await supabaseAdmin.from('ledger_entries').select('amount, entry_type');
    const { data: balanceSum } = await supabaseAdmin.from('accounts').select('balance');

    const totalLedger = ledgerSum?.reduce((sum, entry) => 
      entry.entry_type === 'CREDIT' ? sum + Number(entry.amount) : sum - Number(entry.amount), 0) || 0;
    
    const totalBalances = balanceSum?.reduce((sum, acc) => sum + Number(acc.balance), 0) || 0;

    const mismatch = Math.abs(totalLedger - totalBalances) > 0.001;

    if (mismatch) {
      console.error('RECONCILIATION FAILURE: Ledger/Balance Mismatch!', { totalLedger, totalBalances });
      // Trigger alarm
    }

    return { 
      totalLedger, 
      totalBalances, 
      status: mismatch ? 'MISMATCH_DETECTED' : 'MATCHED' 
    };
  }
}
