// Aparición al bajar: .aparece sube y se funde; .cortina se descubre de izquierda
// a derecha; [data-cuenta] cuenta hasta su número.

function contar(el) {
  const fin = Number(el.dataset.cuenta);
  const paso = Math.max(1, Math.ceil(fin / 30));
  let n = 0;
  const s = () => {
    n = Math.min(fin, n + paso);
    el.textContent = n;
    if (n < fin) setTimeout(s, 40);
  };
  s();
}

export function iniciarRevelar() {
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('visto');
      e.target.querySelectorAll('[data-cuenta]').forEach(contar);
      io.unobserve(e.target);
    }
  }, { threshold: 0.18 });
  document.querySelectorAll('.aparece').forEach((el) => io.observe(el));

  // Un elemento recortado con clip-path no cuenta como visible: se observa a su padre.
  const ioCortina = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.querySelectorAll(':scope > .cortina').forEach((c) => c.classList.add('visto'));
      ioCortina.unobserve(e.target);
    }
  }, { threshold: 0.15 });
  document.querySelectorAll('.cortina').forEach((el) => ioCortina.observe(el.parentElement));
}
