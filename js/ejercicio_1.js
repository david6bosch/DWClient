/*
1. Avaluació de nota

Demana una nota numèrica (0–10) i mostra un missatge segons el rang:

< 5 → “Suspès”

5–6.9 → “Aprovat”

7–8.9 → “Notable”

9–10 → “Excel·lent”

(if/else if o switch amb intervals).

*/

let nota = prompt ("Introduce la nota: ")

if (nota < 5)
{
    alert ("Suspès")
}
else if (nota >= 5 && nota < 7)
{
    alert ("Aprovat")
}
else if (nota >= 7 && nota < 9)
{
    alert ("Notable")
}
else if (nota >= 9 && nota < 10)
{
    alert ("Excel·lent")
}
else
{
    alert ("Nota incorrecta")
}