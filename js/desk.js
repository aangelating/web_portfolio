
/* POPUPS */

const hotspots = document.querySelectorAll('[data-popup]')
const closeButtons = document.querySelectorAll('[data-close]')
const popups = document.querySelectorAll('.desk__popup')

hotspots.forEach((button) => {
    button.addEventListener('click', () => {
        const popup = document.getElementById(button.dataset.popup)

        if (popup) {
            popup.classList.add('active')
        }
    })
})

closeButtons.forEach((button) => {
    button.addEventListener('click', () => {
        button.closest('.desk__popup').classList.remove('active')
    })
})

popups.forEach((popup) => {
    popup.addEventListener('click', (event) => {
        if (event.target === popup) {
            popup.classList.remove('active')
        }
    })
})

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        popups.forEach((popup) => {
            popup.classList.remove('active')
        })
    }
})
