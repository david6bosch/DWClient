/*
6. Comptador de números parells

Demana un número i mostra tots els números parells des de 1 fins 
al número donat.

Utilitza un for i un if dins el bucle.
*/

let numero = prompt("Introduce un número: ")

for (let i = 0; i <= numero; i++)
{
    if (i % 2 == 0)
    {
        alert(i)
    }
}
