// Sonido: la música del juego más una capa generativa de terror cósmico.
//
// Los navegadores no dejan sonar una página hasta que el visitante hace clic,
// así que todo arranca en encender(true), que se llama desde un clic.

import { preferencia } from './util.js';

const RUTA = 'assets/audio/';
const ARCHIVOS = {
  templo: 'musica/templo.mp3',
  tension: 'musica/tension.mp3',
  interfaz: 'sfx/interfaz.mp3',
  fosforo: 'sfx/fosforo.mp3',
  alma: 'sfx/alma.mp3',
  hilo: 'sfx/hilo.mp3',
  conjuro: 'sfx/conjuro.mp3',
  aviso: 'sfx/aviso.mp3',
  destierro: 'sfx/destierro.mp3',
};

// Secciones que suenan con la pista de tensión; el resto, con la del templo.
const SECCIONES_TENSION = ['entidades', 'pisos', 'vigilia'];

const AC = window.AudioContext || window.webkitAudioContext;
let ctx = null;
let activo = false;
let listo = false;
const buf = {};
let master, sfxBus, capa, gTemplo, gTension, dronFiltro, respiroFiltro;
let pistaActual = 'templo';
let eventosT;

const boton = document.getElementById('sonido');
const botonTexto = document.getElementById('sonidoTxt');

async function cargar() {
  await Promise.all(Object.entries(ARCHIVOS).map(async ([clave, archivo]) => {
    const r = await fetch(RUTA + archivo);
    buf[clave] = await ctx.decodeAudioData(await r.arrayBuffer());
  }));
}

/** Pista en bucle; se recortan los silencios que el MP3 añade al principio y al final. */
function bucle(b, destino) {
  const s = ctx.createBufferSource();
  s.buffer = b;
  s.loop = true;
  s.loopStart = 0.06;
  s.loopEnd = b.duration - 0.06;
  s.connect(destino);
  s.start(0, 0.06);
  return s;
}

/** Ruido marrón en bucle (4 s): base del viento, la respiración y los susurros. */
function ruido() {
  const n = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  const d = n.getChannelData(0);
  let u = 0;
  for (let i = 0; i < d.length; i++) {
    u = (u + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    d[i] = u * 3.5;
  }
  const s = ctx.createBufferSource();
  s.buffer = n;
  s.loop = true;
  return s;
}

function montar() {
  master = ctx.createGain();
  master.gain.value = 0;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18;
  comp.ratio.value = 4;
  master.connect(comp);
  comp.connect(ctx.destination);

  // Eco largo: la firma del templo.
  const eco = ctx.createDelay(3);
  const realim = ctx.createGain();
  const ecoFiltro = ctx.createBiquadFilter();
  eco.delayTime.value = 0.62;
  realim.gain.value = 0.48;
  ecoFiltro.type = 'lowpass';
  ecoFiltro.frequency.value = 1800;
  eco.connect(ecoFiltro);
  ecoFiltro.connect(realim);
  realim.connect(eco);
  ecoFiltro.connect(master);

  sfxBus = ctx.createGain();
  sfxBus.gain.value = 0.55;
  sfxBus.connect(master);
  const envioEco = ctx.createGain();
  envioEco.gain.value = 0.35;
  sfxBus.connect(envioEco);
  envioEco.connect(eco);

  gTemplo = ctx.createGain();
  gTension = ctx.createGain();
  gTemplo.gain.value = 0.55;
  gTension.gain.value = 0;
  gTemplo.connect(master);
  gTension.connect(master);

  capa = ctx.createGain();
  capa.gain.value = 0.9;
  capa.connect(master);
  const capaEco = ctx.createGain();
  capaEco.gain.value = 0.25;
  capa.connect(capaEco);
  capaEco.connect(eco);

  // Dron: sierras graves desafinadas tras un filtro que respira.
  dronFiltro = ctx.createBiquadFilter();
  dronFiltro.type = 'lowpass';
  dronFiltro.frequency.value = 140;
  dronFiltro.Q.value = 6;
  const dronGain = ctx.createGain();
  dronGain.gain.value = 0.06;
  dronFiltro.connect(dronGain);
  dronGain.connect(capa);
  for (const [f, desafine] of [[36.7, 0], [36.9, 7], [51.9, -5], [73.4, 3]]) {
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = f;
    o.detune.value = desafine;
    o.connect(dronFiltro);
    o.start();
  }
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.045;
  lfoGain.gain.value = 90;
  lfo.connect(lfoGain);
  lfoGain.connect(dronFiltro.frequency);
  lfo.start();

  // Respiración: ruido por un pasabanda que sigue a la antorcha de la portada.
  const r = ruido();
  respiroFiltro = ctx.createBiquadFilter();
  respiroFiltro.type = 'bandpass';
  respiroFiltro.frequency.value = 420;
  respiroFiltro.Q.value = 0.9;
  const respiro = ctx.createGain();
  respiro.gain.value = 0.06;
  r.connect(respiroFiltro);
  respiroFiltro.connect(respiro);
  respiro.connect(capa);
  r.start();
  const lfo2 = ctx.createOscillator();
  const lfo2Gain = ctx.createGain();
  lfo2.frequency.value = 0.11;
  lfo2Gain.gain.value = 0.05;
  lfo2.connect(lfo2Gain);
  lfo2Gain.connect(respiro.gain);
  lfo2.start();

  bucle(buf.templo, gTemplo);
  bucle(buf.tension, gTension);
  listo = true;
  programarEventos();
}

// ---- Sucesos lejanos al azar: campanas, susurros y oleadas ----

function campana() {
  const t = ctx.currentTime;
  const base = [98, 110, 123.5, 146.8][Math.floor(Math.random() * 4)];
  [1, 2.76, 5.4, 8.93].forEach((m, i) => { // parciales inarmónicos
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = base * m;
    o.detune.value = (Math.random() - 0.5) * 30;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.09 / (i + 1), t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 6 / (i * 0.6 + 1));
    o.connect(g);
    g.connect(capa);
    o.start(t);
    o.stop(t + 7);
  });
}

function oleada() {
  const t = ctx.currentTime;
  const s = ruido();
  const f = ctx.createBiquadFilter();
  const g = ctx.createGain();
  f.type = 'lowpass';
  f.frequency.setValueAtTime(120, t);
  f.frequency.exponentialRampToValueAtTime(2400, t + 3.2);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.22, t + 3.1);
  g.gain.linearRampToValueAtTime(0, t + 3.35); // se corta de golpe
  s.connect(f);
  f.connect(g);
  g.connect(capa);
  s.start(t);
  s.stop(t + 3.5);
}

function susurro() {
  const t = ctx.currentTime;
  const s = ruido();
  const f = ctx.createBiquadFilter();
  const g = ctx.createGain();
  f.type = 'bandpass';
  f.Q.value = 8;
  f.frequency.setValueAtTime(900 + Math.random() * 900, t);
  f.frequency.linearRampToValueAtTime(1400 + Math.random() * 1200, t + 1.4);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.12, t + 0.5);
  g.gain.linearRampToValueAtTime(0, t + 1.6);
  s.connect(f);
  if (ctx.createStereoPanner) { // pasa de un oído a otro
    const p = ctx.createStereoPanner();
    p.pan.value = Math.random() * 1.6 - 0.8;
    f.connect(p);
    p.connect(g);
  } else {
    f.connect(g);
  }
  g.connect(capa);
  s.start(t);
  s.stop(t + 1.8);
}

function programarEventos() {
  clearTimeout(eventosT);
  eventosT = setTimeout(() => {
    if (activo) {
      const r = Math.random();
      (r < 0.45 ? campana : r < 0.75 ? susurro : oleada)();
    }
    programarEventos();
  }, 7000 + Math.random() * 11000);
}

function fundir(gain, valor, segundos) {
  const t = ctx.currentTime;
  gain.gain.cancelScheduledValues(t);
  gain.gain.setValueAtTime(gain.gain.value, t);
  gain.gain.linearRampToValueAtTime(valor, t + segundos);
}

function pintarBoton() {
  boton.setAttribute('aria-pressed', String(activo));
  boton.setAttribute('aria-label', activo ? 'Silenciar' : 'Activar sonido');
  botonTexto.textContent = activo ? 'SONIDO: SÍ' : 'SONIDO: NO';
}

// ---- API pública ----

/** Enciende o apaga el sonido. Encenderlo por primera vez debe ocurrir dentro de un clic. */
export function encender(valor) {
  activo = valor;
  pintarBoton();
  preferencia.guardar('templo_sonido', valor ? '1' : '0');
  if (!valor) {
    if (ctx) fundir(master, 0, 0.8);
    return;
  }
  if (!ctx) {
    ctx = new AC();
    cargar()
      .then(() => {
        montar();
        fundir(master, 1, 2.5);
        sonar('fosforo', 0.9);
      })
      .catch((e) => console.warn('No se pudo cargar el audio:', e));
  } else {
    ctx.resume();
    fundir(master, 1, 1.2);
  }
}

/** Mientras suena el tráiler, la música de la página se aparta. */
export function apartar(valor) {
  if (listo && activo) fundir(master, valor ? 0 : 1, valor ? 0.4 : 1.2);
}

/** Un efecto de sonido corto. */
export function sonar(clave, volumen = 1, tono = 1) {
  if (!activo || !listo || !buf[clave]) return;
  const s = ctx.createBufferSource();
  const g = ctx.createGain();
  s.buffer = buf[clave];
  s.playbackRate.value = tono;
  g.gain.value = volumen;
  s.connect(g);
  g.connect(sfxBus);
  s.start();
}

/** Cambia de pista según la sección visible, con un fundido de 3 s. */
export function seccion(id) {
  if (!listo) return;
  const pista = SECCIONES_TENSION.includes(id) ? 'tension' : 'templo';
  if (pista === pistaActual) return;
  pistaActual = pista;
  fundir(gTemplo, pista === 'templo' ? 0.55 : 0, 3);
  fundir(gTension, pista === 'tension' ? 0.5 : 0, 3);
}

/** La respiración cambia de color con la posición de la antorcha (x, y entre 0 y 1). */
export function luz(x, y) {
  if (!listo) return;
  respiroFiltro.frequency.setTargetAtTime(250 + x * 900, ctx.currentTime, 0.3);
  dronFiltro.Q.setTargetAtTime(4 + y * 10, ctx.currentTime, 0.5);
}

export function iniciarAudio() {
  // Al hacer scroll rápido el dron se abre y se vuelve más tenso.
  let ultimoY = scrollY;
  let velocidad = 0;
  const abrirDron = (constante) => {
    if (listo) dronFiltro.frequency.setTargetAtTime(140 + velocidad * 500, ctx.currentTime, constante);
  };
  addEventListener('scroll', () => {
    velocidad = Math.min(1, velocidad + Math.abs(scrollY - ultimoY) / 600);
    ultimoY = scrollY;
    abrirDron(0.15);
  }, { passive: true });
  setInterval(() => { velocidad *= 0.85; abrirDron(0.4); }, 200);

  // Pausa al cambiar de pestaña.
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend();
    else if (activo) ctx.resume();
  });

  boton.addEventListener('click', () => encender(!activo));
}
