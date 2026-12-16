# Trabajo-integrador-JS---Nucba

Primero declare cuatro variables con las que iba a trabajar para almacenar mi array, hacer funcionar el bucle while, y asignar un presupuesto (esto lo hace el usuario)

Después entre al bucle while y declare la variable dato, la cual valide si lo que se ingreso no es un numero, de ser asi, el programa ejecuta break y se detiene.
sino, sigue el flujo, asignando lo que ingreso el usuario en datos al array montos.
Luego pregunte al usuario si quiere seguir ingresando datos, si ingresa "no", el bucle se detiene ya que seguir pasa a valer false, en caso de que el usuario ingrese "si", el bucle se repite; y asi hasta que el usuario ingrese "no". Tambien meti una validacion para un caso border, es decir, si el usuario no ingresa ni "si" ni "no", se va a proceder a dar un mensaje mediante alert diciendo que la respuesta es invalida.

Despues, para sumar todos los elementos del array montos, use el metodo reduce, para iterar sobre el array y sumar el numero anterior + el siguiente y asigne el resultado en una variable llamada suma la cual use posteriormente para mostrar por pantalla el total de los numeros sumados de montos. Para calcular el promedio, en cambio, lo que hice fue tomar esa variable suma y dividirla por el largo del array (usando array.length), tambien lo mostre por pantalla.
Luego para mostrar el monto mas alto, lo que hice fue iterar el array usando un bucle for en donde se toma al primer elemento del array como el mayor, si el que le sigue es mayor a ese, se reasigna el valor de montoMasAlto al numero que se esta iterando actualmente y asi sucesivamente; posteriormente lo mostre en pantalla.
Finalmente para saber si la suma de todos esos numeros excede al presupuesto que el usuario puso, use un condicional if en donde si suma es mayor a presupuesto, se muestra un mensaje por pantalla diciendo que se excedio el presupuesto
 
