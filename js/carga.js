// Pantalla de carga: barra de brasa y, al terminar, la elección de sonido.

import { reducir } from './util.js';
import { encender } from './audio.js';

/** @param {() => void} alEntrar se llama cuando el visitante entra en la página. */
export function iniciarCarga(alEntrar) {
  const carga = document.getElementById('carga');
  const barra = carga.querySelector('.barra i');
  const num = carga.querySelector('.num');
  let p = 0;

  const iv = setInterval(() => {
    p = Math.min(100, p + Math.random() * 16 + 6);
    barra.style.width = p + '%';
    num.textContent = Math.round(p) + ' %';
    if (p >= 100) {
      clearInterval(iv);
      setTimeout(() => {
        carga.classList.add('elige');
        document.getElementById('conSonido').focus();
      }, 300);
    }
  }, reducir ? 10 : 110);

  const entrar = (conSonido) => {
    if (carga.classList.contains('fuera')) return;
    if (conSonido) encender(true);
    carga.classList.add('fuera');
    document.body.classList.add('listo');
    alEntrar();
    setTimeout(() => { carga.style.display = 'none'; }, 1200);
  };
  document.getElementById('conSonido').addEventListener('click', () => entrar(true));
  document.getElementById('sinSonido').addEventListener('click', () => entrar(false));
}
