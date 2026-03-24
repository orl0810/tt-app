import { Timestamp } from 'firebase/firestore';

export interface Favorite {
  id: string;
  userId: string;
  sessionId: string;
  createdAt: Timestamp;
}

