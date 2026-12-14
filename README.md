# ¿Intervenir o investigar?

Web estática de autoaprendizaje del taller «¿Intervenir o investigar? Claves prácticas para delimitar el problema, formular objetivos y hacer un buen TFM», del Máster Universitario en Intervención Social Familiar Sistémica.

El texto sale de `contenido_taller.md` (las 41 diapositivas y sus notas), reescrito para el estudiante en `data/contenido.js`. La interfaz se genera desde esos datos.

## Cómo verla en local

Desde la raíz del repositorio:

```bash
npx --yes serve .
```

O, si prefieres no usar npm:

```bash
python3 -m http.server 8000
```

Abre la dirección que indique el servidor y entra por `#/inicio` (por ejemplo `http://localhost:8000/#/inicio`).

## GitHub Pages

El sitio se publica desde la **raíz** de la rama `main`, no desde `/docs`. Así `index.html` sirve la portada sin paso de compilación.

1. En el repositorio, entra en Settings, Pages.
2. En Build and deployment, elige Deploy from a branch.
3. Rama `main` y carpeta `/ (root)`. Guarda.
4. La dirección queda en `https://<usuario>.github.io/<repositorio>/`.

Las rutas son relativas y la navegación va por hash (`#/parada/3`, `#/glosario`…). En un sitio de proyecto (`/<repositorio>/`) siguen funcionando, porque no hay rutas que empiecen por `/`.

El archivo `.nojekyll` evita que GitHub Pages ignore carpetas que empiezan por guion bajo y procese el HTML con Jekyll.

## Carpeta `assets`

Ahí van los materiales gráficos. Los nombres exactos están en `assets/LEEME.md`: `cabecera.jpg`, `logo_color.png`, `logo_white.png`, `cadena.gif`, `caminos.gif`, `embudo.gif`, `diana.gif`, `checklist.gif` y `crono.gif`.

Hasta que no estén, la web se puede recorrer igual: cada figura deja su pie y un hueco.

## Progreso

Paradas visitadas, ejercicios hechos y casillas de la lista de revisión se guardan en `localStorage` de ese navegador (clave `tfm-taller-progreso-v1`). No hay cookies ni analítica. El botón «Reiniciar progreso», en el pie, borra ese guardado.

## Archivos

| Ruta | Función |
| --- | --- |
| `index.html` | Cascarón: cabecera, menú, contenido y pie |
| `css/estilos.css` | Estilos, impresión y movimiento reducido |
| `js/app.js` | Rutas, ejercicios y herramientas |
| `data/contenido.js` | Textos del recorrido |
| `contenido_taller.md` | Fuente del taller |
| `assets/` | Imágenes y GIF |
| `.nojekyll` | Publicación en GitHub Pages |

## Impresión

En la parada 7 y en el glosario hay un botón de imprimir. La hoja de estilos de impresión deja la lista de comprobación y el glosario, y retira el menú.
