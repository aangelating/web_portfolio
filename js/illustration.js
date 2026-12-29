// WORK ILLUSTRATION: genera las 15 tarjetas de la galería desde un único listado,
// cada ilustración comparte ficha con su información correspondiente.
const illustration = [
    { image: 'media/illustration/cake', alt: 'Watercolor cake', url: 'cards_illustration/illus_cake.html'},
    { image: 'media/illustration/amsterdam_a', alt: 'Amsterdam 01 2025', url: 'cards_illustration/illus_amsterdam_a.html'},
    { image: 'media/illustration/cupcake', alt: 'Cupcake', url: 'cards_illustration/illus_cupcake.html'},
    { image: 'media/illustration/bear', alt: 'Watercolor bear', url: 'cards_illustration/illus_bear.html'},
    { image: 'media/illustration/iris', alt: 'Digital iris illustration', url: 'cards_illustration/illus_iris.html'},
    { image: 'media/illustration/tulips', alt: 'Watercolor tulips', url: 'cards_illustration/illus_tulips.html'},
    { image: 'media/illustration/motorbike', alt: 'Motorbike', url: 'cards_illustration/illus_motorbike.html'},
    { image: 'media/illustration/tulip', alt: 'Watercolor tulip', url: 'cards_illustration/illus_tulip.html'},
    { image: 'media/illustration/bird_paradise', alt: 'Orange bird in paradise', url: 'cards_illustration/illus_bird_paradise.html'},
    { image: 'media/illustration/background', alt: 'Background', url: 'cards_illustration/illus_background.html'},
    { image: 'media/illustration/abstract_city', alt: 'Abstract cityscape', url: 'cards_illustration/illus_abstract.html'},
    { image: 'media/illustration/guard', alt: 'Security guard', url: 'cards_illustration/illus_guard.html'},
    { image: 'media/illustration/amsterdam_b', alt: 'Amsterdam 02 2025', url: 'cards_illustration/illus_amsterdam_b.html'},
    { image: 'media/illustration/christmas_tree', alt: 'Christmas tree', url: 'cards_illustration/illus_christmas_tree.html'},
    { image: 'media/illustration/carousel', alt: 'Carousel', url: 'cards_illustration/illus_carousel.html'}
]

// Contenedor de la rejilla donde se insertan las tarjetas de la galería.
const illustrationContent = document.getElementById('illustrations-projects__grid')

// Recorre el listado para construir una tarjeta por ilustración con AVIF, WebP y JPG.
illustration.forEach((element) => {
    let illustrationCard = document.createElement('li')
    illustrationCard.classList.add('illustrations-projects__card')

    illustrationCard.innerHTML = `
        <a href="${element.url}" title="${element.alt}">
            <picture>
                <source srcset="${element.image}.avif" type="image/avif">
                <source srcset="${element.image}.webp" type="image/webp">
                <img src="${element.image}.jpg" alt="${element.alt}" loading="lazy">
            </picture>
        </a>
    `

    illustrationContent.appendChild(illustrationCard)

})