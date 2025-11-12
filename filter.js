const idades = [12, 25, 27, 10, 19];

const maioresde18anos = idades.filter(function(idade) {
    return idade > 18;
});

console.log("Maiores de 18 anos:", maioresde18anos);




const nomes = ["Alexandre", "Kaue", "Bryan", "Charles Emanoel", "Luiz Guilherme", "Arthur"];

const nomesComA = nomes.filter(function(nome) {
  return nome[0] === "A";
});

console.log("Nomes que começam com A:", nomesComA);

