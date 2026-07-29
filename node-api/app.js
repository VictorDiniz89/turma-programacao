// Importa o express para lidar com as rotas
const express = require('express');

// inciar a aplicação express
const app = express();

// criar porta para escutar as requisições
const PORT = process.env.PORT || 3000;

// configuração do servidor
app.get('/', (req, res) => {
     res.status(200).send(`Bem vindo a nossa primeira API`)
    
})

// iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})