//INTERACTIVE ESCRITORIO
const TRANSITION = document.getElementById('transition')
const video = document.getElementById('video')               // Video de scroll
const videoIntro = document.getElementById('video_cargado')  // Video reproducción automatica
const videoMovil = document.getElementById('video__movil')

const irRoom = () => {
    TRANSITION.classList.add('transition--open')
    setTimeout(() => {
        location.href = './room.html'
    }, 1000)
}

//CARGAR SOLO LOS VIDEOS DEL VIEWPORT
const esMovil = window.matchMedia('(max-width: 768px)').matches
const videosActivos = esMovil ? [videoMovil] : [videoIntro, video]
const videosInactivos = esMovil ? [videoIntro, video] : [videoMovil]

videosInactivos.forEach(v => v.querySelectorAll('source').forEach(source => source.remove()))
videosActivos.forEach(v => {
    v.preload = 'auto'
    v.load()
})

//INTRO: Video_cargado se reproduce mientras video carga
let scrollActivo = false

const mostrarVideoScroll = () => {
    window.scrollTo(0, 0)
    video.classList.remove('video--oculto')
    videoIntro.classList.add('video--oculto')
    document.documentElement.style.overflow = ''  // desbloquea el scroll
    scrollActivo = true
}

const terminarIntro = () => {
    // si video scroll ya tiene su primer fotograma, se muestra; si no, espera
    if (video.readyState >= 2) mostrarVideoScroll()
    else video.addEventListener('loadeddata', mostrarVideoScroll, { once: true })
}

if (esMovil) {
    videoMovil.play().catch(() => {})
} else {
    document.documentElement.style.overflow = 'hidden'  // sin scroll durante B
    videoIntro.addEventListener('ended', terminarIntro, { once: true })
    videoIntro.play().catch(terminarIntro)  // si B no puede reproducirse, pasa a A
}

//SCROLL (vídeo scroll)
let saliendo = false

window.addEventListener('scroll', () => {
    if (!scrollActivo || saliendo || !Number.isFinite(video.duration)) return
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
    const scrollFraction = window.scrollY / maxScroll
    video.currentTime = scrollFraction * video.duration

    if (video.currentTime >= video.duration - 0.1) {
        saliendo = true
        irRoom()
    }
})

//INTERACTIVE MOVIL (reproducción continua, sin salto)
videoMovil.addEventListener('ended', irRoom)

//LENIS
new Lenis({
    autoRaf: true,
    autoToggle: true,
    anchors: true,
    allowNestedScroll: true,
    naiveDimensions: true,
    stopInertiaOnNavigate: true
})