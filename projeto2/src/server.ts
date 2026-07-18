// tsx ==> só pra ambiente de desenvolvimento

import fastify from 'fastify'
import cookie from '@fastify/cookie'
import { env } from './env/index.js'
import { transactionsRoutes } from './routes/transactions.js'

const app = fastify()

// GET, POST, PUT, PATH, DELETE

app.register(cookie)

app.register(transactionsRoutes, {
  prefix: 'transactions',
})

app
  .listen({
    port: env.PORT,
  })
  .then(() => {
    console.log('http server runing')
  })
