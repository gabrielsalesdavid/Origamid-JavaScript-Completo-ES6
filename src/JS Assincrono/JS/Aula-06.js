// Aula 06: Async Await

async function puxarDados() {
    const dadosResponse = await fetch('src\JS Assincrono\JSON\Aula-01.json');
    const dadosJSON = await dadosResponse.json();

    document.body.innerText = dadosJSON.titulo;
}

puxarDados();

function iniciarFetch() {
    fetch('src\JS Assincrono\JSON\Aula-01.json')
    .then(dadosResponse => dadosResponse.json())
    .then(dadosJSON => {
        document.body.innerText = dadosJSON.titulo;
    });
}

iniciarFetch();

async function iniciarAsync() {
    const dadosResponse = await fetch('src\JS Assincrono\JSON\Aula-01.json');
    const dadosJSON = await dadosResponse.json();
    document.body.innerText = dadosJSON.titulo;
}

iniciarAsync();

async function puxarDados() {
    try {
        const dadosResponse = await fetch('src\JS Assincrono\JSON\Aula-01.json');
        const dadosJSON = await dadosResponse.json();
        document.body.innerText = dadosJSON.titulo;
    } catch(erro) {
        console.log(erro);
    }
}

puxarDados();

async function inicairAsyn() {
    const dadosResponse = fetch('src\JS Assincrono\JSON\Aula-01.json');
    const clientesResponse = fetch('src\JS Assincrono\JSON\Aula-01.json');

    const dadosJSON = await (await dadosResponse).json();
    const clientesJSON = await (await clientesResponse).json();
}

inicairAsyn();

async function asyncSemPromise() {
    await setTimeout(() => console.log('Depois de 1s'), 1000);
    console.log('Acabou');
}

asyncSemPromise();

async function iniciarAsyncPromise() {
    await new Promise(resolve => {
        setTimeout(() => resolve(), 1000)
    });
    console.log('Depois de 1s');
}

iniciarAsyncPromise();