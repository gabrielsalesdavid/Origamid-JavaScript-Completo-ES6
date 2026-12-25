# <p align="center">JavaScript Completo ES6</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=222222" alt="JavaScript ES6+">
  <img src="https://img.shields.io/badge/HTML5-DOM-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-Estilos-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/Curso-Origamid-6f8cff?style=for-the-badge" alt="Origamid">
</p>

<p align="center">
  Repositório de estudos práticos do curso <strong>JavaScript Completo ES6</strong>, com exercícios por módulo, documentação explicativa e diagramas visuais.
</p>

---

## 🗺️ Mapa do conhecimento

| Módulo | Pasta | Principais assuntos | Guia |
|---|---|---|---|
| Fundamentos | [`src/JS Para Iniciantes/`](./src/JS%20Para%20Iniciantes/) | variáveis, tipos, operadores, condicionais, funções, objetos, arrays e escopo | [Abrir documentação](./Docs/Fundamentos/fundamentos.md) |
| DOM | [`src/DOM Para Iniciantes/`](./src/DOM%20Para%20Iniciantes/) | seleção, eventos, classes, travessia, tabs, accordion e scroll | [Abrir conceitos](./Docs/Conceitos/conceitos.md) |
| Objetos | [`src/Objetos/`](./src/Objetos/) | constructor, prototype, tipos nativos, String, Array, Function e Object | [Abrir conceitos](./Docs/Conceitos/conceitos.md#objetos-e-prototypes) |
| JavaScript assíncrono | [`src/JS Assincrono/`](./src/JS%20Assincrono/) | timers, Promises, Fetch, JSON, HTTP, async/await e History API | [Abrir conceitos](./Docs/Conceitos/conceitos.md#javascript-assincrono) |
| Efeitos no DOM | [`src/Efeitos no DOM/`](./src/Efeitos%20no%20DOM/) | dataset, modules, modal, tooltip, dropdown, timers, menu mobile, datas, forms e `localStorage` | [Abrir conceitos](./Docs/Conceitos/conceitos.md#efeitos-no-dom) |
| Tabela verdade | [`src/Tabela Verdade/`](./src/Tabela%20Verdade/) | operadores booleanos `&&`, `||` e `!` | [Abrir fundamentos](./Docs/Fundamentos/fundamentos.md#operadores-booleanos) |
| Classes | [`src/Classes/`](./src/Classes/) | introdução ao módulo de classes | Conteúdo em construção |

---

## 🎨 Diagramas de estudo

<p align="center">
  <img src="./Docs/img/fundamentos-fluxo.svg" alt="Fluxo dos fundamentos de JavaScript" width="900">
</p>

<p align="center">
  <img src="./Docs/img/dom-eventos.svg" alt="Árvore DOM e fluxo de eventos" width="900">
</p>

<p align="center">
  <img src="./Docs/img/objetos-prototype.svg" alt="Relacionamento entre constructor, prototype e instância" width="900">
</p>

<p align="center">
  <img src="./Docs/img/javascript-assincrono.svg" alt="Fluxo assíncrono com Promise, Fetch e async await" width="900">
</p>

<p align="center">
  <img src="./Docs/img/tabela-verdade.svg" alt="Representação visual dos operadores booleanos" width="900">
</p>

<p align="center">
  <img src="./Docs/img/classes-es6.svg" alt="Visão visual de classes ES6" width="900">
</p>

<p align="center">
  <img src="./Docs/img/efeitos-dom.svg" alt="Organização dos efeitos no DOM" width="900">
</p>

---

## 📚 Documentação detalhada

- [Fundamentos de JavaScript](./Docs/Fundamentos/fundamentos.md) — tipos, operadores, condição, loops, funções, objetos, arrays, escopo e persistência.
- [Conceitos de JavaScript no Navegador](./Docs/Conceitos/conceitos.md) — DOM, eventos, objetos, classes, módulos, assíncronismo e efeitos.

A documentação explica o **porquê** de cada conceito, mostra o **fluxo de execução**, apresenta exemplos **do problema à solução** e indica os arquivos relacionados no repositório.

---

## 🧭 Como estudar

1. Escolha um módulo no mapa de conhecimento.
2. Leia a seção correspondente na documentação.
3. Abra o HTML utilizado pelo exercício e confirme o caminho do `<script>`.
4. Execute o exemplo no navegador com uma extensão de servidor local ou pelo Live Server.
5. Use `F12` para acompanhar `console.log`, elementos no Inspector e requisições na aba Network.
6. Modifique um valor por vez e observe o efeito antes de continuar.

> Os exercícios são independentes e alguns códigos acompanham a evolução das aulas. Reutilize apenas após revisar caminhos, seletores, APIs e compatibilidade.

---

## 🌳 Estrutura do projeto

```text
.
├── README.md
├── Docs/
│   ├── Fundamentos/
│   │   └── fundamentos.md
│   ├── Conceitos/
│   │   └── conceitos.md
│   └── img/
│       ├── fundamentos-fluxo.svg
│       ├── dom-eventos.svg
│       ├── objetos-prototype.svg
│       ├── efeitos-dom.svg
│       ├── javascript-assincrono.svg
│       ├── tabela-verdade.svg
│       └── classes-es6.svg
└── src/
    ├── JS Para Iniciantes/
    ├── DOM Para Iniciantes/
    ├── Objetos/
    ├── JS Assincrono/
    ├── Efeitos no DOM/
    ├── Tabela Verdade/
    └── Classes/
```

## ✅ Progresso registrado

- [x] JavaScript para iniciantes
- [x] DOM para iniciantes
- [x] Objetos
- [x] Operadores booleanos
- [x] JavaScript assíncrono: aulas 01 a 09
- [x] Efeitos no DOM: aulas 01 a 13
- [ ] Classes: módulo iniciado

## ⚠️ Observações técnicas

Este repositório possui material didático em diferentes níveis de evolução. Alguns exemplos podem conter nomes históricos, erros de digitação ou recursos externos. Antes de transportar um trecho para produção, confira o código, o HTML correspondente, a resposta da API e as mensagens de erro no console.