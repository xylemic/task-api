const express = require('express')
const router = express.Router()

const { getTasks, getTask, createTask, updateTask, deleteTask } = require('../controllers/taskController')
const validateTask = require('../middleware/validateTask')
const authenticateJWT = require('../middleware/authMiddleware')

router.get('/', authenticateJWT, getTasks)
router.get('/:id', authenticateJWT, getTask)

router.post('/', authenticateJWT, validateTask, createTask)

router.patch('/:id', authenticateJWT, validateTask, updateTask)

router.delete('/:id', authenticateJWT, deleteTask)

module.exports = router

