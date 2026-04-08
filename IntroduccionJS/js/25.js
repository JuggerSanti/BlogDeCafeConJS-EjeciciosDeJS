const carrito = [
    {Nombre : "monitor 20 pulgadas", precio: 500},
    {Nombre : "tv 50 pulgadas", precio: 700},
    {Nombre : "tablet", precio: 300},
    {Nombre : "audifonos", precio: 200},
    {Nombre : "teclado", precio: 50},
    {Nombre : "celular", precio: 400},
    {Nombre : "bocinas", precio: 300},
    {Nombre : "laptop", precio: 800},
];

//forEach ---para mandarlos a la consola o mostrarlos
carrito.forEach( producto => console.log(producto.Nombre));

//map -----para crear un nuevo arreglo
const arreglo2 = carrito.map( producto => `${producto.Nombre} - ${producto.precio}`);

console.log(arreglo2);

