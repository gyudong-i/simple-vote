export type Step = 'setup' | 'loading' | 'voting' | 'result';
export type Category = '한식' | '중식' | '양식' | '분식';

export interface VoteState {
  apiKey: string;
  category: Category | null;
  participantsCount: number;
  candidates: string[];
  votes: Record<string, number>;
  currentVoter: number;
}
