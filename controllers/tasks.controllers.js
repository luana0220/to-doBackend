let tasks = [] // array para armazenar as tarefas

function getTasks(req, res) {
    res.json(tasks) // retorna a lista de tarefas em formato JSON
}

function createTask(req, res) {
    const { title } = req.body // dados do cliente 
    if (!title || title.trim() === "") {
        return res.status(400).json({ message: "O título da tarefa é obrigatório" }) // se o título for inválido, retorna um erro 400 (Bad Request)
    }

    const newTask = {
        id: Date.now(), // gera um ID único para a tarefa usando o timestamp atual
        title: title, // título da tarefa (poderia ser só title)
        completed: false // status inicial da tarefa como não concluída
    }
    tasks.push(newTask)
    res.status(201).json(newTask) // retorna a nova tarefa criada com status 201 (Created)
} 


function updateTask(req, res) {
    const id = Number(req.params.id) // obtém o ID da tarefa a ser atualizada a partir dos parâmetros da URL
    const { completed, title } = req.body // dados do cliente para atualizar a tarefa
    const taskIndex = tasks.findIndex(task => task.id === id) // encontra a tarefa com o ID correspondente e devolve a posição que
    if (taskIndex === -1) {
        return res.status(404).json({ error: "Tarefa não encontrada" }) // se a tarefa não for encontrada, retorna um erro 404
    }

    if (title !== undefined && title.trim() === "") {
        return res.status(400).json({ error: "O título da tarefa não pode ser vazio" }) // se o título for inválido, retorna um erro 400 (Bad Request)
        tasks[taskIndex].title = title
    }
    if (completed !== undefined) {
        tasks[taskIndex].completed = completed // atualiza o status da tarefa       
    }
    res.json(tasks[taskIndex]) // retorna a tarefa atualizada
}

function deleteTask(req, res) {
    const id = Number(req.params.id);
    const taskExists = tasks.findIndex(task => task.id === id); // verifica se a tarefa existe
    if (taskExists === -1) {
        return res.status(404).json({ message: "Tarefa não encontrada" }); // se a tarefa não for encontrada, retorna um erro 404
    }
    tasks.splice(taskExists, 1); // remove a tarefa do array
    res.status(204).send(); // retorna status 204 (No Content) indicando sucesso na exclusão
}

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
}