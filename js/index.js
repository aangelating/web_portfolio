// MENÚ NAV: muestra y oculta el menú móvil.

// Botón del header que abre el menú móvil.
const TRIGGER_MENU = document.getElementById('trigger-menu')
const NAV_POPUP = document.getElementById('nav-popup')
const CLOSE_MENU = document.getElementById('close-menu')

// Abre el menú móvil al pulsar el botón del header.
TRIGGER_MENU.addEventListener('click', () => {
NAV_POPUP.classList.add('active')
})

// Cierra el menú móvil al pulsar su botón de cierre.
CLOSE_MENU.addEventListener('click', () =>{
NAV_POPUP.classList.remove('active')
})