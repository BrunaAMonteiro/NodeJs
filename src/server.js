// importando modulo interno do node.js (http)
//const http = require('http');

// stateful - stateless

// Cabeçalhos (Requisição/resposra) => metadados

// HTTP Status Code - se deu certo ou errado e por qual motivo

// importando modulo interno do node.js (http) com sintaxe ES6
import http from 'node:http'; 

const users = []; // salvando os usuários em memória (array)

const server = http.createServer( async (request, response) => {

    const method = request.method;
    const url = request.url;

    const buffers = [];

    for await (const chunk of request) {
        buffers.push(chunk);
    }
     
    try{
        request.body = JSON.parse(Buffer.concat(buffers).toString());
    }
    catch{
        request.body = null;
    }



    if (method === 'GET' && url === '/users'){
        return response
        .setHeader("Content-type", "application/json")
        .end(JSON.stringify(users)); 
        // retorna os users em json
    }

    if (method === 'POST' && url === '/users'){
        const {nome, email } = request.body // deseestruturacao

        users.push({ // coloca o objeto dentro do array
            id: 1,
            nome: nome,
            email: email,
        })

        return response.writeHead(201).end();
    }

    return response.writeHead(404).end("Not Found");
})

server.listen(3333);
