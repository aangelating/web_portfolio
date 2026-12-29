// INTERACTIVE: gestiona el vídeo según el dispositivo y la transición hacia Room,

// Banda negra que cubre la pantalla antes de cambiar a Room
const TRANSITION = document.getElementById('transition')
// Vídeo controlado por el scroll en escritorio.
const video = document.getElementById('video')            
// Vídeo introductorio que se reproduce mientras carga el vídeo de scroll.
const videoIntro = document.getElementById('video_cargado') 
// Vídeo de reproducción continua en móvil.
const videoMovil = document.getElementById('video__movil')

// Muestra la transición y espera a que termine antes de navegar para evitar un corte brusco.
const irRoom = () => {
    TRANSITION.classList.add('transition--open')
    setTimeout(() => {
        location.href = './room.html'
    }, 1000)
}

// CARGAR SOLO LOS VIDEOS DEL VIEWPORT
// Detecta el móvil para elegir qué vídeos se descargan y cuáles se descartan.
const esMovil = window.matchMedia('(max-width: 768px)').matches
const videosActivos = esMovil ? [videoMovil] : [videoIntro, video]
const videosInactivos = esMovil ? [videoIntro, video] : [videoMovil]

// Elimina las fuentes de los vídeos no usados para que el navegador no las solicite.
videosInactivos.forEach(v => v.querySelectorAll('source').forEach(source => source.remove()))
// Precarga los vídeos activos para evitar fotogramas en blanco al iniciar.
videosActivos.forEach(v => {
    v.preload = 'auto'
    v.load()
})

// INTRO: Video_cargado se reproduce mientras video carga
let scrollActivo = false

// Sustituye el vídeo introductorio por el de scroll y devuelve el control del scroll al usuario.
const mostrarVideoScroll = () => {
    window.scrollTo(0, 0)
    video.classList.remove('video--oculto')
    videoIntro.classList.add('video--oculto')
    document.documentElement.style.overflow = ''  // desbloquea el scroll
    scrollActivo = true
}

// Espera a que el vídeo de scroll tenga un fotograma listo para no mostrar un hueco negro.
const terminarIntro = () => {
    // si video scroll ya tiene su primer fotograma, se muestra; si no, espera
    if (video.readyState >= 2) mostrarVideoScroll()
    else video.addEventListener('loadeddata', mostrarVideoScroll, { once: true })
}

// En móvil el vídeo se reproduce solo; en escritorio se bloquea el scroll durante la intro
if (esMovil) {
    videoMovil.play().catch(() => {})
} else {
    document.documentElement.style.overflow = 'hidden'  // sin scroll durante B
    videoIntro.addEventListener('ended', terminarIntro, { once: true })
    videoIntro.play().catch(terminarIntro)  // si B no puede reproducirse, pasa a A
}

// SCROLL (vídeo scroll)
// Evita ir a la transición.
let saliendo = false

// Sincroniza el instante del vídeo con la posición del scroll y entra en Room al llegar al final.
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

// INTERACTIVE MOVIL (reproducción continua, sin salto)
// En móvil no hay scroll vinculado: al acabar el vídeo se entra directamente en Room.
videoMovil.addEventListener('ended', irRoom)

// LENIS
// Inicializa el desplazamiento suave de la página interactiva.
new Lenis({
    autoRaf: true,
    autoToggle: true,
    anchors: true,
    allowNestedScroll: true,
    naiveDimensions: true,
    stopInertiaOnNavigate: true
})