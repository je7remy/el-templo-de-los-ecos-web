// Punto de entrada: arranca cada parte de la página.

import { iniciarAudio } from './audio.js';
import { iniciarCarga } from './carga.js';
import { iniciarPortada, escribirLema } from './portada.js';
import { iniciarNavegacion } from './navegacion.js';
import { iniciarRevelar } from './revelar.js';
import { iniciarEntidades } from './entidades.js';
import { iniciarPisos } from './pisos.js';
import { iniciarGaleria } from './galeria.js';
import { iniciarInterfaz } from './interfaz.js';
import { iniciarDemo } from './demo.js';
import { iniciarTrailer } from './trailer.js';

iniciarAudio();
iniciarPortada();
iniciarNavegacion();
iniciarRevelar();
iniciarEntidades();
iniciarPisos();
iniciarGaleria();
iniciarInterfaz();
iniciarDemo();
iniciarTrailer();
iniciarCarga(escribirLema);
