// Portada: título letra a letra, lema a máquina, antorcha que sigue al cursor,
// brasas que suben y parallax al bajar.

import { reducir, escribirTexto } from './util.js';
import { lema } from './datos.js';
import { luz } from './audio.js';

const portada = document.getElementById('inicio');

/** Parte el título en palabras (que no se corten) y letras (que entran una a una). */
function prepararTitulo() {
  const t = document.getElementById('titulo');
  const palabras = t.textContent.split(' ');
  t.textContent = '';
  let n = 0;
  palabras.forEach((palabra, k) => {
    if (k) t.append(' ');
    const span = document.createElement('span');
    span.className = 'palabra';
    span.setAttribute('aria-hidden', 'true');
    for (const letra of palabra) {
      const l = document.createElement('span');
      l.style.setProperty('--i', n++);
      l.textContent = letra;
      span.append(l);
    }
    t.append(span);
  });
}

/** Luz de antorcha: sigue al puntero; sin puntero, deambula sola. */
function antorcha() {
  const sombra = document.getElementById('sombra');
  let tx = 0.3, ty = 0.62, ax = 0.3, ay = 0.62, manual = false, t = 0;
  portada.addEventListener('pointermove', (e) => {
    const r = portada.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width;
    ty = (e.clientY - r.top) / r.height;
    manual = true;
  });
  portada.addEventListener('pointerleave', () => { manual = false; });

  const cuadro = () => {
    t += 0.008;
    if (!manual) {
      tx = 0.35 + Math.sin(t) * 0.22;
      ty = 0.6 + Math.sin(t * 1.7) * 0.12;
    }
    ax += (tx - ax) * 0.08;
    ay += (ty - ay) * 0.08;
    if (manual) luz(ax, ay);
    const parpadeo = 1 + Math.sin(performance.now() / 90) * 0.02 + Math.random() * 0.02;
    sombra.style.background = `radial-gradient(circle ${270 * parpadeo}px at ${ax * 100}% ${ay * 100}%,` +
      'rgba(255,150,60,.10) 0, rgba(0,0,0,0) 35%, rgba(5,3,4,.6) 60%, rgba(5,3,4,.94) 100%)';
    requestAnimationFrame(cuadro);
  };
  cuadro();
}

/** Brasas que suben (canvas). */
function brasas() {
  if (reducir) return;
  const cv = document.getElementById('brasas');
  const cx = cv.getContext('2d');
  const ajustar = () => { cv.width = portada.clientWidth; cv.height = portada.clientHeight; };
  ajustar();
  addEventListener('resize', ajustar);

  const nueva = (enCualquierAltura) => ({
    x: Math.random() * cv.width,
    y: enCualquierAltura ? Math.random() * cv.height : cv.height + 10,
    v: 0.3 + Math.random() * 1.1,
    r: Math.random() * 2.2 + 0.6,
    f: Math.random() * 6,
    a: 0.4 + Math.random() * 0.6,
  });
  const ps = Array.from({ length: 90 }, () => nueva(true));

  const dibujar = () => {
    cx.clearRect(0, 0, cv.width, cv.height);
    cx.globalCompositeOperation = 'lighter';
    ps.forEach((q, k) => {
      q.y -= q.v;
      q.x += Math.sin((q.y + q.f * 40) / 40) * 0.5;
      q.f += 0.02;
      const g = cx.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r * 4);
      g.addColorStop(0, `rgba(255,190,110,${q.a})`);
      g.addColorStop(1, 'rgba(255,80,20,0)');
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(q.x, q.y, q.r * 4, 0, Math.PI * 2);
      cx.fill();
      if (q.y < -20) ps[k] = nueva(false);
    });
    requestAnimationFrame(dibujar);
  };
  dibujar();
}

function parallax() {
  const fondo = portada.querySelector('.fondo');
  const vigia = portada.querySelector('.vigia');
  addEventListener('scroll', () => {
    const y = scrollY;
    if (y < innerHeight * 1.2) {
      fondo.style.translate = `0 ${y * 0.35}px`;
      vigia.style.marginBottom = `${-y * 0.15}px`;
    }
  }, { passive: true });
}

export function iniciarPortada() {
  prepararTitulo();
  antorcha();
  brasas();
  parallax();
}

/** Se llama al entrar: escribe el lema cuando el título ya ha aparecido. */
export function escribirLema() {
  escribirTexto(document.getElementById('lema'), lema, { retraso: 1400 });
}
