// function sumar(n1, n2) {
//     return n1 + n2;
// }
// const resultado = sumar(2,3);
// console.log(resultado)


let total = 0;
function agregarCarrito(precio) {
    return total += precio;
}

function calcularimpuesto(precio){
    return 1.5 * total;
}

total = agregarCarrito (200);
total = agregarCarrito (200);
total = agregarCarrito (100);
console.log(total)

const totalapagar = calcularimpuesto (total);
console.log(`el total a pagar es de : $${totalapagar}`);