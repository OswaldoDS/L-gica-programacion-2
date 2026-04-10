function celcius_fahrenheit(grados) {
  return grados * (9 / 5) + 32;
}

function celcius_kelvin(grados) {
  return grados + 273.15;
}

//Pedir dato hasta que sea número válido
// let grados;
// while (true) {
//   let input = prompt("Ingresa los grados Celcius:");
//   grados = Number(input);

//   //Validar que no este vacio
//   if (input === null) {
//     alert("Debes ingresar un valor para continuar");
//     continue;
//   }

//   //Es !(diferente a un Number)
//   if (!isNaN(grados)) {
//     console.log("Excelente es un número");
//     break;
//   } else {
//     console.log("No es un número");
//     alert("Por favor ingresa un número válido");
//   }
// }

let grados;

while (true) {
  let input = prompt("Ingresa los grados Celsius:");

  //En caso de presionar el botón de cancelar
  if (input === null) {
    alert("Debes ingresar un valor para continuar");
    continue;
  }

  //En caso de presionar el botón de aceptar, sin ingresar un dato
  if (input.trim() === "") {
    alert("No puedes dejar el campo vacío");
    continue;
  }

  grados = Number(input);

  //En caso que no sea un número
  if (isNaN(grados)) {
    alert("Por favor ingresa un número válido");
    continue;
  }

  //Si pasa todo
  console.log("Excelente, es un número");
  break;
}

//Resultado
console.log(grados + " °C");
console.log(celcius_kelvin(grados) + " K");
console.log(+celcius_fahrenheit(grados) + " °F");

//DOM
let val1 = celcius_kelvin(grados);
let val2 = celcius_fahrenheit(grados);

document.getElementById("cel-k").innerHTML =
  `${grados} °C --> ${val1.toFixed(2)} K`;
document.getElementById("cel-fa").innerHTML =
  `${grados} °C --> ${val2.toFixed(2)} °F`;
