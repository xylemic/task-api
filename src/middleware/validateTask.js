const validateTask = (req, res, next) => {
  const { title, completed } = req.body

  if (!title === undefined && completed === undefined) {
    const error = new Error('nothing to update')
    error.status = 400
    return next(error)
  }

  if (title !== undefined && title !== 'string') {
    const error = new Error('title must be a string')
    error.status = 400
    return next(error)
  }

  next()
}


module.exports = validateTask

