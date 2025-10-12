import connection from './connection.js'

export interface Todo {
  id: number
  taskDesc: string
  status: string
  completed: boolean
}

export function getAllTodos() {
  return connection('todos').select()
}


export function addTodo(todo) {
  return connection('todos').insert(todo).returning('id') // This will always return an array of IDs with PostgreSQL
}


export function updateTodo(id: number, todo: { 
    taskDesc?: string; status?: string; completed?: boolean }) {
  return connection('todos').where({ id }).update(todo)
}

export function deleteTodo(id: number) {
  return connection('todos').where({ id }).del()
}