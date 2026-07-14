import { z } from 'zod';

export const signupSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().regex(/^\+?[1-9]\d{9,14}$/, 'Invalid phone number').optional(),
  password: z.string().min(8).max(128),
  preferred_language: z.enum(['en', 'hi']).default('en'),
  dpdp_consent: z.boolean().refine((val) => val === true, 'DPDP consent is required'),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const refreshSchema = z.object({
  refresh_token: z.string().min(1),
});

export const createSessionSchema = z.object({
  title: z.string().min(1).max(200),
  language: z.enum(['en', 'hi']).default('en'),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RefreshInput = z.infer<typeof refreshSchema>;
export type CreateSessionInput = z.infer<typeof createSessionSchema>;
