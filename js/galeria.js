// Galería: pasa sola cada 5 s con fundido y zoom; flechas y miniaturas.

import { galeria } from './datos.js';
import { reducir, reiniciarAnimacion } from './util.js';
import { sonar } from './audio.js';

const INTERVALO = 5000;

export function iniciarGaleria() {
  const marco = document.getElementById('marco');
  const tiras = document.getElementById('tiras');
  const pie = document.getElementById('galPie');
  const imgs = [];
  let actual = 0;
  let temporizador;

  galeria.forEach((g, k) => {
    const im = document.createElement('img');
    im.src = g.grande;
    im.alt = g.pie;
    im.width = 1600;
    im.height = 900;
    im.loading = k === 0 ? 'eager' : 'lazy';
    marco.prepend(im);
    imgs.push(im);

    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', g.pie);
    const mini = document.createElement('img');
    mini.src = g.mini;
    mini.alt = '';
    mini.loading = 'lazy';
    b.append(mini, document.createElement('i'));
    b.addEventListener('click', () => ir(k, true));
    tiras.append(b);
  });

  function ir(k, porUsuario = false) {
    actual = (k + imgs.length) % imgs.length;
    if (porUsuario) sonar('alma', 0.35);
    imgs.forEach((im, q) => {
      if (q === actual) im.loading = 'eager';
      im.classList.toggle('ver', q === actual);
    });
    pie.textContent = galeria[actual].pie;
    tiras.querySelectorAll('button').forEach((b, q) => {
      b.classList.toggle('activo', q === actual);
      reiniciarAnimacion(b.querySelector('i'));
    });
    clearTimeout(temporizador);
    if (!reducir) temporizador = setTimeout(() => ir(actual + 1), INTERVALO);
  }

  document.getElementById('galIzq').addEventListener('click', () => ir(actual - 1, true));
  document.getElementById('galDer').addEventListener('click', () => ir(actual + 1, true));
  ir(0);
}
