// Tráiler: mientras se reproduce, la música de la página se calla.

import { apartar } from './audio.js';

export function iniciarTrailer() {
  const video = document.getElementById('video');
  video.addEventListener('play', () => apartar(true));
  for (const e of ['pause', 'ended']) video.addEventListener(e, () => apartar(false));
}
