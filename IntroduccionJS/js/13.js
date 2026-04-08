const producto = {
    nombreProducto : "monitor 20 pulgadas", 
    precio : 300,
    disponible : true
}

const medidas = {
    peso : "1k",
    medida: "1m"
}

const nuevoProducto = { ... producto, medidas}; //aqui se unen los objetos sin modificar los originales

console.log(producto);
console.log(nuevoProducto);