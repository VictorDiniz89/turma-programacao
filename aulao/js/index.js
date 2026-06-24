const visor = document.getElementById('visor')

const limpar = () => {
    visor.value = '0'
}

const apagar = () => {
    if(visor.value.length > 1) {
        visor.value = visor.value.slice(0, -1)
    } else {
        visor.value = '0'
    }
}

const adicionar = (valor) => {
    if(visor.value === '0' || visor.value === 'Erro') {
        visor.value = valor
    } else {
        visor.value += valor
    }
}

const calcular = () => {
    visor.value = eval(visor.value)
   
}

