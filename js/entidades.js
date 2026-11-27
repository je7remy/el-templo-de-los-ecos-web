// Selector de entidades: sprite animado, aura, captura de su piso de fondo,
// regla y texto a máquina. Cambia sola cada 7 s.

import { entidades } from './datos.js';
import { reducir, reiniciarAnimacion, escribirTexto } from './util.js';
import { sonar } from './audio.js';

const INTERVALO = 7000;
const MINI = 62; // alto de las miniaturas, en px

export function iniciarEntidades() {
  const lista = document.getElementById('entLista');
  const sprite = document.getElementById('sprite');
  const telon = document.getElementById('telon');
  const aura = document.getElementById('aura');
  const nombre = document.getElementById('entNombre');
  const texto = document.getElementById('entTexto');
  let actual = 0;
  let temporizador;
  let cancelarTexto = () => {};

  // Precarga de los fondos para que el cambio no parpadee.
  entidades.forEach((e) => { new Image().src = e.fondo; });

  entidades.forEach((e, k) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', e.nombre);
    const mini = document.createElement('span');
    mini.style.backgroundImage = `url(${e.sprite})`;
    mini.style.backgroundSize = `${(e.ancho * 4 * MINI) / e.alto}px ${MINI}px`;
    b.append(mini, document.createElement('i'));
    b.addEventListener('click', () => mostrar(k, true));
    lista.append(b);
  });

  function mostrar(k, porUsuario = false) {
    actual = k;
    const e = entidades[k];
    sonar(porUsuario ? 'conjuro' : 'hilo', porUsuario ? 0.5 : 0.18);

    const maxAncho = innerWidth < 820 ? 300 : 440;
    const escala = Math.max(3, Math.min(7, Math.floor(Math.min(420 / e.alto, maxAncho / e.ancho))));
    sprite.style.width = e.ancho * escala + 'px';
    sprite.style.height = e.alto * escala + 'px';
    sprite.style.backgroundImage = `url(${e.sprite})`;
    sprite.style.backgroundSize = '400% 100%';
    sprite.setAttribute('aria-label', e.nombre);
    reiniciarAnimacion(sprite);
    aura.style.setProperty('--aura', e.aura);

    telon.classList.add('cambia');
    setTimeout(() => {
      telon.style.backgroundImage = `url(${e.fondo})`;
      telon.classList.remove('cambia');
    }, 350);

    document.getElementById('entNum').textContent = e.piso;
    nombre.textContent = e.nombre;
    reiniciarAnimacion(nombre);
    document.getElementById('entRegla').textContent = e.regla;
    cancelarTexto();
    cancelarTexto = escribirTexto(texto, e.texto, { paso: 2, ms: 14, azar: 0 });

    lista.querySelectorAll('button').forEach((b, q) => {
      b.classList.toggle('activo', q === k);
      reiniciarAnimacion(b.querySelector('i'));
    });

    clearTimeout(temporizador);
    if (!reducir) temporizador = setTimeout(() => mostrar((actual + 1) % entidades.length), INTERVALO);
  }

  mostrar(0);
}
