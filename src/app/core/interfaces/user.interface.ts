import { Timestamp } from 'firebase/firestore';

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  planType: 'free' | 'premium';
  subscriptionStatus?: 'active' | 'cancelled' | 'expired';
  stripeCustomerId?: string;
  subscriptionId?: string;
  createdAt: Timestamp;
  lastLoginAt?: Timestamp;
}

