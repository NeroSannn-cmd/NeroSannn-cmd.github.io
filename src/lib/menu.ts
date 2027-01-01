// Marks the menu link for the part of the home page being read.
const links = [...document.querySelectorAll<HTMLAnchorElement>('header a[href^="/#"]')];
const sections = [...document.querySelectorAll<HTMLElement>('main > section')];
function mark() {
  const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
  const now = atEnd ? sections.at(-1) : sections.findLast((s) => s.getBoundingClientRect().top < innerHeight / 3);
  for (const a of links) {
    if (now?.id && a.hash === `#${now.id}`) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  }
}
if (location.pathname === '/') {
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  mark();
}
