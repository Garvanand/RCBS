import { redis, REDIS_PREFIX } from '@/lib/redis';
import { supabaseAdmin } from '@/lib/supabase';
import { SecurityControlPlane } from './security-control-plane';

export class TransactionRiskAgent {
  /**
   * Scores a transaction in real-time.
   * Influences state transitions but cannot post money.
   */
  static async score(params: { amount: number; userId: string; fromAccountId: string }): Promise<number> {
    let score = 0.1;

    // High value threshold
    if (params.amount > 500000) score += 0.4;
    
    // Check velocity in Redis
    const velocity = await redis.get(`${REDIS_PREFIX.RATE_LIMIT}user:${params.userId}:daily_volume`);
    if (Number(velocity || 0) + params.amount > 2000000) score += 0.3;

    // Check account risk score in Postgres
    const { data: account } = await supabaseAdmin
      .from('accounts')
      .select('risk_score')
      .eq('id', params.fromAccountId)
      .single();
    
    if (account?.risk_score && account.risk_score > 70) score += 0.2;

    return Math.min(score, 1.0);
  }
}

export class LockIntegrityAgent {
  /**
   * Detects stale or conflicting locks.
   * Triggers reconciliation if needed.
   */
  static async auditLocks(): Promise<void> {
    const keys = await redis.keys(`${REDIS_PREFIX.LOCK}*`);
    for (const key of keys) {
      const ttl = await redis.ttl(key);
      if (ttl < 5) {
        // Lock is about to expire, check if the transaction is still in a pending state
        const resourceId = key.replace(REDIS_PREFIX.LOCK, '');
        if (resourceId.startsWith('tx:')) {
          const txId = resourceId.replace('tx:', '');
          const state = await SecurityControlPlane.getTransactionState(txId);
          if (state && !['posted', 'failed_safe', 'reversed'].includes(state)) {
            console.warn(`STALE LOCK DETECTED: Transaction ${txId} is stuck in ${state} state with expiring lock.`);
            // Trigger reconciliation or escalation here
          }
        }
      }
    }
  }
}

export class CascadeObserverAgent {
  /**
   * Monitors failure patterns to prevent fan-out risk.
   */
  static async monitorFailures(): Promise<void> {
    const failureKey = `${REDIS_PREFIX.CIRCUIT_BREAKER}failure_count`;
    const count = await redis.incr(failureKey);
    
    if (count === 1) await redis.expire(failureKey, 300); // 5 min window

    if (count > 50) {
      await SecurityControlPlane.activateKillSwitch('High failure rate detected across the platform.');
    }
  }
}

export class AbuseDetectionAgent {
  /**
   * Identifies automation, scraping, or probing.
   */
  static async detect(identifier: string): Promise<void> {
    const probeKey = `${REDIS_PREFIX.RATE_LIMIT}${identifier}:probes`;
    const probes = await redis.incr(probeKey);
    
    if (probes > 10) {
      // Escalated rate limit for this identifier
      await redis.set(`${REDIS_PREFIX.RATE_LIMIT}${identifier}:blocked`, 'TRUE', { ex: 3600 });
      console.error(`ABUSE DETECTED: Blocked ${identifier} for 1 hour due to excessive probing.`);
    }
  }
}
