# Conversor de Temperatura en JavaScript

## Descripción

Este proyecto consiste en desarrollar un programa en JavaScript que:

- Solicite al usuario una temperatura en grados Celsius.
- Convierta dicha temperatura a:
  - Grados Fahrenheit
  - Grados Kelvin
- Muestre los resultados en consola o en el DOM.
- Valide que el dato ingresado sea numérico.

---

## Funcionalidades

- Entrada de datos mediante `prompt` o `input`.
- Conversión de temperaturas:
  - **Fahrenheit** = (Celsius × 9/5) + 32
  - **Kelvin** = Celsius + 273.15
- Validación de datos:
  - Si el valor ingresado no es un número, se mostrará un mensaje de error y se volverá a solicitar el dato.

---

## Casos de prueba

### Caso 1

**Entrada:**  45

**Salida esperada:**
Grados Kelvin: 318.15
Grados Fahrenheit: 113