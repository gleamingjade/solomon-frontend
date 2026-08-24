export type TrialStatus = 'ongoing' | 'closed';

export interface ChatSummary {
  id: string;
  title: string;
  status: TrialStatus;
  updatedAt: string;
}
