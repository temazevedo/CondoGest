/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('houses', table => {
    table.increments('id').primary()
    table.string('address').notNullable()
    table.string('postalCode')
    table.string('city')
    table.string('description')
    table.integer('owner').references('id').inTable('users')
    table.integer('company').references('id').inTable('companies')
  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('houses')
};
