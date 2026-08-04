export interface FeeRecord {
  id: string;
  student_id: string;
  user_id: string;
  amount: number;
  payment_date: string;
  fee_month: string;
  status: 'paid' | 'due' | 'pending' | 'unpaid';
  created_at: string;
  wallet_id?: string | null;
  wallet?: {
    name: string;
    color?: string;
    icon?: string;
  } | null;
  students?: {
    name: string;
    photo?: string;
    join_date?: string;
  };
}
