const taskService = require('../services/taskServices')
const asyncHandler = require('../middleware/asyncHandler')

const getTasks = asyncHandler(async (req, res) => {

  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 10

  const tasks = await taskService.getTasks(req.user.id, page, limit)
  
  res.json(tasks)
})

const getTask = asyncHandler(async (req, res) => {
  const id = Number(req.params.id)

  const task = await taskService.getTaskById(id, req.user.id)

  if (!task) {
    const error = new Error('task not found')
    error.status = 404
    throw error
  }

  res.json(task)
})

const createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.body, req.user.id)
  res.status(201).json(task)
})

const updateTask = asyncHandler(async (req, res) => {
  const id = Number(req.params.id)

  const task = await taskService.updateTask(id, req.body, req.user.id)

  if (!task) {
    const error = new Error('task not found')
    error.status = 404
    throw error
  }

  res.json(task)
})

const deleteTask = asyncHandler(async (req, res) => {
  const id = Number(req.params.id)

  const deleted = await taskService.deleteTask(id, req.user.id)

  if (!deleted) {
    const error = new Error('task not found')
    error.status = 404
    throw error
  }

  res.json({ message : 'task deleted' })
})

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask
}

