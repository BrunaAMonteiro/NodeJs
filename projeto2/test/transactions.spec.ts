import { it, beforeAll, afterAll, describe, expect, beforeEach } from 'vitest'
import { execSync } from 'node:child_process'
import request from 'supertest'
import { app } from '../src/app.js'

describe('Transactions routes', () => {
  beforeAll(async () => {
    await app.ready()
  })

  afterAll(async () => {
    await app.close()
  })

  beforeEach(() => {
    execSync('npm run knex migrate:rollback --all') // apaga o banco
    execSync('npm run knex migrate:latest') // cria um banco
  })

  // ou test

  it('should be able to create a new transaction', async () => {
    /// fazer o chamado http p/criar uma nova transação
    // server ==> servidor node

    await request(app.server)
      .post('/transactions')
      .send({
        title: 'new transaction',
        amount: 5000,
        type: 'credit',
      })
      .expect(201)
  })

  // não podemos criar um teste que depende de outro teste
  // toda vez que executar um teste, estar em um banco de dados zerado
  // teste de listagem das transações

  it('should be able to list all transactions', async () => {
    const createTransactionsResponse = await request(app.server)
      .post('/transactions')
      .send({
        title: 'new transaction',
        amount: 5000,
        type: 'credit',
      })

    const cookies = createTransactionsResponse.get('Set-Cookie')

    const listTransactionsResponse = await request(app.server)
      .get('/transactions')
      .set('Cookie', cookies) // envia um cookie passando os cookies
      .expect(200)

    // corpo da listagem de transações seja igual a um array
    // dentro do array, um objeto
    // dentro do objeto, um id

    expect(listTransactionsResponse.body.transactions).toEqual([
      expect.objectContaining({
        title: 'new transaction',
        amount: 5000,
      }),
    ])
  })
})
