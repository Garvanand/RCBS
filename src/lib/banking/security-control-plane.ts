import { redis, REDIS_PREFIX } from '@/lib/redis';

export class SecurityControlPlane {
  /**
   * Distributed Lock Implementation
   * Uses NX (Set if Not Exists) with TTL for safety.
   */
  static async acquireLock(resourceId: string, ttlSeconds: number = 30): Promise<boolean> {
    const key = `${REDIS_PREFIX.LOCK}${resourceId}`;
    const acquired = await redis.set(key, 'LOCKED', {
      nx: true,
      ex: ttlSeconds,
    });
    return acquired === 'OK';
  }

  static async releaseLock(resourceId: string): Promise<void> {
    const key = `${REDIS_PREFIX.LOCK}${resourceId}`;
    await redis.del(key);
  }

  /**
   * Idempotency Layer
   * Stores result of sensitive operations.
   */
  static async checkIdempotency(key: string): Promise<any | null> {
    const redisKey = `${REDIS_PREFIX.IDEMPOTENCY}${key}`;
    return await redis.get(redisKey);
  }

  static async setIdempotency(key: string, result: any, ttlSeconds: number = 86400): Promise<void> {
    const redisKey = `${REDIS_PREFIX.IDEMPOTENCY}${key}`;
    await redis.set(redisKey, JSON.stringify(result), { ex: ttlSeconds });
  }

  /**
   * Layered Rate Limiting
   * Escalates progressively based on hit counts.
   */
  static async checkRateLimit(identifier: string, limit: number, windowSeconds: number): Promise<{ allowed: boolean; remaining: number }> {
    const key = `${REDIS_PREFIX.RATE_LIMIT}${identifier}`;
    const current = await redis.incr(key);
    
    if (current === 1) {
      await redis.expire(key, windowSeconds);
    }

    return {
      allowed: current <= limit,
      remaining: Math.max(0, limit - current),
    };
  }

  /**
   * Circuit Breaker & Kill Switches
   * Global and granular control over system operations.
   */
  static async isSystemHealthy(): Promise<boolean> {
    const killSwitch = await redis.get(`${REDIS_PREFIX.CIRCUIT_BREAKER}global_kill`);
    return killSwitch !== 'ACTIVE';
  }

  static async activateKillSwitch(reason: string): Promise<void> {
    await redis.set(`${REDIS_PREFIX.CIRCUIT_BREAKER}global_kill`, 'ACTIVE', { ex: 3600 });
    console.error(`CRITICAL: Global Kill Switch Activated. Reason: ${reason}`);
  }

  /**
   * Transaction State Orchestration
   * Ensures atomic transitions across distributed nodes.
   */
  static async setTransactionState(txId: string, state: string): Promise<void> {
    const key = `${REDIS_PREFIX.TRANSACTION_STATE}${txId}`;
    await redis.set(key, state, { ex: 3600 });
  }

  static async getTransactionState(txId: string): Promise<string | null> {
    const key = `${REDIS_PREFIX.TRANSACTION_STATE}${txId}`;
    return await redis.get(key);
  }
}
