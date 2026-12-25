// Aula 03: Fetch API

fetch('https://api.example.com/data').then(function (response) {
    console.log(response);
    return response.text();
}).then(function (corpo) {
    console.log(corpo);
});

fetch('https://viacep.com.br/ws/01001000/json/')
    .then(response => response.json())
    .then(cep => {
        console.log(cep.bairro, cep.logradouro, cep.uf);
    });

const styleElement = document.createElement('style');
fetch('style.css')
    .then(response => response.text())
    .then(style => {
        styleElement.innerHTML = style;
        document.body.appendChild(styleElement);
    });

const div = document.createElement('div');
fetch('./sobre.html')
    .then(response => response.text())
    .then(htmlBody => {
        div.innerHTML = htmlBody;
        const titulo = div.querySelector('h1');
        document.querySelector('h').innerText = titulo.innerText;
    });

const divBlob = document.createElement('div');
fetch('./imagem.png')
    .then(response => response.blob())
    .then(imgBlob => {
        const blobUrl = URL.createObjectURL(imgBlob);
        console.log(blobUrl);
    });

const divClone = document.createElement('div');
fetch('https://viacep.com.br/ws/01001000/json/')
    .then(response => {
        const cloneResponse = response.clone();
        response.json().then(json => {
            console.log(json);
        });
        cloneResponse.text().then(text => {
            console.log(text);
        });
    });

const divHeaders = document.createElement('div');
fetch('https://viacep.com.br/ws/01001000/json/')
    .then(response => {
        response.headers.forEach(console.log);
    });

const divStatus = document.createElement('div');
fetch('https://viacep.com.br/ws/01001000/json/')
    .then(response => {
        console.log(response.status, response.ok);
        if (response.status === 404) {
            console.log('Página não encontrada!');
        }
    });

const divUrl = documentcreateElement('div');
fetch('https://viacep.com.br/ws/01001000/json/')
.then(response => {
    console.log(response.type, response.url);
});

const inputCep = document.getElementById('cep');
const btnCep = document.getElementById('#buscaCep');
const cepResult = document.querySelector('.resultadoCep');

btnCep.addEventListener('click', handleClick);
function handleClick(event) {
    event.preventDefault();
    const cep = inputCep.value;
    buscaCep(cep);
}

function buscaCep(cep) {
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(response => response.text())
    .then(body => {
        cepResult.innerText = body;
    });
}

const btcDisplay = document.querySelector('.btc');

function fetchBtc() {
    fetch('https://blockchain.info/ticker')
    .then(response => response.json())
    .then(btcJson => {
        btcDisplay.innerText = `R$ ${btcJson.BRL.buy}`.replace('.', ',');
    });
}

setInterval(fetchBtc, 30000);

function apiPiada() {
    fetch('https://api.chucknorris.io/jokes/random')
    .then(r => r.json())
    .then(piada => {
        console.log(piada.value);
    });
}

setInterval(apiPiada, 2000);