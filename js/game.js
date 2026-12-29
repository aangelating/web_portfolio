// ESCRITURA: anima el título de la página del minijuego para señalar que está en proceso.

// Texto que aparece
const titulo = document.querySelector('.game__progress-title');
const texto = titulo.textContent; // guarda el texto
titulo.textContent = '';          // lo vacía

// Posición de la siguiente letra que se añadirá al título.
let i = 0;

// Añade letra cada 200 milisegundos.
function escribir() {
  if (i < texto.length) {
    titulo.textContent += texto[i]; 
    i++;
    setTimeout(escribir, 200);     
  }
}

// Inicia la animación al cargar la página, sin depender de ninguna interacción.
escribir();
