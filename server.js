// inicia o servidor
const app = require("./app") // importa o app do arquivo app.js

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000")
}) // isso inicia o servidor na porta 3000 e exibe uma mensagem no console quando o servidor estiver rodando