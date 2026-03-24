export interface Exercise {
  order: number;
  title: string;
  description: string;
  durationSeconds?: number;
  repetitions?: number;
  sets?: number;
  coachNotes?: string;
  mediaUrl?: string;
  mediaType?: 'video' | 'gif' | 'image';
  restSeconds?: number;
}

