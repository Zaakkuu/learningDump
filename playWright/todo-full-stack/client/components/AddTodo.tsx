// eslint-disable-next-line no-unused-vars
import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { addTodo, getTodos, updateTodo, deleteTodo } from '../apis/todos.js'

function AddTodo() {
  const [taskDesc, setTaskDesc] = useState('')
  const queryClient = useQueryClient()
  
  const { data: todos, isLoading, error } = useQuery({
    queryKey: ['todos'],
    queryFn: getTodos,
  })

  const addMutation = useMutation({
    mutationFn: (task: string) => addTodo(task),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
      setTaskDesc('')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, updates }: { id: number; updates: { taskDesc?: string; status?: string; completed?: boolean } }) =>
      updateTodo(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (taskDesc.trim()) {
      addMutation.mutate(taskDesc.trim())
    }
  }

  if (isLoading) return <div>Todo: Load...</div>
  if (error) return <div>Todo: write error</div>

  return (
    <>
       <span id="todo-instructions" className="visually-hidden">
      Add a new todo item. Press enter to save an item.
    </span>
<form onSubmit={handleSubmit}>
  <label htmlFor="new-todo-input" className="visually-hidden">
    What needs to be done?
  </label>
  <input
    id="new-todo-input"
    className="new-todo"
    placeholder="What needs to be done?"
    value={taskDesc}
    onChange={(e) => setTaskDesc(e.target.value)}
    // eslint-disable-next-line jsx-a11y/no-autofocus
    autoFocus={true}
    aria-describedby="todo-instructions"
  />
</form>
      
      <ul className="todo-list">
        {todos?.map((todo) => (
  <li key={todo.id} className={todo.completed ? 'completed' : ''}>
    <div className="view">
      <input
        id={`toggle-${todo.id}`}
        className="toggle"
        type="checkbox"
        checked={todo.completed}
        onChange={() =>
          updateMutation.mutate({
            id: todo.id,
            updates: { completed: !todo.completed },
          })
        }
        aria-label={`Mark "${todo.taskDesc}" as ${todo.completed ? 'incomplete' : 'complete'}`}
      />
      <label htmlFor={`toggle-${todo.id}`} className="visually-hidden">
        Mark {todo.taskDesc} as {todo.completed ? 'incomplete' : 'complete'}
      </label>
      <span>{todo.taskDesc}</span>
      <button
        className="destroy"
        onClick={() => deleteMutation.mutate(todo.id)}
        aria-label={`Delete "${todo.taskDesc}"`}
      >
        ×
      </button>
    </div>
  </li>
))}
      </ul>
    </>
  )
}

export default AddTodo