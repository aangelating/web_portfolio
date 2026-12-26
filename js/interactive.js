//INTERACTIVE ESCRITORIO
const TRANSITION = document.getElementById('transition')
let video = document.getElementById('video')
let videoMovil = document.getElementById('video__movil')

//CARGAR SOLO EL VIDEO DEL VIEWPORT
const esMovil = window.matchMedia('(max-width: 768px)').matches
const videoActivo = esMovil ? videoMovil : video
const videoInactivo = esMovil ? video : videoMovil
videoInactivo.querySelectorAll('source').forEach(source => source.remove())
videoActivo.preload = 'auto'
videoActivo.load()
if (esMovil) videoActivo.play().catch(() => {})

window.addEventListener('scroll', () => {
    if (!Number.isFinite(video.duration)) return
    let maxScroll = document.documentElement.scrollHeight - window.innerHeight
    let scrollFraction = window.scrollY / maxScroll
    video.currentTime = scrollFraction * video.duration

    if (video.currentTime >= video.duration - 0.1) {
        TRANSITION.classList.add('transition--open')
        setTimeout(() => {
            location.href = './room.html'
        }, 1000)
    }
})

//INTERACTIVE MOVIL (reproducción continua, sin salto)

videoMovil.addEventListener('ended', () => {
    TRANSITION.classList.add('transition--open')
    setTimeout(() => {
        location.href = './room.html'
    }, 1000)
})

//LENIS
new Lenis({
    autoRaf: true,
    autoToggle: true,
    anchors: true,
    allowNestedScroll: true,
    naiveDimensions: true,
    stopInertiaOnNavigate: true
})