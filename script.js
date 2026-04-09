function celcius_fahrenheit(grados) {
  return grados * (9 / 5) + 32;
}

function celcius_kelvin(grados) {
  return grados + 273.15;
}

let grados = Number(prompt("Ingresa los grados Celcius: ", 45));

console.log(celcius_fahrenheit(grados));
console.log(celcius_kelvin(grados));

//DOM
let val1 = celcius_kelvin(grados);
let val2 = celcius_fahrenheit(grados);
document.getElementById("cel-k").innerHTML = grados + " *C --> " + val1;

document.getElementById("cel-fa").innerHTML = grados + " *C --> " + val2;
