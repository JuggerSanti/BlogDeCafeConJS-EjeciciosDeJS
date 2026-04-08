// querySelector

// const heading = document.querySelector('.header__texto h2') //retorna 0 o 1 elemento -- selecciona en plan clase de css
// heading.textContent = 'Nuevo heading';


// console.log(heading);

// //querySelectorAll

// // const enlaces = document.querySelectorAll('.navegacion a');
// // // enlaces [0] .textContent = "nuevo texto para enlace";
// // // enlaces [0] .href = "http://google.com";                        //esto sirve para editar un elemento html
// // // enlaces [0] .classList.add("nueva-clase");
// // // enlaces [0] .classList.remove("navegacion__enlace");




// // //getElementById
// // const heading2 = document.getElementById("heading");
// // console.log(heading2)                                         //esto es lo de arriba pero viejo


// //generar enlace
// const nuevoEnlace = document.createElement("A");

// //agregar el href
// nuevoEnlace.href = "nuevo-enlace.html";

// //agregar el texto
// nuevoEnlace.textContent = "Tienda"

// //agregar la clase
// nuevoEnlace.classList.add("navegacion__enlace")

// //agregar al documento
// const navegacion = document.querySelector(".navegacion");
// navegacion.appendChild(nuevoEnlace);

// console.log(nuevoEnlace)




//evento
// console.log(1);
// window.addEventListener("load", function(){ //load espera a que js y los archivos que dependen de html esten listos
//     console.log(2);
// })

// window.onload = function(){
//     console.log(3);
// }


// document.addEventListener("DOMContentLoaded", function(){ //espera a que se desargue el HTML, pero no espera Css o IMG
//     console.log(4);
// })


// console.log(5);

// window.onscroll = function() {
//     console.log("scrolling..");
// }


//seleccionar elementos y asociarles un evento

// const btnEnviar = document.querySelector(".boton--primario");
// btnEnviar.addEventListener("click", function(evento){
//     console.log(evento);
//     evento.preventDefault() ; //previene que la pagina se recargue al apretar "Enviar"

//     //validar un formulario
//     console.log("enviando---");
// });




//eventos de los inputs y textarea

const datos = {
    nombre: "",
    email: "",
    mensaje: ""
}

const nombre = document.querySelector("#nombre");
const email = document.querySelector("#email");
const mensaje = document.querySelector("#mensaje");
const formulario = document.querySelector(".formulario");

nombre.addEventListener('input', leerTexto);
email.addEventListener('input', leerTexto);
mensaje.addEventListener('input',  leerTexto);

//evento de submit
formulario.addEventListener("submit", function(evento){
    evento.preventDefault();
    
    //console.log("Enviando Formulario")

    //validar formulario
const {nombre , email, mensaje} = datos;
// console.log(nombre);
// console.log(email);
// console.log(mensaje);

if(nombre, email, mensaje  === '') {
    mostraralerta("todos los campos obligatorios", true);
    

    return; //corta la ejecucion

}

function mostraralerta(mensaje, error = null){
    const alerta = document.createElement('P');
    alerta.textContent = mensaje;
    
    if (error){
        alerta.classList.add("error")
    }else {
        alerta.classList.add("correcto")
    }

    formulario.appendChild(alerta)

    //desaparezca el error despues de 5 seg
   setTimeout(() => {
    alerta.remove();
   }, 5000) 
}

//enviar formulario correcto
mostraralerta("enviado correctamente")

});

function leerTexto(e) {
   //console.log(e.target.value);

   datos[e.target.id] = e.target.value;
    console.log(e.target)
    console.log(datos)
}



