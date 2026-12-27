//ESCRITURA 

const titulo = document.querySelector('.game__progress-title');
const texto = titulo.textContent; // guarda el texto
titulo.textContent = '';          // lo vacía

let i = 0;

function escribir() {
  if (i < texto.length) {
    titulo.textContent += texto[i]; // añade una letra
    i++;
    setTimeout(escribir, 200);      // espera y repite
  }
}

escribir();