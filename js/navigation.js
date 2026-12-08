// Keep the Bootstrap menu usable without an external JavaScript dependency.
const menuButton = document.querySelector('.navbar-toggler');
const menu = document.getElementById('navbarResponsive');
if (menuButton && menu) {
    function closeMenu() {
        menu.classList.remove('show');
        menuButton.setAttribute('aria-expanded', 'false');
    }
    menuButton.addEventListener('click', () => {
        const expanded = menu.classList.toggle('show');
        menuButton.setAttribute('aria-expanded', String(expanded));
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.classList.contains('show')) {
            closeMenu();
            menuButton.focus();
        }
    });
}
