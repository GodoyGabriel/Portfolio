# Gabriel Godoy — Portfolio

Portfolio editorial estático en español, preparado para GitHub Pages. No necesita compilación ni instalación de dependencias. JavaScript es opcional: agrega movimiento al entrar en las secciones; el contenido permanece visible sin él.

## Vista previa

Desde esta carpeta:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Abrí http://127.0.0.1:4173.

## Publicar en GitHub Pages

La publicación requiere confirmar el repositorio y aprobar que el contenido sea público.

1. Subí el contenido de esta carpeta a la raíz del repositorio elegido.
2. En **Settings → Pages**, elegí **Deploy from a branch**.
3. Seleccioná la rama que contiene los archivos y la carpeta **/(root)**; guardá.
4. Usá la URL que muestre GitHub Pages cuando termine la publicación.

Los recursos usan rutas relativas y funcionan tanto en un sitio de usuario como en un sitio de proyecto. No se incluye dominio personalizado ni un workflow de despliegue.

## Contenido y fuentes

- Trayectoria: perfil de LinkedIn, consultado durante la preparación.
- Tech Lead en Remitee: actualización aportada por Gabriel; LinkedIn todavía indica Software Developer. No se infiere una fecha de promoción.
- Forja: cifras agregadas de PostHog compartidas por Gabriel. Julio: 154; agosto: 83; septiembre: 99; octubre: 105; noviembre parcial: 102. Media aritmética: 108,6, presentada redondeada a 109. El año no fue informado.
- No se publican datos de usuarios ni sesiones individuales extraídos de analítica. `forja-panel.webp` es la imagen promocional que ya publica https://info.forja.team/img/panel-alumnos.webp; no proviene de una cuenta privada.
- Contacto: LinkedIn. Forja enlaza a https://info.forja.team/, dirección indicada por Gabriel para el portfolio. No se inventaron correo ni GitHub.

Editá los textos en `index.html` y el diseño en `styles.css`. Las fuentes se descargan de Google Fonts; si no están disponibles se usan las alternativas locales definidas en CSS. El sitio no carga analítica ni formularios.

## Verificación

El header fijo tiene fondo a todo el ancho e interior alineado, con altura de 76 px en escritorio y 68 px en móvil. Los enlaces internos reservan espacio para no tapar los títulos.

Revisar enlaces internos y archivos locales, navegación por teclado, ausencia de desborde horizontal en móvil y escritorio, preferencia de movimiento reducido y apertura de LinkedIn. Para ejecutar las pruebas locales de movimiento: `node --test portfolio/*.test.cjs` desde el directorio padre. La revisión visual y de teclado sigue siendo necesaria.
