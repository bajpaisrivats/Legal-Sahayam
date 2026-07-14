export interface Session {
  id: string;
  user_id: string;
  title: string;
  language: string;
  created_at: Date;
  last_active_at: Date;
  status: 'active' | 'archived';
}

export interface SessionCreateInput {
  user_id: string;
  title: string;
  language?: string;
}
