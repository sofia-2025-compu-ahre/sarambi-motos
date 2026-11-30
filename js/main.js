/* ==========================================================================
   JAVASCRIPT PRINCIPAL - SARAMBÍ MOTOS
   Menú móvil accesible e interacciones de navegación
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav__link');

  if (!navToggle || !navMenu) return;

  // Función para abrir/cerrar menú con atributos de accesibilidad ARIA
  const toggleMenu = (forceClose = false) => {
    const isCurrentlyOpen = navMenu.classList.contains('is-open');
    const shouldOpen = forceClose ? false : !isCurrentlyOpen;

    navMenu.classList.toggle('is-open', shouldOpen);
    navToggle.classList.toggle('is-active', shouldOpen);
    navToggle.setAttribute('aria-expanded', String(shouldOpen));
    navToggle.setAttribute(
      'aria-label',
      shouldOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
  };

  // Click en el botón hamburguesa
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Cerrar menú automáticamente al elegir una sección en móvil
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('is-open')) {
        toggleMenu(true);
      }
    });
  });

  // Cerrar menú con la tecla Escape (Accesibilidad por teclado)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
      toggleMenu(true);
      navToggle.focus();
    }
  });

  // Cerrar menú si se hace clic fuera de la cabecera
  document.addEventListener('click', (e) => {
    if (
      navMenu.classList.contains('is-open') &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      toggleMenu(true);
    }
  });
});