const express = require('express')

const taskRoutes = require('./routes/taskRoutes')
const authRoutes = require('./routes/authRoutes')
const errorHandler = require('./middleware/errorHandler')
const logger = require('./middleware/logger')

const app = express()

app.use(logger)
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/tasks', taskRoutes)

app.use(errorHandler)

module.exports = app

