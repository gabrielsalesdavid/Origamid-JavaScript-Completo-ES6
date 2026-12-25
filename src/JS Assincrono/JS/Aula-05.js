// Aula 05: API e HTTP

fetch('https://pokeapi.co/api/v2/pokemon/')
.then(r => r.json())
.then(pokemon => {
    console.log(pokemon);
});


// https://cors-anywhere.herokuapp.com/
const url = 'https://jsonplaceholder.typicode.com/post/';
const options = {
    method: 'POST',
    headers: {
        "Content-Type": "aplication/json; charset=utf-8",
    },
    body: '"aula": "JavaScript"'
}

fetch(url, options)
.then(response => response.json())
.then(json => {
    console.log(json);
    console.log(response.header.foreach(console.log));
});

const div = document.createElement('div');

fetch(url)
.then(r => r.text())
.then(r => {
    div.innerHTML = r;
    console.log(div);
});

