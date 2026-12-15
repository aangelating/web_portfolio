# Ángela Ting — Portfolio

A multidisciplinary portfolio showcasing my work in web design, front-end development, 2D animation and illustration.

- **Live site:** [angelatingportfolio.vercel.app](https://angelatingportfolio.vercel.app/)
- **GitHub:** [aangelating/web_portfolio](https://github.com/aangelating/web_portfolio)
- **Figma:** [Portfolio design](https://www.figma.com/design/9RrNb4P8AtAL7apk1HcG2B/angela_ting_potfolio_vo02?node-id=106-454)

## Project overview

This website brings together my selected projects, creative background and areas of work. Its visual direction was developed in Figma for PEC 3 and translated into a multi-page HTML and CSS layout for PEC 4.

The layout is designed for desktop, with responsive adjustments for tablet and mobile. Additional interactive behaviour will be developed with JavaScript in PEC 5.

## Pages

| Page | Description |
|---|---|
| `index.html` | Home: introduction and links to About and Works |
| `about.html` | About me: background, tools, social links and a visual-only contact form |
| `work.html` | Works overview with links to each category |
| `work_web.html` | Web design and front-end projects |
| `work_animation.html` | 2D animation: DemoReel and project mosaic |
| `work_illustration.html` | Illustration gallery |
| `work_game.html` | Game project presentation; the playable mini-game is planned for PEC 5 |
| `cards_illustration/illus_*.html` | One page for each of the 15 illustrations |
| `interactive/` | Interactive work planned for PEC 5 |

## Page map and navigation

```mermaid
flowchart TD
    header["Header nav<br>(on every page)"]
    header --> index
    header --> about
    header --> work
    header --> interactive

    index["index.html<br>Home"]
    about["about.html<br>About me"]
    work["work.html<br>Works"]
    interactive["interactive/<br>Interactive (PEC 5)"]

    index -- "hero buttons" --> about
    index -- "hero buttons" --> work

    work -- "work cards" --> web
    work -- "work cards" --> animation
    work -- "work cards" --> illustration
    work -- "work cards" --> game

    subgraph works["Works pages (linked to each other by work-nav)"]
        web["work_web.html"]
        animation["work_animation.html"]
        illustration["work_illustration.html"]
        game["work_game.html"]
    end

    illustration -- "click on an image" --> cards["15 illustration pages<br>cards_illustration/illus_*.html"]
    cards -- "breadcrumb" --> illustration
    cards -- "breadcrumb" --> work
```

## Reusable components

| Component | BEM block | Used in |
|---|---|---|
| Header with navigation and mobile menu | `header`, `nav`, `popup-menu` | Portfolio pages |
| Footer with social links and email | `footer` | Portfolio pages |
| Works navigation | `work-nav` | The four Works pages |
| Project cards | `work-card`, `web-projects__card`, `game__card` | Works, Web and Game pages |
| Illustration details | `illustrations-card` | The 15 illustration pages |
| Breadcrumb | `breadcrumb` | The 15 illustration pages |

Utility classes shared across pages: `section`, `block`, `heading-h1` to `heading-h4` and `font-link`. They are not part of a BEM block and set layout width or typography.

## Changes from Figma

The layout follows the PEC 3 design. The changes below were made to adapt it for the browser:

- **Mobile menu:** The Figma design shows the menu but not how it opens. In this version, a full-screen popup opens with the CSS `:target` selector. It will be rebuilt with JavaScript in PEC 5.
- **Works cards:** Each card description appears on hover or keyboard focus. On touch screens without hover, the descriptions remain visible.
- **Responsive behaviour:** The design focuses on desktop. Below 1024px, the Works cards switch to two columns and the illustration mosaic becomes a single column. Below 768px, the animation mosaic, project cards and footer stack in one column, and the header navigation is replaced by the menu button.
- **Fluid typography:** Headings and text use `clamp()` to scale between mobile and desktop sizes.
- **Illustration pages:** Each illustration has its own page and breadcrumb, making the gallery easier to navigate and giving each piece its own address and social preview.
- **Page metadata:** The PEC 4 pages include a title, meta description, Open Graph and Twitter tags, and a favicon.

## Interactive work planned for PEC 5

- Rebuild the mobile menu with JavaScript.
- Develop the “Catch the Fish” mini-game for `work_game.html`.
- Complete the interactive portfolio experience in `interactive/`.

The contact form in `about.html` is visual only and does not send data.

## Project structure

```text
├── index.html
├── about.html
├── work.html
├── work_web.html
├── work_animation.html
├── work_illustration.html
├── work_game.html
├── cards_illustration/   one page per illustration
├── interactive/          work planned for PEC 5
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

## Code conventions

- Semantic HTML with one `h1` per page.
- BEM naming: `block__element--modifier`.
- All colours are defined as CSS custom properties in `:root`.
- Measurements use `rem`, `em`, `vh`, `vw` or percentages; `px` is used for media query breakpoints.
- No `!important` declarations.
- Illustration galleries and detail pages use `<picture>` with AVIF, WebP and JPG sources where available.

## Technologies and resources

- HTML5
- CSS3: Flexbox, Grid, custom properties, native CSS nesting, media queries and transitions
- Remix Icon
- Afacad Flux via Google Fonts
- LTCosmetic as a local font file
- Figma for visual design
- Vercel for hosting

## Preview locally

Open `index.html` in a browser to view the site. Google Fonts and Remix Icon are loaded from external services, so they require an internet connection.

## Contact

- Email: [angelatingsintor@gmail.com](mailto:angelatingsintor@gmail.com)
- [Instagram](https://www.instagram.com/ting24fps/)
- [LinkedIn](https://www.linkedin.com/in/tingangela)