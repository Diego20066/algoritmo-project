// Función para verificar si un número es primo
function primos() {
  let resp = "", num = "", r = 0, divisor = 2, primo = 1

  // Obtiene el valor en "numero" y lo convierte a entero
  num = document.getElementById("numero").value
  resp = document.getElementById("resp")
  num = parseInt(num)

  if (isNaN(num)) {
    resp.innerHTML = "Ingresa un número válido"
    return
  }
  if (num < 2) primo = 0 // 0, 1 y los negativos no son primos

  // Bucle para verificar si num es divisible por algún número menor a sí mismo
  while (divisor < num && primo == 1) {
    r = num % divisor
    if (r == 0) {     // Si el residuo es 0, entonces no es primo
      primo = 0
    } else {
      divisor = divisor + 1
    }
  }

  // Muestra si el número es primo o no
  if (primo == 1) {
    resp.innerHTML = `😊${num} Es Primo`
  } else {
    resp.innerHTML = `😞${num} No Es Primo`
  }
}



// Muestra los números impares del 1 al 50
function impares() {
  let msg = ""
  for (let i = 1; i <= 50; i = i + 2) {
    msg += i + " "
  }
  document.getElementById("resp").innerHTML = msg.trim()
}

// Suma los números del 1 al 100
function Suma1al100() {
  let suma = 0
  for (let i = 1; i <= 100; i++) {
    suma += i
  }
  document.getElementById("resp").innerHTML = `La suma del 1 al 100 es: ${suma}`
}
