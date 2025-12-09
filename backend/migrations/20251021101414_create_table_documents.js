/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('documents', table => {
    table.increments('id').primary()
    table.string('name').notNullable()
    table.string('code').notNullable()
    table.string('description')
    table.date('date').notNullable()
    table.integer('houseId').references('id').inTable('houses').notNullable()
    table.integer('doctypeId').references('id').inTable('doctypes').notNullable()
    table.float('value').notNullable()
    table.integer('fileId').references('id').inTable('files')
  })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('documents')
};
