// Pestañas de la portada (patrón "tabs" de WAI-ARIA). Sin JavaScript, los
// cuatro ejemplos se ven seguidos y la barra de pestañas queda oculta.
const barra = document.querySelector('[role="tablist"]');

if (barra) {
  const pestanas = [...barra.querySelectorAll('[role="tab"]')];

  const activar = (elegida, enfocar) => {
    for (const pestana of pestanas) {
      const activa = pestana === elegida;
      pestana.setAttribute('aria-selected', String(activa));
      pestana.tabIndex = activa ? 0 : -1;
      document.getElementById(pestana.getAttribute('aria-controls')).hidden = !activa;
    }
    if (enfocar) elegida.focus();
  };

  barra.addEventListener('click', (evento) => {
    const pestana = evento.target.closest('[role="tab"]');
    if (pestana) activar(pestana, false);
  });

  barra.addEventListener('keydown', (evento) => {
    const actual = pestanas.indexOf(document.activeElement);
    const destino = {
      ArrowRight: (actual + 1) % pestanas.length,
      ArrowLeft: (actual - 1 + pestanas.length) % pestanas.length,
      Home: 0,
      End: pestanas.length - 1,
    }[evento.key];
    if (destino === undefined) return;
    evento.preventDefault();
    activar(pestanas[destino], true);
  });

  barra.hidden = false;
  activar(pestanas[0], false);
}
