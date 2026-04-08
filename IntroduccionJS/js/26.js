//this
const reservacion = {
    nombre: "Santi",
    apelldio: "vasquez",
    total: 5000,
    pagado: false,
    informacion: function() {
        console.log(`el cliente ${this.nombre} reservo y su cantidad a pagar es: ${this.total}`);
    }
}

const reservacion2 = {
    nombre: "Jugger",
    apelldio: "si",
    total: 5000,
    pagado: false,
    informacion: function() {
        console.log(`el cliente ${this.nombre} reservo y su cantidad a pagar es: ${this.total}`);
    }
}



reservacion.informacion();
reservacion2.informacion();




