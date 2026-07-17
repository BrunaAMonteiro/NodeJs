// tsx ==> só pra ambiente de desenvolvimento

import fastify from 'fastify'
import crypto from 'node:crypto'
import { knex } from './database.js'
import { env } from './env/index.js'

const app = fastify()

// GET, POST, PUT, PATH, DELETE

app.get('/hello', async () => {
  const transactions = await knex('transactions')
    // id: crypto.randomUUID(),
    // title: 'Transação de teste',
    // amount: 1000,
    // }).returning('*')

    .where('amount', 1000)
    .select('*')

  return transactions
})

app
  .listen({
    port: env.PORT,
  })
  .then(() => {
    console.log('http server runing')
  })
