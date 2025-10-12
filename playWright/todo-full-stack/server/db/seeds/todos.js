/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
export async function seed(knex) {
  await knex('todos').del()
  await knex('todos').insert([
    {
      taskDesc: 'Drink daily Up n Go',
      status: 'Mid',
      completed: false,
    },
    {
      taskDesc: 'Pet kitty cat',
      status: 'High',
      completed: true,
    },
  ])
}