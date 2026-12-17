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
  
//INTERACTIVE 

let video = document.getElementById('video')

window.addEventListener('scroll', () => {
    let maxScroll = document.documentElement.scrollHeight - window.innerHeight
    let scrollFraction = window.scrollY / maxScroll
    video.currentTime = scrollFraction * video.duration
})

// que haya algo que indique que hay que hacer scroll?

/*let videoMovil = document.getElementById('video__movil')

window.addEventListener('scroll', () => {
    let maxScroll = document.documentElement.scrollHeight - window.innerHeight
    let scrollFraction = window.scrollY / maxScroll
    videoMovil.currentTime = scrollFraction * video.duration
})*/