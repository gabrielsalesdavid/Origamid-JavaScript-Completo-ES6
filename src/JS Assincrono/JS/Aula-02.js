// Aula 02: Promises

const promessa = new Promise(function (resolve, reject) {
    let condicao = true;
    if (condicao) {
        resolve();
    } else {
        reject();
    }
    setTimeout(() => {
        resolve({ nome: 'Gabriel', idade: 34 });
    }, 1000);
});

promessa.then(function (resolucao) {
    console.log(resolucao);
});

promessa.then(resolucao => {
    console.log(resolucao);
    return 'Etapa 2';
}).then(resolucao => {
    console.log(resolucao);
    return 'Etapa 3';
}).then(r => r + 4).then(r => {
    console.log(r);
}).catch(reject => {
    console.log(reject);
}).finally((teste) => {
    console.log(teste);
});

const login = new Promise(resolve => {
    setTimeout(() => {
        resolve('Login Efetuado');
    }, 1000);
});

const dados = new Promise(resolve => {
    setTimeout(() => {
        resolve('Dados Carregados');
    }, 1500);
});

const tudoCarregado = Promise.all([login, dados]);
const tudoCarregado01 = Promise.race([login, dados]);

tudoCarregado.then(respostas => {
    console.log(respostas);
});

