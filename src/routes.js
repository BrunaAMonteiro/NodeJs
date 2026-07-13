import path from "node:path";
import { Database } from "./database.js";
import { randomUUID } from "node:crypto";
import { request } from "node:http";
import { buildRoutePath } from "./utils/build-route-path.js";

const database = new Database(); // salvando os usuários em memória (array)

export const routes = [
  {
    method: "GET",
    path: buildRoutePath("/users") ,
    handler: (request, response) => {
      const users = database.select("users");
      return response.end(JSON.stringify(users));
    },
  },

  {
    method: "POST",
    path: buildRoutePath("/users") ,
    handler: (request, response) => {
      const name = request.body.name;
      const email = request.body.email;

      const user = {
        id: randomUUID(),
        name: name,
        email: email,
      };

      database.insert("users", user);

      return response.writeHead(201).end();
    },
  },

  {
    method: "DELETE",
    path: buildRoutePath("/users/:id") ,
    handler: (request, response) => {
        return response.end()
    }
  },

];
