// POPUPS DEL ESCRITORIO: cada objeto abre su ventana y se cierra igual que en board.js

// Botones interactivos del desk ; data-popup indica la ficha que deben abrir.
const hotspots = document.querySelectorAll('[data-popup]')
// Botones de cierre presentes en todas las ventanas emergentes.
const closeButtons = document.querySelectorAll('[data-close]')

// Abre la ficha vinculada al botón.
hotspots.forEach((button) => {
    button.addEventListener('click', () => {
        const popup = document.getElementById(button.dataset.popup)

        if (popup) {
            popup.classList.add('active')
        }
    })
})

// Cierra la ficha.
closeButtons.forEach((button) => {
    button.addEventListener('click', () => {
        button.closest('.desk__popup').classList.remove('active')
    })
})

