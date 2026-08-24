export type MemberRole = 'FREE';

export interface Member {
  id: number;
  email: string;
  picture: string | null;
  role: MemberRole;
  balance: number;
}
