// importando modulo interno do node.js (http)
//const http = require('http');

// importando modulo interno do node.js (http) com sintaxe ES6
import http from 'node:http'; 

const server = http.createServer((request, response) => {
    return response.end("dani mor");
})

server.listen(3333);
