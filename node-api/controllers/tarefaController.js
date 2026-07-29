// controlador para lidar com as tarefas relacionadas ao CRUD
//array de tarefas

let tarefas = [];

//função para listar todas as tarefas
const listarTarefas = (req, res) => {
    res.json(tarefas)
}

const listarTarefasById = (req, res) => {
    const {id} = req.params //pega o id da tarefa
    const index = tarefas.findIndex(tarefa => tarefa.id === parseInt(id)) // encontra a tarefa
    if(index !== -1) {
        res.json(tarefas[index])
    } else {
        res.status(404).json({message: 'Tarefa não encontrada'})
    }
}

// função para criar uma tarefa
const criarTarefa = (req, res) => {
    const {descricao} = req.body //pega o corpo da requisição
    const novaTarefa = {
        id: tarefas.length + 1, 
        descricao
    } // cria um objeto representando a tarefa
    tarefas.push(novaTarefa) // adiciona a tarefa ao array
    res.status(201).json(novaTarefa) // retorna a tarefa criada
}

// função para atualizar uma tarefa
const atualizarTarefa = (req, res) => {
    const {id} = req.params //pega o id da tarefa
    const {descricao} = req.body //pega o corpo da requisição
    const index = tarefas.findIndex(tarefa => tarefa.id === parseInt(id)) // encontra o índice da tarefa
    if(index !== -1) {
        tarefas[index].descricao = descricao // atualiza a descrição da tarefa
        res.json(tarefas[index])
    } else {
        res.status(404).json({message: 'Tarefa não encontrada'})
    }
}

// função para deletar uma tarefa
const excluirTarefa = (req, res) =>{
    const {id} = req.params //pega o id da tarefa
    const index = tarefas.findIndex(tarefa => tarefa.id === parseInt(id)) // encontra o índice da tarefa
    if(index !== -1) {
        tarefas.splice(index, 1)
        res.status(204).send({message: 'Tarefa deletada com sucesso'})
    } else {
        res.status(404).json({message: 'Tarefa não encontrada'})
    }
}

module.exports = {
    listarTarefas,
    listarTarefasById,
    criarTarefa,
    atualizarTarefa,
    excluirTarefa
}


// c => create -> criarTarefa  
// r => read -> listarTarefas
// u => update -> atualizarTarefa
// d => delete -> excluirTarefa