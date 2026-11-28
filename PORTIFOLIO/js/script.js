
const menuToggle = document.querySelector('#menu-toggle');
const navLinks = document.querySelector('#nav-links');

// Abrir e fechar menu
menuToggle.addEventListener('click', () => {

    const isOpen = navLinks.classList.toggle('open');

    menuToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
    );

    menuToggle.textContent = isOpen ? '✕' : '☰';

});

// Fechar menu ao clicar em um link
navLinks.querySelectorAll('a').forEach((link) => {

    link.addEventListener('click', () => {

        navLinks.classList.remove('open');

        menuToggle.setAttribute(
            'aria-expanded',
            'false'
        );

        menuToggle.textContent = '☰';

    });

});

// Atualizar ano automaticamente
document.querySelector('#year').textContent =
    new Date().getFullYear();
