/*
Programa para sumar dos numeros
*/

import { linea, encabezado, leerNumeros } from "./utilidades.js"

const main = function() {
    //definir variables
    
    encabezado('Sumar números' , 30)
    let numero1 = leerNumeros('Ingresa primer numero')
    let numero2 = leerNumeros('Ingresa segundo numero')
    let resultado = numero1 = numero2
    
    console.log(`El resultado de la suma es ${resultado} `);
    linea(30)

}

main();