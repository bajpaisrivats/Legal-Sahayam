import request from 'supertest';
import app from '../../index';
import db from '../../db/connection';

describe('Auth API (integration)', () => {
  beforeAll(async () => {
    await db.migrate.latest();
  });

  afterAll(async () => {
    await db.destroy();
  });

  describe('POST /api/v1/auth/signup', () => {
    it('returns 201 and creates user', async () => {
      const res = await request(app)
        .post('/api/v1/auth/signup')
        .send({
          name: 'Integration Test',
          email: 'integration@test.com',
          password: 'Password123!',
          dpdp_consent: true,
        });

      expect(res.status).toBe(201);
      expect(res.body.user.email).toBe('integration@test.com');
      expect(res.body.tokens.access_token).toBeDefined();
    });

    it('returns 409 for duplicate email', async () => {
      const res = await request(app)
        .post('/api/v1/auth/signup')
        .send({
          name: 'Duplicate',
          email: 'integration@test.com',
          password: 'Password123!',
          dpdp_consent: true,
        });

      expect(res.status).toBe(409);
    });
  });

  describe('POST /api/v1/auth/login', () => {
    it('returns 200 with tokens', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: 'integration@test.com', password: 'Password123!' });

      expect(res.status).toBe(200);
      expect(res.body.tokens.access_token).toBeDefined();
    });

    it('returns 401 for wrong password', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: 'integration@test.com', password: 'wrong' });

      expect(res.status).toBe(401);
    });
  });
});
