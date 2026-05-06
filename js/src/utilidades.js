/* 
Funciones de Utilidades
*/

import center from "center-align";
import PromptSync from "prompt-sync";

const prompt = PromptSync();

/**
 * 
 * @param {Number} largo 
 */
const linea = function(largo) {
     console.log('═'.repeat(largo));
}
/**
 * 
 * @param {string} titulo 
 * @param {Number} largo 
 */
const encabezado = function (titulo, largo) {
    linea(largo)
    console.log(center(titulo.toUpperCase(), largo));
    linea(largo)
}

/**
 * 
 * @param {string} msj 
 * @returns {number}
 */
const leerNumeros = function(msj) {
    let numero = 0 
    numero = Number(prompt(`${msj}: `));
    return numero;
}

export{linea, encabezado, leerNumeros}