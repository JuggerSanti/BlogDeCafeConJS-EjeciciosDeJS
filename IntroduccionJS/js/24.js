//for loop

// for( let i = 0; i <= 10; i++ ) {
//     console.log(i)
// }

// for( let i = 1; i <= 10; i++ ) {
//     if(i % 2 === 0 ){
//             console.log(` el numero ${i} es par`)
//     } else {
//         console.log(` el numero ${i} es inpar`)
//     }
// }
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

for(let i = 0; i <  carrito.length; i++ ){
    console.log(carrito[i].Nombre);

}

// while loop

// let i=1;
// while(i <= 10){ //condicion
    
//     if(i % 2 === 0) {
//         console.log(`el numero ${i} es par`)
//     }
//     else {
//         console.log(`el numero ${i} es inpar`)
//     }


//     i++; //incremento
// }



//do while loop

let i = 10;

do {

    console.log(i);


    i++;
    
}while( i < 10);