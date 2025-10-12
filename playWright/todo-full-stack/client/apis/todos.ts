import request from 'superagent'

const rootUrl = '/api/v1/todos'

export interface Todo {
  id: number
  taskDesc: string
  status: string
  completed: boolean
  created_at: string
  updated_at: string
}

export async function getTodos(): Promise<Todo[]> {
  const res = await request.get(rootUrl)
  return res.body
}

export async function addTodo(taskDesc: string) {
  const res = await request.post(rootUrl).send({ taskDesc })
  return res.body
}

export async function updateTodo(id: number, updates: { taskDesc?: string; status?: string; completed?: boolean }): Promise<void> {
  await request.patch(`${rootUrl}/${id}`).send(updates)
}

export async function deleteTodo(id: number): Promise<void> {
  await request.delete(`${rootUrl}/${id}`)
}