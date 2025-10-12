import express from 'express'
import * as db from '../db/todos.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const todos = await db.getAllTodos()
    res.json(todos)
  } catch (error) {
    res.status(500).json({ error: 'Failed To.. Do?' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { taskDesc } = req.body 
    const [id] = await db.addTodo({ taskDesc }) 
    res.status(201).json({ id, taskDesc, completed: false })
  } catch (error) {
    console.error('❌ Error:', error)
    res.status(500).json({ error: 'Failed to do the todo today: ' + error })
  }
})

router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { taskDesc, status, completed } = req.body
    await db.updateTodo(Number(id), { taskDesc, status, completed })
    res.status(200).json({ message: 'Todo Refined' })
  } catch (error) {
    res.status(500).json({ error: 'Failed to updoto todo today' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params
    await db.deleteTodo(Number(id))
    res.status(200).json({ message: 'Problem = dissapeared' })
  } catch (error) {
    res.status(500).json({ error: 'it is to do' })
  }
})

export default router