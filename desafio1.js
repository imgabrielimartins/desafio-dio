// desafio classificador de nível de herói

// o que deve ser utilizado
// variáveis
// operadores
// laços de repetição
// estrututas de decisões

// objetivo

// crie uma variavel para armazenar o nome e a quantidade de experiência (xp) do heroi, depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:

// se o xp for menor que 1.000 = ferro
// se o xp for entre 1.001 e 2.000 = bronze
// se o xp for entre 2.001 e 5.000 = prata
// se o xp for entre 6.001 e 7.000 = ouro
// se o xp for entre 7.001 e 8.000 = platina 
// se o xp for entre 8.001 e 9.000 = ascendente
// se o xp for entre 9.001 e 10.000 = imortal
// se o xp for maior ou igual que 10.001 = radiante

//saida
// "o heroi <nome do heroi> possui <xp> de xp e é classificado como <nível do herói>"

let nomeHeroi = "Aragorn";
let xpHeroi = 8500;
let nivelHeroi = "";

if (xpHeroi <= 1000) {
    nivelHeroi = "ferro";
}
else if (xpHeroi >= 1001 && xpHeroi <= 2000) {
    nivelHeroi = "bronze";
}
else if (xpHeroi >= 2001 && xpHeroi <= 5000) {
    nivelHeroi = "prata";
}
else if (xpHeroi >= 6001 && xpHeroi <= 7000) {
    nivelHeroi = "ouro";
}
else if (xpHeroi >= 7001 && xpHeroi <= 8000) {
    nivelHeroi = "platina";
}  
else if (xpHeroi >= 8001 && xpHeroi <= 9000) {
    nivelHeroi = "ascendente";
}
else if (xpHeroi >= 9001 && xpHeroi <= 10000) {
    nivelHeroi = "imortal";
}
else {
    nivelHeroi = "radiante";
} 

console.log('O herói ${nomeHeroi} possui ${xpHeroi} de xp e é classificado como ${nivelHeroi}.');