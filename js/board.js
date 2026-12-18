//MENU NAV

const TRIGGER_MENU = document.getElementById('trigger-menu')
const NAV_POPUP = document.getElementById('nav-popup')
const CLOSE_MENU = document.getElementById('close-menu')

TRIGGER_MENU.addEventListener('click', () => {
    NAV_POPUP.classList.add('active')
})

CLOSE_MENU.addEventListener('click', () => {
    NAV_POPUP.classList.remove('active')
})

//POPUP 

const hotspots = document.querySelectorAll('[data-popup]')
const closeButtons = document.querySelectorAll('[data-close]')

hotspots.forEach((button) => {
    button.addEventListener('click', () => {
        const popup = document.getElementById(button.dataset.popup)
        if (popup) popup.classList.add('active')
    })
})

closeButtons.forEach((button) => {
    button.addEventListener('click', () => {
        button.closest('.board__popup').classList.remove('active')
    })
})