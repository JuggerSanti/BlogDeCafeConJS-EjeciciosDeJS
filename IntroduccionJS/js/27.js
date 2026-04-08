//POO

const producto = {
    nombre: "tablet",
    precio: 500
}

// object cosntructor
//una clase es una forma en la que se podra almacenar la forma de los datos que tendra un objeto
function Producto(nombre, precio) { 
     this.nombre = nombre;
     this.precio = precio; 
}

function Cliente(nombre, apellido) { 
    this.nombre = nombre;
    this.precio = apellido; 
}


Producto.prototype.formatearCliente = function () {
    return `${this.nombre} tiene un precio de  $${this.apellido}`;
}

//crear funciones que solo se usan en un objeto especifico

Producto.prototype.formatearProducto = function () {
    return `${this.nombre} tiene un precio de  $${this.precio}`;
}

const Producto2 = new Producto("monitor curvo de 49" , 800);  
const Producto3 = new Producto("laptop" , 700);

console.log(Cliente)

function formatearProducto( producto) {
    return `${producto.nombre} tiene un precio de  $${producto.precio}`;
}

console.log(producto)
console.log(Producto2.formatearProducto()   );
console.log(Producto3.formatearProducto())  ;


