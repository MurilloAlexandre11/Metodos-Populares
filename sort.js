const numeros = [5, 10, 11, 8, 44, 9];

numeros.sort(function(a, b) {
  return a - b; 
});

console.log("Números em ordem crescente:", numeros);

const nomes = ["Yuta", "Maki", "Itadori", "Gojo"];

nomes.sort();

console.log("Nomes em ordem alfabética:", nomes);
