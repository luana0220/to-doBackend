// cria a aplicação Express
const express = require("express") // importa o módulo Express
const cors = require("cors") // importa o módulo CORS para lidar com requisições de outros domínios
const tasksRoutes = require("./routes/tasks.routes") // importa as rotas relacionadas às tarefas

const app = express() // cria uma instância do Express
app.use(cors()) // habilita o CORS para permitir requisições de outros domínios
app.use(express.json()) // habilita o middleware para parsear JSON no corpo das requisições (basicamente aceita o formato JSON)

app.use("/tasks", tasksRoutes)

module.exports = app // exporta a aplicação para ser usada em outros arquivos, como o server.js