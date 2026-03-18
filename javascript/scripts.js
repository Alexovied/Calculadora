// Se obtiene el elemento del input donde se muestra lo que escribe el usuario
const pantalla = document.getElementById('pantalla');


// Función que agrega un valor (número u operador) a la pantalla
function agregar(valor) {
  // Se concatena el valor al contenido actual del input
  pantalla.value += valor;

  // Reproduce un sonido cada vez que se presiona una tecla o botón
  reproducirSonido();

  // Hace que la calculadora "diga" en voz alta lo que se presionó
  decir(valor); 
}


// Función que calcula el resultado de la operación escrita en pantalla
function calcular() {
  try {
    // eval() interpreta el string como una operación matemática y devuelve el resultado
    pantalla.value = eval(pantalla.value);

    // La calculadora lee el resultado en voz alta
    decir(pantalla.value); 

  } catch (e) {
    // Si ocurre un error (por ejemplo una operación mal escrita)
    pantalla.value = 'Error';

    // También lo anuncia por voz
    decir('Error'); 
  }
}


// Función para borrar todo el contenido de la pantalla
function borrarTodo() {
  pantalla.value = '';

  // La calculadora anuncia que se borró
  decir('Borrado'); 
}


// Se selecciona el contenedor principal de la calculadora
const calculadora = document.querySelector('.calculadora');

// Se selecciona el elemento del cohete decorativo
const cohete = document.querySelector('.cohete');


// Cuando el mouse entra en la calculadora
calculadora.addEventListener('mouseenter', () => {
  // Se oculta el cohete
  cohete.style.display = 'none';
});


// Cuando el mouse sale de la calculadora
calculadora.addEventListener('mouseleave', () => {
  // Se vuelve a mostrar el cohete
  cohete.style.display = 'block';
});


// Se carga el sonido que se reproducirá al presionar botones
const sonido = new Audio('./resources/sonido-clic.mp3');


// Función que reproduce el sonido del clic
function reproducirSonido() {
  // Se reinicia el audio para que pueda reproducirse rápido varias veces
  sonido.currentTime = 0;

  // Se reproduce el sonido
  sonido.play();
}


// Función que utiliza la API de síntesis de voz del navegador
// para leer en voz alta números, operadores y resultados
function decir(texto) {

  // Se crea un objeto de mensaje de voz
  const mensaje = new SpeechSynthesisUtterance();

  // Se convierte el texto a una forma más natural para ser leída
  mensaje.text = convertirTexto(texto); 

  // Se define el idioma (español de Argentina)
  mensaje.lang = 'es-AR'; 

  // El navegador reproduce el mensaje en voz
  window.speechSynthesis.speak(mensaje);
}


// Convierte operadores matemáticos en palabras
// para que la voz suene natural al leer la operación
function convertirTexto(texto) {
  return texto.toString()
    .replace(/\*/g, ' por ')
    .replace(/\//g, ' dividido ')
    .replace(/\+/g, ' más ')
    .replace(/-/g, ' menos ')
    .replace(/=/g, ' igual ');
}


// Detecta cuando el usuario presiona teclas del teclado
document.addEventListener("keydown", function(event) {

  const tecla = event.key;

  // Si la tecla presionada es un número
  if (!isNaN(tecla)) {
    agregar(tecla);
  }

  // Si es un operador matemático básico
  if (tecla === "+" || tecla === "-" || tecla === "*" || tecla === "/") {
    agregar(tecla);
  }

  // Permite usar el punto decimal
  if (tecla === ".") {
    agregar(".");
  }

  // Si se presiona Enter o =
  // se calcula el resultado
  if (tecla === "Enter" || tecla === "=") {
    event.preventDefault(); // evita comportamientos por defecto del navegador
    calcular();
  }

  // Si se presiona Escape
  // se borra toda la operación
  if (tecla === "Escape") {
    borrarTodo();
  }

  // Si se presiona Backspace
  // se elimina el último carácter escrito
  if (tecla === "Backspace") {
    pantalla.value = pantalla.value.slice(0, -1);
  }

});