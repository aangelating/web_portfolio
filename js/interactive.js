//INTERACTIVE ESCRITORIO
const TRANSITION = document.getElementById('transition')
let video = document.getElementById('video')

window.addEventListener('scroll', () => {
    let maxScroll = document.documentElement.scrollHeight - window.innerHeight
    let scrollFraction = window.scrollY / maxScroll
    video.currentTime = scrollFraction * video.duration

    if (video.currentTime == video.duration) {
        TRANSITION.classList.add('transition--open')
        setTimeout(() => {
            location.href = './room.html'
        }, 1000)
    }
})

//INTERACTIVE MOVIL

let videoMovil = document.getElementById('video__movil')

window.addEventListener('touchstart', () => {
    videoMovil.play()
    videoMovil.pause()
}, { once: true })

window.addEventListener('scroll', () => {
    let maxScroll = document.documentElement.scrollHeight - window.innerHeight
    let scrollFraction = window.scrollY / maxScroll
    videoMovil.currentTime = scrollFraction * videoMovil.duration

    if (videoMovil.currentTime == videoMovil.duration) {
        TRANSITION.classList.add('transition--open')
        setTimeout(() => {
            location.href = './room.html'
        }, 1000)
    }
})
