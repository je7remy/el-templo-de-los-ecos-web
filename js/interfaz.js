// Detalles de interfaz: cartas que se inclinan bajo el cursor y sonidos al
// pasar por botones y enlaces.

import { reducir } from './util.js';
import { sonar } from './audio.js';

function cartas() {
  document.querySelectorAll('.carta').forEach((c) => {
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%');
      c.style.setProperty('--my', y * 100 + '%');
      if (!reducir) {
        c.style.transform = `perspective(700px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-4px)`;
      }
    });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });
}

function sonidos() {
  // Delegación: también cubre los botones que se crean después (entidades, galería).
  const SELECTOR = 'nav.arriba a, .boton, #entLista button, #galeria .tiras button, .flecha';
  document.addEventListener('pointerover', (e) => {
    const el = e.target.closest(SELECTOR);
    if (el && !el.contains(e.relatedTarget)) sonar('interfaz', 0.35, 0.9 + Math.random() * 0.2);
  });
  document.querySelectorAll('.boton').forEach((b) => b.addEventListener('click', () => sonar('destierro', 0.5)));
}

export function iniciarInterfaz() {
  cartas();
  sonidos();
}
