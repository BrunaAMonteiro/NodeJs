import type { FastifyInstance } from 'fastify'
import { z } from 'zod'
import { randomUUID } from 'node:crypto'
import { knex } from '../database.js'

// cookies <--> forma da gente manter contexto entre requisições

export async function transactionsRoutes(app: FastifyInstance) {
  app.get('/', async () => {
    const transactions = await knex('transactions').select()

    return {
      transactions,
    }
  })

  app.get('/:id', async (request) => {
    const createSchemaParams = z.object({
      id: z.string().uuid(),
    })
    const { id } = createSchemaParams.parse(request.params)

    const transactions = await knex('transactions').where('id', id).first()

    return {
      transactions,
    }
  })

  app.get('/summary', async () => {
    const summary = await knex('transactions')
      .sum('amount', { as: 'amount' })
      .first()
    return summary
  })

  app.post('/', async (request, reply) => {
    // { title, amount, type: credit or debit }

    const createTransactionBodySchema = z.object({
      // tipando o body
      title: z.string(),
      amount: z.number(),
      type: z.enum(['credit', 'debit']),
    })

    // desestruturação + .parse => valida se o request.body tem os objetos do createTransactionBodySchema se existir coloca na variavel (title, amount, type)

    const { title, amount, type } = createTransactionBodySchema.parse(
      request.body,
    )

    let sessionId = request.cookies.session_id

    if (!sessionId) {
      sessionId = randomUUID()

      reply.cookie('sessionId', sessionId, {
        path: '/',
        maxAge: 60 * 60 * 24 * 7, // 7 dias 'clean code'
      })
    }

    await knex('transactions').insert({
      id: randomUUID(),
      title,
      amount: type === 'credit' ? amount : amount * -1,
      session_id: sessionId,
    })

    // query builders / orm

    return reply.status(201).send('Transação Criada com Sucesso')
  })
}
