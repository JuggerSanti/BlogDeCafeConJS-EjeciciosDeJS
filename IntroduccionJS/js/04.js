//string o cadena de texto
const tweet = "monitor de 20 Pulgadas 'si' JavaScript ";
const preoducto2 = "monitor HD ";


console.log(tweet.length); // length es una extencion que cuenta cuantos caracteres escribiste
console.log(preoducto2);

//indexOF
console.log(tweet.indexOf("JavaScript")); // si el numero es mayor a 1 en la consola significa que si encontro la palabra
console.log(preoducto2.indexOf("tablet")); //si el numero es -1 significa que noencontro esa palabra


//includes (retora false true)
console.log(tweet.includes("JavaScript")); //esto es lo mismo que el anterior pero mas nuevo y lo indica con falso o verdadero
console.log(preoducto2.includes("tablet"));
