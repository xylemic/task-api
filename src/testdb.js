require('dotenv').config()

const db = require('./config/db')


async function test() {
  const result = await db.query('SELECT NOW()')
  console.log(result.rows)
}

test()