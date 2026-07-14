export type UserRole = 'user' | 'moderator' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  password_hash: string;
  preferred_language: string;
  role: UserRole;
  dpdp_consent_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface UserPublic {
  id: string;
  name: string;
  email: string;
  phone?: string;
  preferred_language: string;
  role: UserRole;
  created_at: Date;
}

export interface Session {
  id: string;
  user_id: string;
  title: string;
  language: string;
  created_at: Date;
  last_active_at: Date;
  status: 'active' | 'archived';
}

export interface Message {
  id: string;
  session_id: string;
  sender: 'user' | 'ai';
  content: string;
  citations?: Citation[];
  agent_used?: string;
  confidence_score?: number;
  created_at: Date;
}

export interface Citation {
  act_name: string;
  section_number: string;
  section_title?: string;
  source_reference?: string;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}

export interface ApiError {
  status: number;
  code: string;
  message: string;
  details?: unknown;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
