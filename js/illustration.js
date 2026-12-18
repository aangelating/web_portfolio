//WORK ILLUSTRATION 

const illustration = [
    { image: '../media/illustration/cake'},
    { image: '../media/illustration/amsterdam_a'},
    { image: '../media/illustration/cupcake'},
    { image: '../media/illustration/bear'},
    { image: '../media/illustration/iris'},
    { image: '../media/illustration/tulips'},
    { image: '../media/illustration/motorbike'},
    { image: '../media/illustration/tulip'},
    { image: '../media/illustration/bird_paradise'},
    { image: '../media/illustration/background'},
    { image: '../media/illustration/abstract_city'},
    { image: '../media/illustration/guard'},
    { image: '../media/illustration/amsterdam_b'},
    { image: '../media/illustration/christmas_tree'},
    { image: '../media/illustration/carousel'}
]

const illustrationContent = document.getElementById('illustrations-projects__grid')

illustration.forEach((element) => {
    let illustrationCard = document.createElement('li')
    illustrationCard.classList.add('illustrations-projects__card')
    illustrationCard.innerHTML = `
                    <a href="cards_illustration/illus_amsterdam_b.html">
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


