//promise

const usuarioautenticado = new Promise ( (resolve, reject) => {
    const auth = true;

if(auth) {
    resolve("usuario autenticadp"); //el promise se cumple

} else {
    reject("no se pudo iniciar seccion"); // el promise no se cumple
}

});

usuarioautenticado
.then( reusltado =>  console.log(reusltado))

.catch(error => console.log(error));




//en los promises existen 3 valores 
//pending : No se a cumplido pero tampoco se ha rechazado
// fultilled : ya se cumplio
// rejected : no se pudo cumplir