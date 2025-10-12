/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
// exports.up = function(knex) {
  export async function up(knex) {
  return knex.schema.createTable('todos', (table) => {
    table.increments('id').primary()
    table.string('taskDesc').notNullable()
    table.string('status')
    table.boolean('completed')
  })
}
// };

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
// exports.down = function(knex) {
  export async function down(knex) {
  return knex.schema.dropTable('todos')
}
// };



