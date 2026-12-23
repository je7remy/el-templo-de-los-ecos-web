// Barra de progreso, menú que se oscurece al bajar, rombos laterales
// y sección activa (que también cambia la música).

import { seccion } from './audio.js';

const SECCIONES = ['inicio', 'historia', 'trailer', 'entidades', 'pisos', 'galeria', 'rasgos', 'vigilia', 'demo'];

export function iniciarNavegacion() {
  const progreso = document.getElementById('progreso');
  const menu = document.querySelector('nav.arriba');
  addEventListener('scroll', () => {
    const alto = document.documentElement.scrollHeight - innerHeight;
    progreso.style.width = (scrollY / alto) * 100 + '%';
    menu.classList.toggle('solida', scrollY > 60);
  }, { passive: true });

  const puntos = document.getElementById('puntos');
  for (const id of SECCIONES) {
    const a = document.createElement('a');
    a.href = '#' + id;
    a.title = id;
    puntos.append(a);
  }

  const enlaces = document.querySelectorAll('nav.arriba ul a, #puntos a');
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      const id = e.target.id;
      seccion(id);
      enlaces.forEach((a) => a.classList.toggle('activo', a.getAttribute('href') === '#' + id));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  SECCIONES.forEach((id) => io.observe(document.getElementById(id)));
}
