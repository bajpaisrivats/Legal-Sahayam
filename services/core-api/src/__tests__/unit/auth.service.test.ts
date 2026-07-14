import { AuthService } from '../../services/auth';
import { UserRepository } from '../../repositories/user';
import bcrypt from 'bcrypt';

jest.mock('../../repositories/user');
jest.mock('bcrypt');

const mockUserRepo = new UserRepository() as jest.Mocked<UserRepository>;
const authService = new AuthService(mockUserRepo);

describe('AuthService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('signup', () => {
    it('creates a new user and returns tokens', async () => {
      mockUserRepo.findByEmail.mockResolvedValue(undefined);
      (bcrypt.hash as jest.Mock).mockResolvedValue('hashed-password');
      mockUserRepo.create.mockResolvedValue({
        id: 'user-1',
        name: 'Test User',
        email: 'test@example.com',
        phone: null,
        password_hash: 'hashed-password',
        preferred_language: 'en',
        role: 'user',
        dpdp_consent_at: new Date(),
        created_at: new Date(),
        updated_at: new Date(),
      });

      const result = await authService.signup({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        dpdp_consent: true,
      });

      expect(result.user.email).toBe('test@example.com');
      expect(result.tokens.access_token).toBeDefined();
      expect(result.tokens.refresh_token).toBeDefined();
    });

    it('throws if email already exists', async () => {
      mockUserRepo.findByEmail.mockResolvedValue({ id: 'existing' } as any);

      await expect(
        authService.signup({
          name: 'Test',
          email: 'existing@example.com',
          password: 'password123',
          dpdp_consent: true,
        })
      ).rejects.toThrow('A user with this email already exists');
    });
  });

  describe('login', () => {
    it('returns tokens for valid credentials', async () => {
      mockUserRepo.findByEmail.mockResolvedValue({
        id: 'user-1',
        email: 'test@example.com',
        password_hash: 'hashed-password',
        role: 'user',
        name: 'Test',
        phone: null,
        preferred_language: 'en',
        dpdp_consent_at: null,
        created_at: new Date(),
        updated_at: new Date(),
      });
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      const result = await authService.login('test@example.com', 'password123');
      expect(result.tokens.access_token).toBeDefined();
    });

    it('throws for invalid password', async () => {
      mockUserRepo.findByEmail.mockResolvedValue({ password_hash: 'hash' } as any);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(authService.login('test@example.com', 'wrong')).rejects.toThrow(
        'Invalid email or password'
      );
    });
  });
});
