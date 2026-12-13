// Contenido de la página: entidades, pisos y galería.
// Para cambiar textos o imágenes, edita solo este archivo.

const CAPTURAS = 'assets/img/capturas/';
const SPRITES = 'assets/img/sprites/';

export const entidades = [
  {
    nombre: 'El Testigo',
    piso: 'PISO I · SALA DEL TESTIGO',
    regla: 'NO TE MUEVAS',
    sprite: SPRITES + 'testigo.png', ancho: 48, alto: 64,
    aura: 'rgba(200, 40, 50, .45)',
    fondo: CAPTURAS + 'testigo.webp',
    texto: 'Solo te persigue si el ojo del muro está abierto y te mueves. Solo puedes herirlo cuando el ojo se cierra. Si el ojo tiembla, quédate quieto.',
  },
  {
    nombre: 'Tejedora de Raíz',
    piso: 'PISO IV · EL CLAUSTRO ENRAIZADO',
    regla: 'TEME AL FUEGO',
    sprite: SPRITES + 'tejedora.png', ancho: 48, alto: 64,
    aura: 'rgba(255, 120, 40, .5)',
    fondo: CAPTURAS + 'tejedora.webp',
    texto: 'Apenas nota los golpes. Las enredaderas secas arden y el fuego se propaga: atráela hasta las llamas antes de que te alcance.',
  },
  {
    nombre: 'Mastín de bronce',
    piso: 'PISO V · EL LABERINTO',
    regla: 'INMUNE, PERO TEME AL FUEGO',
    sprite: SPRITES + 'mastin.png', ancho: 48, alto: 64,
    aura: 'rgba(210, 150, 60, .45)',
    fondo: CAPTURAS + 'mastines.webp',
    texto: 'Ningún arma lo hiere. Ronda el laberinto y huye de la antorcha, pero la antorcha se consume. Rescata al peregrino atrapado antes de que se apague.',
  },
  {
    nombre: 'La Que No Aparta la Vista',
    piso: 'PISO VII · LA MIRADA',
    regla: 'NO LE DES LA ESPALDA',
    sprite: SPRITES + 'vigia.png', ancho: 64, alto: 96,
    aura: 'rgba(179, 38, 58, .6)',
    fondo: CAPTURAS + 'vigia.webp',
    texto: 'Rodea la sala con ojos en el pecho. Solo ataca si le das la espalda o corres. Aguanta su mirada mientras finge acercarse y hace ruido a tu espalda.',
  },
  {
    nombre: 'El Coloso',
    piso: 'PISO IX · EL PÓRTICO',
    regla: 'INMUNE A LOS GOLPES',
    sprite: SPRITES + 'coloso.png', ancho: 128, alto: 160,
    aura: 'rgba(160, 150, 130, .45)',
    fondo: CAPTURAS + 'coloso.webp',
    texto: 'Una estatua viva del tamaño de la sala. Sal del círculo rojo cuando pisa, atráelo junto a una columna agrietada y golpéala para que caiga sobre él.',
  },
];

export const pisos = [
  { rom: 'I', nombre: 'El Despertar', texto: 'Despiertas a oscuras. Madera, fósforos y el primer ojo en el muro.', fondo: CAPTURAS + 'testigo.webp' },
  { rom: 'II', nombre: 'Los Peregrinos', texto: 'Un peregrino se ofrece a reunir almas contigo. Casi siempre te traiciona.' },
  { rom: 'III', nombre: 'La Cacería', texto: 'Caza al Segador de Hilos con tres aliados. No pises su línea roja.' },
  { rom: 'IV', nombre: 'El Claustro Enraizado', texto: 'Las enredaderas arden y las Tejedoras temen al fuego.', fondo: CAPTURAS + 'tejedora.webp' },
  { rom: 'V', nombre: 'El Laberinto de los Mastines', texto: 'Mastines de bronce inmunes y una antorcha que se consume.', fondo: CAPTURAS + 'mastines.webp' },
  { rom: 'VI', nombre: 'La Ofrenda', texto: 'Un piso sin entidades. El Mercader Silencioso cobra antes y nunca muestra el manto.' },
  { rom: 'VII', nombre: 'La Que No Aparta la Vista', texto: 'Aguanta su mirada. Darle la espalda es morir.', fondo: CAPTURAS + 'vigia.webp' },
  { rom: 'VIII', nombre: 'Las Salas que Cambian', texto: 'Las salas del primer piso, alteradas. Una inscripción con tu nombre miente.' },
  { rom: 'IX', nombre: 'El Coloso del Pórtico', texto: 'Arietes que embisten en línea recta y un coloso que solo cae con las columnas.', fondo: CAPTURAS + 'coloso.webp' },
  { rom: 'X', nombre: 'La Cosecha', texto: 'Enciende los braseros del ritual. El Hermano Mayor te espera con tres reglas robadas.', fondo: CAPTURAS + 'hermano-mayor.webp' },
  { rom: 'II', arco: true, nombre: 'Más abajo · pisos XI-XXVII', texto: 'Diecisiete pisos del juego completo: un sótano de hormigón, un bosque bajo un cielo pintado, una cumbre helada, una isla, el mar, el vientre de una ballena, un desierto bajo tierra y las Siete Puertas.', fondo: CAPTURAS + 'cumbre.webp' },
  { rom: 'III', arco: true, nombre: 'Lo que hay debajo · pisos XXVIII-XXXVII', texto: 'Diez pisos más, hasta el corazón del templo: el archivo de las vidas, un mercado de mil caras, un río que pesca almas, un coro de hermanos y la Fuente. Cuatro finales según lo que decidas.', fondo: CAPTURAS + 'pescador.webp' },
];

export const galeria = [
  { img: 'testigo', pie: 'I-3 · Sala del Testigo: con el ojo cerrado, el Testigo es vulnerable.' },
  { img: 'tejedora', pie: 'IV-2 · Las enredaderas arden y la Tejedora de Raíz teme al fuego.' },
  { img: 'mastines', pie: 'V-2 · El laberinto de los mastines y un peregrino atrapado.' },
  { img: 'vigia', pie: 'VII-2 · La Que No Aparta la Vista: aguanta su mirada.' },
  { img: 'coloso', pie: 'IX-3 · El Coloso: hazlo caer bajo una columna agrietada.' },
  { img: 'hermano-mayor', pie: 'X-4 · El Hermano Mayor, agotado; tus aliados luchan contigo.' },
  { img: 'cumbre', pie: 'XV-1 · La Cumbre Helada: la tormenta no deja ver y el frío te come la vida.' },
  { img: 'isla', pie: 'XX-1 · La Isla de los Ahogados: un árbol con frutas de todos los colores.' },
  { img: 'mar', pie: 'XXI-1 · El Mar de los Fantasmas: un bote sin remos y una corriente que no pregunta.' },
  { img: 'pescador', pie: 'XXXIV-4 · El Gran Pescador: enciende un farol para que se enrede; Roque pelea a tu lado.' },
  { img: 'coro', pie: 'XXXV-1 · El Coro de los Hermanos: si solo caminas, son muros.' },
  { img: 'primer-hermano', pie: 'XXXV-4 · El Primer Hermano copia lo último que hiciste.' },
  { img: 'vigilia', pie: 'La Vigilia: centinelas y campanas contra las fases sin fin.' },
].map((g) => ({ ...g, grande: CAPTURAS + g.img + '.webp', mini: CAPTURAS + g.img + '-mini.webp' }));

export const lema = 'Cada entidad obedece una regla: unas solo te ven si te mueves, otras temen al fuego, otras atacan si les das la espalda.';
