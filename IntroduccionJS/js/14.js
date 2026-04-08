//arreglos o arrays

const numeros = [10, 20, 30, 40, 50];  //recuerda que js el indice es 0. osea el 10=0 el 20=1 el 30=2 y asi

console.table(numeros); // "table" es para que te liste el array

//const meses = ["enero", "febrero", "marzo","abril", "mayo"]; //aqui hay otro ejemplo
//console.table(meses);

//const arreglo = ["hola", 10, true, "si", {nombre: "juan", trabajo:"programador"}, [1,2,3,4]];
//incluso puedes mezclar todo. hay strings, number, boolean, otro array etc
//console.log(arreglo)

//console.log(numeros[4]) //desde este comando podemos acceder a la posicion de array que queramos


//conocer la extencion de un arreglo
//console.log(meses.length); //te va a mostrar todos los campos que existen en el array en este casi 5

//numeros.forEach(function(numeros) { //esta funcion lo que hace es que nos va a mostrar todas las posiciones de los arrays que tengamos
    //console.log(numeros);
//}
//) 
//console.log()


// numeros [5] = 60;  //esta no es muy comun.
// console.table(numeros);

//agregar elementos 
numeros.push(60, 70, 80); //push lo agrega al final

numeros.unshift(-2, -3); //unshift lo agrega al inicio

console.log(numeros)

//eliminar un elemento
const meses = ["enero", "febrero", "marzo","abril", "mayo"];
// meses.pop(); //este pop nos eliminara el ultimo elemento
// meses.shift(); //elimina el primer elemento

// meses.splice(2 , 1); //elimina desde la posicion que le indiques
// console.table(meses);

//rest operator o spread operator
const nuevoArreglo1 = [...meses, "junio"]; //lo agrega al principio
const nuevoArreglo = ["junio", ...meses ];// y cambiandolo de pocicion lo agregas al final
console.log(nuevoArreglo)
console.log(nuevoArreglo1)