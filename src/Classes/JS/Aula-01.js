// Aula 01: Classes

function Button(text, background) {
    this.text = text;
    this.background = background;
}

Button.prototype.element = function () {
    const buttonElement = document.createElement('button');
    buttonElement.innerText = this.text;
    buttonElement.style.background = this.background;
    return buttonElement;
}

const blueButton = new Button('Comprar', 'Blue');

class Button01 {
    constructor(text, background) {
        this.text = text;
        this.background = background;
    }
    element() {
        const buttonElement = document.createElement('button');
        buttonElement.innerText = this.text;
        buttonElement.style.background = this.background;
        return buttonElement;
    }
}

class Button02 {
    constructor(propriedade) {
        this.propriedade = propriedade;
    }
    method01() { }
    method02() { }
}

function Button(propriedade) {
    this.propriedade = propriedade;
}

Button.prototype.method01 = function () { }
Button.prototype.method02 = function () { }

class Button03 {
    constructor(text, background, color) {
        this.text = text;
        this.background = background;
        this.color = color;
    }
}

const blueButton01 = new Button03('clique', 'blue', 'white');

class Button04 {
    constructor(text) {
        this.text = text;
        return this.element();
    }
    element() {
        document.createElement('button').innerText = this.text;
    }
}

const btn = new Button04('clique');

class Button05 {
    constructor(text) {
        this.text = text;
    }
    element() {
        const buttonElement = document.createElement('button');
        buttonElement.innerText = this.text;
        return buttonElement;
    }
    appendElementTo(target) {
        const targetElement = document.querySelector(target);
        targetElement.appendChild(this.element());
    }
}

const blueButton03 = new Button05('clique');
blueButton03.appendElementTo('body');

class  Button06 {
    constructor(options) {
        this.options = options;
    }
}

const blueOptions = {
    backgroundColor: 'blue',
    color: 'white',
    text: 'clique',
    borderRadius: '4px'
}

const blueButton04 = new Button06(blueOptions);
blueButton04.options;

class Button07 {
    constructor(text) {
        this.text = text;
    }
    static create(background) {
        const elementButton = document.createElement('button');
        elementButton.style.background = background;
        elementButton.innerText = 'clique';
        return elementButton;
    }
}

const blueButton05 = Button07.create('blue');

class Button08 {
    constructor(text, background) {
        this.text = text;
        this.background = background;
    }
    element() {
        const elementButton = document.createElement('button');
        elementButton.innerText = this.text;
        elementButton.style.background = this.background;
        return elementButton;
    }
    static createBlue(text) {
        return new Button08(text, 'blue');
    }
}