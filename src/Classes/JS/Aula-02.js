// Aula 02: Get e Set

const button = {
    get element() {
        return this._element;
    },
    set element(tipo) {
        this._element = document.createElement(tipo);
    }
}

button.element = 'button';
button.element;

const matematica = {
    get PI() {
        return 3.14;
    }
}

matematica.PI;
matematica.PI = 20;

const frutas = {
    lista: [],
    set nova(fruta) {
        this.lista.push(fruta);
    }
}

frutas.nova = 'Banana';
frutas.nova = 'Morango';
frutas.lista;

class ButtonGet {
    constructor(text, color) {
        this.text = text;
        this.color = color;
    }
    get element() {
        const buttonElement = document.createElement('button');
        buttonElement.innerText = this.text;
        buttonElement.style.color = this.color;
        return buttonElement;
    }
}

const blueButton = new ButtonGet('comprar', 'blue')
blueButton.element;

class ButtonSet {
    constructor(text) {
        this.text = text;
    }
    get element() {
        const elementType = this._elementType || 'button';
        const buttonElement = document.createElement(elementType);
        buttonElement.innerText = this.text;
        return buttonElement;
    }
    set element(type) {
        this._elementType = type;
    }
}