export type Language = 'mizo' | 'english';

export type PaymentMethod = 'upi' | 'card' | 'netbanking';

export interface Question {
  id: number;
  sectionRef: string;
  category: 'general' | 'overtaking' | 'parking' | 'towing' | 'fines_penalties' | 'emergency' | 'safety';
  questionMizo: string;
  questionEn: string;
  optionsMizo: string[];
  optionsEn: string[];
  correctAnswerIndex: number;
  explanationMizo: string;
  explanationEn: string;
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  scorePercentage: number;
  passed: boolean;
  timeSpentSeconds: number;
  completedAt: string;
  userAnswers: Record<number, number>; // questionId -> selectedOptionIndex
}

export interface PaymentState {
  isPaid: boolean;
  transactionId?: string;
  paidAmount?: number;
  amount?: string;
  paidAt?: string;
  paymentMethod?: PaymentMethod | string;
}
