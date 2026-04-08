//class


class Producto {
    constructor(nombre, precio){
        this.nombre = nombre;
        this.precio = precio;
    }

    formatearProducto(){
        return `${this.nombre} tiene un precio de  $${this.precio}`;
    }

    obtenerprecio() {
        console.log(this.precio);
    }

} 

const producto3 = new Producto("monitor curvo de 49", 800)
const producto2 = new Producto("laptop", 300)

//herencia

class Libro extends Producto {
     constructor(nombre,precio, id) {
        super(nombre,precio);
        this.id = id;
     }
     formatearProducto(){
        return `${super.formatearProducto()} y su id es ${this.id}`;
    }

    obtenerprecio() {
            super.obtenerprecio();
            console.log("y si hay una existencia")
}
}

const  libro = new Libro ('JavaScript la revolucion', 120, '2');
console.log(libro.formatearProducto());
console.log(libro.obtenerprecio());


console.log(producto2.formatearProducto() );
