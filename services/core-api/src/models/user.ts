export interface User {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  password_hash: string;
  preferred_language: string;
  role: 'user' | 'moderator' | 'admin';
  dpdp_consent_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface UserCreateInput {
  name: string;
  email: string;
  phone?: string;
  password_hash: string;
  preferred_language?: string;
  dpdp_consent: boolean;
}

export interface UserPublic {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  preferred_language: string;
  role: string;
  created_at: Date;
}
