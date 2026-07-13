// importando modulo interno do node.js (http)
//const http = require('http');

// stateful - stateless

// Cabeçalhos (Requisição/resposra) => metadados

// HTTP Status Code - se deu certo ou errado e por qual motivo

// importando modulo interno do node.js (http) com sintaxe ES6

// query parameters: URL Stateful => filtros, paginação, não-obrigatórios
// route parameters:  identificação de recurso (na url tambem)
// request body: envio de informações de um formulário (HTTPs)

// edição e remoção

import http from "node:http";
import { json } from "./middlewares/json.js";
import { routes } from "./routes.js";

const server = http.createServer(async (request, response) => {
  const method = request.method;
  const url = request.url;

  await json(request, response);

  const route = routes.find(route => {
    return route.method === method && route.path.test(url);
  })
  
  if(route) {
    const routeParams = request.url.match(route.path);

    request.params = { ...routeParams.groups }

    return route.handler(request, response)
  }

  return response.writeHead(404).end("Not Found");
});

server.listen(3333);
