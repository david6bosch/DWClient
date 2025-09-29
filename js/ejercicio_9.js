/*
9. Pedra, paper o tisora

Demana a l’usuari que triï entre “pedra”, “paper” o “tisora”.

L’ordinador genera una elecció 'aleatòria'.

Mostra qui guanya segons les regles:

Pedra guanya tisora.

Tisora guanya paper.

Paper guanya pedra.

Empat si els dos trien el mateix.

Fes servir if/else if per comprovar condicions.

PISTA: 

let aleatori = Math.floor(Math.random() * 3) + 1;

let eleccioPC; //aquí escollim un paraula segons el número que ens surt
*/


let eleccion;
let maquina = Math.floor(Math.random() * 3 + 1)

console.log(maquina);

do
{
    eleccion = prompt ("Elige una opción (1- PIEDRA / 2- PAPEL / 3- TIJERA): ");
}while(isNaN(eleccion) || eleccion < 1 || eleccion > 3)



    

    if (eleccion == maquina)
    {
        alert ("Empate")
    }
    else if (eleccion == 1 && maquina == 2)
    {
        alert ("PIEDRA pierde contra PAPEL  -- Has perdido")
    }
    else if (eleccion == 1 && maquina == 3)
    {
        alert ("PIEDRA gana contra TIJERA -- Has ganado")
    }
    else if (eleccion == 2 && maquina == 1)
    {
        alert ("PAPEL gana contra PIEDRA -- Has ganado")
    }
    else if (eleccion == 2 && maquina == 3)
    {
        alert ("PAPEL pierde contra PIEDRA -- Has perdido")
    }
    else if (eleccion == 3 && maquina == 1)
    {
        alert ("TIJERA pierde contra PIEDRA -- Has perdido")
    }
    else if (eleccion == 3 && maquina == 2)
    {
        alert ("TIJERA gana contra PAPEL -- Has perdido")
    }
