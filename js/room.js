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


