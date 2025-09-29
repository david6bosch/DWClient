/*
7. Joc de l’endevina número

Genera un número aleatori entre 1 i 10.

Demana a l’usuari que l’endevini fins que ho aconsegueixi. Mostra missatge si 
s’ha encertat o si ha de provar un altre cop.

(while amb condició).
*/

let aleatorio = Math.floor(Math.random() * 10 + 1)

let intento = Number(prompt("Introduce el valor (1-10):"))

while (intento !== aleatorio) {
    intento = Number(prompt("¡Has fallado! Vuelve a intentarlo:"))
}

alert("¡Has acertado!")
