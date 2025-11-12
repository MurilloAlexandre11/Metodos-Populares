const nomes = ["Johnny", "Gyro", "Diego", "Valentine"];

const nomesJuntos = nomes.reduce(function(acumulador, nome) {
  return acumulador + " " + nome;
});

console.log("Todos os nomes juntos:", nomesJuntos);

const numeros = [7, 44, 8, 11];

const soma = numeros.reduce(function(acumulador, numero) {
  return acumulador + numero;
}, 0);

console.log("Soma dos números:", soma);

