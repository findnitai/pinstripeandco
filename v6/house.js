// Phone menu: the header itself opens to fill the screen.
const root = document.documentElement, head = document.querySelector('.head'), menu = head.querySelector('.menu');
const rest = document.querySelectorAll('main, .foot, .skip');
function set(open) {
  head.classList.toggle('open', open);
  root.classList.toggle('locked', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
  rest.forEach(e => { e.inert = open; });
}
menu.addEventListener('click', () => set(!head.classList.contains('open')));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && head.classList.contains('open')) { set(false); menu.focus(); } });
matchMedia('(min-width: 761px)').addEventListener('change', () => set(false));
addEventListener('pageshow', () => set(false)); // coming back with the browser's back button

// The enquiry form is a demo.
document.querySelector('form')?.addEventListener('submit', e => { e.preventDefault(); e.target.querySelector('output').textContent = 'This is a design preview, so nothing was sent.'; });
