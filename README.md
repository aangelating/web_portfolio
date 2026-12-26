# Ángela Ting — Portfolio

Un portfolio multidisciplinar que muestra mi trabajo en diseño web, desarrollo front-end, animación 2D e ilustración.

- **Web publicada:** [angelatingportfolio.vercel.app](https://angelatingportfolio.vercel.app/)
- **GitHub:** [aangelating/web_portfolio](https://github.com/aangelating/web_portfolio)
- **Figma:** [Diseño del portfolio](https://www.figma.com/design/9RrNb4P8AtAL7apk1HcG2B/angela_ting_potfolio_vo02?node-id=106-454)

## Descripción del proyecto

Esta web reúne mis proyectos seleccionados, mi trayectoria creativa y mis áreas de trabajo. Su dirección visual se desarrolló en Figma para la PEC 3 y se trasladó a una maqueta multipágina en HTML y CSS para la PEC 4.

El diseño está pensado para escritorio, con ajustes responsive para tablet y móvil. Para la PEC 5 se ha incorporado JavaScript para añadir interactividad al portfolio, incluyendo un menú responsive, una galería de ilustraciones generada dinámicamente, popups interactivos y un vídeo cuya reproducción está vinculada al desplazamiento de la página.

## Páginas

| Página | Descripción |
|---|---|
| `index.html` | Inicio: presentación y enlaces a About y Works |
| `about.html` | Sobre mí: trayectoria, herramientas, redes sociales y un formulario de contacto solo visual |
| `work.html` | Resumen de trabajos con enlaces a cada categoría |
| `work_web.html` | Proyectos de diseño web y front-end |
| `work_animation.html` | Animación 2D: DemoReel y mosaico de proyectos |
| `work_illustration.html` | Galería de ilustraciones generada dinámicamente mediante JavaScript |
| `work_game.html` | Presentación del proyecto de juego. El minijuego "Catch the Fish" está pendiente de desarrollo |
| `cards_illustration/illus_*.html` | Una página por cada una de las 15 ilustraciones |
| `interactive/interactive.html` | Experiencia interactiva con vídeo vinculado al scroll |
| `interactive/room.html` | Escenario interactivo con un tablero y elementos que abren ventanas emergentes |
| `interactive/desk.html` | Espacio interactivo en desarrollo, con popups y enlaces a páginas web externas |

## Mapa de páginas y navegación

```mermaid
flowchart TD
    header["Navegación del header<br>(en las páginas que la incluyen)"]
    header --> index
    header --> about
    header --> work
    header --> interactive

    index["index.html<br>Inicio"]
    about["about.html<br>Sobre mí"]
    work["work.html<br>Trabajos"]
    interactive["interactive/interactive.html<br>Vídeo interactivo"]
    room["interactive/room.html<br>Room / Board"]
    desk["interactive/desk.html<br>Desk"]

    index -- "botones del hero" --> about
    index -- "botones del hero" --> work

    work -- "tarjetas de trabajos" --> web
    work -- "tarjetas de trabajos" --> animation
    work -- "tarjetas de trabajos" --> illustration
    work -- "tarjetas de trabajos" --> game

    subgraph works["Páginas de trabajos (enlazadas entre sí con work-nav)"]
        web["work_web.html"]
        animation["work_animation.html"]
        illustration["work_illustration.html"]
        game["work_game.html"]
    end

    illustration -- "clic en una imagen" --> cards["15 páginas de ilustración<br>cards_illustration/illus_*.html"]
    cards -- "breadcrumb" --> illustration
    cards -- "breadcrumb" --> work
```

## Componentes reutilizables

| Componente | Bloque BEM | Se usa en |
|---|---|---|
| Header con navegación y menú móvil | `header`, `nav`, `popup-menu` | Páginas del portfolio |
| Footer con redes sociales y email | `footer` | Páginas del portfolio |
| Navegación de Works | `work-nav` | Las cuatro páginas de Works |
| Tarjetas de proyecto | `work-card`, `web-projects__card`, `game__card` | Páginas Works, Web y Game |
| Detalle de ilustración | `illustrations-card` | Las 15 páginas de ilustración |
| Breadcrumb | `breadcrumb` | Las 15 páginas de ilustración |

Clases de utilidad compartidas entre páginas: `section`, `block`, `heading--title` a `heading--navigation` y `font-link`. No forman parte de ningún bloque BEM y definen el ancho del layout o la tipografía.

## Cambios respecto a Figma

El diseño sigue el de la PEC 3. Los cambios siguientes se hicieron para adaptarlo al navegador y a las interacciones previstas:

- **Menú móvil:** el diseño de Figma muestra el menú, pero no cómo se abre. Se ha implementado un menú popup a pantalla completa que se abre y se cierra mediante JavaScript.
- **Tarjetas de Works:** la descripción de cada tarjeta aparece al pasar el ratón o al enfocarla con el teclado. En pantallas táctiles sin hover, las descripciones permanecen visibles.
- **Comportamiento responsive:** el diseño se centra en escritorio. Por debajo de 1024px, las tarjetas de Works pasan a dos columnas y el mosaico de ilustraciones pasa a una sola columna. Por debajo de 768px, el mosaico de animación, las tarjetas de proyecto y el footer se apilan en una columna, y la navegación del header se sustituye por el botón de menú.
- **Tipografía fluida:** los encabezados y los textos usan `clamp()` para escalar entre los tamaños de móvil y de escritorio.
- **Páginas de ilustración:** cada ilustración tiene su propia página y su breadcrumb, lo que facilita la navegación por la galería y da a cada pieza su propia dirección y su propia vista previa al compartirla en redes.
- **Metadatos de página:** las páginas incluyen título, meta descripción, etiquetas Open Graph y Twitter, y favicon.
- **Room / Board:** se ha modificado la navegación respecto al diseño inicial de Figma. La experiencia ya no utiliza desplazamiento horizontal; el contenido se organiza para acceder a los distintos elementos interactivos mediante popups.
- **Desk:** se ha replanteado la interacción respecto a la propuesta inicial. Ya no se abrirá un teléfono ni un escritorio de ordenador. En su lugar, se podrán abrir ventanas emergentes con contenido o acceder a páginas web externas, como YouTube y otros recursos.

## Interactividad con JavaScript

En la PEC 5 se ha incorporado JavaScript al portfolio para añadir interacciones y animaciones que mejoran la navegación y la experiencia de usuario.

### Interacciones implementadas

| Interacción | Página | Funcionamiento |
|---|---|---|
| Menú responsive | Páginas con navegación | El menú móvil se abre y se cierra mediante JavaScript. |
| Galería dinámica | `work_illustration.html` | Las imágenes de las 15 ilustraciones se generan e insertan dinámicamente en el HTML mediante JavaScript. |
| Popups interactivos | `interactive/room.html` | Los elementos del tablero permiten abrir y cerrar ventanas emergentes con información y contenido visual. |
| Vídeo interactivo | `interactive/interactive.html` | La reproducción del vídeo está vinculada al desplazamiento de la página mediante JavaScript en la versión escritorio. |

### Organización del JavaScript

El código se organiza en archivos externos según su funcionalidad:

- `js/index.js`: controla la apertura y el cierre del menú responsive.
- `js/illustration.js`: genera dinámicamente la galería de ilustraciones.
- `js/board.js`: controla la apertura y el cierre de los popups del tablero.
- `js/interactive.js`: controla la reproducción del vídeo en función del scroll.

La inicialización de Lenis se mantiene en el HTML de la página interactiva siguiendo las indicaciones del profesor. Esta librería permite gestionar el desplazamiento suave de la página.

### Estado de desarrollo

- **Room / Board:** `interactive/room.html`. Interacción del tablero y sus popups implementada. Pendiente de revisión.
- **Interactive:** `interactive/interactive.html`. Vídeo vinculado al scroll implementado. Pendiente de revisión.
- **Desk:** `interactive/desk.html`. En desarrollo. Se prevé incorporar popups y enlaces a páginas web externas.

## Trabajo pendiente

- Revisar y comprobar el funcionamiento de las interacciones JavaScript implementadas.
- Completar la sección `interactive/desk.html` y sus elementos interactivos.
- Revisar el comportamiento de las interacciones en escritorio, tablet y móvil.
- Comprobar la accesibilidad y la navegación mediante teclado.
- Desarrollar el minijuego "Catch the Fish" para `work_game.html`. La programación se realizará con ayuda de IA y el desarrollo visual se hará manualmente.
- Actualizar la documentación final con las funcionalidades definitivas.

El formulario de contacto de `about.html` sigue siendo únicamente visual y no envía datos.

## Estructura del proyecto

```text
├── index.html
├── about.html
├── work.html
├── work_web.html
├── work_animation.html
├── work_illustration.html
├── work_game.html
├── cards_illustration/
│   └── illus_*.html
├── interactive/
│   ├── room.html
│   ├── desk.html
│   └── interactive.html
├── css/
│   └── index.css
├── js/
│   ├── index.js
│   ├── illustration.js
│   ├── board.js
│   └── interactive.js
├── font/
└── media/
    ├── animation/
    ├── illustration/
    └── web_design/
```

## Convenciones de código

- HTML semántico con un solo `h1` por página.
- Nomenclatura BEM: `bloque__elemento--modificador`.
- Todos los colores están definidos como propiedades personalizadas de CSS en `:root`.
- Las medidas usan `rem`, `em`, `vh`, `vw` o porcentajes; `px` se usa solo en los breakpoints de las media queries.
- Sin declaraciones `!important`.
- Las galerías y las páginas de detalle de ilustraciones usan `<picture>` con fuentes AVIF, WebP y JPG cuando están disponibles.
- JavaScript organizado en archivos externos, utilizando eventos y manipulación del DOM para implementar las interacciones.

## Tecnologías y recursos

- HTML5.
- CSS3: Flexbox, Grid, propiedades personalizadas, anidamiento nativo de CSS, media queries y transiciones.
- JavaScript: eventos, manipulación del DOM y generación dinámica de contenido.
- Lenis para gestionar el desplazamiento suave de la página interactiva.
- Remix Icon.
- Afacad Flux mediante Google Fonts.
- LTCosmetic como archivo de fuente local.
- Figma para el diseño visual.
- Vercel para el alojamiento.

## Vista previa en local

Abre `index.html` en un navegador para ver la web. Google Fonts y Remix Icon se cargan desde servicios externos, por lo que se necesita conexión a internet.

## Contacto

- Email: [angelatingsintor@gmail.com](mailto:angelatingsintor@gmail.com)
- [Instagram](https://www.instagram.com/ting24fps/)
- [LinkedIn](https://www.linkedin.com/in/tingangela)