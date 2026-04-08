//notificacion api
const boton = document.querySelector("#boton");



boton.addEventListener("click", function() {
    Notification.requestPermission()
    .then(resultado => console.log(`el resultado es ${resultado}`))
});


if (Notification.permission == 'granted'){
    new  Notification('esta es una notificacion', {
        icon: '/img/here.jpg',
        body: 'codigo'
    });
}




