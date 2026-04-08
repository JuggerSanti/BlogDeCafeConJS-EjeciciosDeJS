function sumar(numero1 = 0, numero2= 0) {  //numero1, 2 son parametros ---//los parametros por defecto seran llamados cuando no esten presentes los argumentos
    console.log(numero1 +  numero2); 
};
sumar(10,2);//argumentos o valores reales


const sumar2 = function(n1, n2) {
    console.log( n1 + n2);
}
sumar2(5, 10);