/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('companies', table => {
    table.increments('id').primary()
    table.string('name').notNullable()
    table.string('address')
    table.string('email')
    table.string('phone_one')
    table.string('phone_two')
    table.integer('nif')
  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('companies')
};
