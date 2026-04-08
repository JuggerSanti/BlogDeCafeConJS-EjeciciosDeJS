//arrow functions
const sumar2 = (num1, num2) => console.log( num1 + num2);
sumar2(4,2);

// const aprendiendo = () => //esta es la estructura bascica de un arrow function
const aprendiendo = tecnologia => console.log(`aprendiendo ${tecnologia}`)


aprendiendo("JavaScript")
//-------------------------------------------------------------------------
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
meses.forEach( (mes) => {
        if(mes=="marzo"){
            console.log("marzo si existe")
        }
});



//some ideal para arreglo de objetos
resultado = carrito.some(producto => producto.Nombre == "celular")


//reduce
resultado = carrito.reduce((total,producto) =>  total + producto.precio ,0);


//filter
resultado = carrito.filter( producto =>  producto.precio > 400);


resultado = carrito.filter( producto =>  producto.Nombre == "celular");

console.log(resultado)

