import { Timestamp } from 'firebase/firestore';
import type { Exercise } from './exercise.interface';

export interface Session {
  id: string;
  title: string;
  slug: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  objectives: string[];
  durationMinutes: number;
  summary: string;
  isPremium: boolean;
  table: 'with' | 'without';
  coverImageUrl?: string;
  coachName: string;
  coachAvatar?: string;
  published: boolean;
  exercises: Exercise[];
  tags?: string[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

