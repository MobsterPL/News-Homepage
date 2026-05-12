const body = document.body;
const menuPanel = document.querySelector('[data-menu-panel]');
const menuOverlay = document.querySelector('[data-menu-overlay]');
const openButton = document.querySelector('.menu-button-open');
const closeButton = document.querySelector('.menu-button-close');
const menuLinks = menuPanel.querySelectorAll('a');

function setMenuState(isOpen) {
  body.classList.toggle('menu-open', isOpen);
  menuPanel.classList.toggle('is-open', isOpen);
  menuOverlay.hidden = !isOpen;
  openButton.setAttribute('aria-expanded', String(isOpen));
  closeButton.setAttribute('aria-expanded', String(isOpen));

  if (isOpen) {
    closeButton.focus();
  } else {
    openButton.focus();
  }
}

openButton.addEventListener('click', () => setMenuState(true));
closeButton.addEventListener('click', () => setMenuState(false));
menuOverlay.addEventListener('click', () => setMenuState(false));

menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (menuPanel.classList.contains('is-open')) {
      setMenuState(false);
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuPanel.classList.contains('is-open')) {
    setMenuState(false);
  }
});
