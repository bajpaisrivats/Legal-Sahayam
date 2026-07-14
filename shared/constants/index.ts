export const ROLES = {
  USER: 'user' as const,
  MODERATOR: 'moderator' as const,
  ADMIN: 'admin' as const,
};

export const LANGUAGES = {
  EN: 'en',
  HI: 'hi',
} as const;

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी' },
];

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
};

export const RATE_LIMITS = {
  AUTH: { window_ms: 15 * 60 * 1000, max: 20 },
  CHAT: { window_ms: 60 * 1000, max: 30 },
  GUEST: { window_ms: 60 * 1000, max: 10 },
};

export const DISCLAIMER_TEXT =
  'This is general legal information, not a substitute for professional legal advice. Please consult a qualified lawyer for your specific case.';
