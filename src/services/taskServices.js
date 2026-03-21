const pool = require('../config/db')

const getTasks = async (userId, page, limit) => {

  const offset = (page - 1) * limit

  const result = await pool.query(
    `SELECT *
     FROM tasks 
     WHERE user_id = $1
     ORDER BY created_at DESC
     LIMIT $2 OFFSET $3
     `,
     [userId, limit, offset]
  )

  return result.rows
}

const getTaskById = async (id, userId) => {
  const result = await pool.query(
    `SELECT * FROM tasks
     WHERE id = $1 AND user_id = $2`,
    [id, userId]
  )

  return result.rows[0]
}

const createTask = async (data, userId) => {
  const result = await pool.query(
    `INSERT INTO tasks (title, user_id, completed)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [data.title, userId, data.completed ?? false]
  )


  return result.rows[0]
}

const updateTask = async (id, data, userId) => {

  const fields = []
  const values = []
  let index = 1

  if (data.title !== undefined) {
    fields.push(`title = $${index++}`)
    values.push(data.title)
  }

  if (data.completed !== undefined) {
    fields.push(`completed = $${index++}`)
    values.push(data.completed)
  }

  // if nothing to update
  if (fields.length === 0) return null

  values.push(id)
  values.push(userId)


  const result = await pool.query(
    `UPDATE tasks
     SET ${fields.join(', ')} 
     WHERE id = $${index++} AND user_id = $${index} 
     RETURNING *`,
    values
  )

  return result.rows[0]
}

const deleteTask = async (id, userId) => {
  const result = await pool.query(
    `DELETE FROM tasks
     WHERE id = $1 AND user_id = $2
     RETURNING *`,
    [id, userId]
  )

  return result.rows[0]
}

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
}


