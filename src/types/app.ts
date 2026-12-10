export type ActiveView = 'coaching' | 'programs';

export interface QuizSubmission {
  goal: string;
  obstacle: string;
  whyNow: string;
  age: string;
  readiness: string;
  name: string;
  phone: string;
  email: string;
  occupation: string;
  submittedAt: string;
  recommendedBookId: string;
}

export interface PurchaseRecord {
  id: string;
  itemId: string;
  title: string;
  amountUsd: number;
  method: 'CARD' | 'APPLE_PAY' | 'LINK';
  date: string;
}

export interface UserAccount {
  name: string;
  email: string;
  phone?: string;
  unlockedBookIds: string[];
  membershipActive: boolean;
  purchases: PurchaseRecord[];
  quizSubmission?: QuizSubmission;
}

export interface CheckoutItem {
  id: string;
  title: string;
  subtitle: string;
  amountUsd: number;
  isSubscription?: boolean;
  bookIdsToUnlock?: string[];
}
