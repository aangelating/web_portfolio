// WORK ILLUSTRATION

const illustration = [
    { image: 'media/illustration/cake', alt: 'Ilustración de una tarta', url: 'cards_illustration/illus_cake.html'},
    { image: 'media/illustration/amsterdam_a', alt: 'Ilustración de Amsterdam 1 de 2', url: 'cards_illustration/illus_amsterdam_a.html'},
    { image: 'media/illustration/cupcake', alt: 'Ilustración de un cupcake', url: 'cards_illustration/illus_cupcake.html'},
    { image: 'media/illustration/bear', alt: 'Ilustración de un oso', url: 'cards_illustration/illus_bear.html'},
    { image: 'media/illustration/iris', alt: 'Ilustración de una flor iris', url: 'cards_illustration/illus_iris.html'},
    { image: 'media/illustration/tulips', alt: 'Ilustración de tulipanes', url: 'cards_illustration/illus_tulips.html'},
    { image: 'media/illustration/motorbike', alt: 'Ilustración de una moto', url: 'cards_illustration/illus_motorbike.html'},
    { image: 'media/illustration/tulip', alt: 'Ilustración de un tulipán', url: 'cards_illustration/illus_tulip.html'},
    { image: 'media/illustration/bird_paradise', alt: 'Ilustración de aves en un paraíso', url: 'cards_illustration/illus_bird_paradise.html'},
    { image: 'media/illustration/background', alt: 'Ilustración de un fondo decorativo', url: 'cards_illustration/illus_background.html'},
    { image: 'media/illustration/abstract_city', alt: 'Ilustración abstracta de una ciudad', url: 'cards_illustration/illus_abstract.html'},
    { image: 'media/illustration/guard', alt: 'Ilustración de un guardián', url: 'cards_illustration/illus_guard.html'},
    { image: 'media/illustration/amsterdam_b', alt: 'Ilustración de Amsterdam 2 de 2 ', url: 'cards_illustration/illus_amsterdam_b.html'},
    { image: 'media/illustration/christmas_tree', alt: 'Ilustración de un árbol de Navidad', url: 'cards_illustration/illus_christmas_tree.html'},
    { image: 'media/illustration/carousel', alt: 'Ilustración de un carrusel', url: 'cards_illustration/illus_carousel.html'}
]

const illustrationContent = document.getElementById('illustrations-projects__grid')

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

    //console.log(element.title)

})