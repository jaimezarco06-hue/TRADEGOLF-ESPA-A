const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const progress = document.createElement('div');
progress.className = 'reading-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.prepend(progress);
const revealElements = document.querySelectorAll('.philosophy > div, .section-heading, .product-grid article, .heritage > div, .visit > div');
if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.1 });
  revealElements.forEach((element, index) => {
    element.classList.add('reveal');
    element.style.setProperty('--delay', `${index % 3 * 80}ms`);
    observer.observe(element);
  });
}
const header = document.querySelector('header');
let scheduled = false;
function updateScroll() {
  const range = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${range > 0 ? scrollY / range : 0})`;
  header.classList.toggle('scrolled', scrollY > 40);
  if (!reduceMotion.matches && innerWidth > 650) {
    const hero = document.querySelector('.hero-image');
    const bounds = hero.getBoundingClientRect();
    if (bounds.bottom > 0) hero.style.setProperty('--pan', `${Math.min(scrollY * 0.11, 65)}px`);
  }
  scheduled = false;
}
addEventListener('scroll', () => {
  if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); }
}, { passive: true });
updateScroll();
const gallery = document.querySelector('.product-grid');
const prev = document.querySelector('.slide-prev');
const next = document.querySelector('.slide-next');
function updateControls() {
  prev.disabled = gallery.scrollLeft < 5;
  next.disabled = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 5;
}
function slide(direction) {
  const step = gallery.querySelector('article').getBoundingClientRect().width + 30;
  gallery.scrollBy({ left: direction * step, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
}
prev.addEventListener('click', () => slide(-1));
next.addEventListener('click', () => slide(1));
gallery.addEventListener('scroll', updateControls, { passive: true });
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault(); slide(event.key === 'ArrowRight' ? 1 : -1);
  }
});
addEventListener('resize', updateControls);
updateControls();
document.querySelectorAll('.product-image').forEach(frame => {
  frame.addEventListener('pointermove', event => {
    if (reduceMotion.matches || event.pointerType !== 'mouse') return;
    const rect = frame.getBoundingClientRect();
    frame.style.setProperty('--pointer-x', `${(event.clientX - rect.left) / rect.width * 100}%`);
    frame.style.setProperty('--pointer-y', `${(event.clientY - rect.top) / rect.height * 100}%`);
  });
});
