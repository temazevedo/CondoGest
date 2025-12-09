/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('rentcontracts', table => {
    table.increments('id').primary()
    table.string('name').notNullable()
    table.date('start_date').notNullable()
    table.date('end_date')
    table.boolean('renewable').defaultTo(true)
    table.integer('houseId').references('id').inTable('houses')
    table.integer('ownerId').references('id').inTable('users')
    table.integer('tenantId').references('id').inTable('users')
    table.boolean('active').defaultTo(true)
    table.float('value').notNullable()
    table.integer('fileId').references('id').inTable('files')
  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('rentcontracts')
};
