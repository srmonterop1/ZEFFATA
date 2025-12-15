export interface LoanState {
  amount: number;
  frequency: 'weekly' | 'biweekly' | 'monthly';
  term: number; // number of periods
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum PaymentFrequency {
  WEEKLY = 'weekly',
  BIWEEKLY = 'biweekly',
  MONTHLY = 'monthly'
}
