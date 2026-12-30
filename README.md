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
| `work_game.html` | Presentación del proyecto de juego y acceso a Catch the Fish, minijuego actualmente en proceso |
| `cards_illustration/illus_*.html` | Una página por cada una de las 15 ilustraciones |
| `interactive/interactive.html` | Experiencia interactiva con vídeo vinculado al scroll |
| `interactive/room.html` | Escenario interactivo con enlaces a Board, Desk y la galería de ilustraciones |
| `interactive/board.html` | Tablero con elementos que abren ventanas emergentes |
| `interactive/desk.html` | Escritorio interactivo con popups (formulario visual, post-it, redes sociales y playlist de Spotify) y enlace a YouTube |
| `interactive/game_catch_fish.html` | Página de progreso del minijuego Catch the Fish, con el mensaje «Work in progress...» y una imagen. El minijuego de seis niveles está pendiente de desarrollo. |
 
## Mapa de páginas y navegación
 
```mermaid
flowchart TD
    header["Header y navegación"]
    header --> index
    header --> about
    header --> work
    header --> interactive
 
    index["index.html<br>Inicio"]
    about["about.html<br>Sobre mí"]
    work["work.html<br>Trabajos"]
    interactive["interactive/interactive.html<br>Vídeo interactivo"]
    room["interactive/room.html<br>Room"]
    desk["interactive/desk.html<br>Desk"]
 
    board["interactive/board.html<br>Board"]
 
    header --> room
    header --> board
    header --> desk
    interactive -- "al terminar el vídeo" --> room
    room --> board
    room --> desk
    room --> illustration
    game --> fish["interactive/game_catch_fish.html"]
 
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
 
Clases compartidas entre páginas: `section`, `block`, `heading--title`, `heading--navigation` y `font-link`. Se reutilizan para mantener una estructura común en las distintas páginas y aplicar estilos relacionados con el layout y la tipografía.

## Cambios respecto a Figma
 
El diseño sigue el de la PEC 3. Los cambios siguientes se hicieron para adaptarlo al navegador y a las interacciones previstas:
 
- **Menú móvil:** el diseño de Figma muestra el menú, pero no cómo se abre. Se ha implementado un menú popup a pantalla completa que se abre y se cierra mediante JavaScript.
- **Tarjetas de Works:** la descripción de cada tarjeta aparece al pasar el ratón o al enfocarla con el teclado. Por debajo de 1024px, las descripciones permanecen visibles en tablet y móvil.
- **Comportamiento responsive:** el diseño se centra en escritorio. Por debajo de 1024px, las tarjetas de Works pasan a dos columnas y el mosaico de ilustraciones pasa a una sola columna. Por debajo de 768px, el mosaico de animación, las tarjetas de proyecto y el footer se apilan en una columna, y la navegación del header se sustituye por el botón de menú.
- **Tipografía fluida:** los encabezados y los textos usan `clamp()` para escalar entre los tamaños de móvil y de escritorio.
- **Páginas de ilustración:** cada ilustración tiene su propia página y su breadcrumb, lo que facilita la navegación por la galería y da a cada pieza su propia dirección y su propia vista previa al compartirla en redes.
- **Metadatos de página:** las páginas incluyen título, meta descripción, etiquetas Open Graph y Twitter, y favicon.
- **Room:** se ha modificado la navegación respecto al diseño inicial de Figma. La escena permite acceder a Board, Desk y la galería de ilustraciones mediante elementos interactivos. Los enlaces conducen a `interactive/board.html`, `interactive/desk.html` y `work_illustration.html`, respectivamente.
- **Desk:** se ha replanteado la interacción respecto a la propuesta inicial. El escritorio funciona como una escena interactiva desde la que se pueden abrir ventanas emergentes con contenido, consultar redes sociales y acceder a páginas web externas, como YouTube.

## Interactividad con JavaScript
 
En la PEC 5 se ha incorporado JavaScript al portfolio para añadir interacciones y animaciones que mejoran la navegación y la experiencia de usuario.
 
### Interacciones implementadas
 
| Interacción | Página | Funcionamiento |
|---|---|---|
| Menú responsive | Páginas con navegación | El menú móvil se abre y se cierra mediante JavaScript. |
| Galería dinámica | `work_illustration.html` | Las imágenes de las 15 ilustraciones se generan e insertan dinámicamente en el HTML mediante JavaScript. |
| Popups del tablero | `interactive/board.html` | Los elementos del tablero abren ventanas emergentes con información e imágenes, que se cierran con el botón de cierre. |
| Popups del escritorio | `interactive/desk.html` | Los objetos abren ventanas emergentes que se cierran con el botón de cierre. |
| Título animado | `interactive/game_catch_fish.html` | El título se escribe letra a letra. |
| Vídeo interactivo | `interactive/interactive.html` | La reproducción del vídeo está vinculada al desplazamiento de la página mediante JavaScript en la versión escritorio. |
 
### Organización del JavaScript
 
El código se organiza en archivos externos según su funcionalidad:
 
- `js/index.js`: controla la apertura y el cierre del menú responsive.
- `js/illustration.js`: genera dinámicamente la galería de ilustraciones.
- `js/board.js`: controla la apertura y el cierre de los popups del tablero.
- `js/desk.js`: controla los popups del escritorio.
- `js/game.js`: anima la escritura del título de la pantalla del juego.
- `js/interactive.js`: controla la reproducción del vídeo en función del scroll.
 
La librería Lenis, que gestiona el desplazamiento suave de la página interactiva, se carga desde CDN y se inicializa en `js/interactive.js`.

 
## Estructura del proyecto
 
```text
├── index.html
├── README.md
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
│   ├── board.html
│   ├── game_catch_fish.html
│   ├── desk.html
│   └── interactive.html
├── css/
│   └── index.css
├── js/
│   ├── index.js
│   ├── illustration.js
│   ├── board.js
│   ├── desk.js
│   ├── game.js
│   └── interactive.js
├── font/
└── media/
    ├── animation/
    ├── illustration/
    ├── interactive/
    └── web_design/
```
 
## Convenciones de código
 
- HTML semántico con un solo `h1` por página.
- Nomenclatura BEM: `bloque__elemento--modificador`.
- Todos los colores están definidos como propiedades personalizadas de CSS en `:root`.
- Las medidas usan `rem`, `em`, `vh`, `svh`, `vw` o porcentajes; `px` se usa solo en los breakpoints de las media queries.
- Sin declaraciones `!important`.
- Las galerías y las páginas de detalle de ilustraciones usan `<picture>` con fuentes AVIF, WebP y JPG cuando están disponibles.
- JavaScript organizado en archivos externos, utilizando eventos y manipulación del DOM para implementar las interacciones.
 
## Tecnologías y recursos
 
- HTML5.
- CSS3: Flexbox, Grid, propiedades personalizadas, anidamiento nativo de CSS, media queries y transiciones.
- JavaScript: eventos, manipulación del DOM y generación dinámica de contenido.
- Lenis 1.3.31 para gestionar el desplazamiento suave de la página interactiva: `https://unpkg.com/lenis@1.3.31/dist/lenis.css` y `https://unpkg.com/lenis@1.3.31/dist/lenis.min.js` (`interactive/interactive.html:15,17`).
- Remix Icon 4.9.1 para los iconos: `https://cdn.jsdelivr.net/npm/remixicon@4.9.1/fonts/remixicon.min.css` (los 27 HTML).
- Afacad Flux y LTCosmetic como fuentes locales con `@font-face` (`css/index.css:23-51`).
- Spotify (reproductor incrustado en `interactive/desk.html`): `https://open.spotify.com/embed/playlist/1nHIgqdNi9i9IBv7du0iAn?utm_source=generator&si=1a88c29e61864b5b`.
- Figma para el diseño visual.
- Vercel para el alojamiento.
 
## Vista previa en local
 
Abre `index.html` en un navegador para ver la web. Remix Icon, Lenis y el reproductor de Spotify se cargan desde servicios externos, por lo que se necesita conexión a internet.

## Uso de IA

- Disposición de las imágenes en la rejilla de `work_illustration.html`: se pidió a una IA una propuesta de `grid-column` / `grid-row` para 15 tarjetas en una rejilla de 42 columnas sin huecos ni solapamientos y con paso a una columna en móvil. Está comentado en `css/index.css:1351`; las posiciones finales están ajustadas a mano.
- Apoyo puntual para revisar la carpeta `media/`, ajustar tamaños y formatos de imagen (AVIF/WebP/JPG) y respetar los límites de peso y resolución.
- Revisión de los valores de espaciado fuera de `:root` en `css/index.css` para marcar los que podían convertirse en variables y sustituirlos a mano.
- Diagnóstico y ajuste del vídeo de la experiencia interactiva (`interactive/interactive.html`, `js/interactive.js`) para mejorar su fluidez y reducir su peso sin perder calidad.

Prompts utilizados (reconstruidos de forma aproximada, no son el texto literal guardado; también están recogidos en la memoria PDF):

- «Con el diseño de Figma de la captura, quiero que me dispongas las imágenes en aproximación para mantener su posición y sea fiel al diseño.»
- «Analiza la carpeta media y dime qué archivos no cumplen en tamaño y proporciones con la rúbrica. Luego haz los ajustes para que cumplan y no pierdan calidad.»
- «Analiza el vídeo, por qué no funciona correctamente. No mantiene la fluidez al comprimirse y quiero que no pese tanto ni pierda calidad.»
- «Analiza el CSS únicamente sin cambiarme nada del diseño, solo quiero que lo que marques lo que no está dentro del :root y sea variable, lo añadiré yo luego a mano.»

El resto del HTML, CSS, JavaScript, ilustraciones y animaciones está hecho manualmente. El minijuego **Catch the Fish** no está actualmente desarrollado: su página es solo un aviso de «Work in progress...». No se han usado generadores de código para crear el portfolio completo.

### Estado del proyecto

El portfolio está finalizado para la entrega final. Se han implementado las interacciones JavaScript y se ha comprobado su funcionamiento y adaptación responsive.

El único elemento pendiente de desarrollo es el minijuego **Catch the Fish**, cuya programación se realizará a posterior de la entrega final y con ayuda de IA pero, cuyo desarrollo visual se llevará a cabo manualmente.

Los formularios de contacto de `about.html` y `interactive/desk.html` son únicamente visuales y no envían datos.

## Contacto
 
- Email: [angelatingsintor@gmail.com](mailto:angelatingsintor@gmail.com)
- [Instagram](https://www.instagram.com/ting24fps/)
- [LinkedIn](https://www.linkedin.com/in/tingangela)