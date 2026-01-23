export type AccountStatus = 'PENDING_KYC' | 'ACTIVE' | 'SUSPENDED' | 'BLOCKED' | 'CLOSED' | 'DORMANT';
export type KYCStatus = 'unverified' | 'partially_verified' | 'fully_verified' | 'suspended' | 'blocked';
export type TransactionType = 'transfer' | 'deposit' | 'withdrawal' | 'adjustment' | 'interest' | 'fee';
export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'reversed';
export type PostingStatus = 'pending' | 'posted' | 'voided' | 'reversed';
export type OwnershipRole = 'primary' | 'joint' | 'authorized';

export interface Profile {
  id: string;
  full_name: string;
  kyc_status: KYCStatus;
  risk_level: 'low' | 'medium' | 'high' | 'critical';
  kyc_data: any;
  last_login_at?: string;
  is_locked: boolean;
  created_at: string;
  updated_at: string;
}

export interface Account {
  id: string;
  user_id: string;
  account_number: string;
  account_type: string;
  balance: number;
  available_balance: number;
  currency: string;
  status: AccountStatus;
  interest_rate: number;
  accrued_interest: number;
  last_activity_at: string;
  dormant_since?: string;
  escheatment_status: 'active' | 'pending' | 'escheated';
  is_frozen: boolean;
  created_at: string;
  updated_at: string;
  closed_at?: string;
}

export interface AccountHold {
  id: string;
  account_id: string;
  amount: number;
  status: 'active' | 'released' | 'expired' | 'applied';
  reason: string;
  reference_id?: string;
  expires_at?: string;
  created_at: string;
}

export interface Beneficiary {
  id: string;
  account_id: string;
  name: string;
  relationship: string;
  allocation_percentage: number;
}
