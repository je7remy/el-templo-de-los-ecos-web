# El Templo de los Ecos — página web

Página de presentación de **El Templo de los Ecos**, un roguelite de terror cósmico en pixel art hecho en Godot.
Es un sitio estático (HTML, CSS y JavaScript sin dependencias ni paso de compilación) listo para GitHub Pages.

**En línea:** https://je7remy.github.io/el-templo-de-los-ecos-web/

**Jugar:** [itch.io](https://je7remy.itch.io/el-templo-de-los-ecos) · [Game Jolt](https://gamejolt.com/games/el-templo-de-los-ecos/1125296)

## Estructura

```
.
├── index.html            Página principal (solo marcado)
├── 404.html              Página de error de GitHub Pages
├── css/
│   ├── base.css          Tipografías, variables de color y estilos base
│   ├── componentes.css   Pantalla de carga, navegación y botón de sonido
│   ├── secciones.css     Portada y cada sección de la página
│   └── responsive.css    Móvil y movimiento reducido
├── js/                   Módulos ES (type="module")
│   ├── main.js           Punto de entrada: arranca cada parte
│   ├── config.js         Enlace del juego en itch.io
│   ├── datos.js          Textos e imágenes de entidades, pisos y galería
│   ├── util.js           Utilidades compartidas
│   ├── audio.js          Música, capa generativa de terror cósmico y efectos
│   ├── carga.js          Pantalla de carga y elección de sonido
│   ├── portada.js        Título, lema, antorcha, brasas y parallax
│   ├── navegacion.js     Progreso, menú y sección activa
│   ├── revelar.js        Animaciones al bajar
│   ├── entidades.js      Selector de entidades
│   ├── pisos.js          Acordeón de los pisos
│   ├── galeria.js        Galería de capturas
│   ├── trailer.js        Calla la música de la página mientras suena el tráiler
│   ├── interfaz.js       Cartas 3D y sonidos de la interfaz
│   └── demo.js           Botones de jugar: enlazan a itch.io
├── assets/
│   ├── img/
│   │   ├── capturas/     Capturas 1600×900 y miniaturas 480×270 (WebP)
│   │   ├── capsulas/     Cápsula de cabecera e imagen para compartir
│   │   ├── fondos/       Fondo de la portada
│   │   └── sprites/      Tiras de animación (4 o 6 fotogramas)
│   ├── video/            Tráiler en 1280×720 y su imagen fija
│   ├── audio/
│   │   ├── musica/       templo.mp3 y tension.mp3 (bucles de 64 s)
│   │   └── sfx/          Efectos cortos
│   ├── fonts/            Jacquard 24 y Jersey 15 (WOFF2) con su licencia OFL
│   └── favicon.svg
├── CREDITOS.md           Autores y licencias de los recursos
├── robots.txt
└── .nojekyll             Sirve los archivos tal cual, sin Jekyll
```

## Probar en tu equipo

Los módulos de JavaScript y la carga del audio no funcionan abriendo `index.html` con doble clic: hace falta un servidor local.

```bash
cd el-templo-de-los-ecos-web
python3 -m http.server 8000
```

Luego abre http://localhost:8000.

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta a la rama `main` del repositorio `el-templo-de-los-ecos-web`.
2. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`, **Save**.
3. A los pocos minutos la página está en `https://je7remy.github.io/el-templo-de-los-ecos-web/`.

Si el repositorio se llama de otra forma, cambia esa dirección en `index.html` (etiquetas `og:image` y `og:url`) y en `404.html`.

## Cambiar contenido

- **Textos de entidades, pisos y galería:** `js/datos.js`.
- **Textos fijos** (historia, características, Vigilia, compra): `index.html`.
- **Enlace del juego en itch.io:** `ENLACE_ITCH` en `js/config.js`. Mientras esté vacío, los botones dicen «Próximamente».
- **Colores:** variables al principio de `css/base.css`.
- **Qué secciones suenan con la pista de tensión:** `SECCIONES_TENSION` en `js/audio.js`.

## Accesibilidad

- Si el sistema pide reducir el movimiento, las animaciones se desactivan.
- El sonido solo empieza si el visitante lo elige, se puede silenciar en cualquier momento y se pausa al cambiar de pestaña.
- Todo se puede usar con teclado.

## Créditos

Ver [CREDITOS.md](CREDITOS.md).
