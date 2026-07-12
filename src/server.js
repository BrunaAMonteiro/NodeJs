// importando modulo interno do node.js (http)
//const http = require('http');

// stateful - stateless

// Cabeçalhos (Requisição/resposra) => metadados

// HTTP Status Code - se deu certo ou errado e por qual motivo

// importando modulo interno do node.js (http) com sintaxe ES6
import http from "node:http";
import { randomUUID } from "node:crypto";
import { json } from "./middlewares/json.js";
import { Database } from "./database.js";

const database = new Database(); // salvando os usuários em memória (array)

const server = http.createServer(async (request, response) => {
  const method = request.method;
  const url = request.url;

  await json(request, response);

  if (method === "GET" && url === "/users") {
    const users = database.select("users");
    return response.end(JSON.stringify(users));
    // retorna os users em json
    
  }

  if (method === "POST" && url === "/users") {
    const { nome, email } = request.body; // deseestruturacao

    const user = {
      // coloca o objeto dentro do array
      id: randomUUID(),
      nome: nome,
      email: email,
      }
    
      database.insert('users', user);

    return response.writeHead(201).end();
  }

  return response.writeHead(404).end("Not Found");
});

server.listen(3333);
