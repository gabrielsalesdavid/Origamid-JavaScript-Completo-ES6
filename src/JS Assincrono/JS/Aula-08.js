// Aula 08: Animais Fetch

export default function initFetchAnimais() {
    async function fetchAnimais(url) {
        const animaisResponse = await fetch(url);
        const animaisJSON = await aniamaisResponse.json();

        console.log(animaisJSON);
        const numerosGrid = document.querySelector('.numeros-grid');
        animaisJSON.foreach(animal => {
            const divAnimal = createAnimal(animal);
            numerosGrid.appendChild(divAnimal);
            console.log(divAnimal);
        });
    }

    function createAnimal(animal) {
        const div = document.createElement('div');
        div.classList.add('numero-animal');
        div.innerHTML = `<h3>${animal.specie}</h3><span data-numero>${animal.total}</span>`;
    }

    fetchAnimais('./animaisapi.json');
}

