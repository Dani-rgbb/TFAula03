// ===============================================
// Trabalho Final - Aula 03
// Conceitos de Tipos de Referência em JavaScript
// ===============================================

// Criação do objeto principal
const pessoa = {
    nome: "Ana",
    idade: 28,
    ativo: true,
    hobbies: ["leitura", "corrida", "fotografia"]
};

console.log("Objeto inicial:");
console.log(pessoa);
console.log("----------------------------------");

// Iteração nas propriedades do objeto com for...in
console.log("Iterando propriedades do objeto (for...in):");
for (let prop in pessoa) {
    console.log(`${prop}: ${pessoa[prop]}`);
}
console.log("----------------------------------");

// Iteração nos itens do array interno com for...of
console.log("Iterando hobbies (for...of):");
for (let hobby of pessoa.hobbies) {
    console.log(hobby);
}
console.log("----------------------------------");

// Comparação entre tipos de referência
const pessoa2 = pessoa; // cópia por referência

console.log("Comparação entre objetos por referência:");
console.log("pessoa === pessoa2 ?", pessoa === pessoa2); // true
console.log("----------------------------------");

// Exemplo de cópia por referência
console.log("Alterando pessoa2.nome = 'Maria'...");
pessoa2.nome = "Maria";

console.log("pessoa.nome:", pessoa.nome); // também muda
console.log("pessoa2.nome:", pessoa2.nome);
console.log("Isso acontece porque ambos apontam para o mesmo endereço na memória.");
console.log("----------------------------------");

// Exemplo de cópia com spread operator
const pessoaCopia = { ...pessoa };

console.log("Cópia com spread operator:");
console.log("pessoa === pessoaCopia ?", pessoa === pessoaCopia); // false
console.log("pessoaCopia:", pessoaCopia);
console.log("----------------------------------");

// Transformação do objeto em JSON
const pessoaJSON = JSON.stringify(pessoa);

console.log("Objeto transformado em JSON:");
console.log(pessoaJSON);
console.log("----------------------------------");

// Demonstração de que o JSON é uma string
console.log("Tipo do JSON:", typeof pessoaJSON);