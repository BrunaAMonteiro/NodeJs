// tsx ==> só pra ambiente de desenvolvimento

import fastify from 'fastify'

const app = fastify()

// GET, POST, PUT, PATH, DELETE

app.get('/hello', () => {
  return 'hello word'
})

app
  .listen({
    port: 3333,
  })
  .then(() => {
    console.log('http server runing')
  })
