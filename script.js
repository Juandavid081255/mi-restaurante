let contador = 0;

// Elementos del DOM
const contadorDisplay = document.getElementById('contador-numero');
const btnClick = document.getElementById('btn-click');
const btnReset = document.getElementById('btn-reset');
const fechaElement = document.getElementById('fecha');

// Función para actualizar contador
function actualizarContador() {
  contador++;
  contadorDisplay.textContent = contador;

  // Animación visual
  contadorDisplay.style.transform = 'scale(1.2)';
  setTimeout(() => {
    contadorDisplay.style.transform = 'scale(1)';
  }, 200);
}

// Función para resetear contador
function resetearContador() {
  contador = 0;
  contadorDisplay.textContent = contador;
}

// Event listeners
btnClick.addEventListener('click', actualizarContador);
btnReset.addEventListener('click', resetearContador);

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
  const ahora = new Date();
  fechaElement.textContent = ahora.toLocaleString('es-CO');
});
