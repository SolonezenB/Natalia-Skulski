// Efecto de aparición al hacer scroll
const secciones = document.querySelectorAll('.seccion');

function mostrarSeccion() {
  const trigger = window.innerHeight * 0.85;
  secciones.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < trigger) {
      sec.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', mostrarSeccion);
mostrarSeccion();

// Botón "Volver arriba"
const btnArriba = document.getElementById('btnArriba');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    btnArriba.classList.add('visible');
  } else {
    btnArriba.classList.remove('visible');
  }
});

btnArriba.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});