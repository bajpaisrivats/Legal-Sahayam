import db from '../db/connection';
import { User, UserCreateInput } from '../models/user';

export class UserRepository {
  async findByEmail(email: string): Promise<User | undefined> {
    return db('users').where({ email }).first();
  }

  async findById(id: string): Promise<User | undefined> {
    return db('users').where({ id }).first();
  }

  async create(input: UserCreateInput): Promise<User> {
    const [user] = await db('users')
      .insert({
        name: input.name,
        email: input.email,
        phone: input.phone || null,
        password_hash: input.password_hash,
        preferred_language: input.preferred_language || 'en',
        dpdp_consent_at: input.dpdp_consent ? new Date() : null,
      })
      .returning('*');
    return user;
  }

  async updateLastActive(id: string): Promise<void> {
    await db('users').where({ id }).update({ updated_at: new Date() });
  }
}
