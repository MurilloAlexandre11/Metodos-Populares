
const frutas = ["cereja", "melancia", "melão", "manga", "maçã", "pera"];

const primeiraMaca = frutas.find(function(fruta) {
  return fruta === "maçã";
});

console.log("Primeira maçã encontrada:", primeiraMaca);


const nomes = ["Denji", "Pochita", "Aki", "Beam", "Makima"];

const nomeLongo = nomes.find(function(nome) {
  return nome.length > 5;
});

console.log("Primeiro nome com mais de 5 letras:", nomeLongo);
