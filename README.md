# Ángela Ting — Portfolio

A multidisciplinary portfolio showcasing my work in web design, front-end development, 2D animation and illustration.

## Project overview

This website brings together my selected projects, creative background and areas of work. Its visual direction was developed in Figma and translated into a responsive, multi-page experience.

The portfolio presents two complementary ways to explore my work: a straightforward browsing experience and an alternate immersive world where visitors can move through and interact with the space.

## Website sections

- **Home** — Introduction and overview of my creative practice.
- **About** — My background, skills, tools and contact links.
- **Work** — Projects across web design and front-end development, 2D animation, illustration and game art.
- **Web projects** — A gallery of selected web design and development projects.
- **Interactive** — Frame-by-frame 2D animation connected to scrolling, alongside an immersive portfolio experience that invites visitors to explore and interact with its environment.

## Features

- Responsive layouts for different screen sizes.
- A mobile navigation menu built with HTML and CSS.
- CSS hover effects that reveal project descriptions in the Work section.
- Scroll-driven animation that brings my frame-by-frame 2D animation practice into the browsing experience.
- An immersive environment where visitors can explore the portfolio through spatial interaction.
- Project images and links to category pages.

## Technologies and resources

- HTML5
- CSS3, including Flexbox, Grid, media queries and CSS transitions
- Remix Icon
- Afacad Flux via Google Fonts
- LTCosmetic local font files
- Figma for visual design

The portfolio interface is built with HTML and CSS. Individual projects may use additional technologies.

## Project structure

- `index.html` — Home page
- `about.html` — About page
- `work.html` — Work overview
- `work_web.html` — Web design and front-end projects
- `interactive.html` — Interactive work
- `css/index.css` — Shared styles and responsive layouts
- `media/` — Images and other visual assets
- `font/` — Local font files

## Preview locally

Open `index.html` in a browser to view the site. The Google Fonts and Remix Icon resources are loaded from external services, so they require an internet connection.

## Contact

- Email: [angelatingsintor@gmail.com](mailto:angelatingsintor@gmail.com)
- [Instagram](https://www.instagram.com/ting24fps/)
- [LinkedIn](https://www.linkedin.com/in/tingangela)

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