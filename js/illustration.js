//WORK ILLUSTRATION 

const illustration = [
    { image: '../media/illustration/cake', url: 'cards_illustration/illus_cake.html'},
    { image: '../media/illustration/amsterdam_a', url: 'cards_illustration/illus_amsterdam_a.html'},
    { image: '../media/illustration/cupcake', url: 'cards_illustration/illus_cupcake.html'},
    { image: '../media/illustration/bear', url: 'cards_illustration/illus_bear.html'},
    { image: '../media/illustration/iris', url: 'cards_illustration/illus_iris.html'},
    { image: '../media/illustration/tulips', url: 'cards_illustration/illus_tulips.html'},
    { image: '../media/illustration/motorbike', url: 'cards_illustration/illus_motorbike.html'},
    { image: '../media/illustration/tulip', url: 'cards_illustration/illus_tulip.html'},
    { image: '../media/illustration/bird_paradise', url: 'cards_illustration/illus_bird_paradise.html'},
    { image: '../media/illustration/background', url: 'cards_illustration/illus_background.html'},
    { image: '../media/illustration/abstract_city', url: 'cards_illustration/illus_abstract_city.html'},
    { image: '../media/illustration/guard', url: 'cards_illustration/illus_guard.html'},
    { image: '../media/illustration/amsterdam_b', url: 'cards_illustration/illus_amsterdam_b.html'},
    { image: '../media/illustration/christmas_tree', url: 'cards_illustration/illus_christmas_tree.html'},
    { image: '../media/illustration/carousel', url: 'cards_illustration/illus_carousel.html'}
]

const illustrationContent = document.getElementById('illustrations-projects__grid')

illustration.forEach((element) => {
    let illustrationCard = document.createElement('li')
    illustrationCard.classList.add('illustrations-projects__card')
    illustrationCard.innerHTML = `
                    <a href="${element.url}">
                       <picture>
                <source src="${element.image}.avif" type="avif">
                <source src="${element.image}.webp" type="webp">
                <img src="${element.image}.jpg">
             </picture>
                    </a>
        `
    illustrationContent.appendChild(illustrationCard) 

    //console.log(element.title)

} )


