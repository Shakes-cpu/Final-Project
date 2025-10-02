document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav');
    if (toggleButton && nav) {
        toggleButton.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('nav-open');
            toggleButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
    }
});


