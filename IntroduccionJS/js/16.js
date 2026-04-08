//declaracion de funcion
function sumar() { //aqui creas la funcion
    console.log(10 + 10); //todo lo qye vaya dentro de los corchetes se conoce como cuerpo
};

sumar(); //aqui la mandas a llamar


//exprecion de la funcion 
const sumar2 = function() {
    console.log( 3+ 3);
};
sumar2(); // reuerda llamarla

//IIFE son buenos para evitar que las variables y funciones con las de otro archivo
(function() {
        console.log("esto es una func")
}) (); //este ultimo parentecis va a llamar este tipo de funciones