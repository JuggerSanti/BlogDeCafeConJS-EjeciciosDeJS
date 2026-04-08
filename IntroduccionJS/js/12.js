"use strict";// hace que el codigo de js se ejecute estrictamente. osea usar buenas practicas

//objetos

const producto = {
    nombreProducto : "monitor 20 pulgadas", 
    precio : 300,
    disponible : true
}

//Object.freeze(producto); //freeze no permite que el objeto sea modificado , tampoco va a 
                         //permitir que se agreguen nuevas propiedades y tampoco permitira eliminar elementos

producto.imagen = "imagen.jpg"

//delete producto.precio

//console.log(Object.isFrozen (producto)); 

console.log(producto)

//seal

//Object.seal(producto); //seal permite que sean modificados los campos, No va a 
                         //permitir que se agreguen nuevas propiedades y tampoco permitira eliminar elementos

//producto.imagen = "imagen.jpg"

//delete producto.precio

//console.log(Object.isSealed (producto)); 

//console.log(producto)