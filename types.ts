export interface FeedbackData {
  rating: number;
  purchase: 'Yes' | 'No' | 'Considering' | '';
  reason: string[];
  jewelTypes?: string[];
  name?: string;
  phone?: string;
  feedbackDate?: Date;
}