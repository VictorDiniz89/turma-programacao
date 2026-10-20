// Ordem do event loop: código síncrono -> Promises (microtarefas) -> setTimeout (timers)

console.log("1. Início");

setTimeout(() => {
  console.log("6. Timeout de 0ms");
}, 0);

setTimeout(() => {
  console.log("8. Timeout de 1000ms");
}, 1000);

Promise.resolve().then(() => {
  console.log("4. Promise resolvida");
});

function somar(a, b) {
  return a + b;
}

console.log("2. Soma:", somar(2, 3));

async function buscarDados() {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  console.log("7. Dados carregados depois de 500ms");
}

buscarDados();

Promise.resolve().then(() => console.log("5. Segunda Promise"));

console.log("3. Fim do código síncrono");
