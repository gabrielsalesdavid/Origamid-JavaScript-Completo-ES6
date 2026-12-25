// Aula 04: JSON

fetch('src\JS Assincrono\JSON\Aula-01.json')
    .then(r => r.json())
    .then(json => {
        json.foreach(materia => {
            console.log(json[0].aula);
        })
    });

const textoJSON = '{"id": 1, "titulo": "Javascript", "tempo": "25"}';
const textoOBJ = JSON.parse(textoJSON);

const enderecoOBJ = {
    cidade: "Rio de Janeiro",
    rua: "Ali Perto",
    pais: "Brasil",
    numero: 50
}

localStorage.enderecoOBJ = JSON.stringify(enderecoOBJ);

const enderecoJSON = JSON.stringify(enderecoOBJ);

const enderecoJSONLocal = JSON.stringify(localStorage.enderecoOBJ);

localStorage.config = JSON.stringify(enderecoJSON);
console.log(JSON.parse(localStorage.config));