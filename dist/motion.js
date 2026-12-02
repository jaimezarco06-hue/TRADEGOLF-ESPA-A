const sections = [...document.querySelectorAll('main > section')];
const links = [...document.querySelectorAll('header nav a')];
function updateNavigation() {
  const marker = document.querySelector('header').offsetHeight + window.innerHeight * .25;
  const section = sections.filter(item => item.getBoundingClientRect().top <= marker).pop() || sections[0];
  links.forEach(link => {
    if (link.hash === '#' + section.id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, {passive:true});
updateNavigation();
