//array methods

const meses = ["enero", "febrero", "marzo","abril", "mayo"];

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

//forEach
meses.forEach(function(mes) {
        if(mes=="junio"){
            console.log("marzo si existe")
        }
});


//includes

let resultado = meses.includes("marzo");
console.log(resultado)

//some ideal para arreglo de objetos
resultado = carrito.some(function(producto){
    return producto.Nombre == "celular"
})

//reduce
resultado = carrito.reduce(function(total,producto){
    return total + producto.precio
}, 0);

//filter
resultado = carrito.filter(function(producto) {
    return producto.precio > 400
});

resultado = carrito.filter(function(producto) {
    return producto.Nombre !== "celular"
});

console.log(resultado)
