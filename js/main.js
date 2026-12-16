let montos = [];
let seguir = true;
let decision;
let presupuesto = parseInt(prompt("Defini tu presupuesto"))

while (seguir === true) {
  let dato = parseInt(prompt("Ingresar un monto"));
  if (Number.isNaN(dato) === true) {
    break;
  } else {
    montos.push(dato);
  }
  decision = prompt("Desea Seguir ingresando datos? (contestar si o no)");
  if (decision === "no") {
    seguir = false;
  } else if (decision === "si") {
    seguir = true;
  } else {
    alert("Respuesta invalida");
    break;
  }
}

let suma = montos.reduce((accum, num) => {
  return accum + num;
});

alert("La suma de los montos es " + suma);

alert("El promedio de gasto es " + suma / montos.length);

let montoMasAlto = montos[0];

for (let i = 0; i < montos.length; i++) {
  if (montos[i] > montoMasAlto) {
    montoMasAlto = montos[i];
  }
}

console.log("El monto mas alto es: " + montoMasAlto);

if(suma > presupuesto){
  alert("Presupuesto excedido")
}


