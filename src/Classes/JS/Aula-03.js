// Aula 03: Extends

class Veiculo {
    constructor(rodas) {
        this.rodas = rodas;
    }
    acelerar() {
        console.log('Acelerou!');
    }
}

class Moto extends Veiculo {
    empinar() {
        super.acelerar();
        super(rodas);
        console.log(`Empinou com ${this.rodas} rodas`);
    }
}

const honda = new Moto(2);
honda.empinar();