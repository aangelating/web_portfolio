//MENU NAV

const TRIGGER_MENU = document.getElementById('trigger-menu')
const NAV_POPUP = document.getElementById('nav-popup')
const CLOSE_MENU = document.getElementById('close-menu')

TRIGGER_MENU.addEventListener('click', () => {
NAV_POPUP.classList.add('active')
})

CLOSE_MENU.addEventListener('click', () =>{
NAV_POPUP.classList.remove('active')
})

/*

    <!------------------------ HEADER ------------------------>
    <header class="header">
        <span class="header__logo">Ángela Ting</span>
        <nav class="header__nav nav">
            <ul class="nav__menu">
                <li><a class="nav__link heading-h4" href="index.html" title="Home">HOME</a></li>
                <li><a class="nav__link heading-h4" href="about.html" title="About me">ABOUT ME</a></li>
                <li><a class="nav__link heading-h4" href="work.html" title="Work">WORK</a></li>
                <li><a class="nav__link heading-h4" href="interactive/interactive.html"
                        title="Interactive work">INTERACTIVE</a>
                </li>
            </ul>
            <button id="trigger-menu" class="nav__open" href="#nav-popup" title="nav-open"><i class="ri-menu-line"></i></button>

            <!------------------------ NAV POP UP ------------------------>
            <div id="nav-popup">
                <button id="close-menu" class="popup-menu__close" href="#"><i class="ri-close-line"></i></button>
                <ul class="popup-menu__nav anim-appear">
                    <li><a class="popup-menu__link" href="index.html" title="Home">HOME</a></li>
                    <li><a class="popup-menu__link" href="about.html" title="About me">ABOUT ME</a></li>
                    <li><a class="popup-menu__link" href="work.html" title="Work">WORK</a></li>
                    <li><a class="popup-menu__link" href="interactive/interactive.html"
                            title="Interactive work">INTERACTIVE</a>
                    </li>
                </ul>
            </div>
        </nav>
    </header>
*/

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

