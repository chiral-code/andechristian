// Opens the menu and its accordion rows. Without JavaScript, every link is still reachable.
const bar = document.querySelector('.bar');
const menuButton = document.querySelector('.menu-button');
const isOpen = (button) => button.getAttribute('aria-expanded') === 'true';
const set = (button, open) => button.setAttribute('aria-expanded', open);

document.documentElement.classList.add('has-menu');

bar.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button) set(button, !isOpen(button));
  else if (event.target.closest('a')) set(menuButton, false);
});

document.addEventListener('focusin', (event) => {
  if (!event.target.closest('.bar')) set(menuButton, false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isOpen(menuButton)) {
    set(menuButton, false);
    menuButton.focus();
  }
});

// A menu link to a project also opens its row
const openProject = () => {
  const row = document.getElementById(location.hash.slice(1))?.querySelector('details');
  if (row) row.open = true;
};
addEventListener('hashchange', openProject);
bar.addEventListener('click', () => setTimeout(openProject));
openProject();
