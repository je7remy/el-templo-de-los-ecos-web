// Acordeón de los pisos (I-X y el resto del descenso): el que señalas se abre con su captura.

import { pisos } from './datos.js';
import { sonar } from './audio.js';

export function iniciarPisos() {
  const acordeon = document.getElementById('acordeon');

  pisos.forEach((p, k) => {
    const d = document.createElement('div');
    d.className = 'piso' + (k === 0 ? ' abierto' : '');
    d.tabIndex = 0;
    d.setAttribute('role', 'button');
    d.setAttribute('aria-label', `${p.arco ? 'Arco' : 'Piso'} ${p.rom}: ${p.nombre}`);
    if (p.fondo) d.style.backgroundImage = `url(${p.fondo})`;

    const rom = document.createElement('div');
    rom.className = 'rom';
    rom.textContent = p.rom;
    if (p.arco) { // los arcos del juego completo: «ARCO» en pequeño encima del número
      const s = document.createElement('small');
      s.textContent = 'ARCO';
      rom.prepend(s);
    }
    const det = document.createElement('div');
    det.className = 'det';
    const b = document.createElement('b');
    b.textContent = p.nombre;
    const t = document.createElement('p');
    t.textContent = p.texto;
    det.append(b, t);
    d.append(rom, det);

    const abrir = () => {
      if (d.classList.contains('abierto')) return;
      sonar('aviso', 0.18, 0.8 + k * 0.05); // cada piso suena un poco más agudo
      acordeon.querySelectorAll('.piso').forEach((o) => o.classList.toggle('abierto', o === d));
    };
    d.addEventListener('mouseenter', abrir);
    d.addEventListener('click', abrir);
    d.addEventListener('focus', abrir);
    acordeon.append(d);
  });
}
