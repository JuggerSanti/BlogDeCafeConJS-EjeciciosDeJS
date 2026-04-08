//metodos de propiedad
const   reproductor = {
    reproducir : function(id){
        console.log(`reproduciendo song coon el ID: ${{id}}`)
    },

    pausar :function() {
        console.log("pausando")
    },

    crearplay : function(nombre) {
            console.log(`creando la play: ${nombre}`)
    },

    reproducirplay : function(nombre) {
        console.log(`reproduciendo play:  ${nombre}`)
}

}

reproductor.borrarcacion = function(id) {
    console.log(`eliminando song : ${id}`)
}

reproductor.reproducir(3840);
reproductor.pausar("pausando");
reproductor.borrarcacion(20);
reproductor.crearplay("metal");
reproductor.reproducirplay("metal");