const axios = require('axios');
const URL_BASE = 'http://localhost:3000/api';

//obter tarefas
async function obterTarefas() {
    try {
        const response = await axios.get(`${URL_BASE}/tarefas`);
        console.log('Tarefas obtidas com sucesso:', response.data);
        return response.data;
    } catch (error){
        console.error('Erro ao obter tarefas:', error.message);
    }
}

//criar tarefa
async function criarTarefa(descricao) {
    try {
        const response = await axios.post(`${URL_BASE}/tarefas`, {descricao})
        console.log('Tarefa criada com sucesso:', response.data);
        return response.data;
    } catch (error){
        console.error('Erro ao criar tarefa:', error.message);
    }
}

//atualizar tarefa
async function atualizarTarefa(id, descricao) {
    try {
        const response = await axios.put(`${URL_BASE}/tarefas/${id}`, {descricao})
        console.log('Tarefa atualizada com sucesso:', response.data);
        return response.data
    } catch (error) {
        console.error('Erro ao atualizar tarefa:', error.message);
    }
}

//excluir tarefa
async function excluirTarefa(id) {
    try {
        const response = await axios.delete(`${URL_BASE}/tarefas/${id}`)
        console.log('Tarefa excluida com sucesso:', response.data);
        return response.data;
    } catch (error) {
        console.error('Erro ao excluir tarefa:', error.message);
    }
}

module.exports = {
    obterTarefas,
    criarTarefa,
    atualizarTarefa,
    excluirTarefa
}