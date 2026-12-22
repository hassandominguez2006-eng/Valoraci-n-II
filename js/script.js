let cantidad = 0;
let total = 0;

document.querySelectorAll('.btn-inscribir').forEach((boton) => {
  boton.addEventListener('click', () => {
    const { curso, precio } = boton.dataset;
    cantidad += 1;
    total += Number(precio);
    alert(`Curso: ${curso}\nPrecio: Bs ${precio}\nCursos inscritos: ${cantidad}\nTotal acumulado: Bs ${total}`);

    // El botón queda bloqueado 2 segundos para evitar doble clic
    boton.textContent = 'Inscrito';
    boton.disabled = true;
    setTimeout(() => {
      boton.textContent = 'Inscribirse';
      boton.disabled = false;
    }, 2000);
  });
});

// Buscador y filtro por categoría
const buscar = document.querySelector('#buscar');
let categoria = 'Todos';

function filtrar() {
  const texto = buscar.value.trim().toLowerCase();
  let visibles = 0;
  document.querySelectorAll('.curso').forEach((tarjeta) => {
    const coincide = (categoria === 'Todos' || tarjeta.dataset.categoria === categoria)
      && tarjeta.querySelector('.card-title').textContent.toLowerCase().includes(texto);
    tarjeta.classList.toggle('d-none', !coincide);
    if (coincide) visibles += 1;
  });
  document.querySelector('#vacio').classList.toggle('d-none', visibles > 0);
}

buscar.addEventListener('input', filtrar);
document.querySelectorAll('[data-filtro]').forEach((boton) => {
  boton.addEventListener('click', () => {
    categoria = boton.dataset.filtro;
    document.querySelectorAll('[data-filtro]').forEach((b) => {
      b.classList.toggle('active', b === boton);
      b.setAttribute('aria-pressed', b === boton);
    });
    filtrar();
  });
});
