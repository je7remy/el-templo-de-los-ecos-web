// Botones «Jugar gratis en el navegador»: llevan a itch.io cuando ENLACE_ITCH tiene valor.

import { ENLACE_ITCH } from './config.js';

export function iniciarDemo() {
  const botones = document.querySelectorAll('[data-itch]');
  const estado = document.getElementById('demoEstado');

  if (ENLACE_ITCH) {
    botones.forEach((b) => {
      b.href = ENLACE_ITCH;
      b.target = '_blank';
      b.rel = 'noopener';
    });
    estado.textContent = 'Se juega gratis en el navegador, sin instalar nada · también para Windows, Linux y Android · en itch.io · con los 37 pisos abiertos desde el principio';
    return;
  }

  botones.forEach((b) => {
    b.textContent = 'Próximamente';
    b.setAttribute('aria-disabled', 'true');
    b.classList.add('pronto');
    b.addEventListener('click', (e) => {
      // En la portada lleva a la sección de jugar; allí no hace nada.
      if (b.closest('#demo')) e.preventDefault();
    });
  });
}
