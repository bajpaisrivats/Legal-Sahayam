import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('users', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('name', 100).notNullable();
    table.string('email', 255).unique().notNullable();
    table.string('phone', 20);
    table.string('password_hash', 255).notNullable();
    table.string('preferred_language', 5).defaultTo('en');
    table.string('role', 20).defaultTo('user');
    table.timestamp('dpdp_consent_at');
    table.timestamps(true, true);
  });

  await knex.schema.createTable('sessions', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.string('title', 200).notNullable();
    table.string('language', 5).defaultTo('en');
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('last_active_at').defaultTo(knex.fn.now());
    table.string('status', 20).defaultTo('active');
  });

  await knex.schema.createTable('audit_logs', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('actor_id');
    table.string('action', 100).notNullable();
    table.string('entity', 100);
    table.string('entity_id');
    table.jsonb('metadata');
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('audit_logs');
  await knex.schema.dropTableIfExists('sessions');
  await knex.schema.dropTableIfExists('users');
}
