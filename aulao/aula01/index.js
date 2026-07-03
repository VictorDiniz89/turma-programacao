// criar um array de objetos com o nome de usuarios pelo menos 5 usuarios
// [id, nome, email, senha, cpf, score]
// score é um numero aleatorio entre 0 e 100
// se é menor de idade, emprestimo negado
// score menor que 50, emprestimo negado
//score menor que 70, emprestimo em analise
// score menor que 85, emprestimo aprovado

const carro = [
    {
        marca: "Ford",
        modelo: "Fiesta",
        ano: 2020,
        cor: "Azul",
        velocidade: 300,
        motor: "v4",
    },
    {
        marca: "Chevrolet",
        modelo: "Onix",
        ano: 2021,
        cor: "Prata",
        velocidade: 220,
        motor: "v8",
    }

]

const verificaVelocidade = (veloz) => {
    for(let i = 0; i < carro.length; i++){
        if(carro[i].velocidade >= veloz){
            console.log(carro[i].marca + " " + carro[i].modelo + " esse carro corre demais")
        } else {
            console.log(carro[i].marca + " " + carro[i].modelo + " esse carro não corre tanto aasim")
        }
    }
}

verificaVelocidade(300)