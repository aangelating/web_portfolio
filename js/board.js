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