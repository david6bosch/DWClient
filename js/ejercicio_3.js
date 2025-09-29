/*
3. Taula de multiplicar

Demana un número i mostra la seva taula de multiplicar del 1 al 10.


Fes-ho amb un for.
*/

let valor = prompt("Introduce el valor: ")

let resultado


for (let i = 0; i <= 10; i++)
{
    resultado = valor * i
    alert (valor + " * " + i + " = " + resultado)
}