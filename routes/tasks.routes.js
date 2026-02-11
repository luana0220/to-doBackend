const express = require("express") // importa o módulo Express
const router = express.Router() // cria um roteador para definir as rotas relacionadas às tarefas

const {
    getTasks,
    createTask,
    updateTask,
    deleteTask
} = require("../controllers/tasks.controllers") // importa as funções do controlador de tarefas

router.get("/", getTasks) // define a rota GET para obter todas as tarefas
router.post("/", createTask) // define a rota POST para criar uma nova tarefa
router.put("/:id", updateTask) // define a rota PUT para atualizar uma tarefa existente
router.delete("/:id", deleteTask) // define a rota DELETE para excluir uma tarefa

module.exports = router // exporta o roteador para ser usado em outros arquivos, como o app.js