// "use strict" //està al començament de tot. No és obligatori

// alert("Estic a dins de l'script")
// alert("Hola!")


//  Creació de variables

var message = "DAW2"    //creo i inicialitzo

let missatge            //creo

missatge = "Classe de programació client"

//alert(message)
//alert(missatge)


const COLOR = "groc"
//alert(COLOR)


function prova(){
    let mensaje = "Pep" //creada dins d'una funcio: LOCAL
}

//alert (mensaje) //aquesta variable no està definida fora de la funció


//tipus de dades

//tipus NUMBER
let num1=123
num1 = 12.56
// alert(num1)

//tipus BigInt
let num2 = 123456789012345678901234567890n
// alert (num2)

//tipus string
let salutacio = 'hello!!'
salutacio = "hello world"

//alert(`Aquest numero es ${num1}`)
//alert("Aquest numero es " + num1)



//tipus booleà
let flag = true

//tipus null
let nada = null

//tipus undefined
let age
//alert(age) //declarat pero sense valor

//tipus object
//es veurà més endavant

//alert(typeof flag)

//comunicarte a través de la consola d
console.log(salutacio)


//Operadors bàsics

//+, -, *, /, 
console.log(num1 + num1)

//residu d'una divisió: %
console.log(5%2)

//potencia: ** o Math...
console.log(num1**2)

console.log(Math.pow(num1,2))


//concatenar
console.log("hola " + "alumnes")

num1++ //abreviació de: num1 = num1 + 1

console.log("2" + 1) // interpreta cadena --> 21

console.log(Number("2") + 1) // converteix el 2 en numero i es suma --> 3


//alternatives: alternativa simple
if(num1 > 10)
{
    console.log("Major que 10")
}

//alternatives: alternativa doble
if(num1 > 10)
{
    console.log("Major que 10")
}
else
{
    console.log("Menor que 10")
}

//alternatives: alternativa multiple
// switch (a) {
//    case 3:
//        alert("Muy pequeño")
//        break;
//    
//    case 4:
        
//    case 5:

//}

// 10 es mayor que 3? SÍ --> a / NO --> b

var vocal = (10>3) ? 'a' : 'b'
alert (vocal)


//bucles

for (let k = 0; k<5; k++)
{
    if (k==1) {
        continue
    }
    else {
        alert("això es la k: " + k)
    }
    alert ("Hola")

}



