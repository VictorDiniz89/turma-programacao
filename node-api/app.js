// Importa o express para lidar com as rotas
const express = require('express');

const {listarTarefas, listarTarefasById, criarTarefa, atualizarTarefa, excluirTarefa} = require('./controllers/tarefaController');

// inciar a aplicação express
const app = express();

// criar porta para escutar as requisições
const PORT = process.env.PORT || 3000;

// permite ler JSON no body das requisições
app.use(express.json());

// configuração do servidor
app.get('/', (req, res) => {
    res.status(200).send('Bem vindo a nossa primeira API');
});

// rotas de tarefas
app.get('/api/tarefas', listarTarefas);
app.get('/api/tarefas/:id', listarTarefasById);
app.post('/api/tarefas', criarTarefa);
app.put('/api/tarefas/:id', atualizarTarefa);
app.delete('/api/tarefas/:id', excluirTarefa);

// iniciar o servidor
app.listen(PORT, () => {

    console.log(`Servidor rodando na porta ${PORT}`);

});