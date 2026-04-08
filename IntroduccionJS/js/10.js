//objetos

const producto = {
    nombreProducto : "monitor 20 pulgadas", 
    precio : 300,
    disponible : true
}

// console.log(producto)

// console.log(producto.precio) //con este atajo accedemos a lo que queremos
// console.log(producto.nombreProducto)
// console.log(producto.disponible)


//console.log(producto["disponible"] ); //este es el mismo metodo que el de arriba pero es mas enredado


//agregar nueva propiedad
producto.imagen = "imagen.jpg"


//eliminar propiedades
delete producto.disponible;
console.log(producto)
