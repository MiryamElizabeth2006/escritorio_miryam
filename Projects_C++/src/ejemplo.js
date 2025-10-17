let a;
let b = 2;
const c = 3;
var d = 4;

function ejemplo() {
    let e = 5;
    const f = 6;
    var g = 7;
    console.log(a, b, c, d, e, f, g);
}
ejemplo();

class MiClase {
    constructor() {
        this.a = 1;
        this.b = 2;
        this.c = 3;
    }

    metodo() {
        console.log(this.a, this.b, this.c);
    }
}
const instancia = new MiClase();
instancia.metodo();

export { a, b, c, d, ejemplo, MiClase };    
