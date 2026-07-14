import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories/user';
import { AppError } from '../middlewares/error-handler';
import { UserPublic, AuthTokens } from '@legal-sahayam/shared';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-do-not-use-in-prod';
const ACCESS_EXPIRY = process.env.JWT_ACCESS_EXPIRY || '15m';
const REFRESH_EXPIRY = process.env.JWT_REFRESH_EXPIRY || '7d';

export class AuthService {
  constructor(private userRepo: UserRepository) {}

  async signup(input: {
    name: string;
    email: string;
    phone?: string;
    password: string;
    preferred_language?: string;
    dpdp_consent: boolean;
  }): Promise<{ user: UserPublic; tokens: AuthTokens }> {
    const existing = await this.userRepo.findByEmail(input.email);
    if (existing) {
      throw new AppError(409, 'EMAIL_EXISTS', 'A user with this email already exists');
    }

    const password_hash = await bcrypt.hash(input.password, 12);
    const user = await this.userRepo.create({ ...input, password_hash });

    const tokens = this.generateTokens(user.id, user.role);

    return {
      user: this.toPublic(user),
      tokens,
    };
  }

  async login(email: string, password: string): Promise<{ user: UserPublic; tokens: AuthTokens }> {
    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
    }

    const tokens = this.generateTokens(user.id, user.role);
    return { user: this.toPublic(user), tokens };
  }

  async refreshToken(token: string): Promise<AuthTokens> {
    try {
      const payload = jwt.verify(token, JWT_SECRET) as { sub: string; role: string; type: string };
      if (payload.type !== 'refresh') {
        throw new AppError(400, 'INVALID_TOKEN', 'Invalid token type');
      }
      return this.generateTokens(payload.sub, payload.role);
    } catch (err) {
      if (err instanceof AppError) throw err;
      throw new AppError(401, 'TOKEN_EXPIRED', 'Refresh token expired or invalid');
    }
  }

  private generateTokens(userId: string, role: string): AuthTokens {
    const access_token = jwt.sign(
      { sub: userId, role, type: 'access' },
      JWT_SECRET,
      { expiresIn: ACCESS_EXPIRY } as jwt.SignOptions
    );
    const refresh_token = jwt.sign(
      { sub: userId, role, type: 'refresh' },
      JWT_SECRET,
      { expiresIn: REFRESH_EXPIRY } as jwt.SignOptions
    );
    return { access_token, refresh_token };
  }

  private toPublic(user: any): UserPublic {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || undefined,
      preferred_language: user.preferred_language,
      role: user.role,
      created_at: user.created_at,
    };
  }
}
