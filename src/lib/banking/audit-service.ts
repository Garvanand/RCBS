import { supabaseAdmin } from '@/lib/supabase';

export interface AuditLogEntry {
  actor_id: string;
  action: string;
  resource_type: string;
  resource_id: string;
  old_values?: any;
  new_values?: any;
  ip_address?: string;
  user_agent?: string;
}

export class AuditService {
  static async log(entry: AuditLogEntry): Promise<void> {
    const { error } = await supabaseAdmin
      .from('audit_logs')
      .insert({
        actor_id: entry.actor_id,
        action: entry.action,
        resource_type: entry.resource_type,
        resource_id: entry.resource_id,
        old_values: entry.old_values || {},
        new_values: entry.new_values || {},
        ip_address: entry.ip_address,
        user_agent: entry.user_agent
      });

    if (error) {
      console.error('Failed to write audit log:', error);
      // In a production system, we might want to alert or retry
    }
  }
}
