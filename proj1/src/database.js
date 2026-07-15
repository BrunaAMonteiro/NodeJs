import fs from "node:fs/promises";
// colocar coisa na pasta, tipo o cd

const databasePath = new URL("../db.json", import.meta.url);
// pega o caminho pra onde vai ser criado

export class Database {
  #database = {};

  constructor() {
    fs.readFile(databasePath, "utf8")
      .then((data) => {
        this.#database = JSON.parse(data); 
      })
      .catch(() => {
        this.#persist();
      });
  }

  #persist() {
    fs.writeFile(databasePath, JSON.stringify(this.#database)); // cria
  }

  select(table, search) {
    let data = this.#database[table] ?? [] // se não tiver retorna [] => vazio

    if(search) {
      data = data.filter(row => {
        return Object.entries(search).some(([key, value])=>{
          return row[key].toLowerCase().includes(value.toLowerCase()); 
          // key = nome ou email
        })
      })
    }

    return data;
  }

  insert(table, data) {
    if (Array.isArray(this.#database[table])) { // vê se é um array
      this.#database[table].push(data); // coloca os dados no array
    } else {
      this.#database[table] = [data]; // cria tabela e adiciona um array de dados 
    }

    this.#persist(); 

    return data;
  }

  update(table, id, data) {
    const rowIndex = this.#database[table].findIndex((row) => row.id === id);

    if (rowIndex > -1) {
      this.#database[table][rowIndex] = { id, ...data };
      this.#persist();
    }
  }

  delete(table, id) {
    const rowIndex = this.#database[table].findIndex((row) => row.id === id);
    // pega a linha e verifica se é igual o id da requisição

    if (rowIndex > -1) {
      this.#database[table].splice(rowIndex, 1);
      this.#persist(); // reescreve o arquivo sem o registro que tem o id igual da requisição
    }
  }
}
