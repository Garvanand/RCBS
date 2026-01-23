export type AccountStatus = 'PENDING_KYC' | 'ACTIVE' | 'SUSPENDED' | 'BLOCKED' | 'CLOSED';
export type KYCStatus = 'NONE' | 'SUBMITTED' | 'VERIFIED' | 'REJECTED';
export type TransactionType = 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER' | 'FEE' | 'ADJUSTMENT';
export type TransactionStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'REVERSED';

export interface Profile {
  id: string;
  full_name: string;
  kyc_status: KYCStatus;
  user_state: AccountStatus;
  risk_score: number;
  created_at: string;
  updated_at: string;
}

export interface Account {
  id: string;
  user_id: string;
  account_number: string;
  account_type: string;
  balance: number;
  currency: string;
  status: AccountStatus;
  created_at: string;
  updated_at: string;
}

export interface Transaction {
  id: string;
  from_account_id: string | null;
  to_account_id: string | null;
  amount: number;
  transaction_type: TransactionType;
  status: TransactionStatus;
  idempotency_key: string;
  description: string | null;
  reference_id: string | null;
  metadata: any;
  created_at: string;
}
