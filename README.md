# Ángela Ting — Portfolio

Un portfolio multidisciplinar que muestra mi trabajo en diseño web, desarrollo front-end, animación 2D e ilustración.

- **Web publicada:** [angelatingportfolio.vercel.app](https://angelatingportfolio.vercel.app/)
- **GitHub:** [aangelating/web_portfolio](https://github.com/aangelating/web_portfolio)
- **Figma:** [Diseño del portfolio](https://www.figma.com/design/9RrNb4P8AtAL7apk1HcG2B/angela_ting_potfolio_vo02?node-id=106-454)

## Descripción del proyecto

Esta web reúne mis proyectos seleccionados, mi trayectoria creativa y mis áreas de trabajo. Su dirección visual se desarrolló en Figma para la PEC 3 y se trasladó a una maqueta multipágina en HTML y CSS para la PEC 4.

El diseño está pensado para escritorio, con ajustes responsive para tablet y móvil. El comportamiento interactivo adicional se desarrollará con JavaScript en la PEC 5.

## Páginas

| Página | Descripción |
|---|---|
| `index.html` | Inicio: presentación y enlaces a About y Works |
| `about.html` | Sobre mí: trayectoria, herramientas, redes sociales y un formulario de contacto solo visual |
| `work.html` | Resumen de trabajos con enlaces a cada categoría |
| `work_web.html` | Proyectos de diseño web y front-end |
| `work_animation.html` | Animación 2D: DemoReel y mosaico de proyectos |
| `work_illustration.html` | Galería de ilustraciones |
| `work_game.html` | Presentación del proyecto de juego; el minijuego jugable está previsto para la PEC 5 |
| `cards_illustration/illus_*.html` | Una página por cada una de las 15 ilustraciones |
| `interactive/` | Trabajo interactivo previsto para la PEC 5 |

## Mapa de páginas y navegación

```mermaid
flowchart TD
    header["Navegación del header<br>(en todas las páginas)"]
    header --> index
    header --> about
    header --> work
    header --> interactive

    index["index.html<br>Inicio"]
    about["about.html<br>Sobre mí"]
    work["work.html<br>Trabajos"]
    interactive["interactive/<br>Interactivo (PEC 5)"]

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

Clases de utilidad compartidas entre páginas: `section`, `block`, `heading-h1` a `heading-h4` y `font-link`. No forman parte de ningún bloque BEM y definen el ancho del layout o la tipografía.

## Cambios respecto a Figma

El diseño sigue el de la PEC 3. Los cambios siguientes se hicieron para adaptarlo al navegador:

- **Menú móvil:** el diseño de Figma muestra el menú, pero no cómo se abre. En esta versión se abre un popup a pantalla completa con el selector CSS `:target`. Se rehará con JavaScript en la PEC 5.
- **Tarjetas de Works:** la descripción de cada tarjeta aparece al pasar el ratón o al enfocarla con el teclado. En pantallas táctiles sin hover, las descripciones permanecen visibles.
- **Comportamiento responsive:** el diseño se centra en escritorio. Por debajo de 1024px, las tarjetas de Works pasan a dos columnas y el mosaico de ilustraciones pasa a una sola columna. Por debajo de 768px, el mosaico de animación, las tarjetas de proyecto y el footer se apilan en una columna, y la navegación del header se sustituye por el botón de menú.
- **Tipografía fluida:** los encabezados y los textos usan `clamp()` para escalar entre los tamaños de móvil y de escritorio.
- **Páginas de ilustración:** cada ilustración tiene su propia página y su breadcrumb, lo que facilita la navegación por la galería y da a cada pieza su propia dirección y su propia vista previa al compartirla en redes.
- **Metadatos de página:** las páginas de la PEC 4 incluyen título, meta descripción, etiquetas Open Graph y Twitter, y favicon.

## Trabajo interactivo previsto para la PEC 5

- Rehacer el menú móvil con JavaScript.
- Completar la experiencia interactiva del portfolio en `interactive/`, usando JavaScript para reproducir el vídeo de animación al hacer scroll.
- Usar JavaScript en `work_illustration.html` para cargar y mostrar las imágenes de la galería, en lugar de usar `<picture>`.
- Desarrollar el minijuego "Catch the Fish" para `work_game.html`, con ayuda de herramientas de IA.

El formulario de contacto de `about.html` es solo visual y no envía datos.

## Estructura del proyecto

```text
├── index.html
├── about.html
├── work.html
├── work_web.html
├── work_animation.html
├── work_illustration.html
├── work_game.html
├── cards_illustration/   una página por ilustración
├── interactive/          trabajo previsto para la PEC 5
├── css/
│   └── index.css
├── js/
│   └── index.js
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

## Tecnologías y recursos

- HTML5
- CSS3: Flexbox, Grid, propiedades personalizadas, anidamiento nativo de CSS, media queries y transiciones
- Remix Icon
- Afacad Flux mediante Google Fonts
- LTCosmetic como archivo de fuente local
- Figma para el diseño visual
- Vercel para el alojamiento

## Vista previa en local

Abre `index.html` en un navegador para ver la web. Google Fonts y Remix Icon se cargan desde servicios externos, por lo que se necesita conexión a internet.

## Contacto

- Email: [angelatingsintor@gmail.com](mailto:angelatingsintor@gmail.com)
- [Instagram](https://www.instagram.com/ting24fps/)
- [LinkedIn](https://www.linkedin.com/in/tingangela)

