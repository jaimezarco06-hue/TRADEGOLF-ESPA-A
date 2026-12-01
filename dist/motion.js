const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const track = document.querySelector('main');
const pages = [...track.querySelectorAll(':scope > section')];
const names = ['Inicio', 'Juan Miguel', 'Material', 'Nuestra historia', 'Visítanos'];
const previous = document.querySelector('#previous-page');
const next = document.querySelector('#next-page');
let current = 0;
function update() {
  current = Math.max(0, Math.min(pages.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
  previous.disabled = current === 0;
  next.disabled = current === pages.length - 1;
  document.querySelector('#page-name').textContent = names[current];
  document.querySelector('#page-count').textContent = `${current + 1} de ${pages.length}`;
  document.querySelectorAll('header nav a').forEach((a, i) => {
    if (i === current) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  pages.forEach((page, i) => page.classList.toggle('active-page', i === current));
}
function go(index, smooth = true) {
  index = Math.max(0, Math.min(pages.length - 1, index));
  track.scrollTo({left: index * track.clientWidth, behavior: smooth && !reduceMotion.matches ? 'smooth' : 'instant'});
  history.replaceState(null, '', '#' + pages[index].id);
}
previous.addEventListener('click', () => go(current - 1));
next.addEventListener('click', () => go(current + 1));
track.addEventListener('scroll', update, {passive:true});
// Native horizontal scrolling supports touch and trackpad gestures without capturing vertical reading.
addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault(); go(current + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  const index = pages.findIndex(page => '#' + page.id === link.getAttribute('href'));
  if (index >= 0) { event.preventDefault(); go(index); }
}));
addEventListener('resize', () => { go(current, false); update(); });
addEventListener('hashchange', () => {
  const index = pages.findIndex(page => '#' + page.id === location.hash);
  if (index >= 0) go(index);
});
const initial = pages.findIndex(page => '#' + page.id === location.hash);
if (initial >= 0) go(initial, false);
update();
