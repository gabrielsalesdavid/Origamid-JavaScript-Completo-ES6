# Fundamentos do JavaScript

Este documento reúne os conceitos fundamentais estudados em `src/JS Para Iniciantes/` e `src/Tabela Verdade/`.

## Introdução

JavaScript é uma linguagem interpretada pelo navegador e por outros ambientes de execução. Seus principais usos neste projeto são:

- armazenar e manipular dados;
- realizar cálculos e comparações;
- controlar o fluxo de execução;
- responder a ações do usuário;
- consultar e alterar elementos da página.

## Variáveis

Variáveis armazenam valores para serem usados ou modificados durante a execução.

| Palavra-chave | Reatribuição | Escopo |
|---|---:|---|
| `var` | Permitida | Função |
| `let` | Permitida | Bloco |
| `const` | Não permitida | Bloco |

```js
var nome = "João";
let idade = 25;
const cidade = "São Paulo";
```

`var` é o formato mais antigo. Em código moderno, `let` é utilizado para valores que mudam e `const` para valores que não precisam ser reatribuídos.

## Tipos de dados

Os exercícios trabalham com os seguintes tipos:

- **String:** texto, por exemplo `"JavaScript"`;
- **Number:** número inteiro ou decimal, por exemplo `25` ou `3.14`;
- **Boolean:** `true` ou `false`;
- **Object:** coleção de pares chave/valor;
- **Array:** coleção ordenada de valores;
- **Function:** bloco reutilizável de instruções;
- **Undefined:** valor inexistente ou não definido;
- **Null:** ausência intencional de valor.

```js
const mensagem = "Olá";
const quantidade = 5;
const ativo = true;
const frutas = ["Maçã", "Banana"];
const pessoa = { nome: "Maria", idade: 30 };
```

Template strings permitem combinar texto e expressões:

```js
console.log(`Meu nome é ${pessoa.nome}.`);
```

## Operadores

### Operadores aritméticos

| Operador | Uso |
|---|---|
| `+` | Soma ou concatenação |
| `-` | Subtração |
| `*` | Multiplicação |
| `/` | Divisão |
| `%` | Resto da divisão |

### Operadores de comparação

| Operador | Significado |
|---|---|
| `>` | Maior que |
| `<` | Menor que |
| `>=` | Maior ou igual |
| `<=` | Menor ou igual |
| `===` | Estritamente igual |
| `!==` | Estritamente diferente |

O uso de `===` e `!==` evita comparações implícitas entre tipos diferentes.

### Operadores de incremento e decremento

```js
let idade = 20;
++idade; // incrementa antes de retornar o valor
idade++; // incrementa depois de retornar o valor
--idade;
idade--;
```

## Operadores booleanos

Os exercícios da tabela verdade demonstram a combinação de valores `true` e `false`.

### AND (`&&`)

O resultado só é `true` quando todas as condições forem verdadeiras.

| A | B | A && B |
|---|---|---|
| true | true | true |
| true | false | false |
| false | true | false |
| false | false | false |

### OR (`||`)

O resultado é `true` quando pelo menos uma condição for verdadeira.

| A | B | A \|\| B |
|---|---|---|
| true | true | true |
| true | false | true |
| false | true | true |
| false | false | false |

### NOT (`!`)

O operador NOT inverte o resultado.

| A | !A |
|---|---|
| true | false |
| false | true |

```js
!(true && false); // true
!(true || false); // false
```

![Operadores booleanos](../img/tabela-verdade.svg)

## Condicionais

Condicionais determinam quais instruções serão executadas.

```js
const idade = 20;

if (idade >= 18) {
  console.log("Maior de idade");
} else {
  console.log("Menor de idade");
}
```

O operador ternário reduz uma decisão entre dois valores a uma única expressão:

```js
const resultado = idade >= 18 ? "Maior de idade" : "Menor de idade";
```

## Loops

Loops executam repetidamente uma sequência enquanto uma condição continuar válida.

```js
for (let contador = 1; contador <= 5; contador++) {
  console.log(contador);
}
```

Os arrays também podem ser percorridos por métodos como `forEach`, `map` e `filter`.

```js
const frutas = ["Maçã", "Banana", "Laranja"];

frutas.forEach((fruta) => {
  console.log(fruta);
});
```

## Funções

Uma função agrupa instruções reutilizáveis. Pode receber parâmetros e retornar um valor.

```js
function soma(a, b) {
  return a + b;
}

const resultado = soma(5, 3);
```

Funções podem ser usadas como callbacks para responder a eventos ou processar itens de arrays.

```js
const dobro = (numero) => numero * 2;
```

## Objetos

Objetos representam entidades por meio de pares chave/valor.

```js
const pessoa = {
  nome: "Gabriel",
  idade: 34,
  saudacao() {
    return `Olá, meu nome é ${this.nome}`;
  }
};
```

A propriedade `this` representa o contexto atual do objeto onde ela é utilizada.

## Arrays

Arrays armazenam uma coleção ordenada de valores.

| Método | Finalidade |
|---|---|
| `forEach` | Executar uma ação para cada item |
| `map` | Criar um novo array transformado |
| `filter` | Criar um novo array com itens que passam em uma condição |
| `find` | Encontrar o primeiro item correspondente |
| `includes` | Verificar se o valor existe no array |

```js
const numeros = [1, 2, 3, 4];
const pares = numeros.filter((numero) => numero % 2 === 0);
```

## ES Modules

O módulo de Efeitos no DOM introduz a divisão do código em arquivos independentes.

```js
// configuracao.js
export const ano = 2018;
export default function mostrarAno() {
  return ano;
}
```

```js
import mostrarAno, { ano } from "./configuracao.js";
```

- `export` torna valores ou funções disponíveis fora do módulo;
- `export default` define uma exportação principal;
- `import` carrega a exportação em outro arquivo;
- `import * as config` agrupa todas as exportações em um objeto.

## Temporizadores

`setTimeout` executa uma função depois de um intervalo. `setInterval` repete a função até ser interrompido por `clearInterval`.

```js
const timer = setInterval(() => {
  console.log("Executando");
}, 1000);

clearInterval(timer);
```

Os callbacks executados por temporizadores não devem depender do contexto implícito de `this`; arrow functions preservam o contexto do ponto em que foram criadas.

## Forms e validação

Os controles de formulário podem ser observados pelos eventos `keyup` e `change`. A interface de validação do navegador fornece métodos como `checkValidity`, `validationMessage` e `setCustomValidity`.

```js
if (!campo.checkValidity()) {
  campo.setCustomValidity("Preencha o campo corretamente.");
}
```

## Datas

O objeto `Date` representa uma data e oferece métodos para obter ou alterar seus componentes.

```js
const agora = new Date();
agora.getDate();
agora.getDay();
agora.getMonth();
agora.getFullYear();
agora.getHours();
```

O resultado de `getDay()` representa os dias da semana de domingo (`0`) a sábado (`6`).

## LocalStorage

`localStorage` permite persistir pares chave/valor no navegador para serem reutilizados em visitas posteriores.

```js
localStorage.setItem("cor", "azul");
const cor = localStorage.getItem("cor");
localStorage.removeItem("cor");
```

## Ciclo de execução assíncrona

JavaScript executa instruções síncronas imediatamente e encaminha operações assíncronas para o ambiente de execução. O resultado volta por callbacks, Promises ou `async/await`.

```js
console.log("1");

setTimeout(() => console.log("3"), 100);

console.log("2");
```

A saída pode ser `1`, `2` e depois `3`: o temporizador não bloqueia o restante do programa.

### Promise

Uma Promise representa uma operação que poderá ser resolvida ou rejeitada.

```js
const promessa = new Promise((resolve, reject) => {
  const sucesso = true;
  sucesso ? resolve("Concluído") : reject("Falhou");
});

promessa
  .then(resultado => console.log(resultado))
  .catch(erro => console.error(erro))
  .finally(() => console.log("Finalizado"));
```

- `resolve()` completa a operação;
- `reject()` informa uma falha;
- `then()` recebe o resultado;
- `catch()` trata o erro;
- `finally()` executa independentemente do resultado.

### Fetch e async/await

`fetch` inicia uma requisição HTTP e retorna uma Promise. `async/await` torna a leitura sequencial mais fácil.

```js
async function buscarCEP(cep) {
  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if (!resposta.ok) throw new Error("CEP não encontrado");

    const dados = await resposta.json();
    return dados;
  } catch (erro) {
    console.error(erro);
  }
}
```

As respostas HTTP precisam ser convertidas para JSON ou texto. `ok` indica sucesso geral da resposta; `status` fornece o código HTTP específico.

![Fluxo assíncrono](../img/javascript-assincrono.svg)

## Escopo

Escopo define em quais partes do código uma variável pode ser acessada.

```js
const nome = "João";

function mostrarNome() {
  const sobrenome = "Silva";
  console.log(nome, sobrenome);
}

mostrarNome();
```

- Variáveis `let` e `const` pertencem ao bloco em que foram declaradas.
- `var` pertence ao escopo da função em que foi declarada.
- Variáveis locais não podem ser utilizadas fora da função ou do bloco.

## Truthy e falsy

Além de `true` e `false`, JavaScript considera alguns valores falsos em condições:

- `false`;
- `0`;
- `""`;
- `null`;
- `undefined`;
- `NaN`.

Os demais valores são considerados verdadeiros.

![Fluxo dos fundamentos](../img/fundamentos-fluxo.svg)

## Índice das aulas

| Aula | Conteúdo |
|---|---|
| 01 | Introdução ao JavaScript |
| 02 | Variáveis e tipos de dados |
| 03 | Operadores e expressões |
| 04 | Operadores lógicos e incremento/decremento |
| 05 | Condicionais e operador ternário |
| 06 | Booleanos, condicionais e loop `for` |
| 07 | Funções |
| 08 | Objetos |
| 09 | Tudo é objeto |
| 10 | Arrays e loops |
| 11 | Atribuição e ternário |
| 12 | Escopo de variáveis |
