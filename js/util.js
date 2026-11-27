// Utilidades compartidas.

/** true si el sistema pide reducir el movimiento. */
export const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Vuelve a lanzar la animación CSS de un elemento. */
export function reiniciarAnimacion(el) {
  el.style.animation = 'none';
  void el.offsetWidth; // fuerza el recálculo
  el.style.animation = '';
}

/** Escribe un texto letra a letra. Devuelve una función para cancelarlo. */
export function escribirTexto(el, texto, { retraso = 0, paso = 1, ms = 22, azar = 30 } = {}) {
  let i = 0;
  let t;
  el.textContent = '';
  if (reducir) {
    el.textContent = texto;
    return () => {};
  }
  const siguiente = () => {
    i += paso;
    el.textContent = texto.slice(0, i);
    if (i < texto.length) t = setTimeout(siguiente, ms + Math.random() * azar);
  };
  t = setTimeout(siguiente, retraso);
  return () => clearTimeout(t);
}

/** Lee y guarda preferencias sin romper si el navegador bloquea el almacenamiento. */
export const preferencia = {
  leer(clave) {
    try { return localStorage.getItem(clave); } catch { return null; }
  },
  guardar(clave, valor) {
    try { localStorage.setItem(clave, valor); } catch { /* sin almacenamiento */ }
  },
};
