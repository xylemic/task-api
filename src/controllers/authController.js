const bcrypt = require('bcrypt')
const asyncHandler = require('../middleware/asyncHandler')
const userService = require('../services/userSevice')
const generateToken = require('../utils/generateToken')

const register = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  const existingUser = await userService.findUserByEmail(email)

  if (existingUser) {
    const error = new Error('user already exists')
    error.status = 400
    throw error
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await userService.createUser(email, hashedPassword)

  res.status(201).json(user)
})

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  const user = await userService.findUserByEmail(email)

  if (!user) {
    const error = new Error('invalid credentials')
    error.status = 401
    throw error 
  }

  const match = await bcrypt.compare(password, user.password)

  if (!match) {
    const error = new Error('invalid credentials')
    error.status = 401
    throw error
  }

  const token = generateToken(user.id)

  res.json({ token })
})


module.exports = {
  register,
  login
}

