# Ángela Ting — Portfolio

A multidisciplinary portfolio showcasing my work in web design, front-end development, 2D animation and illustration.

- Live site: https://angelatingportfolio.vercel.app/
- GitHub: https://github.com/aangelating/web_portfolio
- Figma: https://www.figma.com/design/9RrNb4P8AtAL7apk1HcG2B/angela_ting_potfolio_vo02?node-id=106-454

## Project overview

This website brings together my selected projects, creative background and areas of work. Its visual direction was developed in Figma (PEC 3) and translated into a multi-page HTML and CSS layout (PEC 4). The layout is built to be solid on desktop, with responsive adjustments for tablet and mobile. The interactive behaviour will be completed with JavaScript in PEC 5.

## Pages

| Page | Description |
|---|---|
| `index.html` | Home: introduction and links to About and Works |
| `about.html` | About me: background, tools, social links and contact form |
| `work.html` | Works overview with links to each category |
| `work_web.html` | Web design and front-end projects |
| `work_animation.html` | 2D animation: DemoReel and project mosaic |
| `work_illustration.html` | Illustration gallery |
| `work_game.html` | Game project (to be completed) |
| `cards_illustration/illus_*.html` | One page per illustration (15 pages) |
| `interactive/` | Interactive work (to be completed in PEC 5) |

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
| Header with navigation and mobile menu | `header`, `nav`, `popup-menu` | All pages |
| Footer with social links and email | `footer` | All pages |
| Works navigation | `work-nav` | The four Works pages |
| Project card | `work-card`, `web-projects__card`, `game__card` | Works, Web and Game pages |
| Illustration card | `illustrations-card` | The 15 illustration pages |
| Breadcrumb | `breadcrumb` | The 15 illustration pages |

Utility classes shared across pages: `section`, `block`, `heading-h1` to `heading-h4` and `font-link`. They are not part of any BEM block and only set layout width or typography.

## Changes from Figma

The layout follows the PEC 3 design. The changes below were needed to make it work in the browser:

- **Mobile menu:** the Figma design shows the menu but not how it opens. In this version it is a full-screen popup opened with the CSS `:target` selector, because JavaScript is not part of this PEC. It will be rebuilt with JavaScript in PEC 5.
- **Works cards:** the description of each card is revealed on hover and keyboard focus. On touch screens (no hover) the description is always visible, so the content is never hidden.
- **Responsive behaviour:** the design only covers desktop. Below 1024px the Works cards go to two columns and the illustration mosaic becomes a single column. Below 768px the animation mosaic, the project cards and the footer also stack in a single column, and the header navigation is replaced by the menu button.
- **Fluid typography:** headings and text use `clamp()` so they scale between mobile and desktop instead of using fixed sizes.
- **Illustration pages:** each illustration has its own page with a breadcrumb, which was added to make the gallery navigable and to give each work its own address and social preview.
- **Page metadata:** every page has a title, meta description, Open Graph and Twitter tags and a favicon.

## Interactive blocks

- Mobile menu: will open and close with JavaScript instead of `:target`.
- Contact form (`about.html`): validation and sending.
- Game (`work_game.html`): "Catch the Fish" mini-game.
- Interactive section (`interactive/`): to be completed.

Each of these blocks is marked in the HTML with a comment that starts with `PEC 5`.

## Project structure

```
├── index.html
├── about.html
├── work.html
├── work_web.html
├── work_animation.html
├── work_illustration.html
├── work_game.html
├── cards_illustration/   one page per illustration
├── interactive/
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

- Semantic HTML with a single `h1` per page.
- BEM naming (`block__element--modifier`).
- All colours defined as CSS custom properties in `:root`.
- Measurements in `rem`; `px` is used only in media queries.
- No `!important`.
- Images served with `<picture>` (AVIF, WebP and JPG).
- Every page includes its own title, meta description, Open Graph and Twitter tags, and favicon.

## Technologies and resources

- HTML5
- CSS3: Flexbox, Grid, custom properties, native CSS nesting, media queries and transitions
- Remix Icon
- Afacad Flux via Google Fonts
- LTCosmetic as a local font file
- Figma for the visual design
- Vercel for hosting

## Preview locally

Open `index.html` in a browser to view the site. Google Fonts and Remix Icon are loaded from external services, so they require an internet connection.

## Contact

- Email: [angelatingsintor@gmail.com](mailto:angelatingsintor@gmail.com)
- [Instagram](https://www.instagram.com/ting24fps/)
- [LinkedIn](https://www.linkedin.com/in/tingangela)